/* "Aukcija" v6 (a separate film re-cut from v5): no chat hook (frame 0 is the hall at full volume, the headline on top); the app
   booking is cross-cut with Kenan's "Pita jednom… pita dvaput…" (Zakazano on "dvaput"); the lock screen shows only Haris's push;
   the stack is replaced by the micro-gag banners (#gagp). v2 header:
   "Aukcija" v2 (v1 in src-v1/): the DOM layer over the drawn world (lib/auk2d.js), on ONE paused root timeline ("main"). Every time is a named
   cue (timing.js). The phones are HELD in the scene (hands around them, the world softly blurred behind), at x 540:
     C  Haris's phone at frame 0: Lejla "Subota u šest? 😊" → Kenan's chat: "Brate, imaš šta za subotu?" typed, sent, "kuca…"
     A  Haris's phone in the last row: the real Chairo client app: Kenan → Muško šišanje → Subota 19. → 17:00 → Zakazano
     L  Kenan's lock screen: Haris's "Novi termin"; later five more stack on top of it
   Around them: the hook headline (frame 0, all at once, gone on the smash); the end card + the brand (all at once).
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
  gsap.set(["#rigA", "#rigL", "#rigC"], { autoAlpha: 0 });
  const SK = P2.SKIN;

  /* ================= 1. the world: a touch softer + darker while a phone is held up ================= */
  {
    const win = (a, b, t, e = 0.2) => smooth(a - e, a + 0.05, t) * (1 - smooth(b - 0.05, b + e, t));
    /* v6: [a, b, edge]: the phone rises softly at phIn, the cross-cut windows are HARD cuts (Kenan's insert is sharp) */
    const PH = [[c.phIn + 0.1, c.kIns, 0.2, 0.01], [c.back2, c.buzzCut, 0.01, 0.01], [c.lockIn, c.lockOut, 0.2, 0.2]];
    const rise = (a, e, t) => (e < 0.05 ? (t >= a ? 1 : 0) : smooth(a - e, a + 0.05, t));
    const fall = (b, e, t) => (e < 0.05 ? (t < b ? 1 : 0) : 1 - smooth(b - 0.05, b + e, t));
    const filterAt = (t) => {
      const soft = Math.max(...PH.map(([a, b, ea, eb]) => rise(a, ea, t) * fall(b, eb, t)));
      const end = smooth(c.endCard - 0.1, c.endCard + 0.2, t);
      const br = lerp(1, 0.86, soft) * lerp(1, 0.86, end), bl = 1.8 * soft;
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)` };
    };
    const nF = Math.ceil(TOTAL * FPS);
    let last = "";
    for (let i = 0; i <= nF; i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
  }

  /* v6: the phone-chat hook (rigC) is CUT: frame 0 is the auction hall at full volume */
  gsap.set("#rigC", { display: "none" });

  /* ================= A. the real Chairo client app (lib/screens.js): Haris books 17:00 ================= */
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
    [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([q, d]) => tl.fromTo(`${id("done")} ${q}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, o.done + d));
    const tick = $(id("dn-tick")), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, o.done + 0.24);
  }
  const phA = IPhone.create($("#phA"), { id: "pa", time: Z.booking.statusTime, battery: 100, glare: false });
  bookingFlow({ P: "", B: Z.booking, rig: "#rigA", ph: phA, hands: handsSvg(SK.a, "#5B7BC0"), inT: c.appIn, tapB: c.tapB, svc: c.svc, tapS: c.tapS, roll: c.roll, stripeT: null, tapZ: c.tapZ, done: c.done });
  phoneIn("#rigA", F(1.14, 1030), c.phIn);   // v2: smaller, so the button row clears the bottom UI zone
  /* v6 THE RACE: hard cut away to Kenan ("Pita jednom…") and back (the app keeps running underneath, so its steps continue
     where they were); the phone is cut off on the buzz cut */
  drift("#rigA", c.phIn + 0.4, c.buzzCut, 1.03);
  tl.set("#rigA", { autoAlpha: 0 }, c.kIns);
  tl.set("#rigA", { autoAlpha: 1 }, c.back2);
  tl.set("#rigA", { autoAlpha: 0 }, c.buzzCut);

  /* ================= L. Kenan's lock screen: Haris's "Novi termin"; then five more stack on top ================= */
  const phL = IPhone.create($("#phL"), { id: "pl", carrier: "BH Mobile", battery: 100, glare: false });
  {
    const ic = (d) => ico(d, 22, "#fff", 2);
    const PN = Z.pushes, TOPY = 206, STEP = 80;
    const pn = (p, i) => `<div class="pn" id="pl-pn${i}" style="top:${TOPY}px"><div class="ic">${logoSvg(24, 22, 60)}</div><div class="b"><div class="h"><b>${esc(p.app)}</b><span>sada</span></div><div class="m">${esc(p.title)}</div><div class="s">${esc(p.body).replace(/^([^:]+:)/, "<b>$1</b>")}</div></div></div>`;
    phL.content.innerHTML = `<div class="lock"><div class="wall"></div><div class="ld">${esc(Z.lockDate)}</div><div class="lt"><span style="visibility:visible">${esc(Z.lockTime)}</span></div>
      ${PN.map(pn).join("")}
      <div class="sc l">${ic('<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12"/><path d="M12 12v.01"/>')}</div>
      <div class="sc r">${ic('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>')}</div></div>`;
    $("#rigL").insertAdjacentHTML("beforeend", handsSvg(SK.b, "#1E2226"));   // Kenan's black shirt sleeves
    const TS = [c.p0];   // v6: only Haris's push
    gsap.set(PN.map((_, i) => `#pl-pn${i}`), { opacity: 0 });
    TS.forEach((t, i) => {
      tl.fromTo(`#pl-pn${i}`, { opacity: 0, y: -14, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "back.out(1.7)", ...IR }, t);
      // every older banner slides one step down (the newest is on top)
      for (let j = 0; j < i; j++) tl.fromTo(`#pl-pn${j}`, { y: (i - 1 - j) * STEP }, { y: (i - j) * STEP, duration: 0.16, ease: "power2.out", ...IR }, t);
    });
    phoneIn("#rigL", F(1.36, 1090), c.lockIn);
    // v2: the camera flies into Haris's push: it fills the frame (the hero), the name in bold
    const HERO = frameAt(195, TOPY + 44, PX, 900, 1.9);   // the card stays left of the right UI column (x < 900)
    move("#rigL", { x: camState["#rigL"].x, y: camState["#rigL"].y, scale: camState["#rigL"].scale }, { x: HERO.x, y: HERO.y, scale: HERO.scale }, c.zoomP, 0.36, "power3.inOut");
    camState["#rigL"] = HERO; drift("#rigL", c.zoomP + 0.36, c.lockOut, 1.015);
    tl.fromTo("#pl-pn0", { boxShadow: "0 6px 20px rgba(0,0,0,.3), 0 0 0 0px rgba(231,194,102,0)" }, { boxShadow: "0 6px 20px rgba(0,0,0,.3), 0 0 0 3px rgba(231,194,102,1)", duration: 0.2, ...IR }, c.zoomP + 0.3);
    // the hero push: bigger type, the body may wrap (back to normal for the stack)
    tl.set("#pl-pn0 .h", { fontSize: 18 }, c.zoomP); tl.set("#pl-pn0 .m", { fontSize: 24 }, c.zoomP); tl.set("#pl-pn0 .s", { fontSize: 21, whiteSpace: "normal", opacity: 1 }, c.zoomP);
    tl.set("#pl-pn0 .h", { fontSize: 14 }, c.lockOut); tl.set("#pl-pn0 .m", { fontSize: 15 }, c.lockOut); tl.set("#pl-pn0 .s", { fontSize: 14, whiteSpace: "nowrap", opacity: 0.85 }, c.lockOut);
    hide("#rigL", c.lockOut);
    /* v6: no stack on the lock screen: the micro-gag banners (#gagp) carry the other bookings */
  }

  /* ================= the HOOK headline (frame 0 = the thumbnail): the red tape (2 lines) + the gold label, all at once ================= */
  {
    const H = Z.hookText;
    $("#hookA").innerHTML = `<span class="tw"><span class="tape">${esc(H[0])}<br>${esc(H[1])}</span></span><span class="lab">${esc(H[2])}</span>`;
    gsap.set("#hookA", { opacity: 1 }); hide("#hookA", c.hookOff);
    tl.fromTo("#hookA", { y: 0 }, { y: -10, duration: c.hookOff, ease: "none", ...IR }, 0);
    tl.fromTo("#hookA .lab", { scale: 1 }, { scale: 1.08, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.gavel0);   // v6: a kick on the frame-0 gavel
  }

  /* ================= v2: the FOCUS on Haris: the crowd around him dims + softens (matte, no glow) ================= */
  gsap.set("#focusDim", { opacity: 0 });
  tl.fromTo("#focusDim", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out", ...IR }, c.focus);
  tl.set("#focusDim", { opacity: 0 }, c.kIns); tl.set("#focusDim", { opacity: 1 }, c.back2);   // v6: off during the Kenan insert
  tl.set("#focusDim", { opacity: 0 }, c.buzzCut);

  /* (v6: no smash flash: there is no phone → hall smash any more) */

  /* ================= v6: the MICRO-GAG banners: each booking lands as Kenan's "Novi termin" banner (the lock-screen banner, big),
     newest on top, the older ones slide down; max 3 shown; all leave on the cut to Kenan alone ================= */
  {
    const G = Z.gagPushes, H = 150, GAP = 14, MAXV = 3;
    $("#gagp").innerHTML = G.map(([, body], i) => `<div class="gb" id="gb${i}"><div class="ic">${logoSvg(40, 36, 60)}</div><div class="b"><div class="h"><b>Chairo</b><span>sada</span></div><div class="m">Novi termin</div><div class="s">${esc(body).replace(/^([^:]+:)/, "<b>$1</b>")}</div></div></div>`).join("");
    gsap.set(".gb", { autoAlpha: 0 });
    G.forEach(([cue], i) => {
      const t = c[cue];
      tl.fromTo(`#gb${i}`, { autoAlpha: 0, y: -40, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.18, ease: "back.out(1.7)", ...IR }, t);
      for (let j = 0; j < i; j++) {
        const k = i - j;   // the slot this older banner moves to
        if (k >= MAXV) { if (k === MAXV) tl.to(`#gb${j}`, { autoAlpha: 0, duration: 0.08, ease: "power1.in" }, t); continue; }   // the oldest fades in place
        tl.fromTo(`#gb${j}`, { y: (k - 1) * (H + GAP) }, { y: k * (H + GAP), duration: 0.16, ease: "power2.out", ...IR }, t);
      }
    });
    tl.set(".gb", { autoAlpha: 0 }, c.pushOff);
  }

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
    tl.set("#brand", { opacity: 1 }, c.endCard);
    tl.fromTo("#brand", { scale: 0.86 }, { scale: 1, duration: 0.45, ease: "expo.out", ...IR }, c.endCard);
  }

  /* ================= POLISH: the handheld camera (small) ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 3 * e * Math.sin(t * 2.7), y: 3 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.15 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
