/* lib/film.js: "Dolazim 27.", the DOM layer over the drawn world (lib/engine2d.js + episodes/dolazim.js), on ONE paused root timeline
   ("main"). From jesi-budan lib/film.js (frizer-me-ostavio-b: the held phone with forearms, the real client app flow, the glass CTA):
     S   Faruk's phone at the table in Minhen: Kenan → Fade → Nedjelja 27. → only free times → 14:00 → Zakazano
     A   Faruk's phone at Sarajevo arrivals (held LOW, his face above it): the lock screen + "Sutra imaš termin", true iOS size
     the ◀◀ VHS rewind overlay, the split-screen divider, the glass outro.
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
    btn(o.tapB);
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
  const ab = (x, y, w, h, cls, html, st = "", idd = "") => `<div class="ab ${cls}"${idd ? ` id="${idd}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
  const CHEV_L = '<path d="m15 18-6-6 6-6"/>', MIC = '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/>';
  const CHAT_IC = '<path d="M4 5h16v11H9l-5 4z"/>';
  const layer = (ph, idd, html, vis) => { ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="${idd}" style="visibility:${vis ? "visible" : "hidden"}">${html}</div>`); };
  const showL = (idd, t) => flip(`#${idd}`, "visibility", "hidden", "inherit", t), hideL = (idd, t) => flip(`#${idd}`, "visibility", "inherit", "hidden", t);
  const RS = {};
  function rigIn(rig, st, t, from) { const f = from || { x: st.x, y: st.y + 620, scale: st.scale, rotation: -5 };
    tl.set(rig, { x: f.x, y: f.y, scale: f.scale, rotation: f.rotation || 0, opacity: 1 }, t); show(rig, t);
    tl.fromTo(rig, { x: f.x, y: f.y, rotation: f.rotation || 0, scale: f.scale }, { x: st.x, y: st.y, rotation: 0, scale: st.scale, duration: 0.3, ease: "power3.out", ...IR }, t); RS[rig] = st; }
  function rigTo(rig, st, t, d = 0.34, ease = "power2.inOut") { const s = RS[rig]; tl.fromTo(rig, { x: s.x, y: s.y, scale: s.scale }, { x: st.x, y: st.y, scale: st.scale, duration: d, ease, ...IR }, t); RS[rig] = st; }
  function rigOut(rig, t, d = 0.2) { const s = RS[rig]; tl.fromTo(rig, { y: s.y, rotation: 0 }, { y: s.y + 1100, rotation: 6, duration: d, ease: "power2.in", ...IR }, t); hide(rig, t + d); }
  const driftR = (rig, t0, t1, k = 1.015) => { const s = RS[rig]; if (t1 - t0 < 0.25) return; const to = { x: s.x, y: s.y - 6, scale: s.scale * k }; tl.fromTo(rig, { x: s.x, y: s.y, scale: s.scale }, Object.assign({}, to, { duration: t1 - t0, ease: "sine.inOut", ...IR }), t0); RS[rig] = to; };
  gsap.set(["#rigA", "#rigS", "#armS"], { autoAlpha: 0 });
  /* v3: the chorus bubble layer exists only for the chorus (no stale bubble on a non-linear seek) */
  gsap.set("#cbub", { autoAlpha: 0 }); show("#cbub", c.door); hide("#cbub", c.look);
  /* a low-held phone: its top edge at screen y `top` (the scene stays readable above it), scale s */
  const LOW = (s, top = 800) => frameAt(195, 422, PX, top + 422 * s, s);

  /* ================= 1. the world stays SHARP behind the held phones (v2: his face + torso read above the phone) ================= */
  gsap.set("#glwrap", { filter: "none", scale: 1 });

  /* ================= the lock screen + its notification (true iOS size, the established banner look) ================= */

  const lockHTML = (date, note) => Screens.lock().replace(/<div class="ldate">[^<]*<\/div>/, `<div class="ldate">${esc(date)}</div>`).replace('<div class="nl" id="lk-nl"></div>', `<div class="nl">${note}</div>`).replace(/id="lk[^"]*"/g, "");
  const note = (top, icon, iconBg, head, ago, msg, idd) => `<div class="nb" id="${idd}" style="top:${top}px"><div class="ai" style="background:${iconBg}">${icon}</div><div class="tx"><div class="h"><span>${esc(head)}</span><span>${esc(ago)}</span></div><div class="m">${msg}</div></div></div>`;
  const chatIcon = ico(CHAT_IC, 24, "#fff", 2.2);
  const chairIcon = logoSvg(30, 27, 56);

  /* ================= rig S (v2): Faruk at the table in Minhen, the phone in his RIGHT hand (the proven hand), at chest height, screen to
     us, his face + torso above it. On the cut he is reading his DMs with Kenan; "ne piše": he lowers it and shakes his head;
     "Otvori Čeiro": up, the home screen, the Chairo icon tapped, the real client app. One steady framing (no zooms between steps). ================= */
  {
    const phS = IPhone.create($("#phS"), { id: "ps", time: Z.booking.statusTime, battery: 81, glare: false });
    bookingFlow({ P: "", B: Z.booking, rig: "#rigS", ph: phS, hands: "", inT: c.appIn, tapB: c.tapB, svc: c.svc, tapS: c.tapS, roll: c.roll, tapZ: c.tapZ, done: c.done });
    mountHand("#rigS", "fs", [SKIN.a, "#D9A37C"], ["#3E7CC0", "#2F64A0"], false, Z.held.mun.fore);
    /* his DM thread with Kenan (a generic messenger, dark) */
    const bub = (y, me, txt) => `<div class="bb ${me ? "me" : "th"}" style="top:${y}px;font-size:19px;line-height:24px">${esc(txt)}</div>`;
    layer(phS, "S-dm", `<div class="ms"><div class="hd"><div class="av" style="background:#D9A53A;font-size:17px">K</div><div class="nm">Kenan · Brko Barber</div><div class="sb">aktivan</div></div>
      ${bub(150, 1, "Brate dolazim 27., čuvaj mi termin")}${bub(232, 0, "U koliko?")}${bub(290, 1, "Pa kad sletim.")}${bub(348, 0, "Kad slećeš?")}${bub(406, 1, "Zavisi od avio.")}
      <div class="ft"><div class="in">Poruka…</div></div></div>`, true);
    /* the iOS home screen: generic app tiles (no other brands) + the Chairo icon (black, the chair) */
    const tiles = [["#34C759", "Poruke"], ["#0A84FF", "Mail"], ["#FF9F0A", "Kamera"], ["#5E5CE6", "Mape"], ["#FF375F", "Muzika"], ["#64D2FF", "Vrijeme"], ["#30D158", "Pozivi"], ["#BF5AF2", "Slike"],
      ["#FFD60A", "Bilješke"], ["#000", "Chairo"], ["#FF453A", "Kalendar"], ["#8E8E93", "Postavke"]];
    const tile = ([bg, nm], i) => { const x = 27 + (i % 4) * 88, y = 92 + Math.floor(i / 4) * 104;
      return `<div ${nm === "Chairo" ? 'id="hsC"' : ""} style="position:absolute;left:${x}px;top:${y}px;width:64px;text-align:center"><div style="width:64px;height:64px;border-radius:15px;background:${bg};${nm === "Chairo" ? "box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);" : ""}display:flex;align-items:center;justify-content:center">${nm === "Chairo" ? logoSvg(40, 36, 58) : '<div style="width:26px;height:26px;border-radius:8px;background:rgba(255,255,255,.55)"></div>'}</div><div style="margin-top:5px;font:500 12px/1 Inter,sans-serif;color:#fff">${nm}</div></div>`; };
    layer(phS, "S-home", `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#2B3A67,#6A4C93 55%,#C06C84)">${tiles.map(tile).join("")}
      <div style="position:absolute;left:14px;right:14px;bottom:22px;height:92px;border-radius:30px;background:rgba(255,255,255,.22)"></div></div>`, false);
    hideL("S-dm", c.appHome); showL("S-home", c.appHome);
    const tapI = mkTap(touchOf(phS)); tapI({ x: 27 + 88 + 32, y: 92 + 2 * 104 + 32 }, c.appIn);
    tl.fromTo("#hsC", { scale: 1 }, { scale: 0.9, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, c.appIn - 0.06);
    hideL("S-home", c.appIn); showL("L-book", c.appIn);
    /* v3 framing (Z.held.mun): ONE still camera; he sits at the table, his LEFT elbow on it, the forearm up, the phone beside his head
       (screen right): head, shoulders, chest and the whole arm read; the arm = the proven hand's sleeve ending in a round elbow + the
       upper arm (#armS, screen space) up to his shoulder. "ne piše": the phone tips away about the elbow (head shake); "Otvori": back up.
       Every tap is far above y 1536. */
    const HM = Z.held.mun, D = [-0.62, 0.785], Wr = [-110, 510];
    const shS = [HM.head[0] + HM.k * 48, HM.head[1] + HM.k * 100], elS = [shS[0] + HM.elbow[0], shS[1] + HM.elbow[1]];
    const c0 = [elS[0] - HM.s * (Wr[0] + D[0] * HM.fore), elS[1] - HM.s * (Wr[1] + D[1] * HM.fore)];
    $("#armS").innerHTML = armSvg(shS, elS, 74, 122 * HM.s, "#3E7CC0");
    const tipE = gsap.parseEase("power2.inOut"), upE = gsap.parseEase("power3.out");
    const tiltAt = (t) => t < c.putDown ? 0 : t < c.phIn ? HM.tilt * tipE(clamp((t - c.putDown) / 0.4, 0, 1)) : HM.tilt * (1 - upE(clamp((t - c.phIn) / 0.32, 0, 1)));
    const stS = (t) => { const th = tiltAt(t), r = th * Math.PI / 180, dx = c0[0] - elS[0], dy = c0[1] - elS[1];
      return { x: elS[0] + dx * Math.cos(r) - dy * Math.sin(r) - 540, y: elS[1] + dx * Math.sin(r) + dy * Math.cos(r) - 960, scale: HM.s, rotation: th }; };
    show("#rigS", c.mun); show("#armS", c.mun); RS["#rigS"] = stS(c.mun);
    bake("#rigS", c.mun, c.phOut, stS, 30);
    hide("#armS", c.phOut);
    hide("#rigS", c.phOut);   // gone ON the cut (no leftover frame over the airport)
  }

  /* ================= rig A (v2): Faruk at Sarajevo arrivals, the phone in his RIGHT hand at chest height (the proven hand), his face above;
     "Sutra imaš termin" lands on the lock screen (true iOS banner), big enough to read, above 80 % of the frame ================= */
  {
    const phA = IPhone.create($("#phA"), { id: "pa", time: Z.lock.time, battery: 34, glare: false });
    mountHand("#rigA", "fa", [SKIN.a, "#D9A37C"], ["#24324F", "#1A253C"], true);
    layer(phA, "A-lock", lockHTML(Z.lock.date, note(232, chairIcon, "#000", Z.push.app, Z.push.when, `<b>${esc(Z.push.title)}</b><br>${esc(Z.push.body)}`, "nbC").replace('class="nb" id="nbC" style="', 'class="nb" id="nbC" style="height:92px;')), true);
    /* v3 (Z.held.air): the phone at his chest in his LEFT hand (screen right; the proven hand, mirrored), s ≈ 1 (404 px); his face, neck
       pillow, jacket and the case handle in his other hand read. The banner lands, then ONE camera push ×m about the pivot (the world
       camera in episodes/dolazim.js airC does the same): the pose stays, the banner ends ~1.6× (readable at 720p), his face at the top. */
    const HA = Z.held.air, pE = gsap.parseEase("power2.out");
    const mAt = (t) => 1 + (HA.m - 1) * (0.5 - 0.5 * Math.cos(Math.PI * clamp((t - c.push) / (c.pushE - c.push), 0, 1)));
    const stA = (t) => { const m = mAt(t), e = pE(clamp((t - c.air) / 0.3, 0, 1)), bz = t >= c.ban + 0.02 && t < c.ban + 0.38 ? 4 * Math.sin((t - c.ban - 0.02) / 0.12 * Math.PI) : 0;
      const cx = HA.pivot[0] + m * (HA.phone[0] + bz - HA.pivot[0]), cy = HA.pivot[1] + m * (HA.phone[1] + 40 * (1 - e) - HA.pivot[1]);
      return { x: cx - 540, y: cy - 960, scale: HA.s * m, rotation: 2 * (1 - e) }; };
    show("#rigA", c.air); RS["#rigA"] = stA(c.air);
    bake("#rigA", c.air, c.m[0], stA, 30);
    gsap.set("#nbC", { opacity: 0 });
    tl.fromTo("#nbC", { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", ...IR }, c.ban);
    stripe("#nbC", c.ban + 0.35, 0.5, { w: 80, width: 372 });
    hide("#rigA", c.m[0]);    // gone ON the cut (no lock phone over the montage)
  }

  /* ================= the ◀◀ VHS rewind (shop → Minhen): the OSD, tracking lines, a slight shake; the music comes back on it ================= */
  {
    show("#vhs", c.rew); hide("#vhs", c.mun + 0.3);
    bake("#vhsBars", c.rew, c.mun + 0.3, (t) => ({ y: ((t - c.rew) * 2400) % 380 - 380 }), 30);
    bake("#stage", c.rew, c.mun + 0.3, (t) => ({ x: Math.sin(t * 90) * 6, skewX: Math.sin(t * 47) * 1.2 }), 30);
    tl.set("#stage", { x: 0, skewX: 0 }, c.mun + 0.3);
  }

  /* ================= the END: frizer-me-ostavio's glass quick CTA over the still-playing bedroom (all at once; no logo, no counter) ================= */
  {
    const E = Z.endCta;
    /* v4 (owner): the one big line (3 lines) + the white pill; nothing else. v5: "ovo" added (owner) */
    $("#eq0").textContent = "Pošalji ovo frizeru"; $("#eq1").textContent = "kod kojeg ne možeš"; $("#eq2").textContent = "uhvatiti termin.";
    $("#eq5").textContent = E.barber;
    ["#eq2"].forEach((q) => { const e = $(q), m = /^(.*)(\S)([.?!])$/.exec(e.textContent); if (m) e.innerHTML = `${esc(m[1])}<span style="letter-spacing:-0.1em">${esc(m[2])}</span>${m[3]}`; });
    if (`${$("#eq0").textContent} ${$("#eq1").textContent} ${$("#eq2").textContent}` !== E.lines[0]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.1);   // v5: the words come with the glass (c.cta = his voice + 0.1)
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
