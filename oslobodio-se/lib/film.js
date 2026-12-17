/* lib/film.js: "I ti si se oslobodio", the real phones over the drawn world (lib/engine2d.js + episodes/oslobodio.js), one paused
   root timeline ("main"). Proven hand + arm = dolazim-27 / jesi-otvoren, unchanged.
     T  his phone, on the café table the whole time (r3): the push → 15:00 → Zakaži → Zakazano
     W  Monday (r4: after the ◀◀ rewind): the full day → Obavijesti me ako se oslobodi → Na listi čekanja
     S  Kenan's phone on the counter (Termin otkazan, Novi termin)
   Placed every frame from W2.tab / arms (the episode's poses). Seek-safe. */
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
    const bare = len === 0;   // oslobodio-se r2: len 0 = only the hand; the arm is drawn by the scene (one piece from the shoulder)
    const back = `<defs><linearGradient id="hb-sk-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm-${id}"><path id="hb-palm-p-${id}" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>` + M(`
      ${bare ? "" : `<path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>`}
      ${bare ? "" : `<path d="M${pt(80, -122)} L${pt(len, -122)} L${pt(len, 122)} L${pt(80, 122)} Z" fill="${s0}"/>
      <path d="M${pt(100, 98)} L${pt(len, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>${len < 1500 ? `<circle cx="${pt(len).split(" ")[0]}" cy="${pt(len).split(" ")[1]}" r="122" fill="${s0}"/>` : ""}
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${s1}" stroke-width="12" fill="none" stroke-linecap="round"/>`}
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
  const SKIN = P2.SKIN, CR = Z.colors.cream, I2 = "rgba(242,239,230,.6)", BK = Z.booking;
  Screens.injectCss();
  const E3 = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const hooks = (window.__frameHooks = window.__frameHooks || []);
  const W2 = window.W2, proj = W2.proj;
  const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, ...IR }, t);
  gsap.set("#glwrap", { filter: "none", scale: 1 });
  const ids = (html, p) => html.replace(/id="([^"]+)"/g, `id="${p}$1"`);

  /* ================= the lock screen + the Chairo pushes (iOS scale; the app icon = the chair) ================= */
  document.head.insertAdjacentHTML("beforeend", `<style>
    .cn{position:absolute;left:9px;right:9px;top:0;border-radius:24px;display:flex;gap:11px;align-items:center;padding:12px 14px 13px 12px;background:rgba(66,66,76,.94);box-shadow:inset 0 .5px 0 rgba(255,255,255,.16);color:#fff;font-family:Inter,system-ui,sans-serif;opacity:0}
    .cn .ci{width:40px;height:40px;border-radius:10px;flex:none;background:#141414;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.2)}
    .cn .cx{flex:1;min-width:0}.cn .ch{display:flex;justify-content:space-between;align-items:baseline;font:600 15px/19px Inter,sans-serif}.cn .ch span+span{font-weight:400;font-size:13px;color:rgba(255,255,255,.6)}
    .cn .cb{font:400 15px/19px Inter,sans-serif;color:rgba(255,255,255,.95)}
    .ts{position:absolute;inset:0;background:linear-gradient(180deg,#151515,#0c0c0c);color:${CR};font-family:Inter,system-ui,sans-serif;overflow:hidden}
    .ts .a{position:absolute;white-space:nowrap}.ts .c{left:0;right:0;text-align:center}
    .ts .ch2{position:absolute;left:50%;transform:translateX(-50%);height:29px;border-radius:15px;background:rgba(255,255,255,.09);display:flex;align-items:center;gap:7px;padding:0 13px;font:600 13px/1 Inter,sans-serif;white-space:nowrap}
    .ts .bt{position:absolute;left:18px;right:18px;top:767px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;font:600 17px/1 Inter,sans-serif}
  </style>`);
  const push = (id, title, body) => `<div class="cn" id="${id}"><div class="ci">${logoSvg(27, 24)}</div><div class="cx"><div class="ch"><span>${title}</span><span>sada</span></div><div class="cb">${body}</div></div></div>`;
  const lockHTML = (p, pushes) => ids(Screens.lock(), p) + pushes;

  /* ================= step 3/3 of the booking flow (screens 05-03, 02-05; points of a 390 pt screen) ================= */
  const CALI = '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', BELL = '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 8h-17C3.5 16 6 15 6 9M10 20.5h4"/>', BACK = '<path d="M19 12H5M11 6l-6 6 6 6"/>', PLUS = '<path d="M12 5v14M5 12h14"/>', PEN = '<path d="M4 20l1-4L16 5l3 3L8 19z"/>';
  const DAYS = [["Srijeda", "16. decembar"], ["Četvrtak", "17. decembar"], ["Petak", "18. decembar"], ["Subota", "19. decembar"], ["Ponedjeljak", "21. decembar"]];
  const row = (off, main, sub, left) => { const aw = Math.abs(off), h = left ? 50 : 62, y = 447 + off * h - Math.sign(off) * [0, 0, h * 0.14][aw], sy = [1, 0.8, 0.5][aw], op = [1, 0.42, 0.15][aw];
    return `<div class="a" style="${left ? "left:30px" : "right:32px"};top:${y}px;transform:translateY(-50%) scale(${[1, 0.82, 0.82][aw]},${sy});transform-origin:${left ? "left" : "right"} center;opacity:${op}">${left ? `<div style="font:700 ${off ? 18 : 21}px/23px Inter,sans-serif;letter-spacing:-.5px">${main}</div><div style="font:400 14px/18px Inter,sans-serif;color:${I2}">${sub}</div>` : `<div style="font:700 60px/64px Inter,sans-serif;letter-spacing:-3px">${main}</div>`}</div>`; };
  const step3 = (p, full) => `<div class="ts" id="${p}step">
    <div class="a" style="left:18px;top:76px;width:33px;height:33px;border-radius:50%;background:rgba(255,255,255,.13);display:flex;align-items:center;justify-content:center">${ico(BACK, 17, CR, 2.2)}</div>
    <div class="a" style="right:18px;top:85px;font:600 13px/16px Inter,sans-serif;color:${I2}">3/3</div>
    ${[0, 1, 2].map((i) => `<div class="a" style="left:${18 + i * 120}px;top:125px;width:114px;height:3px;border-radius:2px;background:${CR}"></div>`).join("")}
    <div class="a" style="left:18px;top:140px">${Screens.titleHTML([{ mark: "Kenan" }, " mi radi"], 28)}${Screens.titleHTML([{ mark: "šišanje" }, ","], 28)}${Screens.titleHTML(full ? ["u ", { mark: "petak" }] : ["u ", { mark: "petak" }, " u ", { mark: "15:00" }], 28)}</div>
    <div class="a" style="left:14px;right:14px;top:397px;height:100px;border-radius:29px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)"></div>
    ${[-2, -1, 0, 1, 2].map((o) => row(o, DAYS[o + 2][0], DAYS[o + 2][1], 1)).join("")}
    ${full ? `<div class="a" id="${p}note" style="right:30px;top:433px;width:212px;height:27px;border-radius:9px;text-align:right;padding-right:4px;box-sizing:border-box;font:400 13px/27px Inter,sans-serif;color:${I2}">Nema slobodnih termina ovaj dan.</div>` : row(0, "15:00", "", 0)}
    <div class="ch2" style="top:576px">${ico(CALI, 14, CR)}Drugi datum</div>
    <div class="a c" style="top:615px;font:600 15px/19px Inter,sans-serif;color:${full ? I2 : CR}">Petak, 18. decembar · ${full ? "sve zauzeto" : "15:00 – 15:30"}</div>
    ${full ? `<div class="ch2" id="${p}bell" style="top:643px">${ico(BELL, 15, CR)}Obavijesti me ako se oslobodi</div>
      <div class="a c" id="${p}join" style="top:648px;font:600 14px/19px Inter,sans-serif;visibility:hidden"><span style="display:inline-flex;align-items:center;gap:7px">${ico('<path d="M5 12.5 10 17.5 19 7"/>', 15, "#8FE3A0", 2.6)}Na listi čekanja<span style="font-weight:400;color:${I2};text-decoration:underline;margin-left:6px">Odjavi</span></span></div>
      <div class="a c" style="top:678px;font:400 12.5px/16px Inter,sans-serif;color:${I2}">Javit ćemo ti ako se ovaj dan nešto oslobodi.</div>`
      : `<div class="a c" style="top:735px;font:600 14px/17px Inter,sans-serif;color:${I2}"><span style="display:inline-flex;align-items:center;gap:7px">${ico(PLUS, 15, I2, 2.6)}Dodaj osobu<span style="width:12px"></span>${ico(PEN, 14, I2)}Dodaj napomenu za salon</span></div>`}
    <div class="bt" id="${p}btn" style="background:${full ? "rgba(255,255,255,.13)" : "#515151"};color:${full ? "rgba(242,239,230,.45)" : "#fff"}">${full ? "Zakaži" : "Zakaži · 15 KM"}</div><div class="hi"></div></div>`;
  const doneHTML = (p) => ids(Screens.done(), p);
  const doneOn = (p) => gsap.set(`#${p}done`, { autoAlpha: 1 });

  /* ================= T: on the table ================= */
  const phones = {};
  const mk = (K, time) => (phones[K] = IPhone.create($(`#ph${K}`), { id: `p${K.toLowerCase()}`, time, carrier: undefined, battery: 72, glare: false }));
  {
    const ph = mk("T", ""); ph.content.innerHTML = lockHTML("t", push("tpush", Z.push.title, Z.push.body)) + step3("f", false) + doneHTML("g");
    tl.fromTo("#tpush", { opacity: 0, y: 206, scale: 0.92 }, { opacity: 1, y: 236, scale: 1, duration: 0.22, ease: "power3.out", ...IR }, c.buzz);
    gsap.set("#tpush", { opacity: 0, y: 206 });
  }
  /* r3: the waitlist push opens the booking flow on its day, on the time step (booking-flow-modal.tsx: view "time"), the first free time
     already on the wheel; the next tap is Zakaži · 15 KM. Two taps in all, as in the app. */
  {
    gsap.set("#fstep", { visibility: "hidden" });
    tl.fromTo("#tpush", { scale: 1 }, { scale: 0.95, duration: 0.05, yoyo: true, repeat: 1, ...IR }, c.tapP - 0.02);
    flip("#fstep", "visibility", "hidden", "inherit", c.opened); tl.fromTo("#fstep", { y: 500 }, { y: 0, duration: 0.2, ease: "power3.out", ...IR }, c.opened);
    tl.fromTo("#fbtn", { scale: 1 }, { scale: 0.94, duration: 0.05, yoyo: true, repeat: 1, ...IR }, c.tapZ - 0.02);
    flip("#fstep", "visibility", "inherit", "hidden", c.done);
    tl.fromTo("#gdone", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, ...IR }, c.done);
    const tick = $("#gdn-tick"), len = tick.getTotalLength(); gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.3, ease: "power2.out", ...IR }, c.done + 0.04);
  }
  gsap.set(["#rigT", "#rigW", "#rigS"], { autoAlpha: 0 });
  /* the arms drawn over the phone on the table (world units, the Z 1000 plane) */
  $("#w2o").innerHTML = `<svg width="1" height="1" overflow="visible" style="position:absolute;left:0;top:0"><defs><filter id="armbl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur id="armblG" stdDeviation="0 0"/></filter></defs>${W2.zLimb("oR", "#3F6E8C", "#335B75", SKIN.a, 30)}${W2.zLimb("oL", "#3F6E8C", "#335B75", SKIN.a, 30)}</svg>`;
  hooks.push((t) => {
    const cafe = W2.SETS.cafe && W2.SETS.cafe.vis, C = W2.cams.cafe || W2.curC, k = cafe ? 1000 / (1000 - C.z) : 1;
    const T1 = W2.tab, on = cafe && T1 && T1.t === t && T1.on;
    if (on) { const [x, y] = proj(1000, T1.x, T1.y, C); gsap.set("#rigT", { autoAlpha: 1, x: x - 540, y: y - 960, scale: T1.s * k, rotation: T1.rot || 0 }); } else gsap.set("#rigT", { autoAlpha: 0 });
    const A = W2.arms, ov = $("#w2o");
    if (cafe && A && A.t === t) {
      ov.style.visibility = "visible"; ov.style.transform = `translate(${(540 - k * C.x).toFixed(2)}px,${(960 - k * C.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
      [["oR", A.r], ["oL", A.l]].forEach(([id, q]) => W2.limb(id, q.S, q.E, q.H, { sleeve: q.held ? 1 : 0.62, noHand: q.held, point: q.point, flip: q.flip, ang: q.ang }));
    } else ov.style.visibility = "hidden";
    /* r3: a quick snap-back smears the arm a little (never a one-frame jump) */
    const sp = cafe && A && A.t === t && A.sp ? A.sp : [0, 0], bx = Math.min(5, Math.max(0, Math.abs(sp[0]) - 8) * 0.12), by = Math.min(7, Math.max(0, Math.abs(sp[1]) - 8) * 0.12);
    $("#armblG").setAttribute("stdDeviation", `${bx.toFixed(2)} ${by.toFixed(2)}`); $("#oR").setAttribute("filter", bx + by > 0.2 ? "url(#armbl)" : "none");
  });

  /* a phone held steady in a framing: the proven hand + the upper arm from a shoulder (screen px) */
  function steady(K, cx, cy, s, fore, mirror, sh, w0, a, b) {
    mountHand(`#rig${K}`, `h${K.toLowerCase()}`, [SKIN.a, "#D9A37C"], ["#3F6E8C", "#335B75"], mirror, fore);
    const m = mirror ? 1 : -1, el = [cx + s * m * (110 + 0.62 * fore), cy + s * (510 + 0.785 * fore)];
    $(`#arm${K}`).innerHTML = armSvg(sh, el, w0, 122 * s, "#3F6E8C");
    tl.set(`#rig${K}`, { x: cx - 540, y: cy - 960, scale: s, rotation: 0 }, a); show(`#rig${K}`, a); show(`#arm${K}`, a); hide(`#rig${K}`, b); hide(`#arm${K}`, b);
  }
  /* ================= W: Monday ================= */
  {
    const ph = mk("W", Z.clock.mon); ph.content.innerHTML = step3("w", true); const tap = mkTap(touchOf(ph));
    steady("W", 668, 1050, 1.58, 120, false, [320, 1060], 90, c.mon - W2.RIP, c.cafe + W2.RIP);
    stripe("#wnote", c.full, 0.5, { w: 70, width: 212 });
    /* r3: the dot presses and is off the glass (c.tapW + 0.14) before "Na listi čekanja" shows (c.joined = + 0.22) */
    tap({ x: 195, y: 658 }, c.tapW);
    tl.fromTo("#wbell", { scale: 1, xPercent: -50, x: 0 }, { scale: 0.95, xPercent: -50, x: 0, duration: 0.05, yoyo: true, repeat: 1, ...IR }, c.tapW - 0.04);
    gsap.set("#wbell", { xPercent: -50, x: 0, left: "50%" });
    flip("#wbell", "visibility", "inherit", "hidden", c.joined); flip("#wjoin", "visibility", "hidden", "inherit", c.joined);
    tl.fromTo("#wjoin", { scale: 0.92 }, { scale: 1, duration: 0.16, ease: "power3.out", ...IR }, c.joined);
  }
  /* r4: the ◀◀ rewind to Monday (dolazim-27: OSD, tracking lines, a slight shake) and a short ▶▶ back to the café */
  {
    let was = "";
    hooks.push((t) => {
      const a = t >= c.rew && t < c.mon + 0.25, b = t >= c.ff && t < c.cafe + 0.14, on = a || b, key = on ? `${t}` : "0";
      if (key === was) return; was = key;
      $("#vhs").style.visibility = on ? "visible" : "hidden"; $("#vhs").style.opacity = on ? "1" : "0";
      $("#vhsA").textContent = a ? "◀◀" : "▶▶"; $("#vhsS").style.display = a ? "" : "none"; $("#vhsA").parentNode.style.opacity = a && t >= c.mon ? "0" : "1";
      const u = a ? t - c.rew : c.cafe + 0.14 - t; $("#vhsBars").style.transform = `translateY(${((u * 2400) % 380 - 380).toFixed(1)}px)`;
      $("#stage").style.transform = on ? `translateX(${(Math.sin(t * 90) * 6).toFixed(2)}px) skewX(${(Math.sin(t * 47) * 1.2).toFixed(2)}deg) scale(1.035)` : "none";
    });
  }
  /* ================= S: Kenan's phone, upright on its stand on the counter ================= */
  {
    const ph = mk("S", ""); ph.content.innerHTML = lockHTML("s", Z.kenPush.map(([a, b], i) => push(`sp${i}`, a, b)).join(""));
    gsap.set(["#sp0", "#sp1"], { opacity: 0, y: 236 });
    tl.fromTo("#sp1", { opacity: 0, y: 206, scale: 0.92 }, { opacity: 1, y: 236, scale: 1, duration: 0.2, ease: "power3.out", ...IR }, c.p1);
    tl.fromTo("#sp1", { y: 236 }, { y: 322, duration: 0.22, ease: "power2.inOut", ...IR }, c.p2);
    tl.fromTo("#sp0", { opacity: 0, y: 200, scale: 0.92 }, { opacity: 1, y: 236, scale: 1, duration: 0.24, ease: "power3.out", ...IR }, c.p2 + 0.04);
    /* r2: a real-sized phone on a small stand, on the counter right in front of the lens (Z KPH.z): the depth makes it big, and the camera
       moves in on it. The stand and the soft contact shadow ride on the rig. */
    $("#rigS").insertAdjacentHTML("afterbegin", `<svg class="phand back" width="1" height="1" overflow="visible" aria-hidden="true"><ellipse cx="20" cy="478" rx="262" ry="30" fill="rgba(50,24,8,.18)"/><ellipse cx="12" cy="474" rx="222" ry="22" fill="rgba(50,24,8,.22)"/><path d="M-70 200 H70 L104 470 H-104Z" fill="#23262B"/><rect x="-176" y="448" width="352" height="34" rx="15" fill="#2F333A"/></svg>`);
    $("#rigS").insertAdjacentHTML("beforeend", `<svg class="phand front" width="1" height="1" overflow="visible" aria-hidden="true"><rect x="-122" y="428" width="244" height="36" rx="13" fill="#3D424A"/><rect x="-108" y="433" width="216" height="6" rx="3" fill="rgba(255,255,255,.16)"/></svg>`);
    hooks.push((t) => { const on = t >= c.shop && t < c.fri; if (!on) { gsap.set("#rigS", { autoAlpha: 0 }); return; }
      const C = W2.curC, K = W2.kph, k = 1000 / (K.z - C.z), [x, y] = proj(K.z, K.x, K.y, C); gsap.set("#rigS", { autoAlpha: 1, x: x - 540, y: y - 960, scale: K.s * k }); });
  }

  /* ================= the END: the dolazim-27 v5 glass outro over the still-playing shop ================= */
  {
    const E = Z.endCta, LN = ["Pošalji ovo frizeru", "kod kojeg ne možeš", "uhvatiti termin."];
    LN.forEach((s, i) => { $(`#eq${i}`).textContent = s; });
    $("#eq2").style.display = ""; [616, 712, 808].forEach((y, i) => { $(`#eq${i}`).style.top = `${y}px`; });
    $("#eq5").textContent = E.barber;
    { const e = $("#eq2"), m = /^(.*)(\S)([.?!])$/.exec(e.textContent); if (m) e.innerHTML = `${esc(m[1])}<span style="letter-spacing:-0.1em">${esc(m[2])}</span>${m[3]}`; }
    if (LN.join(" ") !== E.lines[0]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.1);
  }
  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
