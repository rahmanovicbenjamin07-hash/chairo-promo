/* lib/film.js: "Jesi otvoren?", the DOM layer over the drawn world (lib/engine2d.js + episodes/jesi.js), on ONE paused root timeline
   ("main"). From dolazim-27 lib/film.js (the proven hand, the real client app flow, the glass outro):
     K   Kenan on his sofa (over the shoulder, his RIGHT hand): Profil → Moje radno vrijeme → Ned off ("Ne radi") → Sačuvaj raspored
     M   Mirza on his sofa (his LEFT hand, dolazim-27 Z.held.mun geometry): Brko Barber "Danas ne radi" → Kenan → Fade → Pon 28. 09:00 → Zakazano;
         then his whole frame moves into the top panel (Z.held.panel)
     A/T Adnan / Tarik in the panels: 09:30 / 10:00 → Zakazano
     B   Kenan on the bench next Sunday: the phone up for a beat: Raspored, Ponedjeljak 28. decembar (full morning)
   Every time is a named cue (timing.js). Seek-safe: no Math.random / Date.now / setTimeout. */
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
  const LS = (id) => T.lines[id].start;
  /* v2: the OWNER-APPROVED hand, copied as is from ne-dodje-b (518a687 lib/film.js hand(), poziv v11 geometry; rig units: phone screen
     x ±195, y ±422): back layer = sleeve + forearm from the bottom + the palm behind the phone; front layer = the thumb up one edge and
     four fingertips curled over the other. mirror = his RIGHT hand. Never redrawn. */
  function provenHand(id, skin, sleeve, mirror, len = 1500) {   // v3: len = where the sleeve ends (default: off frame, as approved); a shorter one ends in a round elbow
    const [sl, sd] = skin, [s0, s1] = sleeve, M = (x) => mirror ? `<g transform="scale(-1 1)">${x}</g>` : x;
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    const back = `<defs><linearGradient id="hb-sk-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm-${id}"><path id="hb-palm-p-${id}" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>` + M(`
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -122)} L${pt(len, -122)} L${pt(len, 122)} L${pt(80, 122)} Z" fill="${s0}"/>
      <path d="M${pt(100, 98)} L${pt(len, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>${len < 1500 ? `<circle cx="${pt(len).split(" ")[0]}" cy="${pt(len).split(" ")[1]}" r="122" fill="${s0}"/>` : ""}
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${s1}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <use href="#hb-palm-p-${id}" fill="url(#hb-sk-${id})"/>
      <g clip-path="url(#hb-palm-${id})"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`);
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    const front = `<defs><linearGradient id="hf-sk-${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>` + M(`
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, hh, w], i) => `<rect x="${182 + i * 1.5}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${hh / 2}" fill="url(#hf-sk-${id})"/><path d="M${190 + i} ${y - hh / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + hh / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + hh / 2 - 2} L${178 + w - i * 2} ${y + hh / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`);
    const sv = (cls, body) => `<svg class="phand ${cls}" width="1" height="1" overflow="visible" aria-hidden="true">${body}</svg>`;
    return { back: sv("back", back), front: sv("front", front) };
  }
  /* v3: an upper arm in screen space (shoulder → elbow, tapering wider toward the elbow = nearer the lens), under the phone rig */
  function armSvg(sh, el, w0, w1, col) { const dx = el[0] - sh[0], dy = el[1] - sh[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, f = (v) => v.toFixed(1);
    const P = [[sh[0] + nx * w0 / 2, sh[1] + ny * w0 / 2], [el[0] + nx * w1, el[1] + ny * w1], [el[0] - nx * w1, el[1] - ny * w1], [sh[0] - nx * w0 / 2, sh[1] - ny * w0 / 2]];
    return `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible"><circle cx="${f(sh[0])}" cy="${f(sh[1])}" r="${f(w0 / 2)}" fill="${col}"/><path d="M${P.map((p) => p.map(f).join(" ")).join(" L")} Z" fill="${col}"/><circle cx="${f(el[0])}" cy="${f(el[1])}" r="${f(w1)}" fill="${col}"/><path d="M${f(sh[0] - nx * w0 * 0.3)} ${f(sh[1] - ny * w0 * 0.3)} L${f(el[0] - nx * w1 * 0.6)} ${f(el[1] - ny * w1 * 0.6)}" stroke="#000" stroke-opacity=".12" stroke-width="18" stroke-linecap="round"/></svg>`; }
  function mountHand(rig, id, skin, sleeve, mirror, len) { const h = provenHand(id, skin, sleeve, mirror, len), r = $(rig); r.insertAdjacentHTML("afterbegin", h.back); r.insertAdjacentHTML("beforeend", h.front); }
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
      const S2 = t;   // v2: the new step is there on the tap frame (no fade-out, no blank screen)
      flip(id(fromSel), "visibility", "inherit", "hidden", S2);
      flip(id(toSel), "visibility", "hidden", "inherit", S2);
      flip(id(`cnt${n - 1}`), "opacity", 0.55, 0, S2);
      flip(id(`cnt${n}`), "opacity", 0, 0.55, S2);
      tl.fromTo(id(`bar${n}`), { backgroundColor: "rgba(255,255,255,.18)" }, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out", ...IR }, S2);
      tl.fromTo(id("stepview"), { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0, ...IR }, S2);
      const kids = [$(id("title")), ...[...$(id(toSel)).children].filter((k) => k.id !== `${P}ta`)];
      tl.fromTo(kids, { opacity: 1, y: 0 }, { opacity: 0.55, y: 8, duration: 0, ...IR }, S2);   // v2: never empty: each block is already half there, then settles
      kids.forEach((k, i) => tl.fromTo(k, { opacity: 0.55, y: 8 }, { opacity: 1, y: 0, duration: 0.12, ease: "power2.out", ...IR }, S2 + i * 0.02));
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
    tl.fromTo(id("bc0"), { y: 10, opacity: 0.6 }, { y: 0, opacity: 1, duration: 0.2, ease: "power3.out", ...IR }, o.inT);
    if (o.tile) tapA(o.tile, o.tapB); else btn(o.tapB);   // jesi-otvoren: the step before is the shop page (Kenan's tile)
    const S2 = stepChange(o.tapB + 0.02, "b-barber", "b-service", 2);
    flip(t1, "visibility", "inherit", "hidden", S2);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    const sv = { at: o.svc, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
    const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    drag(sv.at, sv.duration, 200, 520, 200, 440);
    rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
    flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
    btn(o.tapS);
    const S3 = stepChange(o.tapS + 0.02, "b-service", "b-time", 3);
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
    tl.fromTo(id("flow"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, ...IR }, o.done);
    tl.fromTo(id("done"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, ...IR }, o.done);   // r6: instant (0.01 s left the exact done frame empty = a 1-frame dark flash)
    gsap.set([".rise", ".rise2", ".rise3", ".rise4"].map((q) => `${id("done")} ${q}`).join(","), { opacity: 0.5 });
    [[".rise", 0], [".rise2", 0.03], [".rise3", 0.06], [".rise4", 0.09]].forEach(([q, d]) => tl.fromTo(`${id("done")} ${q}`, { opacity: 0.5, y: -12 }, { opacity: 1, y: 0, duration: 0.18, ease: "power3.out", ...IR }, o.done + d));
    const tick = $(id("dn-tick")), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, o.done + 0.08);
  }
  const SKIN = P2.SKIN;
  const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, ...IR }, t);
  const layer = (ph, idd, html, vis) => { ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="${idd}" style="visibility:${vis ? "visible" : "hidden"}">${html}</div>`); };
  const showL = (idd, t) => flip(`#${idd}`, "visibility", "hidden", "inherit", t), hideL = (idd, t) => flip(`#${idd}`, "visibility", "inherit", "hidden", t);
  const RS = {};
  function rigIn(rig, st, t) { const f = { x: st.x, y: st.y + 700, scale: st.scale, rotation: -5 };
    tl.set(rig, { x: f.x, y: f.y, scale: f.scale, rotation: f.rotation, opacity: 1 }, t); show(rig, t);
    tl.fromTo(rig, { x: f.x, y: f.y, rotation: f.rotation, scale: f.scale }, { x: st.x, y: st.y, rotation: 0, scale: st.scale, duration: 0.3, ease: "power3.out", ...IR }, t); RS[rig] = st; }
  function rigOut(rig, t, d = 0.22) { const s = RS[rig]; tl.fromTo(rig, { y: s.y, rotation: 0 }, { y: s.y + 1100, rotation: 6, duration: d, ease: "power2.in", ...IR }, t); hide(rig, t + d); }
  gsap.set(["#rigK", "#armK", "#rigM", "#armM", "#rigA", "#rigT", "#rigB", "#pdiv"], { autoAlpha: 0 });
  gsap.set("#glwrap", { filter: "none", scale: 1 });

  /* ================= the barber-side screens (bsaas-app: profile.tsx, member-schedule-modal.tsx, dizajn 11-raspored / 20-profil looks) ================= */
  const CR = Z.colors.cream, I2 = "rgba(242,239,230,.6)", I4 = "rgba(242,239,230,.38)", CARD = "rgba(255,255,255,.07)", LN = "rgba(255,255,255,.08)";
  document.head.insertAdjacentHTML("beforeend", `<style>
    .bz{position:absolute;inset:0;background:linear-gradient(180deg,#161616,#0b0b0b);color:${CR};font-family:Inter,system-ui,sans-serif;overflow:hidden}
    .bz .ab2{position:absolute;white-space:nowrap}
    .bz .h1{font:800 34px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.2px}
    .bz .h2{font:800 27px/1.1 'Plus Jakarta Sans',sans-serif;letter-spacing:-.9px}
    .bz .cat{font:700 12px/1 Inter,sans-serif;letter-spacing:1.4px;color:${I2}}
    .bz .card{position:absolute;left:18px;right:18px;border-radius:24px;background:${CARD};box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
    .bz .ir{position:absolute;left:14px;right:14px;height:70px;display:flex;align-items:center;gap:13px}
    .bz .ir .ic{width:42px;height:42px;border-radius:13px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;flex:none}
    .bz .ir .t1{font:700 16.5px/1.2 Inter,sans-serif} .bz .ir .t2{font:400 13.5px/1.3 Inter,sans-serif;color:${I2}}
    .bz .ir .ov{font:400 13px/1.2 Inter,sans-serif;color:${I2}}
    .bz .wr{position:absolute;left:14px;right:14px;height:50px;display:flex;align-items:center;gap:10px}
    .bz .wr .d{width:34px;font:700 14px/1 Inter,sans-serif} .bz .wr .bar{position:relative;flex:1;height:14px;border-radius:7px;background:rgba(255,255,255,.08)}
    .bz .wr .bar i{position:absolute;top:0;bottom:0;border-radius:7px;background:${CR}} .bz .wr .bar b{position:absolute;inset:0;border-radius:7px;border:1.5px dashed rgba(255,255,255,.28);opacity:0}
    .bz .wr .hv{width:66px;text-align:right;font:700 14px/1 Inter,sans-serif;font-feature-settings:'tnum'}
    .bz .tg{position:relative;width:52px;height:32px;border-radius:16px;background:${CR};flex:none}
    .bz .tg i{position:absolute;top:4px;left:24px;width:24px;height:24px;border-radius:50%;background:#141414}
    .bz .seg{position:absolute;left:18px;right:18px;height:44px;border-radius:22px;background:rgba(255,255,255,.07)}
    .bz .seg .on{position:absolute;right:4px;top:4px;width:calc(50% - 4px);height:36px;border-radius:18px;background:${CR}}
    .bz .seg .lb{position:absolute;top:0;width:50%;height:44px;display:flex;align-items:center;justify-content:center;font:700 14px/1 Inter,sans-serif}
    .bz .btn2{position:absolute;left:18px;right:18px;height:52px;border-radius:26px;background:#515151;color:#fff;display:flex;align-items:center;justify-content:center;font:700 17px/1 Inter,sans-serif}
    .bz .toast{position:absolute;white-space:nowrap;width:max-content;left:50%;top:58px;height:44px;padding:0 18px 0 12px;border-radius:22px;background:#2A2A2C;box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.1);display:flex;align-items:center;gap:9px;font:700 15px/1 Inter,sans-serif;transform:translateX(-50%);opacity:0}
    .bz .tab{position:absolute;left:62px;right:62px;bottom:30px;height:60px;border-radius:30px;background:#1A1A1A;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);display:flex;align-items:center;justify-content:space-around;padding:0 6px}
    .bz .tab .a{height:48px;padding:0 16px;border-radius:24px;background:#3A3A3A;display:flex;align-items:center;gap:7px;font:700 15px/1 Inter,sans-serif}
    .bz .rr{position:absolute;left:18px;right:18px;height:60px;display:flex;align-items:center;gap:12px}
    .bz .rr .tm{width:50px;font:700 14px/1 Inter,sans-serif;font-feature-settings:'tnum'}
    .bz .rr .bx{flex:1;height:56px;border-radius:18px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06);display:flex;align-items:center;gap:10px;padding:0 12px}
    .bz .av3{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 15px/1 Inter,sans-serif;color:#fff;flex:none}
    .bz .chp{width:52px;height:58px;border-radius:16px;background:rgba(255,255,255,.07);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
    .bz .chp.on{background:${CR};color:#141414}
  </style>`);
  const ic = (d, sz = 20, col = CR, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const CLOCK = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', SCIS = '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8 16 18 4M16 16 6 4"/>', CHEV = '<path d="m9 6 6 6-6 6"/>', BACK = '<path d="m15 18-6-6 6-6"/>';
  const HOME = '<path d="M4 11 12 4l8 7v9H4z"/>', CAL = '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', BARS = '<path d="M6 20V12M12 20V6M18 20v-9M4 20h16"/>', USER = '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>', STORE = '<path d="M4 9h16l-1-4H5zM5 9v11h14V9M10 20v-5h4v5"/>', CHECK = '<path d="M5 12.5 10 17.5 19 7"/>', PIN = '<path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>';
  const tab = (act) => `<div class="tab">${[["home", HOME], ["cal", CAL, "Raspored"], ["bars", BARS], ["user", USER, "Profil"]].map(([k, d, lb]) => act === k ? `<div class="a">${ic(d, 20)}${lb}</div>` : `<div style="padding:0 10px">${ic(d, 22)}</div>`).join("")}</div>`;
  const P = Z.profile, WK = Z.week, SP = Z.shopPage, RA = Z.raspored;
  const profileHTML = () => `<div class="bz">
    <div class="ab2 h1" style="left:18px;top:64px">${P.title}</div>
    <div class="ab2" style="left:18px;top:118px;width:66px;height:66px;border-radius:50%;overflow:hidden">${Screens.portrait("kenan", 66, 66)}</div>
    <div class="ab2" style="left:98px;top:118px;font:800 22px/1.1 'Plus Jakarta Sans',sans-serif;letter-spacing:-.6px">${P.name}</div>
    <div class="ab2" style="left:98px;top:146px;font:400 14px/1 Inter,sans-serif;color:${I2}">${P.handle}</div>
    <div class="ab2" style="left:98px;top:166px;height:26px;padding:0 11px;border-radius:13px;background:rgba(255,255,255,.08);font:700 12.5px/26px Inter,sans-serif">${P.role}</div>
    <div class="ab2 cat" style="left:24px;top:222px">${P.cat.toUpperCase()}</div>
    <div class="card" id="pfCard" style="top:242px;height:142px">
      ${P.rows.map(([a, b], i) => `<div class="ir" id="pfR${i}" style="top:${1 + i * 70}px;${i ? `border-top:1px solid ${LN}` : ""}"><div class="ic">${ic(i ? SCIS : CLOCK)}</div><div style="flex:1"><div class="t1">${a}</div><div class="t2">${b}</div></div>${ic(CHEV, 18, I2)}</div>`).join("")}
    </div>${tab("user")}</div>`;
  const span = [7, 21];
  const barI = (h) => { const m = /(\d+)–(\d+)/.exec(h); const a = +m[1], b = +m[2]; return `left:${((a - span[0]) / (span[1] - span[0]) * 100).toFixed(1)}%;width:${((b - a) / (span[1] - span[0]) * 100).toFixed(1)}%`; };
  const weekHTML = () => `<div class="bz">
    <div class="ab2" style="left:18px;top:56px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center">${ic(BACK, 20)}</div>
    <div class="ab2 h2" style="left:18px;top:112px">${WK.title}</div>
    <div class="seg" style="top:160px"><div class="on"></div><div class="lb" style="left:0;color:${I2}">${WK.seg[0]}</div><div class="lb" style="right:0;color:#141414">${WK.seg[1]}</div></div>
    <div class="card" style="top:220px;height:366px">
      ${WK.days.map(([d, h], i) => `<div class="wr" id="wk${i}" style="top:${8 + i * 50}px;${i ? `border-top:1px solid ${LN}` : ""}"><div class="d">${d}</div><div class="bar"><i id="wkI${i}" style="${barI(h)}"></i><b id="wkB${i}"></b></div><div class="hv" id="wkH${i}">${h}</div><div class="tg" id="wkT${i}"><i></i></div></div>`).join("")}
    </div>
    <div class="ab2" id="wkHint" style="left:22px;top:600px;font:400 12.5px/1 Inter,sans-serif;color:${I2}">${WK.hintOn}</div>
    <div class="btn2" id="wkSave" style="top:764px">${WK.save}</div>
    <div class="toast" id="wkToast">${ic(CHECK, 18, "#7CD992", 2.6)}${WK.saved}</div></div>`;
  const shopHTML = () => `<div class="bz">
    <div class="ab2" style="left:18px;top:58px;width:36px;height:36px;border-radius:50%;background:#2E6B4E;display:flex;align-items:center;justify-content:center;font:800 9px/1 'Plus Jakarta Sans';color:#F2EFE6">BRKO</div>
    <div class="ab2" style="left:64px;top:66px;font:800 20px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-.4px">${SP.name}</div>
    <div class="ab2" style="left:18px;right:18px;top:108px;height:130px;border-radius:24px;background:repeating-linear-gradient(135deg,#2B2622 0 10px,#302A25 10px 20px)"></div>
    <div class="ab2" style="left:44px;top:200px;width:72px;height:72px;border-radius:20px;background:#1A1A1A;display:flex;align-items:center;justify-content:center"><div style="width:56px;height:56px;border-radius:50%;background:#2E6B4E;display:flex;align-items:center;justify-content:center;font:800 12px/1 'Plus Jakarta Sans'">BRKO</div></div>
    <div class="ab2 h1" style="left:18px;top:292px;font-size:31px">${SP.name}</div>
    <div class="ab2" style="left:18px;top:330px;font:400 14px/1 Inter,sans-serif;color:${I2}">${SP.sub}</div>
    <div class="card" style="top:358px;height:142px">
      <div class="ir" id="spDan" style="top:1px"><div class="ic">${ic(CLOCK)}</div><div style="flex:1"><div class="ov">${SP.today}</div><div class="t1" style="font-size:17.5px">${SP.line}</div></div><div style="height:28px;padding:0 12px;border-radius:14px;background:rgba(255,255,255,.08);font:700 13px/28px Inter,sans-serif;color:${I2}">${SP.pill}</div></div>
      <div class="ir" style="top:71px;border-top:1px solid ${LN}"><div class="ic">${ic(PIN)}</div><div style="flex:1"><div class="ov">${SP.addrL}</div><div class="t1">${SP.addr}</div></div></div>
    </div>
    <div class="ab2 cat" style="left:22px;top:526px">${SP.team.toUpperCase()}</div>
    ${SP.barbers.map((n, i) => `<div class="ab2" id="spB${i}" style="left:${18 + i * 80}px;top:548px;width:64px;text-align:center"><div style="width:64px;height:64px;border-radius:18px;overflow:hidden">${Screens.portrait(i ? "curly" : "kenan", 64, 64)}</div><div style="font:600 13px/1 Inter,sans-serif;margin-top:7px">${n}</div></div>`).join("")}
    ${tab("store").replace('<div style="padding:0 10px">', '<div style="padding:0 10px">')}</div>`;
  const rasporedHTML = () => `<div class="bz">
    <div class="ab2 h1" style="left:18px;top:64px">${RA.title}</div>
    <div class="ab2" style="left:18px;right:18px;top:114px;display:flex;justify-content:space-between">${RA.chips.map(([d, n], i) => `<div class="chp${i === RA.pick ? " on" : ""}"><div style="font:600 12.5px/1 Inter,sans-serif;opacity:.75">${d}</div><div style="font:800 21px/1 'Plus Jakarta Sans'">${n}</div></div>`).join("")}</div>
    <div class="ab2" style="left:18px;top:196px;font:700 16px/1 Inter,sans-serif">${RA.day}</div>
    <div class="ab2" style="right:18px;top:197px;font:400 14px/1 Inter,sans-serif;color:${I2}">${RA.sum}</div>
    ${RA.rows.map(([tm, n, sub, km, col], i) => `<div class="rr" id="raR${i}" style="top:${224 + i * 64}px"><div class="tm">${tm}</div><div class="bx"><div class="av3" style="background:${col}">${n[0]}</div><div style="flex:1"><div style="font:700 16px/1.15 Inter,sans-serif">${n}</div><div style="font:400 12.5px/1.3 Inter,sans-serif;color:${I2}">${sub}</div></div><div style="font:700 15px/1 Inter,sans-serif">${km}</div></div></div>`).join("")}
    ${tab("cal")}</div>`;

  /* ================= K: Kenan on his sofa, facing us; the phone held out beside his head (the proven hand), screen readable ================= */
  {
    const ph = IPhone.create($("#phK"), { id: "pk", time: "21:14", battery: 64, glare: false });
    /* Round 6: Mirza's approved geometry (his LEFT hand, the elbow on the armrest, the phone beside his head), Kenan's skin + sleeve */
    const H = Z.held.mir, dK = [-0.62, 0.785], wK = [-110, 510], sK = H.s;
    const shK = [H.head[0] + H.k * 48, H.head[1] + H.k * 100], elK = [shK[0] + H.elbow[0], shK[1] + H.elbow[1]];
    const cK = [elK[0] - sK * (wK[0] + dK[0] * H.fore), elK[1] - sK * (wK[1] + dK[1] * H.fore)];
    mountHand("#rigK", "hk", [SKIN.b, "#C98B62"], ["#D9A53A", "#B9862A"], false, H.fore);
    $("#armK").innerHTML = armSvg(shK, elK, 74 * sK, 122 * sK, "#D9A53A");
    show("#armK", c.sofa); hide("#armK", c.mir);
    layer(ph, "K-prof", profileHTML(), true); layer(ph, "K-week", weekHTML(), false);
    const tap = mkTap(touchOf(ph));
    const st0 = { x: cK[0] - 540, y: cK[1] - 960, scale: sK };
    tl.set("#rigK", { x: st0.x, y: st0.y, scale: st0.scale, rotation: 0 }, c.sofa); show("#rigK", c.sofa); RS["#rigK"] = st0;   // steady (the arm is fixed to it)
    /* Profil → the row "Moje radno vrijeme" */
    tap({ x: 195, y: 277 }, c.tapProf);
    tl.fromTo("#pfR0", { backgroundColor: "rgba(255,255,255,0)" }, { backgroundColor: "rgba(255,255,255,.1)", duration: 0.06, yoyo: true, repeat: 1, ...IR }, c.tapProf - 0.04);
    hideL("K-prof", c.tapProf + 0.02); showL("K-week", c.tapProf + 0.02);
    const kids = ["#K-week .h2", "#K-week .seg", "#K-week .card", "#wkHint", "#wkSave"];
    tl.fromTo(kids, { opacity: 0.5, y: 8 }, { opacity: 1, y: 0, duration: 0.14, stagger: 0.025, ease: "power2.out", ...IR }, c.tapProf + 0.02);
    /* Ned: the toggle off → "Ne radi" (the bar goes to the dashed empty day), the hint's weekly hours drop 64 → 60 h */
    tap({ x: 330, y: 220 + 8 + 6 * 50 + 25 }, c.tapNed);
    const n = 6, T = c.tapNed + 0.02;
    tl.fromTo(`#wkT${n}`, { backgroundColor: CR }, { backgroundColor: "rgba(255,255,255,.16)", duration: 0.14, ...IR }, T);
    tl.fromTo(`#wkT${n} i`, { x: 0, backgroundColor: "#141414" }, { x: -20, backgroundColor: "#FFFFFF", duration: 0.14, ease: "power2.out", ...IR }, T);
    flip(`#wkI${n}`, "opacity", 1, 0, T); flip(`#wkB${n}`, "opacity", 0, 1, T);
    tl.fromTo(`#wkH${n}`, { opacity: 1 }, { opacity: 0, duration: 0, ...IR }, T);
    $(`#wkH${n}`).insertAdjacentHTML("afterend", `<div class="hv" id="wkH${n}b" style="position:absolute;right:66px;color:${I4};font-weight:600">${WK.off}</div>`);
    $(`#wkH${n}b`).style.cssText += ";width:auto;top:18px"; gsap.set(`#wkH${n}b`, { opacity: 0 });
    tl.fromTo(`#wkH${n}b`, { opacity: 0 }, { opacity: 1, duration: 0.1, ...IR }, T);
    $("#wkHint").innerHTML = `<span id="wkH0t">${WK.hintOn}</span>`; $("#wkHint").insertAdjacentHTML("afterend", `<div class="ab2" id="wkHint2" style="left:22px;top:600px;font:400 12.5px/1 Inter,sans-serif;color:${I2};opacity:0">${WK.hintOff}</div>`);
    flip("#wkHint", "visibility", "inherit", "hidden", T); flip("#wkHint2", "opacity", 0, 1, T);
    stripe(`#wk${n}`, T + 0.12, 0.42, { w: 70, width: 334 });
    /* Sačuvaj raspored → the toast "Raspored je sačuvan" */
    tap({ x: 195, y: 790 }, c.tapSave);
    tl.fromTo("#wkSave", { scale: 1 }, { scale: 0.965, duration: 0.07, yoyo: true, repeat: 1, ...IR }, c.tapSave - 0.03);
    tl.fromTo("#wkToast", { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.18, ease: "power3.out", ...IR }, c.toast);
    hide("#rigK", c.mir);
  }

  /* ================= M: Mirza on his sofa (dolazim-27 Munich geometry: his LEFT elbow on the armrest, the phone beside his head) ================= */
  const HM = Z.held.mir, D = [-0.62, 0.785], Wr = [-110, 510];
  {
    const ph = IPhone.create($("#phM"), { id: "pm", time: "19:02", battery: 58, glare: false });
    bookingFlow({ P: "", B: Z.booking, rig: "#rigM", ph, inT: c.tapK, tapB: c.tapK, tile: { x: 50, y: 580 }, svc: c.svc, tapS: c.tapS, roll: c.roll, tapZ: c.tapZ, done: c.done });
    layer(ph, "M-shop", shopHTML(), true);   // after bookingFlow (it sets the screen's innerHTML)
    mountHand("#rigM", "hm", [SKIN.a, "#D9A37C"], ["#3E7CC0", "#2F64A0"], false, HM.fore);
    hideL("M-shop", c.tapK + 0.02); showL("L-book", c.tapK + 0.02);
    stripe("#spDan", c.stripe, 0.5, { w: 80, width: 326 });
    const shS = [HM.head[0] + HM.k * 48, HM.head[1] + HM.k * 100], elS = [shS[0] + HM.elbow[0], shS[1] + HM.elbow[1]];
    const c0 = [elS[0] - HM.s * (Wr[0] + D[0] * HM.fore), elS[1] - HM.s * (Wr[1] + D[1] * HM.fore)];
    $("#armM").innerHTML = armSvg(shS, elS, 74 * HM.s, 122 * HM.s, "#3E7CC0");   // r2: the shoulder width scales with the rig too
    const stM = (t) => { const T = W2.MT(W2.splitQ(t)); return { x: T.f * c0[0] + T.dx - 540, y: T.f * c0[1] + T.dy - 960, scale: HM.s * T.f, rotation: 0 }; };
    const arM = (t) => { const T = W2.MT(W2.splitQ(t)); return { x: T.dx, y: T.dy, scale: T.f }; };
    gsap.set("#armM", { transformOrigin: "0px 0px" });
    show("#rigM", c.mir); show("#armM", c.mir); RS["#rigM"] = stM(c.mir);
    tl.set("#rigM", stM(c.mir), c.mir); tl.set("#armM", arM(c.mir), c.mir);
    bake("#rigM", c.split, c.split + 0.5, stM, 120); bake("#armM", c.split, c.split + 0.5, arM, 120);
    hide("#rigM", c.bench); hide("#armM", c.bench);
  }

  /* ================= A / T: the panels (each his own place); the same app, 09:30 / 10:00; the earlier steps run before the panel shows ================= */
  /* Round 3: the phones, their clips and the divider bars all ride on the panels' edges (W2.edges, episodes/jesi.js), per frame */
  (window.__frameHooks = window.__frameHooks || []).push((t) => {
    const [b1, b2] = W2.edges(t), px = (v) => `${v.toFixed(1)}px`;
    $("#holdM").style.clipPath = `inset(0px 0px ${px(1920 - b1)} 0px)`;
    $("#holdA").style.clipPath = `inset(${px(b1)} 0px ${px(1920 - b2)} 0px)`;
    $("#holdT").style.clipPath = `inset(${px(b2)} 0px 0px 0px)`;
    $("#pd1").style.transform = `translateY(${px(b1)})`; $("#pd2").style.transform = `translateY(${px(b2)})`;
  });
  [["A", "a", Z.bookingA, c.tapZA, c.doneA, 0, 0, SKIN.b, ["#E8742E", "#C85E20"]], ["T", "t", Z.bookingT, c.tapZT, c.doneT, 640, 1, SKIN.c, ["#3FA37A", "#2E8A62"]]].forEach(([K, pre, B, tz, dn, oy, e, sk, sl]) => {
    const ph = IPhone.create($(`#ph${K}`), { id: `p${pre}`, time: "19:03", battery: 71, glare: false });
    const t0 = c.split - 1.9;
    bookingFlow({ P: pre, B, rig: `#rig${K}`, ph, inT: t0, tapB: t0 + 0.2, svc: t0 + 0.45, tapS: t0 + 0.85, roll: t0 + 1.0, tapZ: tz, done: dn });
    mountHand(`#rig${K}`, `h${pre}`, [sk, "#C98B62"], sl, false);
    showL(`${pre}L-book`, t0);
    const s = 0.8, st = (t) => ({ x: 770 - 540, y: 640 + oy + 40 + 422 * s - 960 + W2.edges(t)[e] - (640 + oy), scale: s, rotation: 0 });
    show(`#rig${K}`, c.split); RS[`#rig${K}`] = st(c.split); tl.set(`#rig${K}`, st(c.split), c.split);
    bake(`#rig${K}`, c.split, c.split + 0.45, st, 120);
    hide(`#rig${K}`, c.bench);
  });
  show("#pdiv", c.split); hide("#pdiv", c.bench);

  /* ================= V (Round 2): the opening: Kenan's REAL phone in his hand on the walk: the lit lock screen, the five DMs landing as
     true-size iOS banners (newest on top, the older ones pushed down), the proven hand (his LEFT hand, mirrored, the sleeve ending in
     a round elbow; the upper arm is drawn in the world, episodes/jesi.js kUA). Placed every frame from W2.rigV (set by poseVrelo). ================= */
  {
    const ph = IPhone.create($("#phV"), { id: "pv", carrier: "BH Mobile", battery: 81, glare: false });
    const saved = window.CHAIRO.lock;
    window.CHAIRO.lock = { date: "nedjelja, 27. decembar", time: "12:40", count: Z.dms.length, messages: Z.dms.map(([n, m]) => [n, m]), stamp: "sad" };
    ph.content.innerHTML = Screens.lock();
    window.CHAIRO.lock = saved;
    mountHand("#rigV", "hv", [SKIN.b, "#C98B62"], ["#5B4636", "#4A382B"], true, 150);
    const lk = $("#lk"), nf = Z.dms.map((_, i) => $(`#nf${i}`)), stb = ph.status, NH = 80, NY = 236;
    const E3 = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    gsap.set("#rigV", { autoAlpha: 0 });
    (window.__frameHooks = window.__frameHooks || []).push((t) => {
      const R = window.W2.rigV, on = !!(R && R.t === t && R.on);
      gsap.set("#rigV", on ? { autoAlpha: R.op, x: R.x - 540, y: R.y - 960, scale: R.s, rotation: R.rot } : { autoAlpha: 0 });
      if (!on) return;
      lk.style.opacity = R.lit ? 1 : 0; stb.style.opacity = R.lit ? 1 : 0;
      nf.forEach((el, i) => { const a = R.dm[i], vis = t >= a;
        if (!vis) { el.style.opacity = 0; return; }
        const down = R.dm.slice(i + 1).reduce((acc, d) => acc + NH * E3(d, d + 0.16, t), 0), q = a === 0 ? 1 : E3(a, a + 0.14, t);
        el.style.opacity = (0.3 + 0.7 * q).toFixed(3); el.style.transform = `translateY(${(NY + down).toFixed(1)}px) scale(${(0.92 + 0.08 * q).toFixed(3)})`; });
    });
  }

  /* ================= B: the bench, next Sunday: he lifts the phone off the bench (Raspored, Ponedjeljak 28.) and holds it up beside his
     head in HIS left hand (the proven hand, mirrored; the upper arm from his shoulder, Round 2), then face down on the bench again ================= */
  {
    const ph = IPhone.create($("#phB"), { id: "pb", time: "13:20", battery: 92, glare: false });
    mountHand("#rigB", "hb", [SKIN.b, "#C98B62"], ["#5B4636", "#4A382B"], true, 60);
    layer(ph, "B-ras", rasporedHTML(), true);
    stripe("#raR0", c.lift + 0.35, 0.5, { w: 80, width: 354 });
    const SB = 0.68, FO = 60, HOLD = [905, 1120], BEN = [640, 1500];
    const E3 = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    gsap.set(["#rigB", "#armB"], { autoAlpha: 0 });
    (window.__frameHooks = window.__frameHooks || []).push((t) => {
      const on = t >= c.lift && t < c.flipD + 0.05 && window.W2.SETS.bench && window.W2.SETS.bench.vis;
      if (!on) { gsap.set(["#rigB", "#armB"], { autoAlpha: 0 }); return; }
      const q = E3(c.lift, c.lift + 0.32, t) * (1 - E3(c.flipD - 0.22, c.flipD + 0.04, t)), br = Math.sin(t * 2.2) * 2 * 0.8;
      const C = window.W2.curC, kz = 1000 / (1000 - C.z) / 2.8;   // follows the slow push of the bench camera
      const hp = window.W2.proj(1000, 70, 384 - br, C), base = [hp[0] + (HOLD[0] - 560) * kz, hp[1] + (HOLD[1] - 900) * kz];
      const x = lerp(BEN[0], base[0], q), y = lerp(BEN[1], base[1], q), s = SB * kz * lerp(0.35, 1, q), rot = lerp(-24, 0, q);
      gsap.set("#rigB", { autoAlpha: Math.min(1, q * 4), x: x - 540, y: y - 960, scale: s, rotation: rot });
      const ra = rot * Math.PI / 180, ox = s * (110 + 0.62 * FO), oy = s * (510 + 0.785 * FO), el = [x + ox * Math.cos(ra) - oy * Math.sin(ra), y + ox * Math.sin(ra) + oy * Math.cos(ra)];
      const sh = window.W2.proj(1000, 70 + 48, 484 - br, C);
      $("#armB").innerHTML = armSvg(sh, el, 70 * kz, 122 * s, "#5B4636");
      gsap.set("#armB", { autoAlpha: Math.min(1, q * 4) });
    });
  }

  /* ================= the END: the dolazim-27 v5 glass outro over the still-playing bench (no logo, no comment ask) ================= */
  {
    const E = Z.endCta;
    $("#eq0").textContent = "Pošalji ovo frizeru"; $("#eq1").textContent = "koji ne spušta telefon."; $("#eq2").textContent = "";
    $("#eq5").textContent = E.barber;
    ["#eq1"].forEach((q) => { const e = $(q), m = /^(.*)(\S)([.?!])$/.exec(e.textContent); if (m) e.innerHTML = `${esc(m[1])}<span style="letter-spacing:-0.1em">${esc(m[2])}</span>${m[3]}`; });
    if (`${$("#eq0").textContent} ${$("#eq1").textContent}` !== E.lines[0]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.1);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
