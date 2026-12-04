/* "Dedo Hamo" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
     1  the hook: the 3D shop (blurred, Kenan cutting) + the TikTok "reply to comment" sticker → it flies past the camera
     2  Dedo's living room (lib/shop3d.js): the phone on the side table lights up → the orbit dive onto it → the 2D phone (A):
        Kenan's message + the link card → tap → the web booking page (frizer → usluga → dan i vrijeme → podaci → kod → zakazan)
     3  a rail pan to Kenan's phone (B): ONE push "Novi termin"
     4  the turn: logo + "Chairo" + Besplatno, at once (a burst) → it flies past → the shop next morning (sharp, 3D)
     5  the CTA: a generic messenger (C) — send this video to a barber → the logo draws + a comment field types the answer
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set (they revert on backwards seeks). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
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
  function drawLogo(svg, t0, E) {
    const strokes = [...svg.querySelectorAll("path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; const ease = gsap.parseEase("power3.inOut"); while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo(svg, { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
  }
  let nSweep = 0;
  function stripe(el, t, d, o = {}) {
    if (typeof el === "string") el = $(el);
    const w = document.createElement("span"), BW = o.w || 120;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "sweep"; w.id = `sweep${nSweep++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = o.width || el.offsetWidth, x0 = -BW, x1 = W + BW / 2;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + d * 0.8);
  }
  const LOGO_IN = $("#e-logo").innerHTML;
  const logoSvg = (w, h, sw = 52) => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  function touchOf(ph) { const t = document.createElement("div"); t.className = "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", immediateRender: false }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  const push = (from, to, t) => {
    show(to, t);
    move(to, { x: 390 }, { x: 0 }, t, 0.28, "power3.out");
    move(from, { x: 0 }, { x: -110 }, t, 0.28, "power3.out");
    hide(from, t + 0.3);
    $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
  };
  const relP = (ph) => (sel) => { const C0 = ph.content.getBoundingClientRect(), r = (typeof sel === "string" ? $(sel) : sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2 }; };
  const press = (sel, t, bg) => tl.to(sel, { backgroundColor: bg || "rgba(255,255,255,0.16)", scale: 0.985, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
  // the phone: SC 2.05 = 800 px wide (x 140–940), 1730 px tall, centre y 1000 (rig y PY0 = 40); the 3D dive lands on this size
  const SC = Z.phone.sc, PY0 = Z.phone.y;

  /* ================= 1. the hook: the "reply to comment" sticker over the blurred shop; it flies past the camera ================= */
  {
    const S = Z.sticker;
    $("#st-l").innerHTML = `${esc(S.label)} <b>${esc(S.user)}</b>`;
    $("#st-x").textContent = S.text;
    // frame 0: already there + readable (a small settle, no fade); a gentle float while it is read
    tl.fromTo("#sticker", { scale: 0.94 }, { scale: 1, duration: 0.45, ease: "back.out(1.6)", immediateRender: true }, 0);
    bake("#sticker .si", 0, c.stickOut, (t) => ({ y: 5 * Math.sin(t * 2.2), rotation: 0.4 * Math.sin(t * 1.5) }), 15);
    tl.to("#sticker", { scale: 4.6, y: 160, duration: 0.42, ease: "power2.in" }, c.stickOut);
    tl.to("#sticker", { opacity: 0, duration: 0.2, ease: "power1.in" }, c.stickOut + 0.2);
    hide("#sticker", c.stickOut + 0.44);
  }

  /* ================= 2. the 3D layer's look over time (blur behind the phones; sharp for the two 3D scenes) ================= */
  {
    const LIVE = "grayscale(0) brightness(1) blur(0px)", HOOK = "grayscale(0) brightness(0.78) blur(9px)", WHIP = "grayscale(0) brightness(1.12) blur(26px)";
    const SOFT = "grayscale(0) brightness(0.62) blur(16px)", DARK = "grayscale(0) brightness(0.4) blur(20px)";
    gsap.set("#glwrap", { filter: HOOK });
    tl.fromTo("#glwrap", { filter: HOOK }, { filter: WHIP, duration: 0.2, ease: "power2.in", immediateRender: false }, c.home - 0.2);
    tl.fromTo("#glwrap", { filter: WHIP }, { filter: LIVE, duration: 0.45, ease: "power2.out", immediateRender: false }, c.home);
    tl.fromTo("#glwrap", { filter: LIVE }, { filter: SOFT, duration: 0.4, ease: "power2.inOut", immediateRender: false }, c.dive1 - 0.12);
    tl.fromTo("#glwrap", { filter: SOFT }, { filter: DARK, duration: 0.35, ease: "power2.out", immediateRender: false }, c.turn);
    tl.fromTo("#glwrap", { filter: DARK }, { filter: LIVE, duration: 0.45, ease: "power2.out", immediateRender: false }, c.morn);
    tl.fromTo("#glwrap", { filter: LIVE }, { filter: SOFT, duration: 0.45, ease: "power2.inOut", immediateRender: false }, c.endIn);
  }

  /* ================= 3. phone A = Dedo's phone: the chat with Kenan, then the web booking page ================= */
  const phA = IPhone.create($("#phA"), { id: "pa", time: Z.chat.clock, battery: 71 });
  {
    const C = Z.chat, Wb = Z.web;
    const BK = ico('<path d="M15 5l-7 7 7 7"/>', 22, "#111418", 2.2), PL = ico('<path d="M12 5v14M5 12h14"/>', 22, "#111418", 2.2), SN = ico('<path d="M12 19V5M6 11l6-6 6 6"/>', 22, "#fff", 2.2);
    const CHAT = `<div class="mz"><div class="mz-hd">${BK}<div class="mz-av" style="background:${C.color}">${esc(C.name[0])}</div><b>${esc(C.name)}</b></div>
      <div class="mz-tmx" style="top:130px">${esc(C.day)}</div>
      <div class="mz-bout" style="top:156px">${esc(C.ask)}</div>
      <div class="mz-bin" id="ch-typ" style="top:230px;display:flex;gap:6px;padding:14px 16px">${[0, 1, 2].map((k) => `<i id="ch-d${k}" style="width:9px;height:9px;border-radius:50%;background:#8B9099;display:block"></i>`).join("")}</div>
      <div class="mz-bin" id="ch-in" style="top:230px;width:304px;max-width:304px">${esc(C.msg)}<div class="lk" id="ch-card"><div class="lkh">${logoSvg(64, 57, 48)}</div><div class="lkb"><div class="lkt">${esc(C.card.title)}</div><div class="lku" id="ch-url">${esc(C.card.url)}</div></div></div></div>
      <div class="mz-cmp"><div class="mz-plus">${PL}</div><div class="mz-box"><span class="mz-ph">Poruka</span></div><div class="mz-snd">${SN}</div></div></div>`;

    /* the web booking page: AuthCard (the "chairo." wordmark, the card), StepHeader (back arrow, the shop, the 5-step bar), the step */
    const X0 = 40, CW = 310, PY = 272;
    const ab = (x, y, w, h, cls, html, st = "", id = "") => `<div class="ab ${cls}"${id ? ` id="${id}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
    const ARROW_L = '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', CHEV_R = '<path d="m9 18 6-6-6-6"/>', CHEV_L = '<path d="m15 18-6-6 6-6"/>', CHECK = '<path d="M20 6 9 17l-5-5"/>';
    const page = (k, step, inner, back = true) => `<div class="lay wb" id="L-w${k}"><div class="wm">chairo<i></i></div><div class="cd"></div>`
      + (back ? ab(X0 - 8, 192, 36, 36, "", ico(ARROW_L, 20, "rgba(242,239,230,.7)"), "display:flex;align-items:center;justify-content:center") : "")
      + ab(back ? X0 + 34 : X0, 200, CW - 40, 20, "sn", esc(Wb.shop))
      + ab(X0, 240, CW, 4, "trk", `<div class="fill" style="width:${(step / 5 * 100).toFixed(1)}%"></div>`) + inner + "</div>";
    const title = (t, y = PY) => ab(X0, y, CW, 31, "h1", esc(t));
    // 1 · Izaberi frizera
    const p1 = title("Izaberi frizera") + Wb.barbers.map((b, i) => ab(X0, PY + 55 + i * 88, CW, 76, "row", `<span class="avt">${esc(b[0])}</span><span class="b16" style="flex:1">${esc(b)}</span>${ico(CHEV_R, 20, "rgba(242,239,230,.4)")}`, "", `wb-b${i}`)).join("");
    // 2 · Izaberi uslugu
    const p2 = title("Izaberi uslugu") + ab(X0, PY + 43, CW, 24, "bd", esc(Wb.barbers[0]))
      + Wb.services.map(([n, m, p], i) => ab(X0, PY + 91 + i * 86, CW, 74, "row", `<span style="flex:1;display:flex;flex-direction:column;gap:2px"><span class="b16">${esc(n)}</span><span class="s14">${esc(m)}</span></span><span class="b16">${esc(p)}</span>`, "", `wb-s${i}`)).join("");
    // 3 · Izaberi dan i vrijeme (today, Thursday evening, has no free time any more: its chip is dimmed; Friday is the first)
    const MY = PY + 91, SY = MY + 40, LY = SY + 76, GY = LY + 30;
    const p3 = title("Izaberi dan i vrijeme") + ab(X0, PY + 43, CW, 24, "bd", `${esc(Wb.barbers[0])} · ${esc(Wb.services[Wb.pickService][0])}`)
      + ab(X0, MY + 6, 200, 20, "sn", esc(Wb.month)) + ab(X0 + CW - 68, MY, 32, 32, "circ", ico(CHEV_L, 16, "#F2EFE6"), "opacity:.3") + ab(X0 + CW - 32, MY, 32, 32, "circ", ico(CHEV_R, 16, "#F2EFE6"))
      + Wb.days.map(([wd, dn, , off], i) => ab(X0 + i * 63.5, SY, 56, 64, `day${i === Wb.pickDay ? " on" : ""}`, `<span class="wd">${esc(wd)}</span><span class="dn">${esc(dn)}</span>`, off ? "opacity:.3" : "")).join("")
      + ab(X0, LY, CW, 20, "sn", esc(Wb.days[Wb.pickDay][2]), "font-weight:400")
      + Wb.times.map((t, i) => ab(X0 + (i % 3) * 106, GY + Math.floor(i / 3) * 56, 98, 48, "slot", esc(t), "", `wb-t${i}`)).join("");
    // 4 · Tvoji podaci (Ime | Prezime, Email, Broj telefona) + Nastavi
    const F = Wb.fields, FY = PY + 107;
    const chars = (s, k) => [...s].map((ch, i) => `<span id="f${k}c${i}" style="display:none">${esc(ch)}</span>`).join("");
    const field = (k, x, y, w, pre = "") => ab(x, y, w, 20, "lbl", esc(F[k][0])) + ab(x, y + 26, w, 46, "inp", `${pre}<span>${chars(F[k][1], k)}</span>`, "", `wb-f${k}`);
    const p4 = title("Tvoji podaci") + ab(X0, PY + 43, CW, 48, "bd", esc(Wb.detailsBody))
      + field(0, X0, FY, 151) + field(1, X0 + 159, FY, 151) + field(2, X0, FY + 84, CW) + field(3, X0, FY + 168, CW, `<span style="opacity:.6;margin-right:10px">+387</span>`)
      + ab(X0, FY + 260, CW, 50, "wbtn", "Nastavi", "", "wb-nast");
    // 5 · Upiši kod iz emaila: 6 boxes + Potvrdi termin
    const p5 = title("Upiši kod iz emaila") + ab(X0, PY + 43, CW, 72, "bd", esc(Wb.codeBody)) + ab(X0, PY + 131, CW, 20, "lbl", "Kod")
      + [...Wb.code].map((d, i) => ab(X0 + i * 53.2, PY + 157, 44, 56, "cbx", `<span id="cd${i}" style="opacity:0">${esc(d)}</span>`, "", `wb-c${i}`)).join("")
      + ab(X0, PY + 237, CW, 50, "wbtn", "Potvrdi termin", "", "wb-potv");
    // 6 · done: a check, "Termin je zakazan", the email line, the summary card, the app line
    const SUY = PY + 176, rows = Wb.summary;
    const p6 = ab(X0, PY - 4, 52, 52, "", ico(CHECK, 28, "#141414", 3), "border-radius:50%;background:#F2EFE6;display:flex;align-items:center;justify-content:center", "wb-chk")
      + ab(X0, PY + 62, CW, 31, "h1", "Termin je zakazan", "", "wb-done") + ab(X0, PY + 105, CW, 48, "bd", esc(Wb.doneBody))
      + ab(X0, SUY, CW, 24 + rows.length * 50, "sum", "")
      + rows.map(([k, v], i) => ab(X0 + 18, SUY + 14 + i * 50, CW - 36, 18, "s14", esc(k), "color:rgba(242,239,230,.5);font-size:13px;line-height:18px") + ab(X0 + 18, SUY + 32 + i * 50, CW - 36, 22, "", esc(v), "font-size:16px;line-height:22px;font-weight:600")).join("")
      + ab(X0, SUY + 36 + rows.length * 50, CW, 60, "row", `<span style="width:34px;height:34px;border-radius:9px;background:#141414;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)">${logoSvg(22, 20)}</span><span class="b16" style="font-size:15px">${esc(Wb.appTitle)}</span>`);
    const LOCK = '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
    const PLOCK = `<div class="lock"><div class="ld">Četvrtak, 3. decembar</div><div class="lt">${esc(C.clock)}</div><div class="pn" id="pa-pn" style="opacity:1;top:240px"><div class="ic" style="background:#4FA36B">${ico('<path d="M4 6h16v10H9l-5 4z"/>', 22, "#fff", 2)}</div><div class="b"><div class="h"><b>${esc(C.name)}</b><span>sada</span></div><div class="m">${esc(C.msg)}</div></div></div></div>`;
    phA.content.innerHTML = `<div class="lay" id="L-plock">${PLOCK}</div><div class="lay" id="L-chat">${CHAT}</div><div class="lay" id="L-br">`
      + page(1, 1, p1, false) + page(2, 2, p2) + page(3, 3, p3) + page(4, 4, p4) + page(5, 5, p5) + page(6, 5, p6, false)
      + `<div class="brw"><div class="bu">${ico(LOCK, 13, "rgba(242,239,230,.7)", 2.2)}<span>${esc(Wb.url)}</span></div><div class="bl" id="br-load"></div></div></div>`;
    const tap = mkTap(touchOf(phA)), P = relP(phA);

    // the chat: Dedo's question is there; Kenan's answer (with the link card) lands on "link"
    // the 2D phone takes over showing exactly what the 3D screen showed (the lock screen + Kenan's notification), then the chat opens out of it
    show("#L-plock", c.dive1 - 0.12);
    show("#L-chat", c.chatOpen);
    tl.fromTo("#L-chat", { scale: 0.88, y: -140 }, { scale: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.chatOpen);
    tl.fromTo("#L-chat", { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, c.chatOpen);
    hide("#L-plock", c.chatOpen + 0.1);
    tl.set("#pa-stb", { filter: "invert(1)" }, c.chatOpen + 0.12);
    tl.set("#pa-home", { backgroundColor: "#111" }, c.chatOpen + 0.12);
    gsap.set(["#ch-in", "#ch-typ"], { opacity: 0, transformOrigin: "0% 100%" });
    // Kenan is typing (three dots) → his message + the link card land on "link"
    tl.fromTo("#ch-typ", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)", immediateRender: false }, c.typIn);
    [0, 1, 2].forEach((k) => bake(`#ch-d${k}`, c.typIn, c.msgIn, (t) => { const w = 0.5 + 0.5 * Math.sin((t - c.typIn) * 13 - k * 0.9); return { y: -4 * w, opacity: 0.45 + 0.55 * w }; }, 30));
    hide("#ch-typ", c.msgIn);
    tl.fromTo("#ch-in", { opacity: 0, scale: 0.6, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "back.out(1.6)", immediateRender: false }, c.msgIn);
    // "Ne mora ništa skidati": the link itself lights up (a white stripe over the card) → the tap on "klikne"
    stripe("#ch-card", c.cardHi, 0.55, { w: 110 });
    tl.to("#ch-card", { scale: 1.03, duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, c.cardHi);
    const pCard = P("#ch-card");
    tap(pCard, c.tapLink);
    tl.to("#ch-card", { scale: 0.97, duration: 0.06, yoyo: true, repeat: 1 }, c.tapLink);
    // the browser opens over the chat (a sheet from the bottom), the page loads (the line runs across)
    show("#L-br", c.web);
    move("#L-br", { y: 844 }, { y: 0 }, c.web, 0.34, "power3.out");
    show("#L-w1", c.web);
    tl.set("#pa-stb", { filter: "invert(0)" }, c.web + 0.17);
    tl.set("#pa-home", { backgroundColor: "#fff" }, c.web + 0.17);
    hide("#L-chat", c.web + 0.36);
    tl.fromTo("#br-load", { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.45, ease: "power2.out", immediateRender: false }, c.web + 0.1);
    tl.to("#br-load", { opacity: 0, duration: 0.15 }, c.web + 0.55);
    // 1 → 2 → 3: Kenan, Šišanje, (Friday is already chosen) 10:00 — each tap answers at once
    tap(P("#wb-b0"), c.wKenan); press("#wb-b0", c.wKenan);
    push("#L-w1", "#L-w2", c.wUs);
    tap(P(`#wb-s${Wb.pickService}`), c.wSvc); press(`#wb-s${Wb.pickService}`, c.wSvc);
    push("#L-w2", "#L-w3", c.wVr);
    tap(P(`#wb-t${Wb.pickTime}`), c.wTime);
    tl.to(`#wb-t${Wb.pickTime}`, { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.12, ease: "power1.inOut" }, c.wTime - 0.02);
    push("#L-w3", "#L-w4", c.wPod);
    // 4: the four fields type in one after the other (the focused one gets a cream ring), then Nastavi
    {
      const all = F.map((f, k) => [...f[1]].map((_, i) => [k, i])).flat(), dt = c.typeD / all.length;
      all.forEach(([k, i], n) => tl.set(`#f${k}c${i}`, { display: "inline" }, c.type0 + n * dt));
      F.forEach((f, k) => {
        const a = c.type0 + all.findIndex(([kk]) => kk === k) * dt, b = a + f[1].length * dt;
        tl.fromTo(`#wb-f${k}`, { boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)" }, { boxShadow: "inset 0 0 0 2px rgba(242,239,230,0.9)", duration: 0.05, immediateRender: false }, a - 0.05);
        tl.to(`#wb-f${k}`, { boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)", duration: 0.05 }, b);
      });
    }
    tap(P("#wb-nast"), c.nast); press("#wb-nast", c.nast, "#d9d5cb");
    push("#L-w4", "#L-w5", c.wKod);
    // 5: the code fills, Potvrdi termin
    [...Wb.code].forEach((_, i) => { const t = c.code0 + i * 0.055;
      tl.fromTo(`#cd${i}`, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.12, ease: "back.out(2)", immediateRender: false }, t);
      tl.fromTo(`#wb-c${i}`, { boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)" }, { boxShadow: "inset 0 0 0 1.5px rgba(242,239,230,0.7)", duration: 0.08, immediateRender: false }, t); });
    tap(P("#wb-potv"), c.potv); press("#wb-potv", c.potv, "#d9d5cb");
    push("#L-w5", "#L-w6", c.done);
    tl.fromTo("#wb-chk", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.2)", immediateRender: false }, c.check);
    stripe("#wb-done", c.doneHi, 0.45, { w: 90 });
  }

  /* ================= 4. phone B = Kenan's lock screen: ONE push "Novi termin" ================= */
  const phB = IPhone.create($("#phB"), { id: "pb", time: Z.lock.clock, battery: 64 });
  {
    const Lk = Z.lock;
    phB.content.innerHTML = `<div class="lay" id="L-lock"><div class="lock"><div class="ld">${esc(Lk.date)}</div><div class="lt">${esc(Lk.clock)}</div>${Z.pushes.map(([ti, bo], i) => `<div class="pn" id="pn${i}"><div class="ic">${logoSvg(26, 23)}</div><div class="b"><div class="h"><b>${esc(ti)}</b><span>sada</span></div><div class="m">${esc(bo)}</div></div></div>`).join("")}</div></div>`;
    show("#L-lock", c.pan - 0.05);
    const PY = 250;
    gsap.set("#pn0", { y: PY - 30, opacity: 0, scale: 0.95 });
    tl.fromTo("#pn0", { y: PY - 30, scale: 0.95 }, { y: PY, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, c.push1);
    tl.fromTo("#pn0", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, c.push1);
    stripe("#pn0", c.push1 + 0.35, 0.45, { w: 90 });
  }

  /* ---- the rigs: A rests over the soft room; the rail pan A → B; B flies past at the turn ---- */
  {
    const PAN = 0.6;
    gsap.set(["#rigA", "#rigB"], { autoAlpha: 0 });
    show("#sc-app", c.dive1 - 0.12);
    // the 2D phone appears exactly where the 3D dive ended (the same size + place), then breathes with a slow push
    tl.set("#rigA", { x: 0, y: PY0, rotationX: 0, rotationY: 0, scale: SC }, c.dive1 - 0.12);
    tl.fromTo("#rigA", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: "power1.inOut", immediateRender: false }, c.dive1 - 0.08);
    move("#rigA", { x: 0, y: PY0, rotationX: 0, scale: SC }, { x: 0, y: PY0 - 3, rotationX: 0.3, scale: SC * 1.01 }, c.dive1, Math.max(0.2, c.msgIn + 0.2 - c.dive1), "sine.inOut");
    // "Ne mora ništa skidati. Samo klikne.": the camera pushes in on the link card (×1.15, the card drifts toward the centre), the tap, then out with the browser
    {
      const pc = relP(phA)("#ch-card"), dx = pc.x - 195, dy = pc.y - 422, S1 = SC * 1.15;
      const QX = -30, QY = -70;
      move("#rigA", { x: 0, y: PY0 - 3, scale: SC * 1.01 }, { x: QX - S1 * dx, y: QY - S1 * dy, scale: S1 }, c.msgIn + 0.2, Math.max(0.3, c.tapLink + 0.05 - c.msgIn - 0.2), "sine.inOut");
      move("#rigA", { x: QX - S1 * dx, y: QY - S1 * dy, scale: S1 }, { x: 0, y: PY0 - 3, scale: SC }, c.web, 0.5, "power2.inOut");
    }
    move("#rigA", { y: PY0 - 3, rotationX: 0.3, scale: SC }, { y: PY0 - 6, rotationX: 0.5, scale: SC * 1.015 }, c.web + 0.5, Math.max(0.2, c.pan - c.web - 0.5), "sine.inOut");
    // Dedo's phone → Kenan's phone: the camera pans along a rail (a zoom-out dip in the middle), the light specks drift by
    tl.to("#rigA", { x: -1200, duration: PAN, ease: "power3.inOut" }, c.pan);
    tl.to("#rigA", { scale: SC * 0.84, duration: PAN / 2, ease: "sine.out" }, c.pan);
    hide("#rigA", c.pan + PAN);
    show("#rigB", c.pan);
    tl.set("#rigB", { x: 1200, y: PY0 - 6, rotationX: 0.5, rotationY: 0, scale: SC * 0.84 }, c.pan);
    move("#rigB", { x: 1200 }, { x: 0 }, c.pan, PAN, "power3.inOut");
    move("#rigB", { scale: SC * 0.84 }, { scale: SC * 1.01 }, c.pan + PAN / 2, PAN / 2, "sine.inOut");
    tl.fromTo("#fx", { x: 0 }, { x: -320, duration: PAN, ease: "power3.inOut", immediateRender: false }, c.pan);
    move("#rigB", { y: PY0 - 6, scale: SC * 1.01 }, { y: PY0 - 14, scale: SC * 1.03 }, c.pan + PAN, Math.max(0.2, c.turn - 0.3 - c.pan - PAN), "sine.inOut");
    // the turn: the camera flies THROUGH Kenan's phone (it grows past us) as the brand comes out of the depth
    tl.to("#rigB", { scale: SC * 3.3, y: PY0 + 36, duration: 0.42, ease: "power2.in" }, c.turn - 0.3);
    tl.to("#rigB", { opacity: 0, duration: 0.14, ease: "power1.in" }, c.turn - 0.02);
    hide("#sc-app", c.turn + 0.15);
  }

  /* ================= 5. the turn: logo + "Chairo" + Besplatno, all at once; it flies past into the morning ================= */
  {
    $("#mb-logo").innerHTML = LOGO_IN;
    $("#mb-word").textContent = Z.endCard.word;
    gsap.set(["#mb-logo", "#mb-word", "#mb-free"], { opacity: 0 });
    tl.fromTo(["#mb-logo", "#mb-word", "#mb-free"], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, c.turn);
    tl.fromTo("#turnbrand", { scale: 0.55 }, { scale: 1, duration: 0.55, ease: "expo.out", immediateRender: false }, c.turn - 0.04);
    tl.fromTo("#turnbrand", { scale: 1, y: 0 }, { scale: 1.07, y: -24, duration: Math.max(0.3, c.morn - 0.38 - c.turn - 0.55), ease: "none", immediateRender: false }, c.turn + 0.55);
    // behind it the blurred shop drifts (a slow push + slide), released as the morning comes into focus
    tl.fromTo("#glwrap", { scale: 1, x: 0 }, { scale: 1.08, x: -36, duration: Math.max(0.3, c.morn - c.turn), ease: "none", immediateRender: false }, c.turn);
    tl.fromTo("#glwrap", { scale: 1.08, x: -36 }, { scale: 1, x: 0, duration: 0.55, ease: "power2.out", immediateRender: false }, c.morn);
    stripe("#mb-free", c.turn + 0.5, 0.45, { w: 60 });
    tl.fromTo("#burst .fl", { opacity: 0, scale: 0.4 }, { opacity: 0.75, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, c.turn);
    tl.to("#burst .fl", { opacity: 0, duration: 0.7, ease: "power2.out" }, c.turn + 0.12);
    tl.fromTo("#burst .rg", { opacity: 0.95, scale: 0.35 }, { opacity: 0, scale: 2.6, duration: 0.75, ease: "power2.out", immediateRender: false }, c.turn);
    for (let k = 0; k < 14; k++) {
      const sp = document.createElement("div"); sp.className = "sp" + (k % 2 ? " c" : ""); $("#burst").appendChild(sp);
      const a = (k / 14) * Math.PI * 2 + 0.2, r = 280 + (k % 3) * 70, s0 = 0.6 + (k % 4) * 0.25;
      tl.fromTo(sp, { x: 0, y: 0, opacity: 1, scale: s0 }, { x: Math.cos(a) * r, y: Math.sin(a) * r, opacity: 0, scale: s0 * 0.4, duration: 0.65, ease: "power3.out", immediateRender: false }, c.turn + 0.02);
    }
    // into the morning: the brand grows past the camera and fades as the shop comes into focus
    tl.to("#turnbrand", { scale: 3.2, y: 96, duration: 0.4, ease: "power2.in" }, c.morn - 0.38);
    tl.to("#turnbrand", { opacity: 0, duration: 0.2, ease: "power1.in" }, c.morn - 0.22);
    hide("#turnbrand", c.morn);
  }

  /* ================= 6. the CTA: a generic messenger — tap "Edo frizer" → + → the video → send → ✓✓ → the logo + the comment ================= */
  {
    const E = Z.endCard, S = Z.share, CH = S.chats, P0 = CH[S.pick];
    show("#sc-end", c.endIn);
    const phC = IPhone.create($("#phC"), { id: "pc", time: S.clock, battery: 58, homeColor: "#111" });
    $("#pc-stb").style.filter = "invert(1)";
    const CHK = (col) => `<svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 6.5 4.5 10 11 2.5"/><path d="M8.5 9.6 9 10 15.5 2.5"/></svg>`;
    const PLAY = `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="#141414"/></svg>`;
    const PLAY_S = `<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="#141414"/></svg>`;
    const SEND = ico('<path d="M12 19V5M6 11l6-6 6 6"/>', 22, "#fff", 2.2), PLUS = ico('<path d="M12 5v14M5 12h14"/>', 22, "#111418", 2.2), BACK = ico('<path d="M15 5l-7 7 7 7"/>', 22, "#111418", 2.2);
    const LIST = `<div class="mz"><div class="mz-ttl">Poruke</div><div class="mz-srch">Pretraži</div>${CH.map(([ini, nm, pv, tm, col], i) => `<div class="mz-row" id="ms-r${i}" style="top:${166 + i * 76}px"><div class="mz-av" style="background:${col}">${esc(ini)}</div><div class="mz-bd"><div class="mz-l1">${esc(nm)}<span>${esc(tm)}</span></div><div class="mz-l2">${esc(pv)}</div></div></div>`).join("")}</div>`;
    const CHAT = `<div class="mz"><div class="mz-hd">${BACK}<div class="mz-av" style="background:${P0[4]}">${esc(P0[0])}</div><b>${esc(P0[1])}</b></div>
      <div class="mz-tmx" style="top:132px">Danas ${esc(P0[3])}</div><div class="mz-bin" style="top:156px">${esc(P0[2])}</div>
      <div class="mz-vb" id="ms-vb" style="top:216px"><div class="mz-th"><div class="mz-pl">${PLAY}</div><div class="mz-du">${esc(S.videoLen)}</div></div></div>
      <div class="mz-st" id="ms-st" style="top:558px">Dostavljeno ${CHK("#8B9099")}</div>
      <div class="mz-tray" id="ms-tray"><div class="mz-att" id="ms-att"><div class="mz-pl2">${PLAY_S}</div><div class="mz-du2">${esc(S.videoLen)}</div></div></div>
      <div class="mz-cmp"><div class="mz-plus" id="ms-plus">${PLUS}</div><div class="mz-box"><span class="mz-ph">Poruka</span></div><div class="mz-snd" id="ms-snd">${SEND}</div></div></div>`;
    phC.content.innerHTML = `<div class="lay" id="L-list">${LIST}</div><div class="lay" id="L-mchat">${CHAT}</div>`;
    const tap = mkTap(touchOf(phC));
    show("#L-list", c.endIn);
    // out of the morning shot: the shop goes soft, the phone rises from below (one tilt down)
    tl.set("#rigC", { x: 0, y: 1950, rotationX: 8, scale: SC }, c.endIn);
    move("#rigC", { y: 1950, rotationX: 8 }, { y: PY0, rotationX: 2 }, c.endIn, 0.7, "power3.inOut");
    move("#rigC", { y: PY0, rotationX: 2, scale: SC }, { y: PY0 - 6, rotationX: 0.4, scale: SC * 1.01 }, c.endIn + 0.7, Math.max(0.2, c.logoDraw - 0.45 - c.endIn - 0.7), "sine.inOut");
    tap({ x: 195, y: 166 + 38 + 76 * S.pick }, c.pick);
    tl.fromTo(`#ms-r${S.pick}`, { backgroundColor: "rgba(17,20,24,0)" }, { backgroundColor: "rgba(17,20,24,0.07)", duration: 0.08, ease: "none", immediateRender: false }, c.pick - 0.04);
    push("#L-list", "#L-mchat", c.chatIn);
    gsap.set(["#ms-vb", "#ms-st", "#ms-tray"], { opacity: 0 });
    tap({ x: 30, y: 787 }, c.plus);
    tl.to("#ms-plus", { scale: 0.88, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.plus);
    tl.fromTo("#ms-tray", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out", immediateRender: false }, c.attach);
    tl.fromTo("#ms-att", { scale: 0.4 }, { scale: 1, duration: 0.32, ease: "back.out(1.8)", immediateRender: false }, c.attach);
    tap({ x: 357, y: 787 }, c.send);
    tl.to("#ms-snd", { scale: 0.9, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.send);
    tl.to("#ms-att", { scale: 0.5, y: -60, duration: 0.2, ease: "power2.in" }, c.sentIn);
    tl.to("#ms-tray", { opacity: 0, duration: 0.2, ease: "power2.in" }, c.sentIn);
    tl.fromTo("#ms-vb", { opacity: 0, y: 300, scale: 0.35, transformOrigin: "100% 100%" }, { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.3)", immediateRender: false }, c.sentIn);
    tl.fromTo("#ms-st", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, c.sent);
    // the camera pulls back: the messenger recedes as the logo comes up
    tl.to("#share", { scale: 0.32, opacity: 0, duration: 0.5, ease: "power2.in", transformOrigin: "540px 900px" }, c.logoDraw - 0.45);
    tl.fromTo("#e-bg", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out", immediateRender: false }, c.logoDraw - 0.3);
    drawLogo($("#e-logo"), c.logoDraw, E);
    $("#e-word").textContent = E.word;
    tl.fromTo("#e-word", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, c.endWord);
    // the question as a picture: a comment field rises under the logo, the answer types in, the send arrow lights + is pressed
    const CM = Z.comment;
    $("#cm-ph").textContent = CM.placeholder;
    const glyphs = [...CM.text];
    $("#cm-tx").innerHTML = glyphs.map((g, i) => `<span id="cm${i}" style="display:none">${esc(g)}</span>`).join("");
    tl.fromTo("#cmt", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, c.cmIn);
    const dt = 0.62 / glyphs.length;
    glyphs.forEach((_, i) => tl.set(`#cm${i}`, { display: "inline" }, c.cmType + i * dt));
    tl.set("#cm-ph", { autoAlpha: 0 }, c.cmType);
    tl.to("#cm-s", { opacity: 1, duration: 0.15 }, c.cmType + 0.1);
    bake("#cm-c", c.cmIn, c.filmEnd, (t) => ({ opacity: t > c.cmType - 0.05 && t < c.cmType + 0.7 ? 1 : (Math.cos((t - c.cmIn) * Math.PI * 2 / 1.05) > -0.2 ? 1 : 0) }), 15);
    tl.to("#cm-s", { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.cmSend);
    tl.to("#cmt", { boxShadow: "inset 0 0 0 2px rgba(242,239,230,.55), 0 20px 50px rgba(0,0,0,.45)", duration: 0.2, ease: "power1.out" }, c.cmSend);
  }

  /* ================= POLISH: the handheld camera, a living backdrop behind the phones, glass glare, the glows ================= */
  {
    // the hook: a small punch-in on the shop under the sticker
    tl.fromTo("#glwrap", { scale: 1.1, transformOrigin: "540px 820px" }, { scale: 1, duration: 0.8, ease: "power3.out", immediateRender: true }, 0);
    gsap.set("#cam", { scale: 1.03, transformOrigin: "540px 960px" });
    tl.fromTo("#cam", { rotation: -0.3 }, { rotation: 0.3, duration: 3.1, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 3.1), immediateRender: true }, 0);
    tl.fromTo("#cam", { x: -6 }, { x: 6, duration: 2.3, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 2.3), immediateRender: true }, 0);
    tl.fromTo("#cam", { y: 5 }, { y: -7, duration: 2.7, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 2.7), immediateRender: true }, 0);
    // drifting warm light specks + a breathing glow behind the phones (not over the sharp 3D scenes)
    const FX0 = c.dive1 - 0.12, FXD = TOTAL - FX0;
    gsap.set("#fx", { autoAlpha: 0 });
    show("#fx", FX0);
    tl.fromTo("#fx", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, FX0);
    tl.to("#fx", { opacity: 0, duration: 0.3, ease: "power1.in" }, c.morn - 0.1);
    tl.to("#fx", { opacity: 1, duration: 0.5, ease: "power1.out" }, c.endIn + 0.2);
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    for (let k = 0; k < 22; k++) {
      const el = document.createElement("div"), sz = 18 + rnd() * 70, x0 = rnd() * 1080, y0 = 200 + rnd() * 1500, o = 0.12 + rnd() * 0.3, bl = 1 + rnd() * 5;
      el.className = "pt"; el.style.width = el.style.height = `${sz}px`; el.style.filter = `blur(${bl.toFixed(1)}px)`; $("#fx").appendChild(el);
      gsap.set(el, { x: x0 - sz / 2, y: y0 - sz / 2, opacity: o });
      tl.fromTo(el, { x: x0 - sz / 2, y: y0 - sz / 2 }, { x: x0 - sz / 2 + (rnd() - 0.5) * 160, y: y0 - sz / 2 - 120 - rnd() * 220, duration: FXD, ease: "none", immediateRender: false }, FX0);
      const per = 1.2 + rnd() * 1.6; tl.fromTo(el, { opacity: o }, { opacity: o * 0.25, duration: per, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(FXD / per), immediateRender: false }, FX0 + rnd());
    }
    tl.fromTo("#halo", { scale: 0.94 }, { scale: 1.06, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(FXD / 1.6), immediateRender: false }, FX0);
    // the morning: a warm sun beam drifts over the shop
    tl.fromTo("#g-morn", { opacity: 0 }, { opacity: 0.5, duration: 0.5, ease: "power1.out", immediateRender: false }, c.morn);
    tl.fromTo("#g-beam", { opacity: 0, x: -120 }, { opacity: 0.8, x: 160, duration: c.endIn + 1 - c.morn, ease: "sine.inOut", immediateRender: false }, c.morn);
    tl.to(["#g-morn", "#g-beam"], { opacity: 0.2, duration: 0.4, ease: "power1.inOut" }, c.endIn);
    // a light glare sweeps over the glass every time a phone arrives
    const sweep = (scr, t) => { const g = document.createElement("i"); g.className = "gsw"; $(scr).appendChild(g);
      tl.fromTo(g, { x: -260, opacity: 0 }, { x: 560, opacity: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, t);
      tl.to(g, { opacity: 0, duration: 0.15 }, t + 0.48); };
    sweep("#pa-scr", c.dive1 + 0.1);
    sweep("#pb-scr", c.pan + 0.4);
    sweep("#pc-scr", c.endIn + 0.5);
    // the end: a soft glow breathes on the logo + "Chairo"
    tl.fromTo("#e-logo", { filter: "drop-shadow(0 0 0px rgba(242,239,230,0))" }, { filter: "drop-shadow(0 0 34px rgba(242,239,230,.55))", duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, c.logoDraw + 0.5);
    tl.fromTo("#e-word", { textShadow: "0 0 0px rgba(242,239,230,0)" }, { textShadow: "0 0 40px rgba(242,239,230,.45)", duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, c.endWord + 0.4);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
