/* "Balkanskih 5 minuta" — the DOM layer over the 3D world, on ONE paused root timeline ("main"). Every time is a named cue (timing.js).
     1  the 3D layer's look over time: soft behind the phones, sharp for the 3D story, dark at the turn (one tl.set per frame)
     2  phone K = Kenan's chat with Amar: frame 0 "Evo me za 5 minuta 🏃" → it drops away (the pull-back) → a year later the reply
     3  the turn: logo + "Chairo" + Besplatno, all at once; Kenan's phone flies past into it
     4  phone C = the client's phone: the 15:00 lock screen + the reminder push "Termin uskoro"; later his Home with the no-show card
     5  phone R = Kenan's Raspored: Amar 17:00 → the drawer → "Označi nedolazak" (a rail pan from C, and back)
     6  phone M = the CTA (v5): the comments → @Amar → posted → Amar replies "Evo me za 5 minuta 🏃" (= frame 0)
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set (they revert on backwards seeks). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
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
  const LOGO_IN = $("#logo-src").innerHTML;
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  function touchOf(ph) { const t = document.createElement("div"); t.className = "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", immediateRender: false }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  const press = (sel, t, bg) => tl.to(sel, { backgroundColor: bg || "rgba(255,255,255,0.2)", scale: 0.985, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
  /* the phone: SC 2.05 = 800 px wide (x 140–940), 1730 px tall, centre y 1000 (rig y PY0 = 40); every phone sits at this size */
  const SC = Z.phone.sc, PY0 = Z.phone.y, PAN = Z.moves.pan;
  /* the rig that puts phone point (px, py) on screen (sx, sy) at scale s (the rig's origin is screen 540, 960; the screen centre is point 195, 422) */
  const frameAt = (px, py, sx, sy, s) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s });
  const HOOK = (k) => frameAt(Z.hook.ax, Z.hook.ay, Z.hook.sx, Z.hook.sy, Z.hook.sc * k);
  const BK = ico('<path d="M15 5l-7 7 7 7"/>', 22, "#111418", 2.2), PL = ico('<path d="M12 5v14M5 12h14"/>', 22, "#111418", 2.2), SN = ico('<path d="M12 19V5M6 11l6-6 6 6"/>', 22, "#fff", 2.2);
  const COMPOSER = `<div class="mz-cmp"><div class="mz-plus">${PL}</div><div class="mz-box"><span class="mz-ph">Poruka</span></div><div class="mz-snd">${SN}</div></div>`;
  const TICK2 = (col) => `<svg class="ck" viewBox="0 0 18 12" width="17" height="11" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6.5l3.2 3.2L10 3"/><path d="M7.2 9.4l.4.3L13.6 3"/></g></svg>`;
  const TICK1 = (col) => `<svg class="ck" viewBox="0 0 18 12" width="17" height="11" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5l3.2 3.2L12 3"/></g></svg>`;
  /* the chat layout (phone points): the header to y 114, the day chip at 128, the first bubble at 152, the second at 206 */
  const Y = { day: 128, b1: 152, b2: 206 };
  const chatHead = (name, color) => `<div class="mz-hd">${BK}<div class="mz-av" style="background:${color}">${esc(name[0])}</div><div class="mz-nm"><b>${esc(name)}</b><span>na mreži</span></div></div>`;
  const outB = (id, top, text, time, read) => `<div class="mz-bout" id="${id}" style="top:${top}px">${esc(text)}<span class="mt">${esc(time)} ${read ? TICK2("#7fc4ff") : TICK1("#9aa3ad")}</span></div>`;
  const inB = (id, top, text, time) => `<div class="mz-bin" id="${id}" style="top:${top}px">${esc(text)}<span class="mt">${esc(time)}</span></div>`;
  const dayChip = (id, top, text) => `<div class="mz-day" id="${id}" style="top:${top}px"><span>${esc(text)}</span></div>`;
  gsap.set(["#rigK", "#rigC", "#rigR", "#rigM"], { autoAlpha: 0 });

  /* ================= 1. the 3D layer's look: one value per frame ================= */
  {
    const filterAt = (t) => {
      const soft = Math.max(1 - smooth(c.pull + 0.1, c.pull + 0.6, t), smooth(c.phIn - 0.02, c.phIn + 0.08, t) * (1 - smooth(c.turn - 0.05, c.turn + 0.1, t)), smooth(c.unturn - 0.3, c.unturn + 0.05, t));
      const dark = smooth(c.turn - 0.05, c.turn + 0.25, t) * (1 - smooth(c.unturn - 0.2, c.unturn + 0.2, t));
      const br = lerp(lerp(1, 0.62, soft), 0.42, dark), bl = lerp(16 * soft, 20, dark);
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)` };
    };
    /* one tl.set per frame (a keyframed filter string tween gave brightness(0) for whole stretches: the old "black frame") */
    const nF = Math.ceil(TOTAL * FPS);
    for (let i = 0; i <= nF; i++) tl.set("#glwrap", filterAt(i / FPS), i / FPS);
    gsap.set("#glwrap", filterAt(0));
  }

  /* ================= 2. phone K = Kenan's chat with Amar ================= */
  const phK = IPhone.create($("#phK"), { id: "pk", time: `<span id="pk-t0">${Z.chatK.clock}</span><span id="pk-t1">${Z.chatK.laterClock}</span>`, battery: 64 });
  {
    const K = Z.chatK;
    phK.content.innerHTML = `<div class="lay mz" id="L-kchat">${chatHead(K.name, K.color)}<div class="mz-body"><div class="mz-in">`
      + dayChip("kd0", Y.day, K.day) + dayChip("kd0b", Y.day, K.old)
      + outB("ko", Y.b1, K.out, K.outTime, true) + inB("ki", Y.b2, K.inn, K.innTime)
      + dayChip("kd1", 262, K.later) + inB("kr", 288, K.reply, K.replyTime)
      + `</div></div>${COMPOSER}</div>`;
    $("#pk-stb").style.filter = "invert(1)"; $("#pk-home").style.backgroundColor = "#111";
    gsap.set(["#pk-t1", "#kd0b", "#kd1", "#kr"], { opacity: 0 });
    show("#L-kchat", 0); show("#sc-app", 0); show("#rigK", 0);
    gsap.set(["#L-kchat", "#sc-app", "#rigK"], { autoAlpha: 1 }); gsap.set("#rigK", Object.assign({ rotationX: 0 }, HOOK(1)));
    /* frame 0: pushed into the chat, the two bubbles big (the thumbnail); the ping on frame 1 = a tiny settle of the new bubble */
    tl.set("#rigK", Object.assign({ rotationX: 0, opacity: 1 }, HOOK(1)), 0);
    tl.fromTo("#ki", { scale: 1 }, { scale: 1.035, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "0% 100%", immediateRender: false }, c.ping0);
    stripe("#ki", 1.15, 0.5, { w: 90 });
    move("#rigK", HOOK(1), HOOK(Z.hook.push), 0.02, c.zoomOut - 0.02, "sine.inOut");
    /* "I ti čekaš": the camera pulls back to the whole phone, then he lowers it */
    move("#rigK", HOOK(Z.hook.push), { x: 0, y: PY0, scale: SC }, c.zoomOut, c.pull - c.zoomOut - 0.04, "power2.inOut");
    /* the pull-back: he lowers the phone (it drops away, tilting), the shop comes into focus */
    tl.to("#rigK", { y: PY0 + 1900, scale: SC * 0.72, rotationX: 28, duration: 0.5, ease: "power2.in" }, c.pull);
    tl.to("#rigK", { opacity: 0, duration: 0.06, ease: "none" }, c.pull + 0.44);
    hide("#rigK", c.pull + 0.56);
    /* 3 hours later (v6): the phone cuts in (a small settle), the clock reads 19:55, the reply lands on "brate" */
    show("#rigK", c.phIn);
    tl.set("#rigK", { x: 0, y: PY0, rotationX: 0, scale: SC * 0.965, opacity: 1 }, c.phIn);
    move("#rigK", { scale: SC * 0.965 }, { scale: SC }, c.phIn, 0.22, "power2.out");
    move("#rigK", { y: PY0, scale: SC }, { y: PY0 - 10, scale: SC * 1.045 }, c.phIn + 0.22, Math.max(0.2, c.turn - 0.34 - c.phIn - 0.22), "sine.inOut");
    // v6: the same day, 3 hours later (19:55): only the clock changes; the "Danas" chip stays, no date chips
    tl.set("#pk-t0", { opacity: 0 }, c.phIn); tl.set("#pk-t1", { opacity: 1 }, c.phIn);
    tl.fromTo("#kr", { opacity: 0, scale: 0.6, y: 16 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.7)", transformOrigin: "0% 100%", immediateRender: false }, c.reply);
    stripe("#kr", c.reply + 0.45, 0.55, { w: 90 });
    tl.to("#rigK", { scale: SC * 4.2, y: PY0 + 60, duration: 0.3, ease: "power3.in" }, c.turn - 0.32);
    tl.fromTo("#pk-scr", { filter: "brightness(1)" }, { filter: "brightness(0.2)", duration: 0.28, ease: "power1.in", immediateRender: false }, c.turn - 0.3);
    hide("#rigK", c.turn - 0.02);
  }

  /* ================= 3. the turn: logo + "Chairo" + Besplatno, all at once ================= */
  {
    $("#mb-logo").innerHTML = LOGO_IN;
    $("#mb-word").textContent = Z.endCard.word;
    gsap.set(["#mb-logo", "#mb-word", "#mb-free"], { opacity: 0 });
    tl.set(["#mb-logo", "#mb-word", "#mb-free"], { opacity: 1 }, c.turn);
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
    tl.to("#turnbrand", { scale: 4.5, y: 120, duration: 0.3, ease: "power3.in" }, c.unturn - 0.3);
    tl.to("#turnbrand", { opacity: 0, duration: 0.1, ease: "power1.in" }, c.unturn - 0.1);
    hide("#turnbrand", c.unturn);
  }

  /* rail pans between the centred phones: the old one slides out left, the new one in from the right (a small zoom-out dip) */
  function pan(from, to, t) {
    tl.to(from, { x: -1200, y: PY0, duration: PAN, ease: "power3.inOut" }, t);
    tl.to(from, { scale: SC * 0.86, duration: PAN / 2, ease: "sine.out" }, t);
    hide(from, t + PAN);
    show(to, t);
    tl.set(to, { x: 1200, y: PY0, rotationX: 0, scale: SC * 0.86, opacity: 1 }, t);
    move(to, { x: 1200 }, { x: 0 }, t, PAN, "power3.inOut");
    move(to, { scale: SC * 0.86 }, { scale: SC }, t + PAN / 2, PAN / 2, "sine.inOut");
    tl.fromTo("#fx", { x: 0 }, { x: -320, duration: PAN, ease: "power3.inOut", immediateRender: false }, t);
  }
  const drift = (rig, t0, t1) => move(rig, { y: PY0, scale: SC }, { y: PY0 - 8, scale: SC * 1.02 }, t0, Math.max(0.2, t1 - t0), "sine.inOut");

  /* ================= 4. phone C = the client: the 15:00 lock screen + "Termin uskoro"; later his Home ================= */
  const phC = IPhone.create($("#phC"), { id: "pc", time: `<span id="pc-t0">${Z.lockC.clock}</span><span id="pc-t1">${Z.homeC.clock}</span>`, battery: 71 });
  {
    const Lk = Z.lockC, Hm = Z.homeC;
    const KEN_PORTRAIT = `<svg viewBox="0 0 354 250" width="354" height="250" aria-hidden="true"><defs><radialGradient id="kpbg" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#8a6a4a"/><stop offset="1" stop-color="#2b211a"/></radialGradient></defs>
      <rect width="354" height="250" fill="url(#kpbg)"/><path d="M78 250c8-58 48-86 99-86s91 28 99 86z" fill="#E3B23C"/><rect x="160" y="128" width="34" height="40" rx="12" fill="#C98F6B"/>
      <ellipse cx="177" cy="100" rx="52" ry="60" fill="#D9A07A"/><path d="M125 104c2 44 24 70 52 70s50-26 52-70c-10 16-28 22-52 22s-42-6-52-22z" fill="#5A3A24"/>
      <path d="M124 88c-2-38 22-58 53-58s56 20 53 58c-8-16-26-26-53-26s-45 10-53 26z" fill="#4A2F1E"/><path d="M160 122q17-8 34 0" stroke="#4A2F1E" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="157" cy="94" r="5" fill="#2a1a10"/><circle cx="197" cy="94" r="5" fill="#2a1a10"/></svg>`;
    const EXC = ico('<path d="M12 7v6"/><path d="M12 16.5v.5"/>', 16, "#F2C46B", 2.6);
    phC.content.innerHTML = `<div class="lay" id="L-lock"><div class="lock"><div class="ld">${esc(Lk.date)}</div><div class="lt">${esc(Lk.clock)}</div>
        <div class="pn" id="pn0"><div class="ic">${logoSvg(26, 23)}</div><div class="b"><div class="h"><b>${esc(Lk.title)}</b><span>sada</span></div><div class="m">${esc(`${Lk.service} · ${Lk.barber}, ${Lk.when}`)}</div></div></div></div></div>
      <div class="lay dk" id="L-home"><div class="hm-hd"><span class="hm-hi">${esc(Hm.hello)}</span><span class="hm-shop"><i>${logoSvg(16, 14, 60)}</i>${esc(Hm.shop)}</span></div>
        <div class="nsb" id="nsb"><div class="nsb-i">${EXC}</div><div class="nsb-t"><b id="nsb-title">${esc(Hm.warnTitle)}</b><span id="nsb-text">${esc(Hm.warn)}</span></div></div>
        <div class="hero"><div class="hero-ph">${KEN_PORTRAIT}</div><div class="hero-sh"></div><span class="hero-lb">${esc(Hm.hero.label)}</span>
          <div class="hero-b"><b>${esc(Hm.hero.title)}</b><span>${esc(Hm.hero.sub)}</span></div></div>
        <div class="btn hm-book">${esc(Hm.book)}</div></div>`;
    $("#pc-stb").style.filter = "none"; gsap.set("#pc-t1", { opacity: 0 });
    const NY = 250;
    gsap.set("#pn0", { y: NY - 30, opacity: 0, scale: 0.95 });
    show("#L-lock", c.lockIn);
    tl.fromTo("#pn0", { y: NY - 30, scale: 0.95 }, { y: NY, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, c.push);
    tl.fromTo("#pn0", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, c.push);
    stripe("#pn0", c.push + 0.25, 0.45, { w: 90 });
    /* out of the brand's depth at unturn */
    show("#sc-app", c.lockIn);
    tl.set("#rigC", { x: 0, y: PY0 + 30, rotationX: 0, scale: SC * 0.35, opacity: 0 }, c.lockIn);
    show("#rigC", c.lockIn);
    tl.fromTo("#rigC", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.out", immediateRender: false }, c.lockIn);
    move("#rigC", { y: PY0 + 30, scale: SC * 0.35 }, { y: PY0, scale: SC }, c.lockIn, c.push - c.lockIn + 0.05, "power3.out");
    drift("#rigC", c.push + 0.05, c.panR);
    /* the Home (the same phone, after the rail pan back): the amber no-show card lands */
    hide("#L-lock", c.panH); show("#L-home", c.panH);
    tl.set("#pc-t0", { opacity: 0 }, c.panH); tl.set("#pc-t1", { opacity: 1 }, c.panH);
    gsap.set("#nsb", { opacity: 0 });
    tl.fromTo("#nsb", { opacity: 0, y: -14, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: "back.out(2.2)", immediateRender: false }, c.banner);
    move("#rigC", { x: 0, y: PY0, scale: SC }, frameAt(195, 200, 540, 900, 2.85), c.banner + 0.08, 0.55, "power3.inOut");
    move("#rigC", frameAt(195, 200, 540, 900, 2.85), frameAt(195, 200, 540, 900, 2.9), c.banner + 0.63, Math.max(0.2, c.share - c.banner - 0.63), "sine.inOut");
    stripe("#nsb-text", c.bannerSweep, 0.6, { w: 110 });
  }

  /* ================= 5. phone R = Kenan's Raspored → the booking drawer → "Označi nedolazak" ================= */
  const phR = IPhone.create($("#phR"), { id: "pr", time: Z.rasp.clock, battery: 58 });
  {
    const R = Z.rasp, D = R.drawer;
    const week = R.week.map(([d, n], i) => `<div class="wk${i === R.today ? " on" : ""}"><span>${esc(d)}</span><b>${esc(n)}</b></div>`).join("");
    const rows = R.rows.map(([tm, nm, sv, pr, col], i) => `<div class="ar" id="ar${i}" style="top:${214 + i * 76}px"><span class="ar-t">${esc(tm)}</span><div class="ar-c" id="arc${i}"><span class="ar-av" style="background:${col}">${esc(nm[0])}</span><span class="ar-n"><b>${esc(nm)}</b><span>${esc(sv)}</span></span><span class="ar-p">${esc(pr)}</span></div></div>`).join("");
    const drows = D.rows.map(([k, v], i) => `<div class="dr-r"${i ? "" : ' style="border-top:0"'}><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")
      + `<div class="dr-r"><span>${esc(D.ns[0])}</span><b class="dr-ns"><i id="ns0">${esc(D.ns[1])}</i><i id="ns1">${esc(D.ns[2])}</i></b></div>`;
    phR.content.innerHTML = `<div class="lay dk" id="L-rasp"><div class="ra-hd">${esc(R.title)}</div><div class="ra-wk">${week}</div>
        <div class="ra-dt"><b>${esc(R.date)}</b><span>${esc(R.count)}</span></div>${rows}
        <div class="dr-dim" id="dr-dim"></div>
        <div class="dr" id="dr"><div class="dr-gr"></div><div class="dr-cat"><span>${esc(D.cat)}</span><span class="dr-pill" id="dr-pill">${esc(D.pill)}</span></div>
          <div class="dr-who"><span class="ar-av" style="background:${R.rows[R.pick][4]};width:52px;height:52px;font-size:21px">${esc(R.rows[R.pick][1][0])}</span><span><b>${esc(R.rows[R.pick][1])}</b><span>${esc(D.ref)}</span></span></div>
          <div class="dr-card">${drows}</div>
          <div class="btn dim dr-b">${esc(D.series)}</div>
          <div class="btn dim dr-b" id="dr-ns"><span class="dr-lab" id="lab0">${esc(D.mark)}</span><span class="dr-lab" id="lab1">${esc(D.undo)}</span></div></div></div>`;
    $("#pr-stb").style.filter = "none";
    gsap.set(["#ns1", "#lab1", "#dr-pill"], { opacity: 0 }); gsap.set("#dr", { y: 620 }); gsap.set("#dr-dim", { opacity: 0 });
    show("#L-rasp", c.panR);
    pan("#rigC", "#rigR", c.panR);
    const tap = mkTap(touchOf(phR));
    /* tap Amar's 17:00 → the drawer comes up at once */
    tap({ x: 230, y: 214 + R.pick * 76 + 32 }, c.tapRow); press(`#arc${R.pick}`, c.tapRow);
    tl.to("#dr", { y: 0, duration: 0.32, ease: "power3.out" }, c.drawer);
    tl.to("#dr-dim", { opacity: 1, duration: 0.25, ease: "power1.out" }, c.drawer);
    /* "Označi nedolazak" → at once: the NEDOLAZAK pill, the count 1 → 2, the button now says "Poništi nedolazak" */
    tap({ x: 195, y: 236 + 402 }, c.tapNS); press("#dr-ns", c.tapNS, "rgba(255,255,255,0.22)");
    tl.set(["#lab0", "#ns0"], { opacity: 0 }, c.marked); tl.set(["#lab1", "#ns1"], { opacity: 1 }, c.marked);
    tl.fromTo("#dr-pill", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2)", immediateRender: false }, c.marked);
    tl.fromTo("#ns1", { y: 10 }, { y: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, c.marked);
    stripe("#dr-pill", c.marked + 0.3, 0.4, { w: 60 });
    drift("#rigR", c.panR + PAN, c.panH);
    pan("#rigR", "#rigC", c.panH);
  }

  /* ================= 6. phone M = the CTA (v5): the comments under this video → @Amar → posted → Amar: "Evo me za 5 minuta 🏃" ================= */
  const phM = IPhone.create($("#phM"), { id: "pm", time: Z.cta.clock, battery: 64 });
  {
    const C = Z.cta, M0 = C.mention[0];
    /* phone points: a comment row = the name line at top, its bubble at top + 18 (the bubble = frame 0's chat bubble: same font,
       padding and radius), 80 px per row. v6: ours lands at the BOTTOM, under the old ones (448); Amar's reply (indented) under it */
    const ROW = 80, TOP = 128, MTOP = TOP + C.comments.length * ROW, RTOP = MTOP + 70, RX = 96;
    const av = (ch, col, sz) => `<span class="cm-av" style="background:${col};width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.42)}px;color:${col === C.me[1] ? "#fff" : "#141414"}">${esc(ch)}</span>`;
    const row = (id, top, x, user, time, html, col, sz = 34) => `<div class="cm-row" id="${id}" style="top:${top}px;left:${x}px">${av(user[0].toUpperCase(), col, sz)}`
      + `<div class="cm-name" style="left:${sz + 8}px">${esc(user)} <i>· ${esc(time)}</i></div><div class="cm-b" style="left:${sz + 8}px">${html}</div></div>`;
    const old = C.comments.map(([u, tm, tx, col], i) => row(`cmo${i}`, TOP + i * ROW, 14, u, tm, esc(tx), col)).join("");
    const keys = ["qwertzuiop", "asdfghjkl", "yxcvbnm"].map((r, i) => `<div class="kb-r" style="padding:0 ${[3, 20, 50][i]}px">${[...r].map((k) => `<i>${k}</i>`).join("")}</div>`).join("");
    const ment = C.mention.map(([n, u, col], i) => `<div class="mn-r" id="mn${i}">${av(n[0], col, 36)}<span><b>${esc(n)}</b><span>@${esc(u)}</span></span></div>`).join("");
    phM.content.innerHTML = `<div class="lay cm" id="L-cm">
        <div class="cm-list" id="cm-list">${old}
          ${row("cm-me", MTOP, 14, C.me[0], C.now, `<b class="cm-tag">${esc(C.tag)}</b>${esc(C.tagTail)}`, C.me[1])}
          ${row("cm-rep", RTOP, RX - 42, C.replyUser, C.now, esc(C.reply), M0[2], 28)}</div>
        <div class="cm-hd"><b>${esc(C.title)}</b><span>${esc(C.count)}</span><i class="cm-x">${ico('<path d="M6 6l12 12M18 6L6 18"/>', 20, "#111418", 2.2)}</i></div>
        <div class="kb" id="kb">${keys}<div class="kb-r"><i class="w">123</i><i class="sp">razmak</i><i class="w">@</i></div></div>
        <div class="mn" id="mn">${ment}</div>
        <div class="cm-cmp" id="cm-cmp">${av("K", C.me[1], 36)}<div class="cm-box" id="cm-box"><span class="mz-ph" id="cm-ph">${esc(C.ph)}</span>`
          + `<span class="cm-typed" id="cm-at">@</span><span class="cm-typed" id="cm-tag"><b class="cm-tag">${esc(C.tag)}</b>${esc(C.tagTail)}</span></div>`
          + `<div class="cm-snd" id="cm-snd">${ico('<path d="M12 19V5M6 11l6-6 6 6"/>', 20, "#fff", 2.2)}</div></div></div>`;
    $("#pm-stb").style.filter = "invert(1)"; $("#pm-home").style.backgroundColor = "#111";
    gsap.set(["#cm-me", "#cm-rep", "#cm-at", "#cm-tag", "#mn"], { opacity: 0 }); gsap.set("#kb", { y: 300 });
    show("#L-cm", c.share);
    pan("#rigC", "#rigM", c.share);
    const tap = mkTap(touchOf(phM));
    /* "Označi": tap the comment box → the keyboard comes up, the box rides up with it */
    const CMP_UP = -264;
    tap({ x: 200, y: 786 }, c.tapBox);
    tl.to("#kb", { y: 0, duration: 0.26, ease: "power3.out" }, c.kbIn);
    tl.to("#cm-cmp", { y: CMP_UP, duration: 0.26, ease: "power3.out" }, c.kbIn);
    /* "@" → the mention list pops up over the comments */
    tl.set("#cm-ph", { opacity: 0 }, c.at); tl.set("#cm-at", { opacity: 1 }, c.at);
    tl.fromTo("#mn", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out", immediateRender: false }, c.at + 0.04);
    /* "prijatelja": tap Amar → "@Amar 👀" in the box */
    tap({ x: 150, y: 352 }, c.tapAmar); press("#mn0", c.tapAmar, "#EEF0F2");
    tl.set("#cm-at", { opacity: 0 }, c.tapAmar + 0.04); tl.set("#cm-tag", { opacity: 1 }, c.tapAmar + 0.04);
    tl.to("#mn", { opacity: 0, duration: 0.12, ease: "power1.in" }, c.tapAmar + 0.1);
    tl.to("#cm-snd", { backgroundColor: "#2F6FDE", duration: 0.12 }, c.tapAmar + 0.06);
    /* "kasni": send → the keyboard goes down, the comment lands at the bottom of the list */
    tap({ x: 362, y: 786 + CMP_UP }, c.tapSend); press("#cm-snd", c.tapSend, "#1F4FB0");
    tl.to("#kb", { y: 300, duration: 0.24, ease: "power2.in" }, c.sent);
    tl.to("#cm-cmp", { y: 0, duration: 0.24, ease: "power2.in" }, c.sent);
    tl.set(["#cm-tag"], { opacity: 0 }, c.sent); tl.set("#cm-ph", { opacity: 1 }, c.sent);
    tl.set("#cm-snd", { backgroundColor: "#141414" }, c.sent);
    tl.fromTo("#cm-me", { opacity: 0, y: 30, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.6)", transformOrigin: "0% 50%", immediateRender: false }, c.sent + 0.04);
    /* Amar replies (a ping): the reply slides in under ours */
    tl.fromTo("#cm-rep", { opacity: 0, scale: 0.6, y: 16 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.7)", transformOrigin: "0% 100%", immediateRender: false }, c.reply2);
    /* the camera: the whole phone, then a push into Amar's reply = frame 0's framing on his bubble (the loop) */
    const END = (k) => frameAt(Z.hook.ax + (RX - 14), Z.hook.ay + (RTOP + 18 - 206), Z.hook.sx, Z.hook.sy, Z.hook.sc * k);
    tl.set("#rigM", { scale: SC }, c.share + PAN + 0.01);
    move("#rigM", { y: PY0, scale: SC }, { y: PY0 - 4, scale: SC * 1.012 }, c.share + PAN + 0.01, Math.max(0.2, c.reply2 - c.share - PAN), "sine.inOut");
    move("#rigM", { x: 0, y: PY0 - 4, scale: SC * 1.012 }, END(1), c.reply2 + 0.05, c.filmEnd - c.reply2 - 0.05, "power2.inOut");
  }

  /* ================= POLISH: the handheld camera (0 on the first + last frame), the drifting specks behind the phones, glass glare ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 5 * e * Math.sin(t * 2.7), y: 5 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.25 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
    const FX0 = c.lockIn, FX1 = TOTAL, FXD = FX1 - FX0;
    gsap.set("#fx", { autoAlpha: 0 });
    show("#fx", FX0);
    tl.fromTo("#fx", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, FX0);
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
    sweep("#pk-scr", c.phIn + 0.1);
    sweep("#pc-scr", c.unturn + 0.2);
    sweep("#pr-scr", c.panR + 0.35);
    sweep("#pm-scr", c.share + 0.35);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
