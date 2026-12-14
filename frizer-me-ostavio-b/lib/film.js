/* "Frizer me ostavio B": the DOM layer over the drawn world (lib/world2d.js), on ONE paused root timeline ("main"). kod-njenih's
   lib/film.js (the held phone + the real app flow, the push, the end card + the mark), with the story's screens from frizer-me-ostavio:
     A   Emir's phone (his hands): Leo's storiju · the DM thread on Seen · Kemo's text · the link → the real Chairo client app
     T   Tarik's hands: the storiju paused, the push into the corner sticker
     B   Leo's phone on the station: the lock screen, the push "Novi termin", big
     L   Leo's hands: the inbox, 412
   Every time is a named cue (timing.js). Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set. */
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
    const SK = P2.SKIN;

  /* ================= 1. the world: a touch softer + darker while a phone is held up ================= */
  {
    const win = (a, b, t, e = 0.2) => smooth(a - e, a + 0.05, t) * (1 - smooth(b - 0.05, b + e, t));
    const PH = [[c.povS, c.meni], [c.dm, c.faceN], [c.kemo, c.b1], [c.grab, c.face7], [c.povL, c.phOut], [c.turn, c.phLOut]];
    const filterAt = (t) => {
      const soft = Math.max(...PH.map(([a, b]) => win(a, b, t, a < 0 ? 0.01 : 0.2)));
      const end = smooth(c.endCard - 0.1, c.endCard + 0.2, t);
      const br = lerp(1, 0.94, soft) * lerp(1, 0.86, end), bl = 8 * soft;
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)`, scale: +(1 + 0.05 * soft).toFixed(4) };
    };
    const nF = Math.ceil(TOTAL * FPS);
    let last = "";
    for (let i = 0; i <= nF; i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
  }

  /* ================= A. the real Chairo client app (lib/screens.js): Emir books Leo, Fade, sutra 08:30 ================= */
  Screens.injectCss();
  function bookingFlow(o) {
    const { P, B, rig, ph, hands } = o;
    const id = (s) => `#${P}${s}`;
    const saved = window.CHAIRO.booking; window.CHAIRO.booking = B;
    let html = Screens.flow() + Screens.done();
    window.CHAIRO.booking = saved;
    if (P) html = html.replace(/id="([^"]+)"/g, `id="${P}$1"`);
    ph.content.innerHTML = `<div class="lay" id="${P}L-book" style="visibility:hidden">${html}</div>`;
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
    /* v2 (Round 1b): the next step is never a dimmed whole screen: the old step leaves fast (0.1 s), then the new one comes in
       element by element (the title first, then each block, 0 → 100 in 0.14 s, 0.035 s apart), each at full brightness once in */
    function stepChange(t, fromSel, toSel, n) {
      const OUT2 = 0.1, S2 = t + OUT2;
      tl.fromTo(id("stepview"), { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT2, ease: "power3.in", ...IR }, t);
      flip(id(fromSel), "visibility", "inherit", "hidden", S2);
      flip(id(toSel), "visibility", "hidden", "inherit", S2);
      flip(id(`cnt${n - 1}`), "opacity", 0.55, 0, S2);
      flip(id(`cnt${n}`), "opacity", 0, 0.55, S2);
      tl.fromTo(id(`bar${n}`), { backgroundColor: "rgba(255,255,255,.18)" }, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out", ...IR }, S2);
      tl.fromTo(id("stepview"), { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0, ...IR }, S2);
      const kids = [$(id("title")), ...[...$(id(toSel)).children].filter((k) => k.id !== `${P}ta`)];
      tl.fromTo(kids, { opacity: 1, y: 0 }, { opacity: 0, y: 12, duration: 0, ...IR }, S2);   // all hidden at once, then each comes in
      kids.forEach((k, i) => tl.fromTo(k, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out", ...IR }, S2 + i * 0.035));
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
  /* ================= the screens (frizer-me-ostavio v1, the same copy) ================= */
  const LK = World2D.LOOK;
  const CHEV_L = '<path d="m15 18-6-6 6-6"/>', MIC = '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/>';
  const LINK = '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>';
  const PAUSE = '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>';
  const ab = (x, y, w, h, cls, html, st = "", idd = "") => `<div class="ab ${cls}"${idd ? ` id="${idd}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
  const fig = (idd, L, x, y, s) => `<g transform="translate(${x - 80 * s} ${y - 432 * s}) scale(${s})"><g class="pp2" id="${idd}">${P2.svg(idd, L)}</g></g>`;
  const wallBg = (col, dia) => `<rect width="390" height="844" fill="${col}"/>` + Array.from({ length: 70 }, (_, i) => `<path d="M${(i % 7) * 64 + ((Math.floor(i / 7)) % 2) * 32} ${Math.floor(i / 7) * 70 + 20} l9 9 l-9 9 l-9 -9Z" fill="${dia}"/>`).join("");
  const capeP = (x, y) => `<path d="M${x - 60} ${y} Q${x} ${y + 20} ${x + 60} ${y} L${x + 110} ${y + 200} Q${x} ${y + 222} ${x - 110} ${y + 200}Z" fill="#F7F7F3"/>`;
  /* Leo's storiju: Leo cracking up with the client in his chair; the corner sticker + the link sticker */
  const STK = { x: 196, y: 604, w: 178 }, ZO = { x: STK.x + STK.w / 2, y: STK.y + 50 };
  const storyHTML = (P) => `<div class="sv">
      <div id="${P}stz" style="position:absolute;inset:0;transform-origin:${ZO.x}px ${ZO.y}px">
        <svg width="390" height="844" viewBox="0 0 390 844">${wallBg("#F3EFE0", "#E2E6D8")}<rect x="0" y="560" width="390" height="284" fill="#C4955F"/><rect x="190" y="150" width="190" height="300" rx="90" fill="#D9B45E"/><rect x="204" y="164" width="162" height="280" rx="80" fill="#CFE3EA"/>
          <rect x="200" y="430" width="180" height="190" rx="40" fill="#B8333B"/>${fig(`${P}sc`, { shirt: "#7A2E35", hair: "curly", hairC: "#4a3020", skin: P2.SKIN.a, pants: "#2B3A55", belt: false }, 290, 700, 1.05)}${capeP(290, 446)}
          ${fig(`${P}sl`, Object.assign({}, LK.leo, { clipper: "L" }), 118, 770, 1.2)}</svg>
        <div class="stk" id="${P}stk" style="left:${STK.x}px;top:${STK.y}px;width:${STK.w}px"><div class="tx">${esc(Z.story.sticker[0])}<small>${esc(Z.story.sticker[1])}</small></div><div class="lks" id="${P}lkS">${ico(LINK, 14, "#2F5FD0", 2.6)}${esc(Z.story.link)}</div></div>
      </div>
      <div style="position:absolute;left:0;right:0;top:0;height:120px;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0))">
        ${Array.from({ length: Z.story.count }, (_, i) => `<div class="pb" style="left:${10 + i * 62.5}px;width:58px"><i ${i === 5 ? `id="${P}pbN"` : ""} style="transform:scaleX(${i < 5 ? 1 : 0.4})"></i></div>`).join("")}
        <div class="sh"><div class="av" style="width:34px;height:34px;background:#1E6B47">L</div>${esc(Z.story.handle)} <span>${esc(Z.story.ago)}</span></div>
      </div>
      <div id="${P}pause" style="position:absolute;inset:0;opacity:0;background:rgba(0,0,0,.14)"><div style="position:absolute;left:163px;top:380px;width:64px;height:64px;border-radius:50%;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center">${ico(PAUSE, 30, "#fff", 0).replace('fill="none"', 'fill="#fff"')}</div></div>
    </div>`;
  /* the laugh inside the storiju (every frame, from the world clock) */
  const laughPose = (P, t) => { const g1 = document.getElementById(`${P}sl`), g2 = document.getElementById(`${P}sc`); if (!g1 || !g2) return;
    const hit = Math.abs(Math.sin(t * 9));
    P2.pose(g1, { mood: "happy", bob: 5 * hit, head: -6 + 5 * Math.sin(t * 9), lean: -3 * hit });
    P2.pose(g2, { mood: "happy", sit: 60, bob: 4 * Math.abs(Math.sin(t * 9 + 1)), head: 6 + 4 * Math.sin(t * 9 + 1) });
    g1.style.visibility = "inherit"; g2.style.visibility = "inherit"; };   /* P2.pose sets "visible", which would show through a hidden layer */
  /* the DM thread with Leo: 9 messages over three weeks (history), "Seen" under the last */
  function dmHTML() {
    const D = Z.dm, days = ["Pon, 23. nov", "Čet, 3. dec", "Pon, 7. dec"], groups = [[0, 1, 2, 3], [4, 5], [6, 7, 8]];
    let y = 140, h = "";
    groups.forEach((g, gi) => { h += `<div class="dv" style="top:${y}px">${days[gi]}</div>`; y += 34;
      g.forEach((i) => { const two = D.msgs[i].length > 26; h += `<div class="bb me" style="top:${y}px">${esc(D.msgs[i])}</div>`; y += (two ? 60 : 39) + 6; }); y += 14; });
    h += `<div class="ab" id="dmSeen" style="right:18px;top:${y - 14}px;font-size:13px;font-weight:600;color:rgba(245,245,247,.6)">${esc(D.seen)}</div>`;
    return { len: y + 10, html: `<div class="ms"><div id="dmList" style="position:absolute;left:0;right:0;top:0;height:${y + 10}px">${h}</div>
      <div class="hd">${ab(14, 66, 26, 30, "", ico(CHEV_L, 26, "#F5F5F7", 2.4))}<div class="av" style="position:absolute;left:44px;top:62px;width:40px;height:40px;background:#1E6B47;font-size:17px">L</div><div class="nm">${esc(D.name)}</div><div class="sb">${esc(D.handle)}</div></div>
      <div class="ft"><div class="in">Poruka…</div>${ab(342, 20, 26, 26, "", ico(MIC, 24, "#F5F5F7", 2))}</div></div>` };
  }
  const kemoHTML = `<div class="ms">
      <div class="dv" style="top:150px">Sub, 12. dec</div>
      <div class="bb th" style="top:184px">Jesi gledo novi beat?</div><div class="bb me" style="top:229px">Brutalno brate</div>
      <div class="dv" style="top:300px">Danas</div>
      <div class="bb th" id="kmNew" style="top:334px;font-weight:600;font-size:18px">${esc(Z.kemo.text)}</div>
      <div class="hd">${ab(14, 66, 26, 30, "", ico(CHEV_L, 26, "#F5F5F7", 2.4))}<div class="av" style="position:absolute;left:44px;top:62px;width:40px;height:40px;background:#5A4A8A;font-size:17px">K</div><div class="nm">${esc(Z.kemo.name)}</div><div class="sb">aktivan sada</div></div>
      <div class="ft"><div class="in">Poruka…</div>${ab(342, 20, 26, 26, "", ico(MIC, 24, "#F5F5F7", 2))}</div></div>`;
  /* Leo's inbox: 412 unread */
  const IB = Z.inbox, COLS = ["#B8333B", "#2E7A78", "#5A4A8A", "#C77F2A", "#3F6FB0", "#4E9E54", "#34466E"];
  const inboxHTML = `<div class="ms"><div class="hd" style="height:150px"><div class="ab" style="left:18px;top:70px;font-size:30px;font-weight:800;letter-spacing:-.5px">${esc(IB.title)}</div>
      <div class="ab" id="ibBadge" style="left:150px;top:68px;height:40px;padding:0 14px;border-radius:20px;background:#F0433A;color:#fff;font:800 26px/40px Inter,sans-serif;transform-origin:50% 50%"><span id="ibN0">${esc(IB.unread)}</span><span id="ibN1" style="position:absolute;left:14px;visibility:hidden">${+IB.unread + 1}</span></div>
      <div class="ab" style="left:18px;top:116px;font-size:14px;color:rgba(245,245,247,.55)">Nepročitane poruke</div></div>
      ${IB.rows.map(([n, m], i) => `<div class="row2" style="top:${160 + i * 78}px"><div class="av" style="background:${COLS[i]}">${n[0]}</div><div class="n">${esc(n)}</div><div class="p new">${esc(m)}</div><div class="tm">${i < 6 ? "08:" + String(29 - i * 3).padStart(2, "0") : "7.12."}</div><div class="dot"></div></div>`).join("")}</div>`;

  /* ================= the held phones: rig A = Emir's hands, rig T = Tarik's, rig L = Leo's, rig B = the station phone ================= */
  const STATUS = (ph, times) => { const tm = ph.status.querySelector(".tm"); tm.innerHTML = times.map((s, i) => `<span class="stt" style="position:absolute;left:0;right:0;${i ? "visibility:hidden" : ""}">${s}</span>`).join(""); return [...tm.querySelectorAll(".stt")]; };
  const swapT = (spans, i, t) => { spans.forEach((s, k) => { if (k === i - 1) flip(s, "visibility", "inherit", "hidden", t); if (k === i) flip(s, "visibility", "hidden", "inherit", t); }); };
  const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, ...IR }, t);
  const layer = (ph, idd, html, vis) => { ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="${idd}" style="visibility:${vis ? "visible" : "hidden"}">${html}</div>`); };
  const showL = (idd, t) => flip(`#${idd}`, "visibility", "hidden", "inherit", t), hideL = (idd, t) => flip(`#${idd}`, "visibility", "inherit", "hidden", t);
  /* the rig moves: in from below, held (a slow drift), out down; one camera per rig */
  const RS = {};
  function rigIn(rig, st, t, from) { const f = from || { x: st.x, y: st.y + 620, scale: st.scale, rotation: -5 };
    tl.set(rig, { x: f.x, y: f.y, scale: f.scale, rotation: f.rotation || 0, opacity: 1 }, t); show(rig, t);
    tl.fromTo(rig, { x: f.x, y: f.y, rotation: f.rotation || 0, scale: f.scale }, { x: st.x, y: st.y, rotation: 0, scale: st.scale, duration: 0.3, ease: "power3.out", ...IR }, t); RS[rig] = st; }
  function rigTo(rig, st, t, d = 0.34, ease = "power2.inOut") { const s = RS[rig]; tl.fromTo(rig, { x: s.x, y: s.y, scale: s.scale }, { x: st.x, y: st.y, scale: st.scale, duration: d, ease, ...IR }, t); RS[rig] = st; }
  function rigOut(rig, t, d = 0.2) { const s = RS[rig]; tl.fromTo(rig, { y: s.y, rotation: 0 }, { y: s.y + 900, rotation: 6, duration: d, ease: "power2.in", ...IR }, t); hide(rig, t + d); }
  const SKIN = P2.SKIN;
  const driftR = (rig, t0, t1, k = 1.015) => { const s = RS[rig]; if (t1 - t0 < 0.25) return; const to = { x: s.x, y: s.y - 6, scale: s.scale * k }; tl.fromTo(rig, { x: s.x, y: s.y, scale: s.scale }, Object.assign({}, to, { duration: t1 - t0, ease: "sine.inOut", ...IR }), t0); RS[rig] = to; };
  gsap.set(["#rigA", "#rigB", "#rigT", "#rigL"], { autoAlpha: 0 });

  /* ---- rig A: Emir's phone ---- */
  const phA = IPhone.create($("#phA"), { id: "pa", time: Z.status.night, battery: 34, glare: false });
  const stA = STATUS(phA, [Z.status.night, Z.status.tonight, Z.status.book]);
  bookingFlow({ P: "", B: Z.booking, rig: "#rigA", ph: phA, hands: handsSvg(SKIN.b, "#34466E"), inT: c.appIn, tapB: c.tapB, svc: c.svc, tapS: c.tapS, roll: c.roll, stripeT: c.stripeT, tapZ: c.tapZ, done: c.done });
  layer(phA, "A-story", storyHTML("a"), true);
  const DM = dmHTML(); layer(phA, "A-dm", DM.html, false);
  layer(phA, "A-kemo", kemoHTML, false);
  (window.__frameHooks = window.__frameHooks || []).push((t) => { laughPose("a", t); laughPose("t", t); });
  const tapA2 = mkTap(touchOf(phA));
  {
    const HOLD = F(1.25, 1080), READ = F(1.42, 1040);
    /* 1. the storiju (02:47): in on "storiju", a punch-in on Leo laughing, out on "meni" */
    rigIn("#rigA", HOLD, c.povS);
    tl.fromTo("#astz", { scale: 1 }, { scale: 1.32, duration: 0.5, ease: "power2.out", ...IR }, c.laugh);
    tl.set("#astz", { transformOrigin: "120px 330px" }, 0);
    rigTo("#rigA", READ, c.laugh, 0.5, "power2.out");
    rigOut("#rigA", c.meni);
    /* 2. the DM thread: it scrolls up through the three weeks, "Seen" lands on "pročito" */
    hideL("A-story", c.dm - 0.02); showL("A-dm", c.dm - 0.02); tl.set("#astz", { scale: 1 }, c.dm - 0.02);
    rigIn("#rigA", HOLD, c.dm);
    gsap.set("#dmList", { y: 0 });
    move("#dmList", { y: 0 }, { y: 752 - DM.len }, c.dmA, c.dmB - c.dmA + 0.1, "power2.inOut");
    rigTo("#rigA", F(1.4, 980), c.dmA + 0.2, c.dmB - c.dmA, "sine.inOut");
    /* Round 4 (owner: "hands cover most of the messages and is not readable"): for the DM thread the same hands grip the phone
       lower, at its bottom corners: the thumbs rest on the input bar, every bubble + "Seen" stays clear. Set while the rig is
       hidden (before rigIn at c.dm, back after rigOut has hidden it) */
    tl.fromTo("#rigA .hands", { y: 0 }, { y: 180, duration: 0, ...IR }, c.dm - 0.02);
    tl.fromTo("#rigA .hands", { y: 180 }, { y: 0, duration: 0, ...IR }, c.faceN + 0.22);
    tl.fromTo("#dmSeen", { scale: 1 }, { scale: 1.6, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, c.seen);
    stripe("#dmSeen", c.seen, 0.4, { w: 40, width: 40 });
    rigOut("#rigA", c.faceN);
    /* 3. tonight 21:41: Kemo's message lands */
    hideL("A-dm", c.kemo - 0.02); showL("A-kemo", c.kemo - 0.02); swapT(stA, 1, c.kemo - 0.02);
    gsap.set("#kmNew", { opacity: 0 });
    rigIn("#rigA", HOLD, c.kemo);
    tl.fromTo("#kmNew", { opacity: 0, y: 14, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.26, ease: "back.out(2)", ...IR }, c.kemoMsg);
    rigTo("#rigA", frameAt(195, 360, PX, 960, 1.9), c.kemoMsg + 0.1, 0.5, "power2.out");
    driftR("#rigA", c.kemoMsg + 0.6, c.b1);
    rigOut("#rigA", c.b1 - 0.02, 0.16);
    /* 4. the link: Emir has the phone back, taps the link sticker; the app opens (the booking, kod-njenih d7) */
    hideL("A-kemo", c.povL - 0.02); showL("A-story", c.povL - 0.02); swapT(stA, 2, c.povL - 0.02);
    /* Round 3 (owner: "the phone is so zoomed in you cant see the label and link"): no zoom inside the storiju any more (the 1.5×
       around 120,330 pushed the sticker off the screen's right/bottom edge); the sticker sits a bit higher in this view (clear of
       his right thumb), and the whole phone comes in bigger instead, so both stickers read whole */
    const SKD = { x: -40, y: -150 };
    tl.fromTo("#astk", { x: 0, y: 0 }, { x: SKD.x, y: SKD.y, duration: 0, ...IR }, c.povL - 0.02);
    rigIn("#rigA", frameAt(195, 470, PX, 960, 1.7), c.povL);
    const lk = { x: STK.x + STK.w / 2 + SKD.x, y: STK.y + 72 + SKD.y };
    tapA2(lk, c.tapLink);
    tl.fromTo("#alkS", { scale: 1 }, { scale: 0.92, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, c.tapLink - 0.03);
    showL("L-book", c.phIn - 0.01);
    tl.fromTo("#L-book", { y: 844 }, { y: 0, duration: 0.26, ease: "power3.out", ...IR }, c.phIn - 0.01);
    hideL("A-story", c.phIn + 0.27);
    /* a zoom per tap (kod-njenih): the phone stays centred on x 540 and only moves up / down + scales; it never rests after a tap */
    const V = (py, sy, s) => frameAt(195, py, PX, sy, s);
    const card = V(470, 960, 1.5), svcV = V(470, 960, 1.66), timeV = V(452, 930, 1.86), ctaV = V(640, 1040, 1.66), doneV = V(260, 860, 1.78);
    rigTo("#rigA", card, c.phIn, c.tapB - c.phIn - 0.04, "sine.inOut");
    rigTo("#rigA", svcV, c.tapB + 0.06, 0.32);
    rigTo("#rigA", timeV, c.tapS + 0.04, 0.38);
    rigTo("#rigA", ctaV, Math.max(c.tapS + 0.44, c.tapZ - 0.3), 0.26);
    rigTo("#rigA", doneV, c.done, 0.3, "power3.out");
    driftR("#rigA", c.done + 0.3, c.phOut, 1.03);
    tl.fromTo("#rigA", { rotation: 0 }, { x: RS["#rigA"].x - 1150, rotation: -7, duration: 0.18, ease: "power2.in", ...IR }, c.phOut); hide("#rigA", c.phOut + 0.18);
  }

  /* ---- rig T: Tarik grabs the phone: the storiju paused, the push into the corner sticker on "čitaj" ---- */
  {
    const phT = IPhone.create($("#phT"), { id: "pt", time: Z.status.tonight, battery: 34, glare: false });
    layer(phT, "T-story", storyHTML("t"), true);
    $("#rigT").insertAdjacentHTML("beforeend", handsSvg(SKIN.c, "#56683E"));
    const H = F(1.22, 1130);
    rigIn("#rigT", H, c.grab, { x: H.x + 700, y: H.y + 80, scale: H.scale, rotation: 14 });
    tl.set("#tpause", { opacity: 1 }, c.grab);
    tl.fromTo("#tstz", { scale: 1, x: 0, y: 0 }, { scale: 2.3, x: 195 - ZO.x, y: 380 - ZO.y, duration: 0.4, ease: "power3.out", ...IR }, c.zoom);
    tl.to("#tpause", { opacity: 0, duration: 0.15 }, c.zoom);
    rigTo("#rigT", F(1.36, 1100), c.zoom, 0.4, "power3.out");
    stripe("#tlkS", c.zoom + 0.42, 0.45, { w: 40, width: 130 });
    rigOut("#rigT", c.face7);
  }

  /* ---- rig B: Leo's phone on the station counter, 21:47: the push ---- */
  {
    const phB = IPhone.create($("#phB"), { id: "pb", time: "", battery: 100, glare: false });
    phB.content.innerHTML = `<div class="lay" style="visibility:visible">${Screens.lock()}</div>`;
    phB.content.querySelector(".wp").style.background = "#1F6460";
    const r0 = frameAt(195, 422, PX, 1330, 1.1), r1 = Object.assign({}, r0, { scale: 1.16, y: r0.y - 10 });
    tl.set("#rigB", { x: r0.x + 1000, y: r0.y, scale: r0.scale, rotation: 0, opacity: 1 }, c.shop - 0.04); show("#rigB", c.shop - 0.04);
    tl.fromTo("#rigB", { x: r0.x + 1000 }, { x: r0.x, duration: 0.2, ease: "power3.out", ...IR }, c.shop - 0.04);
    tl.fromTo("#rigB", { y: r0.y, scale: r0.scale }, { y: r1.y, scale: r1.scale, duration: c.leo - c.push, ease: "sine.out", ...IR }, c.push);
    bake("#rigB", c.push, c.push + 0.3, (t) => ({ rotation: 1.4 * Math.sin((t - c.push) * 70) * (1 - (t - c.push) / 0.3) }), 30);
    tl.fromTo("#rigB", { rotation: 0 }, { y: r1.y + 1200, duration: 0.24, ease: "power2.in", ...IR }, c.leo); hide("#rigB", c.leo + 0.24);
    const P = Z.push;
    $("#bnP").innerHTML = `<div class="ai">${logoSvg(88, 79, 56)}</div><div class="tx"><div class="h"><span>${esc(P.app)}</span><span>${esc(P.when)}</span></div><div class="m">${esc(P.title)}</div><div class="s">${esc(P.body)}</div></div>`;
    gsap.set("#bnP", { x: 540, y: 1180, scale: 0.4, autoAlpha: 0 });
    show("#bnP", c.push);
    tl.fromTo("#bnP", { y: 980, scale: 0.42 }, { y: 640, scale: 1, duration: 0.3, ease: "back.out(1.5)", ...IR }, c.push);
    tl.fromTo("#bnP", { y: 640, scale: 1 }, { y: 634, scale: 1.02, duration: Math.max(0.1, c.leo - c.push - 0.3), ease: "none", ...IR }, c.push + 0.3);
    tl.fromTo("#bnP", { y: 634 }, { y: -260, duration: 0.22, ease: "power2.in", ...IR }, c.leo); hide("#bnP", c.leo + 0.22);
  }

  /* ---- rig L: Leo turns his phone to Emir: the inbox, push into "412" on "četiristo" ---- */
  {
    const phL = IPhone.create($("#phL"), { id: "pl", time: "08:31", battery: 81, glare: false });
    layer(phL, "L-inbox", inboxHTML, true);
    $("#rigL").insertAdjacentHTML("beforeend", handsSvg(SKIN.b, "#F4F4F0"));
    const H = F(1.24, 1110);
    rigIn("#rigL", H, c.turn, { x: H.x - 600, y: H.y + 200, scale: H.scale * 0.9, rotation: -16 });
    /* v2 (Round 1b): the push stops with the WHOLE phone in frame (outer 412×866 × 1.6 = 659×1386: y ≈ 440–1826, clear of the
       "up" bubble at 230–408), centred on x 540; a gentle drift only (1.012) so the bottom never reaches the frame edge */
    const BZ = frameAt(195, 422, PX, 1133, 1.6);
    rigTo("#rigL", BZ, c.badge - 0.02, 0.3, "power3.out");
    tl.fromTo("#ibBadge", { scale: 1 }, { scale: 1.35, duration: 0.14, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, c.badge + 0.22);
    driftR("#rigL", c.badge + 0.5, c.phLOut, 1.012);
    /* one more lands while he says it: 412 → 413 */
    flip("#ibN0", "visibility", "inherit", "hidden", c.plus1); flip("#ibN1", "visibility", "hidden", "inherit", c.plus1);
    tl.fromTo("#ibBadge", { scale: 1 }, { scale: 1.3, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, c.plus1);
    rigOut("#rigL", c.phLOut - 0.06, 0.18);
  }

  /* ================= the END (Round 3): frizer-me-ostavio v1's glass quick CTA over the still-playing set (all at once; no logo,
     no counter), spoken by Emir (e11). Replaces the silent FRIZER card. ================= */
  {
    const E = Z.endCta;
    $("#eq0").textContent = "Pošalji ovo"; $("#eq1").textContent = "svom frizeru.";
    $("#eq2").textContent = "Koliko te dugo frizer"; $("#eq3").textContent = "držao na seen?";
    $("#eq4").textContent = `${E.ask} ↓`; $("#eq5").textContent = E.barber;
    if (`${$("#eq0").textContent} ${$("#eq1").textContent}` !== E.lines[0] || `${$("#eq2").textContent} ${$("#eq3").textContent}` !== E.lines[1]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.3);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
