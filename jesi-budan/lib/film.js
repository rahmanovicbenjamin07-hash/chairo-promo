/* "Senad, jesi budan?": the DOM layer over the drawn world (lib/budan2d.js), on ONE paused root timeline ("main"). From
   frizer-me-ostavio-b lib/film.js (the held phone with forearms, the real client app flow, the glass CTA):
     A   Kenan's phone in Amra's hand (held LOW, her face above it): the lock-screen message, the chat history she scrolls UP;
         two weeks later the one quiet "Novi termin" push
     S   Senad's phone in the chair: Kenan → Fade → only free times → 07:00 → Zakazano
     K   Kenan sat up: Stalni termin for Senad (svake 2 sedmice, utorkom 07:00)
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
  gsap.set(["#rigA", "#rigS", "#rigK"], { autoAlpha: 0 });
  /* a low-held phone: its top edge at screen y `top` (the scene stays readable above it), scale s */
  const LOW = (s, top = 800) => frameAt(195, 422, PX, top + 422 * s, s);

  /* ================= 1. the world: soft + darker only behind Senad's app (the bedroom phones are held low, the faces stay sharp) ================= */
  {
    const win = (a, b, t, e = 0.2) => smooth(a - e, a + 0.05, t) * (1 - smooth(b - 0.05, b + e, t));
    const filterAt = (t) => {
      const soft = Math.max(win(c.phIn, c.phOut, t), win(c.ban, c.kz, t));   // v8: also soft behind the Novi termin banner shot
      const br = lerp(1, 0.9, soft), bl = 7 * soft;
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)`, scale: +(1 + 0.04 * soft).toFixed(4) };
    };
    let last = "";
    for (let i = 0; i <= Math.ceil(TOTAL * FPS); i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
  }

  /* ================= the lock screen + its notification (true iOS size, the established banner look) ================= */

  const lockHTML = (date, note) => Screens.lock().replace(/<div class="ldate">[^<]*<\/div>/, `<div class="ldate">${esc(date)}</div>`).replace('<div class="nl" id="lk-nl"></div>', `<div class="nl">${note}</div>`).replace(/id="lk[^"]*"/g, "");
  const note = (top, icon, iconBg, head, ago, msg, idd) => `<div class="nb" id="${idd}" style="top:${top}px"><div class="ai" style="background:${iconBg}">${icon}</div><div class="tx"><div class="h"><span>${esc(head)}</span><span>${esc(ago)}</span></div><div class="m">${msg}</div></div></div>`;
  const chatIcon = ico(CHAT_IC, 24, "#fff", 2.2);
  const chairIcon = logoSvg(30, 27, 56);

  /* ================= rig A: Kenan's phone in Amra's hand (held low, her face above it) ================= */
  const CH = Z.chat;
  function chatHTML() {
    let y = 150, h = ""; const pos = {};
    CH.hist.forEach(([day, msgs]) => { h += `<div class="dv" style="top:${y}px">${esc(day)}</div>`; y += 30;
      msgs.forEach((m) => { const two = m.length > 26; pos[m] = { y, h: two ? 60 : 39 }; h += `<div class="bb th" id="cm${Object.keys(pos).length}" style="top:${y}px">${esc(m)}</div>`; y += (two ? 60 : 39) + 8; }); y += 14; });
    return { pos, len: y, html: `<div class="ms"><div id="chL" style="position:absolute;left:0;right:0;top:0;height:${y}px">${h}</div>
      <div class="hd">${ab(14, 66, 26, 30, "", ico(CHEV_L, 26, "#F5F5F7", 2.4))}<div class="av" style="position:absolute;left:44px;top:62px;width:40px;height:40px;background:#8E6FB8;font-size:17px">S</div><div class="nm">${esc(CH.name)}</div><div class="sb">${esc(CH.sub)}</div></div>
      <div class="ft"><div class="in">Poruka…</div>${ab(342, 20, 26, 26, "", ico(MIC, 24, "#F5F5F7", 2))}</div></div>` };
  }
  const phA = IPhone.create($("#phA"), { id: "pa", time: "2:47", battery: 23, glare: false });
  $("#rigA").insertAdjacentHTML("beforeend", handsSvg(SKIN.a, "#D9708C"));
  layer(phA, "A-lock", lockHTML(Z.lock.date, note(232, chatIcon, "#4C5BD4", CH.name, CH.ago, esc(CH.hist[CH.hist.length - 1][1].slice(-1)[0]), "nbS")), true);
  const CHT = chatHTML(); layer(phA, "A-chat", CHT.html, false);
  layer(phA, "A-lock2", lockHTML(Z.lock.date2, note(232, chairIcon, "#000", Z.push.app, Z.push.when, `<b>${esc(Z.push.title)}</b><br>${esc(Z.push.body)}`, "nbC").replace('class="nb" id="nbC" style="', 'class="nb" id="nbC" style="height:92px;')), false);
  {
    const S0 = LOW(1.85, 800), S1 = LOW(2.05, 780);
    gsap.set("#rigA", { x: S0.x, y: S0.y, scale: S0.scale, rotation: 0, autoAlpha: 1 }); RS["#rigA"] = S0;
    rigTo("#rigA", S1, 0.05, c.chat - 0.1, "sine.out");
    /* the chat opens at the top of today's thread; she reads DOWN, oldest → newest: each message lands at pt ≈ 300 under her eyes */
    const msgs = CH.hist.flatMap(([, m]) => m), at = (m) => CHT.pos[m].y + CHT.pos[m].h / 2;
    const off = (m) => 300 - at(m);
    const n = msgs.length, M = [msgs[n - 4], msgs[n - 3], msgs[n - 2], msgs[n - 1]];   // Sutra · Niko · Fali · Jesi budan
    gsap.set("#chL", { y: off(M[0]) });
    showL("A-chat", c.chat); hideL("A-lock", c.chat + 0.22);
    tl.fromTo("#A-chat", { y: 844 }, { y: 0, duration: 0.22, ease: "power3.out", ...IR }, c.chat);
    rigTo("#rigA", S0, c.chat, 0.3);
    const scroll = (from, to, t) => move("#chL", { y: off(from) }, { y: off(to) }, t, 0.3, "power3.out");
    scroll(M[0], M[1], c.m3); scroll(M[1], M[2], c.m4); scroll(M[2], M[3], c.m5);
    const idx = (m) => msgs.indexOf(m) + 1;
    [[M[0], c.m2], [M[1], c.m3], [M[2], c.m4]].forEach(([m, t]) => { stripe(`#cm${idx(m)}`, t + 0.25, 0.5, { w: 70, width: 270 }); });
    rigOut("#rigA", c.lamp, 0.18);
    /* two weeks later: she takes his phone off the nightstand: the one quiet push, true size, the camera (rig) pushes in */
    flip("#A-chat", "visibility", "inherit", "hidden", c.lapse); showL("A-lock2", c.lapse);
    /* v8 (owner): no long hold on the lock screen: the phone is its own shot (c.ban → c.kz), the banner centred, the camera pushes in */
    const BAN = (s) => frameAt(195, 278, PX, 1120, s);   // the banner's centre (phone y 232 + 46) at screen (540, 1120)
    rigIn("#rigA", BAN(2.25), c.ban);
    tl.fromTo("#nbC", { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.26, ease: "power3.out", ...IR }, c.ban + 0.1);
    rigTo("#rigA", BAN(2.5), c.ban + 0.3, Math.max(0.4, c.kz - c.ban - 0.3), "sine.inOut");
    stripe("#nbC", c.ban + 0.4, 0.5, { w: 80, width: 372 });
    rigOut("#rigA", c.kz, 0.18);
  }

  /* ================= rig S: Senad's phone in the chair (his hands from under the cape): the real client app ================= */
  {
    const phS = IPhone.create($("#phS"), { id: "ps", time: "07:04", battery: 76, glare: false });
    bookingFlow({ P: "", B: Z.booking, rig: "#rigS", ph: phS, hands: handsSvg(SKIN.a, "#2B3A66"), inT: c.phIn, tapB: c.tapB, svc: c.svc, tapS: c.tapS, roll: c.roll, stripeT: c.stripeT, tapZ: c.tapZ, done: c.done });
    showL("L-book", c.phIn - 0.01);
    const V = (py, sy, s) => frameAt(195, py, PX, sy, s);
    const card = V(470, 1080, 1.45), svcV = V(470, 1060, 1.6), timeV = V(452, 1020, 1.78), ctaV = V(640, 1120, 1.6), doneV = V(260, 900, 1.72);
    rigIn("#rigS", card, c.phIn);
    rigTo("#rigS", svcV, c.tapB + 0.06, 0.3);
    rigTo("#rigS", timeV, c.tapS + 0.04, 0.34);
    rigTo("#rigS", ctaV, Math.max(c.tapS + 0.42, c.tapZ - 0.28), 0.24);
    rigTo("#rigS", doneV, c.done, 0.3, "power3.out");
    driftR("#rigS", c.done + 0.3, c.phOut - 0.02, 1.03);
    rigOut("#rigS", c.phOut - 0.02, 0.16);
  }

  /* ================= rig K: Kenan sat up, his hands: Stalni termin for Senad (Amra over his shoulder above it) ================= */
  {
    const ST = Z.stalni, CREAM = "#F2EFE6";
    const sv = (d, s, col, w) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${col || CREAM}" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;flex:none">${d}</svg>`;
    const REP = (s, col) => sv('<path d="M17 2.5l3 3-3 3"/><path d="M4 11.5v-1a5 5 0 0 1 5-5h11"/><path d="M7 21.5l-3-3 3-3"/><path d="M20 12.5v1a5 5 0 0 1-5 5H4"/>', s, col);
    const OK = (s, col) => sv('<path d="M5 12.5 L10 17.5 L19 7"/>', s, col || CREAM, 2.8);
    const X = sv('<path d="M6 6 L18 18 M18 6 L6 18"/>', 18, CREAM, 2.2);
    const who = `<div class="pg" id="kWho">
        ${ab(18, 58, 40, 40, "", X, "display:flex;align-items:center")}
        <div class="ttl" style="position:absolute;left:18px;top:104px">${esc(ST.who)}</div>
        <div class="seg" style="top:154px"><span class="on" id="kSegOn"></span>
          <span class="lb" style="left:0;color:#141414" id="kSegA">${esc(ST.once)}</span><span class="lb" style="left:0;opacity:0" id="kSegA2">${esc(ST.once)}</span>
          <span class="lb" style="left:50%" id="kSegB">${REP(15)}${esc(ST.series)}</span><span class="lb" style="left:50%;color:#141414;opacity:0" id="kSegB2">${REP(15, "#141414")}${esc(ST.series)}</span></div>
        <div class="dim2" style="position:absolute;left:24px;top:214px;font-size:13px;font-weight:700">${esc(ST.recent)}</div>
        <div class="card" style="position:absolute;left:18px;right:18px;top:238px;padding:6px">${ST.rows.map(([n, s2, col], i) => `<div class="lrow" id="kr${i}"><span class="hl"></span><span class="av2" style="background:${col}">${n[0]}</span><div><div class="nm" id="krn${i}">${esc(n)}</div><div class="rs" id="krs${i}">${esc(s2)}</div></div></div>`).join("")}</div>
        <div class="btn" id="kNext" style="top:452px;bottom:auto">${esc(ST.next)}</div></div>`;
    const time = `<div class="pg" id="kTime" style="visibility:hidden">
        <div class="dim2" style="position:absolute;left:18px;top:66px;font-size:13px;font-weight:700">${esc(ST.step)}</div>
        <div class="ttl" style="position:absolute;left:18px;top:96px">${esc(ST.t1)}<br><span class="u">${esc(ST.t2)}</span></div>
        <div class="dim2" style="position:absolute;left:18px;top:196px;display:flex;gap:7px;font-size:14px;font-weight:700">${REP(15, "rgba(242,239,230,.6)")}${esc(ST.repeats)}</div>
        <div style="position:absolute;left:18px;right:18px;top:226px;display:flex;gap:8px">${ST.chips.map((ch, i) => `<span class="chip" id="kc${i}"><span class="on2"></span><span class="tx2" id="kct${i}">${esc(ch)}</span></span>`).join("")}</div>
        <div class="dim2" style="position:absolute;left:18px;right:18px;top:280px;font-size:13px">${esc(ST.line)}</div>
        <div class="btn" id="kSend" style="top:318px;bottom:auto">${esc(ST.send)}</div></div>`;
    const sent = `<div class="pg" id="kSent" style="visibility:hidden">
        <div class="rise" style="position:absolute;left:18px;top:70px;width:56px;height:56px;border-radius:50%;background:#515151;display:flex;align-items:center;justify-content:center">${OK(24)}</div>
        <div class="dim2 rise2" style="position:absolute;left:18px;top:142px;font-size:14px">${esc(ST.sentK)}</div>
        <div class="rise3" style="position:absolute;left:18px;top:166px;font-size:34px;font-weight:700;letter-spacing:-1px;line-height:1.22">${esc(ST.sent1)}<br><span class="u">${esc(ST.sent2)}</span></div>
        <div class="card rise4" style="position:absolute;left:18px;right:18px;top:270px;height:74px;display:flex;align-items:center;gap:12px;padding:0 14px"><span style="width:44px;height:44px;border-radius:50%;background:#8E6FB8;color:#141414;font-weight:700;display:flex;align-items:center;justify-content:center">S</span><div><div style="font-size:16px;font-weight:700">Senad</div><div class="dim2" style="font-size:12.5px">Fade · 30 min</div></div><b style="margin-left:auto;font-size:16px">15 KM</b></div></div>`;
    const phK = IPhone.create($("#phK"), { id: "pk", time: "2:49", battery: 22, glare: false });
    phK.content.innerHTML = `<div class="lay" style="visibility:visible"><div class="ap">${who}${time}${sent}</div></div>`;
    $("#rigK").insertAdjacentHTML("beforeend", handsSvg(SKIN.b, "#D9A53A"));
    const tapK = mkTap(touchOf(phK));
    rigIn("#rigK", LOW(1.8, 760), c.stIn);
    rigTo("#rigK", LOW(1.92, 748), c.stIn + 0.3, Math.max(0.3, c.sent - c.stIn - 0.3), "sine.inOut");   // v8: the camera keeps pushing in through the taps
    tapK({ x: 293, y: 176 }, c.t1);
    tl.fromTo("#kSegOn", { x: 0 }, { x: 177, duration: 0.2, ease: "power3.inOut", ...IR }, c.t1 + 0.01);
    flip("#kSegA", "opacity", 1, 0, c.t1 + 0.05); flip("#kSegA2", "opacity", 0, 1, c.t1 + 0.05); flip("#kSegB", "opacity", 1, 0, c.t1 + 0.12); flip("#kSegB2", "opacity", 0, 1, c.t1 + 0.12);
    tapK({ x: 160, y: 275 }, c.t2);
    tl.fromTo("#kr0 .hl", { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, c.t2 + 0.01);
    tl.fromTo(["#krn0", "#krs0"], { color: "rgba(242,239,230,1)" }, { color: "#141414", duration: 0.12, ...IR }, c.t2 + 0.01);
    tapK({ x: 195, y: 478 }, c.t3);
    tl.fromTo("#kNext", { scale: 1 }, { scale: 0.96, duration: 0.06, yoyo: true, repeat: 1, ...IR }, c.t3 - 0.03);
    flip("#kWho", "visibility", "inherit", "hidden", c.t3 + 0.04);
    Screens.reveal(tl, "#kTime", c.t3 + 0.04, { items: [[".ttl", 0], [".chip", 0.04], [".btn", 0.08]], y: 10, dur: 0.18 });
    flip("#kTime", "visibility", "hidden", "inherit", c.t3 + 0.04);
    const c1 = document.querySelector("#kc1"); const cx = c1 ? 18 + 8 + 0 : 0;
    tapK({ x: 170, y: 244 }, c.t4);
    tl.fromTo("#kc1 .on2", { opacity: 0 }, { opacity: 1, duration: 0.1, ...IR }, c.t4 + 0.01);
    tl.fromTo("#kct1", { color: "#F2EFE6" }, { color: "#141414", duration: 0.1, ...IR }, c.t4 + 0.01);
    tapK({ x: 195, y: 344 }, c.t5);
    tl.fromTo("#kSend", { scale: 1 }, { scale: 0.96, duration: 0.06, yoyo: true, repeat: 1, ...IR }, c.t5 - 0.03);
    flip("#kTime", "visibility", "inherit", "hidden", c.sent);
    Screens.reveal(tl, "#kSent", c.sent, { y: -14, dur: 0.26 });
    flip("#kSent", "visibility", "hidden", "inherit", c.sent);
    rigTo("#rigK", LOW(2.0, 730), c.sent + 0.05, 0.4, "power2.out");
    rigOut("#rigK", c.stOut, 0.2);
  }

  /* ================= the END: frizer-me-ostavio's glass quick CTA over the still-playing bedroom (all at once; no logo, no counter) ================= */
  {
    const E = Z.endCta;
    $("#eq0").textContent = "Jel imaš ti Senada"; $("#eq1").textContent = "koji te poželio?";            // v6: big = the question (comment bait)
    $("#eq2").textContent = "Pošalji ovo frizeru"; $("#eq3").textContent = "kojem treba aplikacija.";  // v7: under the question (order: gold ask → question → this → pill, index.html #endq)
    $("#eq4").textContent = `${E.ask} ↓`; $("#eq5").textContent = E.barber;
    if (`${$("#eq0").textContent} ${$("#eq1").textContent}` !== E.lines[0] || `${$("#eq2").textContent} ${$("#eq3").textContent}` !== E.lines[1]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.3);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
