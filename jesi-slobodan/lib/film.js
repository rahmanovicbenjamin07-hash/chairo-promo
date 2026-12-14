/* "Jesi slobodan?" v1: the DOM layer over the drawn world (lib/slobodan2d.js), on ONE paused root timeline ("main"). Every time is a named cue
   (timing.js). We look OUT of the barber's phone: the messages drop at the top of the picture, the phone's rim is the picture's rim.
     A   Vanja's phone: the real Chairo client app: Adi → Muško šišanje → Sutra 10:00 → Zakazano; the camera zooms on every tap
     B   the push "Novi termin" on Adi's phone; he turns it face down (black); she picks it up
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total, FPS = 30;
  const IR = { immediateRender: false };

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
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", ...IR }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: "sine.inOut", ...IR }, t);
    tl.to(w, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + d * 0.8);
  }
  const LOGO_IN = $("#logo-src").innerHTML;
  const ICON = `<path d="M337 462V362C337 342.109 344.902 323.032 358.967 308.967C373.032 294.902 392.109 287 412 287H612C631.891 287 650.968 294.902 665.033 308.967C679.098 323.032 687 342.109 687 362V462"/><path d="M612 587V537C612 522.166 616.399 507.666 624.64 495.332C632.881 482.999 644.594 473.386 658.299 467.709C672.003 462.032 687.083 460.547 701.632 463.441C716.18 466.335 729.544 473.478 740.033 483.967C750.522 494.456 757.665 507.82 760.559 522.368C763.453 536.917 761.968 551.997 756.291 565.701C750.614 579.406 741.001 591.119 728.668 599.36C716.334 607.601 701.834 612 687 612V687H337V612C322.166 612 307.666 607.601 295.332 599.36C282.999 591.119 273.386 579.406 267.709 565.701C262.032 551.997 260.547 536.917 263.441 522.368C266.335 507.82 273.478 494.456 283.967 483.967C294.456 473.478 307.82 466.335 322.368 463.441C336.917 460.547 351.997 462.032 365.701 467.709C379.406 473.386 391.119 482.999 399.36 495.332C407.601 507.666 412 522.166 412 537V587"/><path d="M387 687V737"/><path d="M637 687V737"/>`;   // = assets/img/chairo-icon.svg (the app icon)
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  function touchOf(ph, dark) { const t = document.createElement("div"); t.className = dark ? "touch dk2" : "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", ...IR }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  const PX = Z.phone.x;
  const frameAt = (px, py, sx, sy, s) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s });
  const F = (s, sy) => frameAt(195, 422, PX, sy, s);
  const camState = {};
  const drift = (rig, t0, t1, k = 1.015) => { const s = camState[rig]; if (t1 - t0 < 0.25) return;
    const to = { x: s.x, y: s.y - 6, scale: s.scale * k }; move(rig, { x: s.x, y: s.y, scale: s.scale }, to, t0, t1 - t0, "sine.inOut"); camState[rig] = to; };
  function phoneIn(rig, st, t, first) {
    tl.set(rig, { x: st.x, y: st.y + 560, scale: st.scale, rotation: -4, opacity: 0 }, t);
    show(rig, t);
    tl.fromTo(rig, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.out", ...IR }, t);
    move(rig, { y: st.y + 560, rotation: -4 }, { y: st.y, rotation: 0 }, t, 0.34, "power3.out");
    camState[rig] = st;
  }
  function phoneOut(rig, t, d = 0.24) {
    const s = camState[rig];
    tl.to(rig, { y: s.y + 620, rotation: 5, duration: d, ease: "power2.in" }, t);
    hide(rig, t + d);
  }
  /* the hands holding a phone (flat matte, no outlines): the forearms come up from below, the thumbs over the edges */
  /* v2: the sleeves run on to y 1500 (beyond the frame edge at every phone size): a hand never floats */
  const handsSvg = (skin, sleeve) => `<svg class="hands" width="720" height="2060" viewBox="-360 -560 720 2060" aria-hidden="true">
      <path d="M-325 1500 L-228 330 Q-224 280 -184 286 L-150 300 L-245 1500Z" fill="${sleeve}"/><path d="M325 1500 L228 330 Q224 280 184 286 L150 300 L245 1500Z" fill="${sleeve}"/>
      <path d="M-236 330 Q-252 170 -214 120 Q-196 100 -188 132 L-182 360 Q-206 380 -236 330Z" fill="${skin}"/><path d="M236 330 Q252 170 214 120 Q196 100 188 132 L182 360 Q206 380 236 330Z" fill="${skin}"/>
      <path d="M-214 260 Q-170 224 -150 196 Q-136 182 -126 196 Q-134 232 -184 292Z" fill="${skin}"/><path d="M214 260 Q170 224 150 196 Q136 182 126 196 Q134 232 184 292Z" fill="${skin}"/>
      <path d="M-196 170 Q-214 200 -206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M196 170 Q214 200 206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  gsap.set(["#rigA"], { autoAlpha: 0 });
  const SK = P2.SKIN;

  /* ================= 1. the world: a touch softer + darker while a phone is held up ================= */
  {
    const win = (a, b, t, e = 0.2) => smooth(a - e, a + 0.05, t) * (1 - smooth(b - 0.05, b + e, t));
    const PH = [[c.phIn + 0.05, c.phOut]];
    const filterAt = (t) => {
      const soft = Math.max(...PH.map(([a, b]) => win(a, b, t, a < 0 ? 0.01 : 0.2)));
      const end = smooth(c.endCard - 0.1, c.endCard + 0.2, t);
      const br = lerp(1, 0.94, soft) * lerp(1, 0.86, end), bl = 4 * soft;
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)`, scale: +(1 + 0.05 * soft).toFixed(4) };
    };
    const nF = Math.ceil(TOTAL * FPS);
    let last = "";
    for (let i = 0; i <= nF; i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
  }

  /* ================= A. the real Chairo client app (lib/screens.js): Vanja books tomorrow at 10:00 ================= */
  Screens.injectCss();
  function bookingFlow(o) {
    const { P, B, rig, ph, hands } = o;
    const id = (s) => `#${P}${s}`;
    const saved = window.CHAIRO.booking; window.CHAIRO.booking = B;
    let html = Screens.flow() + Screens.done();
    window.CHAIRO.booking = saved;
    if (P) html = html.replace(/id="([^"]+)"/g, `id="${P}$1"`);
    ph.content.innerHTML = `<div class="lay" style="visibility:visible">${html}</div>`;
    $(rig).insertAdjacentHTML("beforeend", hands);
    const G = Screens.GEO;
    const tapA = mkTap(touchOf(ph)), touchD = touchOf(ph);
    gsap.set(touchD, { opacity: 0 });
    const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, ...IR }, t);
    const driver = (keys) => { const ks = keys.map(([t, v, e]) => [t, v, e ? gsap.parseEase(e) : (q) => q]);
      return (t) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const q = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](q)); } return ks[ks.length - 1][1]; }; };
    function drag(t, dur, x0, y0, x1, y1) {
      tl.set(touchD, { x: x0, y: y0 }, t - 0.16);
      tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", ...IR }, t - 0.16);
      tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
      tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out", ...IR }, t + dur);
    }
    const btn = (t) => { tapA({ x: 195, y: 785 }, t); tl.fromTo(id("cta"), { scale: 1 }, { scale: 0.965, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, t - 0.04); };
    gsap.set(id("bc0"), { transformPerspective: 700, borderRadius: 30, zIndex: 10 }); gsap.set(id("bi0"), { opacity: 1 }); gsap.set(id("bd0"), { width: 18, opacity: 1 });
    const OUT = 0.14, IN = 0.24;
    function stepChange(t, fromSel, toSel, n) {
      const S2 = t + OUT;
      tl.fromTo(id("stepview"), { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
      flip(id(fromSel), "visibility", "inherit", "hidden", S2);
      flip(id(toSel), "visibility", "hidden", "inherit", S2);
      flip(id(`cnt${n - 1}`), "opacity", 0.55, 0, S2);
      flip(id(`cnt${n}`), "opacity", 0, 0.55, S2);
      tl.fromTo(id(`bar${n}`), { backgroundColor: "rgba(255,255,255,.18)" }, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out", ...IR }, S2);
      tl.fromTo(id("stepview"), { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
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
    function poseDrum(d, n, pos, h) { for (let i = 0; i < n; i++) { const q = rowPose(i, pos, h); gsap.set(id(`${d}${i}`), q.row); gsap.set(id(`${d}${i}l`), q.label); } }
    function rollDrum(d, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(id(`${d}${i}`), t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(id(`${d}${i}l`), t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
    const t2a = titleEl(id("tl0"), [{ mark: B.title[0] }, B.title[1]], true), t2b = titleEl(id("tl1"), [{ mark: B.title[2] }, B.title[3]], true);
    const t3 = titleEl(id("tl2"), [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }], true);
    poseDrum("dw", B.days.length, 0, G.day.row);
    gsap.set(id("ta"), { autoAlpha: 0 }); gsap.set(id("tb"), { autoAlpha: 1 });
    poseDrum("tb", B.timesPick.length, 0, G.time.row);
    const t1 = titleEl(id("tl0"), ["Kod koga ćeš?"]);
    tl.fromTo(id("bc0"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", ...IR }, o.inT + 0.12);
    btn(o.tapB);
    const S2 = stepChange(o.tapB + 0.06, "b-barber", "b-service", 2);
    flip(t1, "visibility", "inherit", "hidden", S2);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    const sv = { at: o.svc, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
    const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    drag(sv.at, sv.duration, 200, 520, 200, 440);
    rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
    flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
    btn(o.tapS);
    const S3 = stepChange(o.tapS + 0.06, "b-service", "b-time", 3);
    flip(id("cta0"), "opacity", 1, 0, S3);
    flip(id("cta1"), "opacity", 0, 1, S3);
    rollDrum("dw", B.days.length, () => 0, S3, S3 + 0.05, G.day.row);
    const tv = { at: o.roll, duration: 0.2, settle: 0.24 }, tvEnd = tv.at + tv.duration;
    const tpos = driver([[S3, 0], [tv.at, 0], [tvEnd, B.timePick + 0.3, "power1.in"], [tvEnd + tv.settle, B.timePick, "power3.out"]]);
    drag(tv.at, tv.duration, 270, 480, 270, 400);
    rollDrum("tb", B.timesPick.length, tpos, S3, tvEnd + tv.settle, G.time.row);
    flip(t3, "visibility", "hidden", "inherit", tvEnd + tv.settle);
    $(id("fn0")).textContent = `${B.days[0].long} · ${B.timesPick[B.timePick]} – ${B.endTime}`;
    tl.fromTo(id("fn0"), { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, tvEnd + tv.settle);
    if (o.stripeT) { const hostEl = [...$(id("b-time")).children].find((d) => d.textContent.trim() === B.onlyFree);
      if (hostEl) { hostEl.id = `${P}pa-free`; stripe(`#${P}pa-free`, o.stripeT, 0.45, { w: 60, width: 354 }); } }
    btn(o.tapZ);
    tl.fromTo(id("flow"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, o.done);
    tl.fromTo(id("done"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, o.done);
    gsap.set([".rise", ".rise2", ".rise3", ".rise4"].map((q) => `${id("done")} ${q}`).join(","), { opacity: 0 });   // nothing flashes before it rises
    [[".rise", 0], [".rise2", 0.05], [".rise3", 0.1], [".rise4", 0.15]].forEach(([q, d]) => tl.fromTo(`${id("done")} ${q}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out", ...IR }, o.done + d));
    const tick = $(id("dn-tick")), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, o.done + 0.08);
  }
  const phA = IPhone.create($("#phA"), { id: "pa", time: Z.booking.statusTime, battery: 100, glare: false });
  bookingFlow({ P: "", B: Z.booking, rig: "#rigA", ph: phA, hands: "", inT: c.appIn, tapB: c.tapB, svc: c.svc, tapS: c.tapS, roll: c.roll, stripeT: 0, tapZ: c.tapZ, done: c.done });
  /* a zoom per tap: the phone stays centred on x 540 and only moves up / down + scales; it never rests after a tap */
  {
    const V = (py, sy, s) => frameAt(195, py, PX, sy, s);
    const whole = V(422, 985, 1.44), card = V(470, 900, 1.62), svcV = V(470, 930, 1.9), timeV = V(452, 900, 2.02), ctaV = V(640, 1010, 1.78), doneV = V(260, 820, 1.92);
    tl.set("#rigA", { x: whole.x, y: whole.y + 700, scale: whole.scale, rotation: -4, opacity: 1 }, c.phIn); show("#rigA", c.phIn);
    const go = (from, to, t, d, ease) => { tl.fromTo("#rigA", { x: from.x, y: from.y, scale: from.scale, rotation: from.rotation || 0 }, { x: to.x, y: to.y, scale: to.scale, rotation: 0, duration: d, ease: ease || "power2.inOut", ...IR }, t); };
    go({ x: svcV.x, y: svcV.y + 900, scale: svcV.scale, rotation: -4 }, svcV, c.phIn, 0.26, "power3.out");
        go(svcV, Object.assign({}, svcV, { scale: svcV.scale * 1.04 }), c.phIn + 0.26, c.tapS - c.phIn - 0.24, "sine.inOut");
    go(Object.assign({}, svcV, { scale: svcV.scale * 1.04 }), timeV, c.tapS + 0.04, 0.42);
    const zz = Math.min(c.tapZ - 0.34, c.tapS + 1.1), tv2 = Object.assign({}, timeV, { scale: timeV.scale * 1.05, y: timeV.y - 14 });
    go(timeV, tv2, c.tapS + 0.46, zz - c.tapS - 0.46, "sine.inOut");
    go(tv2, ctaV, zz, 0.3);
    go(ctaV, doneV, c.done, 0.3, "power3.out");
    const dv2 = Object.assign({}, doneV, { scale: doneV.scale * 1.03 });
    go(doneV, dv2, c.done + 0.3, c.phOut - c.done - 0.3, "none");
    tl.fromTo("#rigA", { x: dv2.x, rotation: 0 }, { x: dv2.x - 1150, rotation: -7, duration: 0.18, ease: "power2.in", ...IR }, c.phOut); hide("#rigA", c.phOut + 0.18);
  }

  /* ================= B. the messages: iPhone banners at the top of the picture; a new one pushes the older ones back ================= */
  {
    const BUBBLE = `<svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true"><path d="M32 12c-13.3 0-24 8.6-24 19.2 0 6.1 3.6 11.5 9.1 15-.4 2.6-1.8 5.2-4.3 7.2 4.4-.2 8.4-1.7 11.5-4.1 2.4.6 5 1 7.7 1 13.3 0 24-8.6 24-19.1S45.3 12 32 12z" fill="#fff"/></svg>`;
    const Y = 322, M = Z.msgs.map(([a, who, m, when, out], i) => ({ a: c[a], out: c[out], who, m, when, id: `#msg${i}` }));
    $("#bns").innerHTML = M.map((q, i) => `<div class="bn msg" id="msg${i}"><div class="ai">${BUBBLE}</div><div class="tx"><div class="h"><span>${esc(q.who)}</span><span>${esc(q.when)}</span></div><div class="m">${esc(q.m)}</div></div></div>`).join("");
    M.forEach((q, i) => {
      const o = q.out - 0.06, later = M.slice(i + 1).filter((z) => z.a < o);
      gsap.set(q.id, { x: 540, y: -130, scale: 1, autoAlpha: 0 }); show(q.id, q.a);
      tl.fromTo(q.id, { y: -130, scale: 0.9 }, { y: Y, scale: 1, duration: later.length ? 0.17 : 0.24, ease: "back.out(1.25)", ...IR }, q.a);
      let y = Y, s = 1;
      later.slice(0, 2).forEach((z) => { const y1 = y + 62, s1 = s - 0.06; tl.fromTo(q.id, { y, scale: s }, { y: y1, scale: s1, duration: 0.16, ease: "power2.out", ...IR }, z.a + 0.02); y = y1; s = s1; });
      if (later.length > 2) hide(q.id, later[2].a + 0.1);
      else { tl.fromTo(q.id, { y }, { y: -140, duration: 0.2, ease: "power2.in", ...IR }, o); hide(q.id, o + 0.21); }
    });
  }
  /* ================= C. a week later: the push; then the phone goes face down, then she picks it up ================= */
  {
    const P = Z.push;
    $("#bnP").innerHTML = `<div class="ai">${logoSvg(88, 79, 56)}</div><div class="tx"><div class="h"><span>${esc(P.app)}</span><span>${esc(P.when)}</span></div><div class="m">${esc(P.title)}</div><div class="s">${esc(P.body)}</div></div>`;
    gsap.set("#bnP", { x: 540, y: -140, scale: 0.9, autoAlpha: 0 }); show("#bnP", c.push);
    tl.fromTo("#bnP", { y: -140, scale: 0.9 }, { y: 326, scale: 1, duration: 0.28, ease: "back.out(1.3)", ...IR }, c.push);
    tl.fromTo("#bnP", { scale: 1 }, { scale: 1.02, duration: Math.max(0.1, c.hand - c.push - 0.3), ease: "none", ...IR }, c.push + 0.3);
    tl.fromTo("#bnP", { y: 326 }, { y: -150, duration: 0.2, ease: "power2.in", ...IR }, c.hand + 0.02); hide("#bnP", c.hand + 0.23);
    gsap.set("#stage", { transformPerspective: 2200, transformOrigin: "540px 1920px" });
    tl.fromTo("#stage", { rotationX: 0 }, { rotationX: -89, duration: 0.3, ease: "power2.in", ...IR }, c.flip - 0.14); hide("#stage", c.flip + 0.17);
    show("#stage", c.lift - 0.3); tl.fromTo("#stage", { rotationX: -80 }, { rotationX: 0, duration: 0.42, ease: "power3.out", ...IR }, c.lift - 0.3);
  }
  /* the rim goes while somebody else's phone is in the picture, and under the end card */
  tl.fromTo("#pf", { opacity: 1 }, { opacity: 0, duration: 0.12, ...IR }, c.phIn - 0.1); tl.fromTo("#pf", { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, c.week - 0.08);
  tl.fromTo("#pf", { opacity: 1 }, { opacity: 0, duration: 0.12, ...IR }, c.endCard - 0.1);

  /* ================= the END card: the scrim, the comment question, the barber pill (all at once with the brand) ================= */
  {
    const E = Z.endCta;   // v2: one big comment keyword + "besplatno" (no question, no link)
    $("#ec-q").textContent = E.word; $("#ec-s").textContent = ""; $("#ec-b").textContent = E.sub;
    /* v5: a15 cut: the card itself asks for the comment. „Napiši u komentare" over FRIZER, and under the pill a matte comment
       bubble (filled cream, ink dots + outline, the hard ink shadow of the hook tape) with a gold arrow pointing down at the comment area.
       All of it lands at once with the card; only the arrow bobs a little (alive, never hidden). */
    $("#ec-k").textContent = E.ask || "";
    const BUBD = "M38 116 A66 66 0 1 1 62 134 L16 146 Z";   // a round comment bubble, tail bottom-left (the apps' comment icon)
    $("#ec-i").innerHTML =
      `<svg width="184" height="170" viewBox="0 0 184 170" aria-hidden="true">` +
        `<path d="${BUBD}" transform="translate(9 9)" fill="#141414" stroke="#141414" stroke-width="10" stroke-linejoin="round"/>` +
        `<path d="${BUBD}" fill="#F2EFE6" stroke="#141414" stroke-width="10" stroke-linejoin="round"/>` +
        `<g fill="#141414"><circle cx="58" cy="78" r="10"/><circle cx="90" cy="78" r="10"/><circle cx="122" cy="78" r="10"/></g>` +
      `</svg>` +
      `<svg id="ec-arrow" width="92" height="104" viewBox="0 0 92 104" aria-hidden="true">` +
        `<g transform="translate(7 7)" fill="none" stroke="#141414" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M39 8V80M12 55L39 82L66 55"/></g>` +
        `<path d="M39 8V80M12 55L39 82L66 55" fill="none" stroke="#E7C266" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</svg>`;
    bake("#ec-arrow", c.endCard, TOTAL, (t) => ({ y: 9 * Math.sin((t - c.endCard) * 7.5) }), 30);
    tl.set("#endscrim", { opacity: 1 }, c.endCard);
    tl.set("#endcta", { opacity: 1 }, c.endCard);
    tl.fromTo("#endcta", { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(1.8)", ...IR }, c.endCard);
    // v2: only the chair mark (the app icon: assets/img/chairo-icon.svg) on a solid black circle, no wordmark
    $("#brand").innerHTML = `<svg viewBox="0 0 1024 1024" width="230" height="230" aria-hidden="true"><circle cx="512" cy="512" r="512" fill="#000"/><g transform="translate(512 512) scale(1.12) translate(-512 -512)" fill="none" stroke="#fff" stroke-width="58" stroke-linecap="round" stroke-linejoin="round">${ICON}</g></svg>`;
    tl.set("#brand", { opacity: 1 }, c.logoUp);
    // v5.2: the logo springs up out of the table hit into its place (0.2 s before the card lands, so it never crosses the text)
    tl.fromTo("#brand", { y: 620, scale: 0.35 }, { y: 0, scale: 1, duration: 0.42, ease: "back.out(1.7)", ...IR }, c.logoUp);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
