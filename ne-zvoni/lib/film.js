/* "Ne zvoni" v1: the DOM layer over the drawn world (lib/zvoni2d.js), on ONE paused root timeline ("main"). From jesi-budan/lib/film.js
   (the low-held phone with forearms + thumbs, the real client app flow, the reveal helpers) + burek/lib/film.js (the glass quick CTA):
     L   the lap phone (world-placed by lib/zvoni2d.js): face down, his palm, flipped face up: the lock screen + two messenger banners
     K   Kenan's phone in his hands (held LOW, his face above it): the incoming call "Senad fade"; declined without looking
     S   Senad's phone on his sofa: Kenan → Fade → only free times → 17:00 → Zakazano
     T   the table phone (second date, world-placed): the lock screen fills with 9 × "Novi termin" (the shared ChairoNotif card)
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
  /* the hands holding a phone (flat matte, no outlines): the forearms come up from below, the thumbs over the edges */
  /* v2: the sleeves run on to y 1500 (beyond the frame edge at every phone size): a hand never floats */
  const handsSvg = (skin, sleeve) => `<svg class="hands" width="720" height="2060" viewBox="-360 -560 720 2060" aria-hidden="true">
      <path d="M-325 1500 L-228 330 Q-224 280 -184 286 L-150 300 L-245 1500Z" fill="${sleeve}"/><path d="M325 1500 L228 330 Q224 280 184 286 L150 300 L245 1500Z" fill="${sleeve}"/>
      <path d="M-236 330 Q-252 170 -214 120 Q-196 100 -188 132 L-182 360 Q-206 380 -236 330Z" fill="${skin}"/><path d="M236 330 Q252 170 214 120 Q196 100 188 132 L182 360 Q206 380 236 330Z" fill="${skin}"/>
      <path d="M-214 260 Q-170 224 -150 196 Q-136 182 -126 196 Q-134 232 -184 292Z" fill="${skin}"/><path d="M214 260 Q170 224 150 196 Q136 182 126 196 Q134 232 184 292Z" fill="${skin}"/>
      <path d="M-196 170 Q-214 200 -206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M196 170 Q214 200 206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  const LS = (id) => T.lines[id].start;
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
  gsap.set(["#rigS", "#rigK"], { autoAlpha: 0 });
  /* a low-held phone: its top edge at screen y `top` (the scene stays readable above it), scale s */
  const LOW = (s, top = 800) => frameAt(195, 422, PX, top + 422 * s, s);
  /* ================= the PROVEN phone-in-hand rig (poziv v11 / ne-dodje-b round 1, copied as is) =================
     rig units: phone screen x ±195, y ±422, outer rim ±206 / ±433. A LEFT hand: sleeve + forearm from the bottom left → wrist under the
     phone's lower-left → palm behind the phone; front layer: the thumb up the LEFT edge, four fingertips curled over the RIGHT edge.
     mirror = a RIGHT hand (thumb on the right edge, fingers round the left). */
  function hand(id, skin, sleeve, mirror) {
    const [sl, sd] = skin, [s0, s1] = sleeve, M = (x) => mirror ? `<g transform="scale(-1 1)">${x}</g>` : x;
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    $(`#hb-${id}`).innerHTML = `<defs><linearGradient id="hb-sk-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm-${id}"><path id="hb-palm-p-${id}" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>` + M(`
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="${s0}"/>
      <path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${s1}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <use href="#hb-palm-p-${id}" fill="url(#hb-sk-${id})"/>
      <g clip-path="url(#hb-palm-${id})"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`);
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    $(`#hf-${id}`).innerHTML = `<defs><linearGradient id="hf-sk-${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>` + M(`
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, hh, w], i) => `<rect x="${182 + i * 1.5}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${hh / 2}" fill="url(#hf-sk-${id})"/><path d="M${190 + i} ${y - hh / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + hh / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + hh / 2 - 2} L${178 + w - i * 2} ${y + hh / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`);
  }
  /* rig framings (x / y / scale / rotation about the phone centre, screen 540,960), the ne-dodje-b way */
  const RF = {};
  function frIn(rig, st, t, d = 0.3) { tl.set(rig, { autoAlpha: 1 }, t); show(rig, t);
    tl.fromTo(rig, { x: st.x, y: st.y + 60, scale: st.scale, rotation: st.rotation - 2 }, { ...st, duration: d, ease: "power2.out", ...IR }, t); RF[rig] = st; }
  function frTo(rig, st, t, d, ease = "sine.inOut") { tl.fromTo(rig, { ...RF[rig] }, { ...st, duration: d, ease, ...IR }, t); RF[rig] = st; }
  function frOut(rig, t, d) { const s = RF[rig]; tl.fromTo(rig, { ...s }, { y: s.y + 900, rotation: s.rotation - 6, duration: d, ease: "power2.in", ...IR }, t); hide(rig, t + d); }
  const S2K = { kenan: "#5E7D5B", senad: "#6A4C9C" };
  /* lib/notif.js draws the app icon with ChairoCTA.chairSvg (lib/cta.js is not loaded here): the same chair paths */
  window.ChairoCTA = window.ChairoCTA || { chairSvg: (size, col, sw) => logoSvg(size, Math.round(size * 500 / 560), sw, col) };
  ChairoNotif.inject();
  const lockScr = (date, time) => `<div class="scr"><div class="wall"></div><div class="ld">${esc(date)}</div><div class="lt">${esc(time)}</div></div>`;

  /* ================= L. the lap phone (first date): the lock screen; "Mirza · jesi slobodan sutra?", then "Edin" stacks on top =================
     A generic messenger banner (the shared card geometry, a neutral orange chat icon: no WhatsApp / Viber / iMessage look) */
  {
    const LP = Z.lap;
    const ph = IPhone.create($("#phL"), { id: "pl", time: LP.time, battery: 64, glare: false });
    const card = (id, [name, msg]) => `<div class="cn" id="${id}" style="top:268px"><span class="cn-ic msg">${ico(CHAT_IC, 25, "#fff", 2.4)}</span><div class="cn-tx"><div class="cn-h"><span class="cn-tt">${esc(name)}</span><span class="cn-tm">sada</span></div><div class="cn-bd">${esc(msg)}</div></div></div>`;
    ph.content.innerHTML = lockScr(LP.date, LP.time) + card("mL1", LP.msgs[0]) + card("mL2", LP.msgs[1]);
    ChairoNotif.arrive(tl, "#mL1", c.m1, {});
    ChairoNotif.arrive(tl, "#mL2", c.m2, {});
    tl.fromTo("#mL1", { y: 0 }, { y: 92, duration: 0.3, ease: "power2.out", ...IR }, c.m2);
    /* v2 (orchestrator): no hand on the lap: the phone buzzes, slides and flips face up by itself (lib/zvoni2d.js) */
  }

  /* ================= K. Kenan's phone in his hands (held LOW, his face above it): "Senad fade" calling; declined without looking ================= */
  {
    const R = Z.ringScreen;
    const ph = IPhone.create($("#phK"), { id: "pk", time: R.time, battery: 63, glare: false });
    const btn = (x, col, lbl, rot) => `<div style="position:absolute;left:${x}px;top:672px;width:78px;text-align:center"><div style="width:78px;height:78px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center"><svg width="38" height="38" viewBox="0 0 24 24" style="transform:rotate(${rot}deg)"><path fill="#fff" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></div><div style="margin-top:8px;font:500 15px/1 Inter,sans-serif;color:#fff">${lbl}</div></div>`;
    ph.content.innerHTML = `<div class="scr"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#3B4A5C 0%,#2A3340 55%,#1A1F27 100%)"></div>
      <div style="position:absolute;left:0;right:0;top:118px;text-align:center;color:#fff;font-family:Inter,sans-serif">
        <div style="width:96px;height:96px;margin:0 auto 18px;border-radius:50%;background:#8E96A3;font:600 44px/96px Inter,sans-serif">${esc(R.name[0])}</div>
        <div style="font:600 40px/1.1 Inter,sans-serif;letter-spacing:-.5px">${esc(R.name)}</div>
        <div style="margin-top:8px;font:400 19px/1.2 Inter,sans-serif;color:rgba(255,255,255,.72)">${esc(R.sub)}</div></div>
      ${btn(58, "#EB4D3D", "Odbij", 135)}${btn(254, "#34C759", "Prihvati", 0)}</div>`;
    /* v2: the proven rig, his LEFT hand (screen right: he faces us, so the right-hand geometry), sage sleeve from the bottom right */
    hand("k", [SKIN.b, "#C98F66"], [S2K.kenan, "#4C6A49"], true);
    const KF0 = { x: 96, y: 380, scale: 1.1, rotation: 3 }, KF1 = { x: 100, y: 430, scale: 1.1, rotation: 3.6 };
    frIn("#rigK", KF0, c.lift);
    frTo("#rigK", KF1, c.k1, 0.24, "power2.inOut");
    frOut("#rigK", c.decl, 0.2);
  }

  /* ================= S. Senad books himself on his sofa (the real client app: Kenan → Fade → only free times → 17:00 → Zakazano) ================= */
  {
    const phS = IPhone.create($("#phS"), { id: "ps", time: Z.booking.statusTime, battery: 81, glare: false });
    bookingFlow({ P: "", B: Z.booking, rig: "#rigS", ph: phS, hands: "", inT: c.phIn, tapB: c.tapB, svc: c.svc, tapS: c.tapS, roll: c.roll, stripeT: c.stripeT, tapZ: c.tapZ, done: c.done });
    showL("L-book", c.phIn - 0.01);
    /* v2: over his right shoulder (ne-dodje-b #mpov framing): the proven rig, his RIGHT hand, purple hoodie sleeve; the room in front */
    hand("s", [SKIN.a, "#D9A982"], [S2K.senad, "#55397E"], true);
    const SF0 = { x: -20, y: 60, scale: 1.32, rotation: 2 }, SF1 = { x: -21, y: 52, scale: 1.34, rotation: 2.3 };
    frIn("#rigS", SF0, c.phIn - 0.01);
    frTo("#rigS", SF1, c.phIn + 0.29, c.cafe2 - 0.14 - c.phIn - 0.29);
    frOut("#rigS", c.cafe2 - 0.14, 0.14);
  }

  /* ================= T. the table phone (second date): the lock screen fills with 9 × "Novi termin", one by one, quiet ================= */
  {
    const ph = IPhone.create($("#phT"), { id: "pt", time: Z.lock.time, battery: 88, glare: false });
    const N = Z.stack.length, at = c.cards;
    ph.content.innerHTML = lockScr(Z.lock.date, Z.lock.time) + Z.stack.map(([who, svc, hh], i) => ChairoNotif.html({ id: `st${i}`, title: Z.push.title, body: `${who}: ${svc}, sub 19.12. u ${hh}`, top: 268 })).join("");
    /* iOS-style list: the newest on top; older cards move down one slot (92 pt) per new one; from the 6th older one they tuck into a
       pile under the 5th (slivers 10 pt apart, smaller, behind) */
    const slot = (n) => (n < 5 ? { y: 92 * n, scale: 1, opacity: 1 } : { y: 368 + 10 * (n - 4), scale: 1 - 0.05 * (n - 4), opacity: n > 7 ? 0 : 1 });
    for (let i = 0; i < N; i++) {
      const sel = `#st${i}`; gsap.set(sel, { zIndex: 10 + i, transformOrigin: "50% 100%" });
      ChairoNotif.arrive(tl, sel, at[i], {});
      for (let j = i + 1; j < N; j++) { const a = slot(j - i - 1), b = slot(j - i); tl.fromTo(sel, a, Object.assign({}, b, { duration: 0.3, ease: "power2.out", ...IR }), at[j]); }
    }
  }

  /* ================= the END: burek's spoken glass quick CTA over the still-playing last shot (all at once; no logo, no counter) ================= */
  {
    const EC = Z.endCta;
    $("#eq0").textContent = EC.big[0]; $("#eq1").textContent = EC.big[1];
    $("#eq4").textContent = `${EC.ask} ↓`; $("#eq5").textContent = EC.barber;
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.3);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
