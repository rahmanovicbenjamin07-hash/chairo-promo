/* "Mama slijeće u dva" v1 — the DOM layer over the drawn 2.5D world (lib/world2d.js), on ONE paused root timeline ("main")
   (ja-sam-prvi's lib/film.js, re-cut for this story). Every time is a named cue (timing.js):
     the hook headline (red tape MAMA SLIJEĆE + gold U DVA.) + the flight card on frame 0;
     Mama's phone in her raised hand (the real lib/iphone.js frame inside the world): her home screen → the Chairo icon → the real
       client app (lib/screens.js): Kenan → Fade → only free times → 12:00 → Zakazano;
     the forehead selfie (her front camera's UI + the shutter flash); the glass quick CTA (lib/cta.js quick + glass + block).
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
  const CALI = '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', REP = '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>';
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
  const F = (px, py, s, sy = 930) => frameAt(px, py, PX, sy, Math.min(1.8, s));   // nova: centred at x 540, ≤ 1.8 (safe zones)
  const camState = {};
  function camTo(rig, st, t, d = 0.34, ease = "power3.inOut") { const from = camState[rig]; move(rig, { x: from.x, y: from.y, scale: from.scale }, st, t, d, ease); camState[rig] = st; }
  const drift = (rig, t0, t1, k = 1.02) => { const s = camState[rig]; if (t1 - t0 < 0.25) return;
    const to = { x: s.x, y: s.y - 6, scale: s.scale * k }; move(rig, { x: s.x, y: s.y, scale: s.scale }, to, t0, t1 - t0, "sine.inOut"); camState[rig] = to; };
  /* a phone comes into the frame (the camera reaching it from the 3D shot: from big + soft to its framing) and leaves (down + away) */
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

  /* ================= A. Mama's phone (airport, in her raised hand): the home screen, the Chairo icon, the real client app ================= */
  const ICON = { x: 195 + 0, y: 560 };
  const homeScreen = () => {
    const apps = [["#3DAA55", "Telefon"], ["#2F80ED", "Poruke"], ["#F2C94C", "Bilješke"], ["#E5484D", "Kalendar"], ["#8E979D", "Postavke"], ["#5B4A8A", "Fotografije"], ["#2E9147", "Karte"], ["#F2994A", "Vrijeme"]];
    const tile = (bg, label, x, y, inner = "") => `<div class="ab" style="left:${x - 34}px;top:${y - 34}px;width:68px;text-align:center"><div style="width:68px;height:68px;border-radius:17px;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25)">${inner}</div><div style="margin-top:6px;font:500 12.5px Inter,sans-serif;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5);white-space:nowrap">${label}</div></div>`;
    let s = `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.05) 40%,rgba(0,0,0,.3)),url(assets/img/lock-wall.jpg) center/cover no-repeat"></div>`;
    apps.forEach(([bg, lb], i) => (s += tile(bg, lb, 60 + (i % 4) * 90, 150 + Math.floor(i / 4) * 110)));
    /* the Chairo icon: big in the middle row (she has it on her first screen), the real chair mark */
    s += `<div class="ab" style="left:${ICON.x - 60}px;top:${ICON.y - 60}px;width:120px;text-align:center"><div style="width:120px;height:120px;border-radius:28px;background:#141414;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px rgba(242,239,230,.25),0 6px 18px rgba(0,0,0,.45)">${logoSvg(76, 68, 52)}</div><div style="margin-top:8px;font:700 20px 'Plus Jakarta Sans',sans-serif;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.6)">Chairo</div></div>`;
    s += `<div class="ab" style="left:24px;top:740px;width:342px;height:84px;border-radius:30px;background:rgba(255,255,255,.22)"></div>`;
    return s;
  };
  const phA = IPhone.create($("#mpHost"), { id: "pa", time: Z.booking.statusTime, battery: 41, glare: false });
  {
    Screens.injectCss();
    phA.content.innerHTML = `<div class="lay" id="L-home" style="visibility:visible">${homeScreen()}</div><div class="lay" id="L-app" style="transform-origin:${ICON.x}px ${ICON.y}px">${Screens.flow()}${Screens.done()}</div>`;
    const B = Z.booking, G = Screens.GEO, IR = { immediateRender: false };
    const tapA = mkTap(touchOf(phA)), touchD = touchOf(phA);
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
    const btn = (t) => { tapA({ x: 195, y: 785 }, t); tl.fromTo("#cta", { scale: 1 }, { scale: 0.965, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, t - 0.04); };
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
    const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
    tl.fromTo("#bc0", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", ...IR }, c.tapIcon + 0.12);
    /* her thumb on the Chairo icon: the app opens out of it (0.24 s), the home screen goes */
    tapA(ICON, c.tapIcon);
    tl.set("#L-app", { visibility: "inherit" }, c.tapIcon + 0.02);
    tl.fromTo("#L-app", { scale: 0.18, opacity: 0, borderRadius: 60 }, { scale: 1, opacity: 1, borderRadius: 0, duration: 0.24, ease: "power3.out", ...IR }, c.tapIcon + 0.02);
    tl.set("#L-home", { visibility: "hidden" }, c.tapIcon + 0.26);
    gsap.set("#L-app", { visibility: "hidden" });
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

  }

  /* ================= the HOOK headline (frame 0 = the thumbnail): the red tape + the gold label, the flight card; off ~3 s ================= */
  {
    const H = Z.hookText;
    $("#hookA").innerHTML = `<span class="tw"><span class="tape">${esc(H[0])}</span></span><span class="lab">${esc(H[1])}</span>`;
    gsap.set("#hookA", { opacity: 1 }); hide("#hookA", c.hookOff);
    tl.fromTo("#hookA", { y: 0 }, { y: -10, duration: c.hookOff, ease: "none", immediateRender: false }, 0);
    const F0 = Z.flight;
    $("#flight").innerHTML = `<div class="fl-h">DOLASCI · ${esc(F0.no)}</div><div class="fl-r"><b>${esc(F0.from)}</b><span>→</span><b>${esc(F0.to)}</b><em>${esc(F0.time)}</em></div>`;
    gsap.set("#flight", { opacity: 1 }); hide("#flight", c.hookOff);
  }

  /* ================= the forehead selfie: her front camera's UI over the world (we look through her phone), the shutter ================= */
  {
    show("#selfieUI", c.selfie + 0.02);
    tl.set("#flash", { opacity: 0.95 }, c.shutter);
    tl.fromTo("#flash", { opacity: 0.95 }, { opacity: 0, duration: 0.22, ease: "power2.in", immediateRender: false }, c.shutter + 0.04);
    gsap.set("#flash", { opacity: 0 }); gsap.set("#selfieUI", { autoAlpha: 0 });
  }

  /* ================= the end: the glass quick CTA over the still-moving selfie (lib/cta.js quick + glass + block) ================= */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  /* ================= POLISH: the handheld camera (small) ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 3 * e * Math.sin(t * 2.7), y: 3 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.15 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
