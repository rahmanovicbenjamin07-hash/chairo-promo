/* "Dijaspora stiže 2: Leo" — the DOM layer over the 3D world (lib/world3d.js), on ONE paused root timeline ("main"). Every time is
   a named cue (timing.js). Three phones, each as part of the story:
     L  Leo's lock screen in December: the inbox floods (+49 / +43 / +41) while the day runs past behind it (the time-lapse)
     A  Emir's phone in Munich: Leo's profile → the link → the Chairo web booking → "Termin je zakazan"
     P  Leo's lock screen while he cuts: "Novi termin" — Emir first, then the rest of December
   Around them: the TURN card (the frame frozen + grey: the chair logo, Chairo, "Besplatno" — all at once), the date TAG on the
   street this year, a soft flash on each jump, and (v3) a ~3 s end: Leo says the CTA in the chair shot while a matte comment bar
   types FRIZER, then the big FRIZER + "besplatno" chip on a matte black scrim. Matte throughout (no glow, no red floods).
   Instagram only: everything that must be read sits in x 108–972, y 192–1728, clear of the Reels buttons (x 900+, y 650–1600).
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set. */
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
    const W = o.width || parseFloat(el.style.width) || 300, x0 = -BW, x1 = W + BW / 2;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + d * 0.8);
  }
  const LOGO_IN = $("#logo-src").innerHTML;
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const ARROW_L = '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', CHEV_R = '<path d="m9 18 6-6-6-6"/>', CHEV_L = '<path d="m15 18-6-6 6-6"/>';
  const CHECK = '<path d="M20 6 9 17l-5-5"/>', LOCK = '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
  const LINK = '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>';
  const BUBBLE = '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.3 9 9 0 0 1-3.8-.8L3 20l1.3-4A8 8 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3.2a8.4 8.4 0 0 1 9 8.3z"/>';
  const ab = (x, y, w, h, cls, html, st = "", id = "") => `<div class="ab ${cls}"${id ? ` id="${id}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
  function touchOf(ph, dark) { const t = document.createElement("div"); t.className = dark ? "touch dk2" : "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", immediateRender: false }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  const press = (sel, t, bg) => tl.to(sel, { backgroundColor: bg || "rgba(255,255,255,0.18)", scale: 0.975, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
  /* a page pushed in from the right (the browser's next step) */
  const push = (from, to, t) => {
    show(to, t);
    move(to, { x: 390 }, { x: 0 }, t, 0.26, "power3.out");
    move(from, { x: 0 }, { x: -110 }, t, 0.26, "power3.out");
    hide(from, t + 0.28);
    $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
  };
  /* the rig puts phone point (px, py) on screen (sx, sy) at scale s (the rig's origin is screen 540, 960; the screen centre is point 195, 422) */
  const PX = Z.phone.x;
  const frameAt = (px, py, sx, sy, s) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s });
  const F = (px, py, s, sy = 930) => frameAt(px, py, PX, sy, Math.min(1.8, s));   // v3: centred at x 540, ≤ 1.8: the sides stay inside x 189–891
  const camState = {};
  function camTo(rig, st, t, d = 0.34, ease = "power3.inOut") { const from = camState[rig]; move(rig, { x: from.x, y: from.y, scale: from.scale }, st, t, d, ease); camState[rig] = st; }
  const drift = (rig, t0, t1, k = 1.02) => { const s = camState[rig]; if (t1 - t0 < 0.25) return;
    const to = { x: s.x, y: s.y - 6, scale: s.scale * k }; move(rig, { x: s.x, y: s.y, scale: s.scale }, to, t0, t1 - t0, "sine.inOut"); camState[rig] = to; };
  function phoneIn(rig, st, t, from = 1.32) {
    tl.set(rig, { x: st.x, y: st.y + 40, scale: st.scale * from, rotationX: 0, opacity: 0 }, t);
    show(rig, t);
    tl.fromTo(rig, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "power1.out", immediateRender: false }, t);
    move(rig, { y: st.y + 40, scale: st.scale * from }, { y: st.y, scale: st.scale }, t, 0.42, "power3.out");
    camState[rig] = st;
  }
  function phoneOut(rig, t, d = 0.3) {
    const s = camState[rig];
    tl.to(rig, { y: s.y + 260, scale: s.scale * 0.82, rotationX: 18, duration: d, ease: "power2.in" }, t);
    tl.to(rig, { opacity: 0, duration: d * 0.6, ease: "power1.in" }, t + d * 0.4);
    hide(rig, t + d);
  }
  gsap.set(["#rigL", "#rigA", "#rigP"], { autoAlpha: 0 });

  /* ================= 1. the 3D layer's look: one value per frame (sharp on the people; soft + darker behind the phones; frozen +
     grey + soft under the turn card; soft + dim under the CTA) ================= */
  {
    const win = (a, b, t, e = 0.25) => smooth(a - e, a + 0.05, t) * (1 - smooth(b - 0.05, b + e, t));
    const PH = [[c.dmIn, c.dmOut], [c.phIn, c.phOut], [c.pushIn, c.pushOut]];
    const filterAt = (t) => {
      const soft = Math.max(win(c.dmIn, c.dmOut, t), win(c.phIn, c.phOut, t), 0.5 * win(c.pushIn, c.pushOut, t));   // the shop behind the pushes stays half-sharp: he is cutting
      const end = smooth(c.cta, c.cta + 0.6, t);
      const br = lerp(1, 0.9, soft), bl = Math.max(14 * soft, 9 * smooth(c.turnCard - 0.3, c.turnCard + 0.1, t) * (t >= c.turnIn && t < c.munich ? 1 : 0), 8 * end);
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)` };
    };
    const nF = Math.ceil(TOTAL * FPS);
    let last = "";
    for (let i = 0; i <= nF; i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
    for (const [a, b] of PH) { tl.to("#fx", { opacity: 1, duration: 0.25 }, a); tl.to("#fx", { opacity: 0, duration: 0.25 }, b); }
  }

  /* ================= 2. the flashes: a white flash on each jump in place / time ================= */
  {
    gsap.set("#flash", { opacity: 0 });
    for (const t of c.flashes) tl.fromTo("#flash", { opacity: 0.4 }, { opacity: 0, duration: 0.32, ease: "power2.out", immediateRender: false }, t);
    tl.fromTo("#flash", { opacity: 0.35 }, { opacity: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, c.cutDone);   // the fresh cut is done
  }

  /* the lock screen (Leo's phone): wallpaper, the date, the big clock (one span per time), a list of banners */
  const lockScreen = (pre, date, times, items) => `<div class="lock"><div class="wall"></div><div class="ld">${esc(date)}</div>
      <div class="lt">${times.map((tm, i) => `<span id="${pre}-t${i}"${i ? "" : ' style="visibility:visible"'}>${esc(tm)}</span>`).join("")}</div>
      <div class="ab" id="${pre}-list" style="left:0;top:0;width:390px;height:1400px">${items}</div>
      <div class="sc l">${ico('<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12"/><path d="M12 12v.01"/>', 22, "#fff", 2)}</div>
      <div class="sc r">${ico('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>', 22, "#fff", 2)}</div></div>`;   // v4: the iPhone lock-screen shortcuts (flashlight, camera)
  const banner = (id, y, icon, app, title, body) => `<div class="pn" id="${id}" style="top:${y}px"><div class="ic${icon === "msg" ? " msg" : ""}">${icon === "msg" ? ico(BUBBLE, 22, "#fff", 2.2) : logoSvg(24, 22, 60)}</div>
      <div class="b"><div class="h"><b>${esc(app)}</b><span>sada</span></div><div class="m">${esc(title)}</div><div class="s">${esc(body)}</div></div></div>`;
  const NY = 300, NG = 94;   // first banner top, the step between banners (84 px banner + 10 px gap)
  const popIn = (sel, t) => tl.fromTo(sel, { opacity: 0, y: -14, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "back.out(1.7)", immediateRender: false }, t);

  /* ================= L. Leo's lock screen in December: the inbox floods while the day runs past ================= */
  const phL = IPhone.create($("#phL"), { id: "pl", time: "", battery: 100 });
  {
    const TIMES = ["09:14", "10:32", "11:47", "13:05", "14:22", "15:38", "16:51", "17:49"];
    phL.content.innerHTML = lockScreen("pl", "Subota, 19. decembar", TIMES, Z.dms.map(([who, txt], i) => banner(`dm${i}`, NY + i * NG, "msg", "Poruke", who, txt)).join(""));
    phoneIn("#rigL", F(195, 430, 1.9, 930), c.dmIn);
    /* the clock runs with the time-lapse behind (every clock in frame passes with the time) */
    TIMES.forEach((_, i) => { if (!i) return; const t = c.lapse0 + (c.lapse1 - c.lapse0) * i / (TIMES.length - 1); hide(`#pl-t${i - 1}`, t); show(`#pl-t${i}`, t); });
    /* one banner per beat, one under the other; the list scrolls up once it reaches the bottom of the framing */
    c.dms.forEach((t, i) => {
      popIn(`#dm${i}`, t);
      const shift = Math.max(0, NY + i * NG + 84 - 700);
      if (shift > 0) tl.to("#pl-list", { y: -shift, duration: 0.24, ease: "power2.out" }, t - 0.05);
      if (shift > 0 && Math.max(0, NY + (i - 1) * NG + 84 - 700) === 0) tl.to(["#phL .lt", "#phL .ld"], { opacity: 0, duration: 0.24, ease: "power1.out" }, t - 0.05);   // the list rises over the clock: the clock gives way
    });
    camTo("#rigL", F(195, 470, 1.95, 930), c.dms[2], 0.9, "sine.inOut");
    phoneOut("#rigL", c.dmOut);
  }

  /* ================= TURN (v2): the frame freezes on ZATVORENO, a warm red washes over it; on "Čeiro" the red ground, the cream
     logo, Chairo and the gold "Besplatno" pill — all at once ================= */
  {
    $("#turn-logo").innerHTML = logoSvg(230, 206, 46);
    show("#turnBg", c.turnIn); hide("#turnBg", c.munich);
    tl.fromTo("#turnBg", { opacity: 0 }, { opacity: 0.38, duration: 0.3, ease: "power1.out", immediateRender: false }, c.turnIn);
    tl.fromTo("#turnBg", { opacity: 0.38 }, { opacity: 0.95, duration: 0.18, ease: "power2.out", immediateRender: false }, c.turnCard - 0.05);
    tl.set("#turn", { autoAlpha: 1 }, c.turnCard); tl.set("#turn", { autoAlpha: 0 }, c.munich);
    tl.fromTo("#turn", { scale: 0.9, y: 24 }, { scale: 1, y: 0, duration: 0.42, ease: "back.out(1.6)", immediateRender: false }, c.turnCard);
    tl.fromTo("#turn", { y: 0 }, { y: -12, duration: Math.max(0.3, c.munich - c.turnCard - 0.42), ease: "none", immediateRender: false }, c.turnCard + 0.42);
    tl.fromTo("#turn span", { scale: 1 }, { scale: 1.07, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, c.turnCard + 0.75);
  }

  /* ================= A (v2). Emir's phone in Munich: the Chairo app's booking (lib/screens.js, the real flow; the moves ported
     from jedanaest-mirzi): "Kod koga ćeš?" Leo (his next free time sweeps) → Nastavi → the service wheel rolls to Muško šišanje →
     Nastavi → only the free times: the wheel rolls to 10:00 → "Zakaži · 15 KM" → Zakazano ================= */
  const phA = IPhone.create($("#phA"), { id: "pa", time: Z.booking.statusTime, battery: 100 });
  {
    Screens.injectCss();
    const B = Z.booking, G = Screens.GEO, IR = { immediateRender: false };
    phA.content.innerHTML = `${Screens.flow()}${Screens.done()}`;
    const tap = mkTap(touchOf(phA)), touchD = touchOf(phA);
    gsap.set(touchD, { opacity: 0 });
    const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, immediateRender: false }, t);   // (jedanaest-mirzi: nothing is set at build time)
    const driver = (keys) => { const ks = keys.map(([t, v, e]) => [t, v, e ? gsap.parseEase(e) : (q) => q]);
      return (t) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const q = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](q)); } return ks[ks.length - 1][1]; }; };
    function drag(t, dur, x0, y0, x1, y1) {
      tl.set(touchD, { x: x0, y: y0 }, t - 0.16);
      tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", ...IR }, t - 0.16);
      tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
      tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out", ...IR }, t + dur);
    }
    const btn = (t) => { tap({ x: 195, y: 785 }, t); tl.fromTo("#cta", { scale: 1 }, { scale: 0.965, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, t - 0.04); };
    /* the one barber card, centred, his info + the dot */
    gsap.set("#bc0", { transformPerspective: 700, borderRadius: 30, zIndex: 10 }); gsap.set("#bi0", { opacity: 1 }); gsap.set("#bd0", { width: 18, opacity: 1 });
    const nextPill = [...document.querySelectorAll("#bi0 > div")].pop(); nextPill.id = "pa-next";
    const OUT = 0.14, IN = 0.26;
    function stepChange(t, fromSel, toSel, n) {
      const S2 = t + OUT;
      tl.fromTo("#stepview", { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
      flip(`#${fromSel}`, "visibility", "inherit", "hidden", S2);
      flip(`#${toSel}`, "visibility", "hidden", "inherit", S2);
      flip(`#cnt${n - 1}`, "opacity", 0.55, 0, S2);
      flip(`#cnt${n}`, "opacity", 0, 0.55, S2);
      tl.fromTo(`#bar${n}`, { backgroundColor: "rgba(255,255,255,.18)" }, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out", ...IR }, S2);
      tl.fromTo("#stepview", { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
      return S2;
    }
    const titleEl = (sel, parts, hidden) => { const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); if (hidden) el.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(el); return el; };
    const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
    const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
    function rowPose(row, pos, h) {
      const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
      const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
      return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
    }
    function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const q = rowPose(i, pos, h); gsap.set(`#${id}${i}`, q.row); gsap.set(`#${id}${i}l`, q.label); } }
    function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }

    // the phone rises over the sunny flat: 1/3 "Kod koga ćeš?" — Leo; his next free time sweeps ("izabere mene")
    phoneIn("#rigA", F(195, 480, 1.8, 960), c.phIn);
    const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
    tl.fromTo("#bc0", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", ...IR }, c.phIn + 0.15);
    stripe("#pa-next", c.stripeK, 0.45, { w: 60, width: 170 });
    drift("#rigA", c.phIn + 0.45, c.tapB - 0.05, 1.035);   // no still hold on the card while he talks
    // Nastavi → 2/3: "Leo mi radi" + the service wheel rolls Brada → Muško šišanje ("uslugu")
    btn(c.tapB);
    const S2 = stepChange(c.tapB + 0.06, "b-barber", "b-service", 2);
    flip(t1, "visibility", "inherit", "hidden", S2);
    const t2a = titleEl("#tl0", [{ mark: B.title[0] }, B.title[1]], true), t2b = titleEl("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
    const t3 = titleEl("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }], true);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    const sv = { at: c.svc, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
    const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    drag(sv.at, sv.duration, 200, 520, 200, 440);
    rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
    flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
    // Nastavi → 3/3: only the free times; the wheel rolls 08:30 → 10:00 ("slobodan termin"); the button: "Zakaži · 15 KM"
    btn(c.tapS);
    const S3 = stepChange(c.tapS + 0.06, "b-service", "b-time", 3);
    flip("#cta0", "opacity", 1, 0, S3);
    flip("#cta1", "opacity", 0, 1, S3);
    poseDrum("dw", B.days.length, 0, G.day.row);
    rollDrum("dw", B.days.length, () => 0, S3, S3 + 0.05, G.day.row);
    gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
    poseDrum("tb", B.timesPick.length, 0, G.time.row);
    const tv = { at: c.roll, duration: 0.18, settle: 0.24 }, tvEnd = tv.at + tv.duration;
    const tpos = driver([[S3, 0], [tv.at, 0], [tvEnd, 1.3, "power1.in"], [tvEnd + tv.settle, B.timePick, "power3.out"]]);
    drag(tv.at, tv.duration, 270, 480, 270, 410);
    rollDrum("tb", B.timesPick.length, tpos, S3, tvEnd + tv.settle, G.time.row);
    flip(t3, "visibility", "hidden", "inherit", tvEnd + tv.settle);
    $("#fn0").textContent = `${B.days[0].long} · ${B.timesPick[B.timePick]} – 10:30`;
    tl.fromTo("#fn0", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, tvEnd + tv.settle);
    { const host = [...document.querySelectorAll("#b-time > div")].find((d) => d.textContent.trim() === B.onlyFree);
      if (host) { host.id = "pa-free"; stripe("#pa-free", c.stripeT, 0.45, { w: 60, width: 354 }); } }
    // Zakaži → Zakazano
    btn(c.tapZ);
    tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, c.done);
    tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.done);
    [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([q, d]) => tl.fromTo(`#done ${q}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, c.done + d));
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, c.done + 0.24);
    camTo("#rigA", F(195, 450, 1.85, 960), c.done + 0.05, 0.45);
    drift("#rigA", c.done + 0.5, c.phOut, 1.02);
    phoneOut("#rigA", c.phOut);
  }

  /* ================= P. Leo's lock screen while he cuts: "Novi termin" — Emir first, then the rest of December ================= */
  const phP = IPhone.create($("#phP"), { id: "pp", time: "", battery: 100 });
  {
    phP.content.innerHTML = lockScreen("pp", "Utorak, 10. novembar", ["14:26"], Z.pushes.map(([who, txt], i) => banner(`pu${i}`, NY + i * NG, "chairo", "Chairo", "Novi termin", `${who}: ${txt}`)).join(""));
    phoneIn("#rigP", F(195, 470, 1.95, 930), c.pushIn);
    c.pushes.forEach((t, i) => popIn(`#pu${i}`, t));
    stripe("#pu0", c.pushes[0] + 0.25, 0.4, { w: 80, width: 370, wo: 0.25 });
    drift("#rigP", c.pushIn + 0.45, c.pushOut, 1.025);
    phoneOut("#rigP", c.pushOut);
  }

  /* ================= the end (v3, ≈3 s; user: "ending can be like 3 seconds max", "the red is too much"): still the chair shot,
     Leo says "Napiši frizer u komentar i dobij je besplatno"; a matte comment bar types FRIZER, sends; the big FRIZER + the
     "Chairo · besplatno za tvoj salon" chip on a matte black scrim, all at once; the film ends ½ s after his last word ================= */
  {
    const WORD = "FRIZER";
    $("#endc").innerHTML = `<div id="endS"></div>
      <div id="cbar"><i class="av">${logoSvg(30, 27, 64)}</i><span class="ph">Dodaj komentar…</span><span class="tx">${[...WORD].map((ch, i) => `<em id="cl${i}">${ch}</em>`).join("")}</span><i class="car"></i><b class="snd">${ico('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>', 30, "#F2EFE6", 2.6)}</b></div>
      <div id="cbig"><b>FRIZER</b><span>Chairo · besplatno za tvoj salon</span></div>`;
    gsap.set(["#endS", "#cbar", "#cbig"], { autoAlpha: 0 }); gsap.set("#cbar em", { display: "none" });
    show("#endS", c.cta); tl.fromTo("#endS", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out", immediateRender: false }, c.cta);
    show("#cbar", c.cta); move("#cbar", { y: 70, opacity: 0 }, { y: 0, opacity: 1 }, c.cta, 0.24, "power3.out");
    tl.set("#cbar .ph", { display: "none" }, c.ctaType0);
    [...WORD].forEach((_, i) => tl.set(`#cl${i}`, { display: "inline" }, lerp(c.ctaType0, c.ctaType1, i / (WORD.length - 1))));
    tl.to("#cbar .snd", { scale: 0.86, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.ctaSend - 0.04);
    move("#cbar", { y: 0, opacity: 1 }, { y: -90, opacity: 0 }, c.ctaSend + 0.04, 0.18, "power2.in");
    hide("#cbar", c.ctaSend + 0.24);
    show("#cbig", c.ctaBig);
    tl.fromTo("#cbig", { scale: 0.9, y: 30 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.7)", immediateRender: false }, c.ctaBig);
    tl.fromTo("#cbig", { scale: 1 }, { scale: 1.04, duration: Math.max(0.3, TOTAL - c.ctaBig - 0.3), ease: "none", immediateRender: false }, c.ctaBig + 0.3);
  }

  /* ================= v6: the HOOK — Leo's messages popping over the shop (a fast stack at the top, the newest on top, 3 visible),
     and the big captions over the first three lines (lower third; the gold word is the point) ================= */
  {
    const P = $("#hookpops"), N = c.pops.length, MSG = Z.dms.concat([["+49 151 7720 118", "Brate, samo šišanje, 5 minuta"]]);
    P.innerHTML = c.pops.map((_, i) => banner(`hp${i}`, 0, "msg", "Poruke", MSG[(i + 4) % MSG.length][0], MSG[(i + 4) % MSG.length][1])).join("");
    gsap.set("#hookpops .pn", { autoAlpha: 0 });
    const STEP = 94;
    c.pops.forEach((t, i) => {
      const el = `#hp${i}`;
      tl.set(el, { autoAlpha: 1 }, t);
      tl.fromTo(el, { y: -30, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.8)", immediateRender: false }, t);
      for (let k = i + 1; k < N; k++) { const d = k - i; tl.to(el, { y: STEP * d, opacity: d >= 3 ? 0 : 1 - 0.12 * d, duration: 0.18, ease: "power2.out" }, c.pops[k]); }
      hide(el, c.dmIn + 0.15);
    });
    tl.to("#hookpops", { opacity: 0, duration: 0.18 }, c.dmIn - 0.05);
    const box = $("#caps");
    box.innerHTML = Z.caps.map(([, , txt], i) => `<div class="cap" id="cap${i}">${txt.split("|").map((ln) => `<span>${esc(ln).replace(/\*([^*]+)\*/g, "<b>$1</b>")}</span>`).join("")}</div>`).join("");
    box.querySelectorAll(".cap").forEach((el) => { let fs = 92; el.style.fontSize = fs + "px"; while (el.scrollWidth > 700 && fs > 56) { fs -= 2; el.style.fontSize = fs + "px"; } });
    gsap.set("#caps .cap", { autoAlpha: 0 });
    c.capT.forEach((t, i) => {
      const t1 = i + 1 < c.capT.length ? c.capT[i + 1] : c.capEnd;
      tl.set(`#cap${i}`, { autoAlpha: 1 }, t);
      tl.fromTo(`#cap${i}`, { scale: 0.86 }, { scale: 1, duration: 0.14, ease: "back.out(2)", immediateRender: false }, t);
      hide(`#cap${i}`, t1);
    });
  }

  /* ================= POLISH: the handheld camera, the drifting specks behind the phones, glass glare ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.cta - 0.4, c.cta + 0.4, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 4 * e * Math.sin(t * 2.7), y: 4 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.2 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    for (let k = 0; k < 18; k++) {
      const el = document.createElement("div"), sz = 18 + rnd() * 60, x0 = rnd() * 1080, y0 = 200 + rnd() * 1500, o = 0.1 + rnd() * 0.25, bl = 1 + rnd() * 5;
      el.className = "pt"; el.style.width = el.style.height = `${sz}px`; el.style.filter = `blur(${bl.toFixed(1)}px)`; $("#fx").appendChild(el);
      gsap.set(el, { x: x0 - sz / 2, y: y0 - sz / 2, opacity: o });
      tl.fromTo(el, { x: x0 - sz / 2, y: y0 - sz / 2 }, { x: x0 - sz / 2 + (rnd() - 0.5) * 160, y: y0 - sz / 2 - 120 - rnd() * 220, duration: TOTAL, ease: "none", immediateRender: false }, 0);
    }
    const sweep = (scr, t) => { const g = document.createElement("i"); g.className = "gsw"; $(scr).appendChild(g);
      tl.fromTo(g, { x: -260, opacity: 0 }, { x: 560, opacity: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, t);
      tl.to(g, { opacity: 0, duration: 0.15 }, t + 0.48); };
    sweep("#pl-scr", c.dmIn + 0.1); sweep("#pa-scr", c.phIn + 0.1); sweep("#pp-scr", c.pushIn + 0.1);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
