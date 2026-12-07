/* "Slobodni dani" v3 — the DOM layer over the 3D world (lib/world3d.js), on ONE paused root timeline ("main"). Every time is a
   named cue (timing.js). User, round 3: the shop + the client are ALL 3D (Kenan's thumb on his phone, Mirza's phone on the sofa
   — the camera flows into them); the app phone stays clear of the TikTok/IG buttons (x ≤ ~880, y 220–1500); no CTA.
     1  the 3D layer's look over time: sharp on the people, soft behind the app phone, grey in the rewind, a blur pulse on each whip
     4  the turn: logo + "Chairo" + Besplatno, all at once
     5  phone K = Kenan's Raspored: Sub → Mirza → Pomjeri → Pon 14. 17:00 → Pošalji prijedlog → "Predloženo" ×5
     6  (3D) Mirza: phone K slides away, it comes back after
     7  phone K again: the Saturday empties → Slobodno → "Neradni dan" → the dive onto his phone on the party table
     8  the end: the brand over the party (all at once)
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
    w.className = "sweep"; w.id = `sweep${nSweep++}`; w.style.width = `${BW}px`; if (o.wo) w.style.setProperty("--wo", o.wo); el.appendChild(w);
    const W = o.width || el.offsetWidth, x0 = -BW, x1 = W + BW / 2;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + d * 0.8);
  }
  const LOGO_IN = $("#logo-src").innerHTML;
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const SUN = (sz, col) => ico('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>', sz, col, 2);
  const CHECK = (sz, col) => ico('<path d="M5 12.5l4.5 4.5L19 7.5"/>', sz, col, 2.6);
  function touchOf(ph) { const t = document.createElement("div"); t.className = "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", immediateRender: false }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  const press = (sel, t, bg) => tl.to(sel, { backgroundColor: bg || "rgba(255,255,255,0.2)", scale: 0.975, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
  const pressS = (sel, t) => tl.to(sel, { scale: 0.93, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
  const ONS = { backgroundColor: "#F2EFE6", color: "#141414" }, OFFS = { backgroundColor: "rgba(255,255,255,0.08)", color: "#F2EFE6" };
  const SC = Z.phone.sc, PY0 = Z.phone.y, PAN = Z.moves.pan;
  /* the rig that puts phone point (px, py) on screen (sx, sy) at scale s (the rig's origin is screen 540, 960; the screen centre is point 195, 422) */
  const frameAt = (px, py, sx, sy, s) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s });
  const FULL = { x: -70, y: 30, scale: 1.9 };
  /* the camera on a phone: every move starts where the last one ended (zoom onto what is tapped, back out after) */
  const camState = {};
  function camTo(rig, st, t, d = 0.34, ease = "power3.inOut") { const from = camState[rig] || FULL; move(rig, { x: from.x, y: from.y, scale: from.scale }, st, t, d, ease); camState[rig] = st; }
  const F = (px, py, s, sy = 930) => frameAt(px, py, 470, sy, Math.min(2.2, s));
  const ALL = ["#rigK", "#rigT"];
  gsap.set(ALL, { autoAlpha: 0 });

  /* rail pans between the centred phones: the old one slides out left, the new one in from the right (a small zoom-out dip) */
  function pan(from, to, t, toState = FULL) {
    tl.to(from, { x: -1250, duration: PAN, ease: "power3.inOut" }, t);
    tl.to(from, { scale: (camState[from] || FULL).scale * 0.86, duration: PAN / 2, ease: "sine.out" }, t);
    hide(from, t + PAN); camState[from] = FULL;
    show(to, t);
    tl.set(to, { x: 1250 + toState.x, y: toState.y, rotationX: 0, scale: toState.scale * 0.86, opacity: 1 }, t);
    move(to, { x: 1250 + toState.x }, { x: toState.x }, t, PAN, "power3.inOut");
    move(to, { scale: toState.scale * 0.86 }, { scale: toState.scale }, t + PAN / 2, PAN / 2, "sine.inOut");
    tl.fromTo("#fx", { x: 0 }, { x: -320, duration: PAN, ease: "power3.inOut", immediateRender: false }, t);
    camState[to] = toState;
  }
  const drift = (rig, t0, t1, k = 1.02) => { const s = camState[rig] || FULL; if (t1 - t0 < 0.25) return;
    const to = { x: s.x, y: s.y - 6, scale: s.scale * k }; move(rig, { x: s.x, y: s.y, scale: s.scale }, to, t0, t1 - t0, "sine.inOut"); camState[rig] = to; };
  /* ================= 1. the 3D layer's look: one value per frame (sharp on the people; soft + darker behind the phones; grey in
     the rewind; a motion-blur pulse on each whip) ================= */
  {
    const win = (a, b, t, e = 0.3) => smooth(a - e, a, t) * (1 - smooth(b, b + e, t));
    const filterAt = (t) => {
      const soft = Math.max(win(c.unturn, c.panLock, t, 0.25) * (1 - smooth(c.panLock, c.panLock + PAN, t)), win(c.panBack + 0.05, c.dive, t, 0.25));
      const dark = Math.max(smooth(c.turn - 0.05, c.turn + 0.25, t) * (1 - smooth(c.unturn - 0.2, c.unturn + 0.2, t)), smooth(c.endCard - 0.05, c.endCard + 0.25, t) * 0.85);
      const grey = smooth(c.rewind - 0.02, c.rewind + 0.08, t) * (1 - smooth(c.shopIn - 0.05, c.shopIn + 0.05, t));
      const whip = Math.max(...[c.shopIn, c.flowCut, c.drop].map((tc) => (t > tc - 0.18 && t < tc + 0.24 ? Math.sin(Math.PI * (t - tc + 0.18) / 0.42) : 0)));
      const br = lerp(lerp(1, 0.6, soft), 0.42, dark) * (1 - 0.12 * grey), bl = Math.max(lerp(14 * soft, 20, dark), 18 * whip, 2.5 * grey);
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px) grayscale(${(0.9 * grey).toFixed(2)}) contrast(${(1 + 0.12 * grey).toFixed(2)})` };
    };
    const nF = Math.ceil(TOTAL * FPS);
    for (let i = 0; i <= nF; i++) tl.set("#glwrap", filterAt(i / FPS), i / FPS);
    gsap.set("#glwrap", filterAt(0));
    /* the rewind: scan lines rolling over the party running backwards */
    bake("#rewl", c.rewind, c.shopIn, (t) => ({ opacity: t < c.shopIn - 0.05 ? 0.55 : 0, y: ((t - c.rewind) * 2400) % 160 }), 30);
    show("#rewl", c.rewind); hide("#rewl", c.shopIn);
  }

  /* ================= the Raspored screen (dark app look), built for phone H and phone K ================= */
  const R = Z.rasp, PORT = Z.chat.list.map((l) => l[0]);
  const rowHtml = (p, k, [tm, nm, sv, pr, col], top) => `<div class="ar" id="${p}r${k}" style="top:${top}px"><span class="ar-t">${esc(tm)}</span><div class="ar-c" id="${p}rc${k}"><span class="ar-av" style="background:${col}">${PORT.includes(nm) ? `<img data-p="${esc(nm)}" alt="">` : esc(nm[0])}</span><span class="ar-n"><b>${esc(nm)}</b><span>${esc(sv)}</span></span><span class="ar-p" id="${p}rp${k}">${esc(pr)}</span><span class="ar-pp" id="${p}rq${k}">${esc(R.proposed)}</span></div></div>`;
  const ROW0 = 214, ROWH = 74;
  function raspHtml(p, satOn) {
    const week = R.week.map(([d, n], i) => `<div class="wk${(satOn ? i === R.sat : i === 0) ? " on" : ""}" id="${p}wk${i}"><span>${esc(d)}</span><b>${esc(n)}</b></div>`).join("");
    const sat = R.rows.map((r, k) => rowHtml(p, k, r, ROW0 + k * ROWH)).join("");
    const today = satOn ? "" : R.todayRows.map((r, k) => rowHtml(p + "t", k, r, ROW0 + k * ROWH)).join("");
    return `<div class="lay dk" id="${p}L"><div class="ra-hd">${esc(R.title)}</div><div class="ra-wk">${week}</div>
        <div class="ra-dt"><b id="${p}dt0">${esc(satOn ? R.satDate : R.today)}</b><b id="${p}dt1" class="ra-alt">${esc(R.satDate)}</b><span id="${p}ct0">${esc(satOn ? R.satCount : R.todayCount)}</span><span id="${p}ct1" class="ra-alt">${esc(R.satCount)}</span><span id="${p}ct2" class="ra-alt">${esc(R.noBookings)}</span></div>
        <div id="${p}rows">${today}${sat}</div>
        <div class="nob" id="${p}nob">${esc(R.noBookings)}</div>
        <div class="doff" id="${p}doff"><i>${SUN(30, "#F5C542")}</i><b>${esc(R.dayOffTitle)}</b><span>${esc(R.dayOffSub)}</span></div>`;
  }

  gsap.set("#sc-app", { autoAlpha: 1 });

  /* ================= 4. the turn: logo + "Chairo" + Besplatno, all at once ================= */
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


  const phK = IPhone.create($("#phK"), { id: "pk", time: R.clock, battery: 58 });
  const tapK = mkTap(touchOf(phK));
  {
    const D = R.drawer, MV = R.move, OF = R.off, DT = 300, MT = 236, OT = 214;
    const drows = D.rows.map(([k, v], i) => `<div class="dr-r"${i ? "" : ' style="border-top:0"'}><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("");
    const days = MV.days.map(([d, n], i) => `<div class="dc${i === 0 ? " cur" : ""}" id="kdc${i}"><span>${esc(d)}</span><b>${esc(n)}</b></div>`).join("");
    const times = MV.times.map((tm, i) => `<div class="tc" id="ktc${i}" style="left:${18 + (i % 3) * 120}px;top:${170 + Math.floor(i / 3) * 52}px">${esc(tm)}</div>`).join("");
    const kinds = OF.kinds.map(([a, b], i) => `<div class="ko${i === 0 ? " on" : ""}" style="top:${62 + i * 72}px"><i>${i === 0 ? SUN(20, "#141414") : ico('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', 20, "#F2EFE6", 2)}</i><span><b>${esc(a)}</b><span>${esc(b)}</span></span></div>`).join("");
    const reasons = OF.reasons.map((r, i) => `<span class="rc${i === OF.pick ? " on" : ""}">${esc(r)}</span>`).join("");
    phK.content.innerHTML = raspHtml("k", false)
      + `<div class="dr-dim" id="kdim"></div>
        <div class="dr" id="kdr" style="top:${DT}px"><div class="dr-gr"></div><div class="dr-cat"><span>${esc(D.cat)}</span></div>
          <div class="dr-who"><span class="ar-av" style="background:${R.rows[0][4]};width:52px;height:52px;font-size:21px"><img data-p="${esc(R.rows[0][1])}" alt=""></span><span><b>${esc(R.rows[0][1])}</b><span>${esc(D.ref)}</span></span></div>
          <div class="dr-card">${drows}</div>
          <div class="dr-2"><div class="btn" id="kmv">${ico('<path d="M5 12h13M13 6l6 6-6 6"/>', 18, "#141414", 2.2)}${esc(D.move)}</div><div class="btn dim">${esc(D.cancel)}</div></div></div>
        <div class="dr-dim" id="kdim2"></div>
        <div class="dr" id="kmvs" style="top:${MT}px"><div class="dr-gr"></div><div class="mv-t">${esc(MV.title)}</div><div class="mv-s">${esc(MV.sub)}</div>
          <div class="mv-days">${days}</div>${times}
          <div class="mv-o">${ico('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', 17, "#F2EFE6", 2)}<span>${esc(MV.other)}</span></div>
          <div class="mv-n">${esc(MV.note)}</div><div class="btn" id="ksend" style="position:absolute;left:18px;right:18px;top:430px">${esc(MV.send)}</div></div>
        <div class="toast" id="ktoast">${CHECK(16, "#141414")}<span>${esc(MV.toast)}</span></div>
        <div class="dr-dim" id="kdim3"></div>
        <div class="dr" id="koff" style="top:${OT}px"><div class="dr-gr"></div><div class="mv-t">${esc(OF.title)}</div>${kinds}
          <div class="of-l" style="top:222px">${esc(OF.when)}</div><div class="of-v" style="top:246px">${ico('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', 17, "#F2EFE6", 2)}<b>${esc(OF.range)}</b></div>
          <div class="of-l" style="top:312px">${esc(OF.reason)}</div><div class="of-rs" style="top:336px">${reasons}</div>
          <div class="btn" id="ksave" style="position:absolute;left:18px;right:18px;top:418px">${esc(OF.save)}</div></div></div>`;
    $("#pk-stb").style.filter = "none";
    gsap.set(["#kdt1", "#kct1", "#kct2", "#knob", "#kdoff", "#ktoast"], { opacity: 0 });
    R.todayRows.forEach((_, k) => gsap.set(`#ktrq${k}`, { opacity: 0 }));
    R.rows.forEach((_, k) => gsap.set([`#kr${k}`, `#krq${k}`], { opacity: 0 }));
    gsap.set(["#kdr", "#kmvs", "#koff"], { y: 700 }); gsap.set(["#kdim", "#kdim2", "#kdim3"], { opacity: 0 }); gsap.set("#koff", { opacity: 1 });
    /* out of the brand's depth at unturn: today (Pon 7.) */
    show("#kL", c.raspIn);
    tl.set("#rigK", { x: FULL.x, y: FULL.y + 30, rotationX: 0, scale: FULL.scale * 0.35, opacity: 0 }, c.raspIn);
    show("#rigK", c.raspIn);
    tl.fromTo("#rigK", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.out", immediateRender: false }, c.raspIn);
    move("#rigK", { y: FULL.y + 30, scale: FULL.scale * 0.35 }, { y: FULL.y, scale: FULL.scale }, c.raspIn, 0.55, "power3.out");
    camState["#rigK"] = FULL;
    drift("#rigK", c.raspIn + 0.55, c.tapSat - 0.45, 1.02);
    /* "subotu": zoom on the week, tap Sub → Saturday: 5 termina */
    camTo("#rigK", F(205, 150, 2.2, 760), c.tapSat - 0.45, 0.4);
    const WK = (i) => ({ x: 18 + i * 60 + 27, y: 130 });
    tapK(WK(R.sat), c.tapSat); pressS(`#kwk${R.sat}`, c.tapSat);
    tl.set("#kwk0", OFFS, c.tapSat + 0.03); tl.set(`#kwk${R.sat}`, ONS, c.tapSat + 0.03);
    tl.set(["#kdt0", "#kct0"], { opacity: 0 }, c.tapSat + 0.03); tl.set(["#kdt1", "#kct1"], { opacity: 1 }, c.tapSat + 0.03);
    R.todayRows.forEach((_, k) => tl.to(`#ktr${k}`, { opacity: 0, x: -30, duration: 0.12, ease: "power1.in" }, c.tapSat + 0.03));
    R.rows.forEach((_, k) => tl.fromTo(`#kr${k}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.24, ease: "power2.out", immediateRender: false }, c.tapSat + 0.08 + k * 0.045));
    camTo("#rigK", F(195, 330, 2.2, 900), c.tapSat + 0.12, 0.42);
    /* "dodirneš termin": Mirza 09:00 → the booking drawer */
    tapK({ x: 220, y: ROW0 + 33 }, c.tapRow); press("#krc0", c.tapRow);
    tl.to("#kdr", { y: 0, duration: 0.3, ease: "power3.out" }, c.tapRow + 0.04);
    tl.to("#kdim", { opacity: 1, duration: 0.22 }, c.tapRow + 0.04);
    camTo("#rigK", F(195, DT + 240, 2.2, 900), c.tapRow + 0.06, 0.38);
    /* → Pomjeri → the move sheet */
    tapK({ x: 102, y: DT + 315 }, c.tapMove); press("#kmv", c.tapMove, "#d9d5cb");
    tl.to("#kmvs", { y: 0, duration: 0.3, ease: "power3.out" }, c.tapMove + 0.04);
    tl.to("#kdim2", { opacity: 1, duration: 0.22 }, c.tapMove + 0.04);
    camTo("#rigK", F(195, MT + 200, 2.2, 880), c.tapMove + 0.06, 0.38);
    /* "novi dan": Pon 14. → 17:00 */
    const DC = (i) => ({ x: 18 + i * 71 + 31, y: MT + 90 + 29 });
    tapK(DC(MV.day), c.tapDay); pressS(`#kdc${MV.day}`, c.tapDay);
    tl.set("#kdc0", OFFS, c.tapDay + 0.03); tl.set(`#kdc${MV.day}`, ONS, c.tapDay + 0.03);
    MV.times.forEach((_, i) => tl.fromTo(`#ktc${i}`, { opacity: 0.4 }, { opacity: 1, duration: 0.16, immediateRender: false }, c.tapDay + 0.05 + i * 0.02));
    const TC = (i) => ({ x: 18 + (i % 3) * 120 + 54, y: MT + 170 + Math.floor(i / 3) * 52 + 22 });
    tapK(TC(MV.time), c.tapTime); pressS(`#ktc${MV.time}`, c.tapTime);
    tl.set(`#ktc${MV.time}`, ONS, c.tapTime + 0.03);
    camTo("#rigK", F(195, MT + 330, 2.2, 960), c.tapTime + 0.08, 0.36);
    /* "Pošalješ": send → the toast, the sheets go down, Mirza's row: "Predloženo" */
    tapK({ x: 195, y: MT + 455 }, c.tapSend); press("#ksend", c.tapSend, "#d9d5cb");
    tl.to(["#kmvs", "#kdr"], { y: 700, duration: 0.28, ease: "power2.in" }, c.sent + 0.05);
    tl.to(["#kdim", "#kdim2"], { opacity: 0, duration: 0.22 }, c.sent + 0.05);
    tl.fromTo("#ktoast", { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.26, ease: "back.out(1.8)", immediateRender: false }, c.sent);
    tl.to("#ktoast", { opacity: 0, y: -16, duration: 0.2, ease: "power1.in" }, c.rest0 + 0.55);
    const prop = (k, at) => { tl.set(`#krp${k}`, { opacity: 0 }, at); tl.fromTo(`#krq${k}`, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.24, ease: "back.out(2.2)", immediateRender: false }, at); };
    prop(0, c.sent + 0.25);
    camTo("#rigK", F(195, 340, 2.1, 1000), c.sent + 0.12, 0.42);
    /* "Bez ijedne poruke": the other four, one after another (each row taps + gets its pill, fast) */
    for (let k = 1; k < 5; k++) { const at = c.rest0 + (k - 1) * c.restStep; press(`#krc${k}`, at - 0.04, "rgba(255,255,255,0.22)"); prop(k, at); }
    stripe("#krq4", c.rest0 + 4 * c.restStep + 0.1, 0.4, { w: 50 });
    drift("#rigK", c.rest0 + 0.8, c.panLock, 1.015);
  }

  /* ================= 6. MIRZA (all 3D, lib/world3d.js): the app phone slides out to the left, and comes back from the right ===== */
  {
    tl.to("#rigK", { x: -1250, duration: PAN, ease: "power3.inOut" }, c.panLock);
    tl.to("#rigK", { scale: (camState["#rigK"] || FULL).scale * 0.86, duration: PAN / 2, ease: "sine.out" }, c.panLock);
    hide("#rigK", c.panLock + PAN); camState["#rigK"] = FULL;
    const BACK = F(195, 360, 2.1, 960);
    show("#rigK", c.panBack);
    tl.set("#rigK", { x: 1250 + BACK.x, y: BACK.y, rotationX: 0, scale: BACK.scale * 0.86, opacity: 1 }, c.panBack);
    move("#rigK", { x: 1250 + BACK.x }, { x: BACK.x }, c.panBack, PAN, "power3.inOut");
    move("#rigK", { scale: BACK.scale * 0.86 }, { scale: BACK.scale }, c.panBack + PAN / 2, PAN / 2, "sine.inOut");
    camState["#rigK"] = BACK;
  }

  /* ================= 7. back on phone K: the Saturday empties, Slobodno, "Neradni dan", the dive ================= */
  {
    const OT = 214;
    /* the clients accepted: the bookings leave the Saturday, one by one */
    R.rows.forEach((_, k) => tl.to(`#kr${k}`, { x: 430, opacity: 0, rotation: 5, duration: 0.3, ease: "power3.in" }, c.empty0 + k * 0.07));
    tl.set("#kct1", { opacity: 0 }, c.empty0 + 0.3); tl.set("#kct2", { opacity: 1 }, c.empty0 + 0.3);
    tl.fromTo("#knob", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, c.empty0 + 0.4);
    /* "označiš": the Slobodno sheet (Sub 12.12. · 1 dan · Privatno) → "slobodan": Sačuvaj */
    tl.to("#koff", { y: 0, duration: 0.3, ease: "power3.out" }, c.offIn);
    tl.to("#kdim3", { opacity: 1, duration: 0.22 }, c.offIn);
    camTo("#rigK", F(195, OT + 250, 2.2, 900), c.offIn + 0.02, 0.4);
    tapK({ x: 195, y: OT + 443 }, c.tapSave); press("#ksave", c.tapSave, "#d9d5cb");
    tl.to("#koff", { y: 700, duration: 0.28, ease: "power2.in" }, c.saved + 0.04);
    tl.to("#kdim3", { opacity: 0, duration: 0.2 }, c.saved + 0.04);
    tl.to("#knob", { opacity: 0, duration: 0.1 }, c.saved + 0.1);
    tl.fromTo("#kdoff", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.34, ease: "back.out(2)", immediateRender: false }, c.saved + 0.14);
    tl.fromTo("#kwk5", { boxShadow: "0 0 0 0 rgba(245,197,66,0)" }, { boxShadow: "0 0 0 3px rgba(245,197,66,1)", duration: 0.2, immediateRender: false }, c.saved + 0.14);
    camTo("#rigK", F(195, 300, 2.2, 900), c.saved + 0.06, 0.4);
    /* "ti si tamo": the dive — the phone sinks away into the table (it IS his phone, lying next to the cake), the party opens up */
    tl.to("#rigK", { x: 0, y: PY0 + 40, scale: SC * 0.5, rotationX: 40, duration: c.diveEnd - c.dive, ease: "power2.in" }, c.dive);
    tl.to("#rigK", { opacity: 0, duration: 0.2, ease: "power1.in" }, c.diveEnd - 0.2);
    hide("#rigK", c.diveEnd);
  }

  /* ================= 8. the end: the party plays on, then the brand over it (all at once) ================= */
  {
    show("#turnbrand", c.endCard);
    tl.set(["#mb-logo", "#mb-word", "#mb-free"], { opacity: 1 }, c.endCard);
    tl.fromTo("#turnbrand", { scale: 0.6, y: 0, opacity: 1 }, { scale: 1, duration: 0.55, ease: "expo.out", immediateRender: false }, c.endCard - 0.02);
    tl.fromTo("#turnbrand", { scale: 1 }, { scale: 1.05, duration: Math.max(0.3, TOTAL - c.endCard - 0.55), ease: "none", immediateRender: false }, c.endCard + 0.55);
    tl.fromTo("#burst .rg", { opacity: 0.8, scale: 0.35 }, { opacity: 0, scale: 2.4, duration: 0.7, ease: "power2.out", immediateRender: false }, c.endCard);
    stripe("#mb-free", c.endCard + 0.45, 0.45, { w: 60 });
  }

  /* ================= POLISH: the handheld camera, the drifting specks behind the phones, glass glare ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 5 * e * Math.sin(t * 2.7), y: 5 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.25 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
    gsap.set("#fx", { autoAlpha: 1, opacity: 0 });
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    for (let k = 0; k < 22; k++) {
      const el = document.createElement("div"), sz = 18 + rnd() * 70, x0 = rnd() * 1080, y0 = 200 + rnd() * 1500, o = 0.12 + rnd() * 0.3, bl = 1 + rnd() * 5;
      el.className = "pt"; el.style.width = el.style.height = `${sz}px`; el.style.filter = `blur(${bl.toFixed(1)}px)`; $("#fx").appendChild(el);
      gsap.set(el, { x: x0 - sz / 2, y: y0 - sz / 2, opacity: o });
      tl.fromTo(el, { x: x0 - sz / 2, y: y0 - sz / 2 }, { x: x0 - sz / 2 + (rnd() - 0.5) * 160, y: y0 - sz / 2 - 120 - rnd() * 220, duration: TOTAL, ease: "none", immediateRender: false }, 0);
      const per = 1.2 + rnd() * 1.6; tl.fromTo(el, { opacity: o }, { opacity: o * 0.25, duration: per, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / per), immediateRender: false }, rnd());
    }
    /* the specks + halo only behind the phones */
    tl.to("#fx", { opacity: 1, duration: 0.3 }, c.unturn); tl.to("#fx", { opacity: 0, duration: 0.3 }, c.panLock);
    tl.to("#fx", { opacity: 1, duration: 0.3 }, c.panBack); tl.to("#fx", { opacity: 0, duration: 0.3 }, c.dive);
    tl.fromTo("#halo", { scale: 0.94 }, { scale: 1.06, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 1.6), immediateRender: false }, 0);
    const sweep = (scr, t) => { const g = document.createElement("i"); g.className = "gsw"; $(scr).appendChild(g);
      tl.fromTo(g, { x: -260, opacity: 0 }, { x: 560, opacity: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, t);
      tl.to(g, { opacity: 0, duration: 0.15 }, t + 0.48); };
    sweep("#pk-scr", c.raspIn + 0.5);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
