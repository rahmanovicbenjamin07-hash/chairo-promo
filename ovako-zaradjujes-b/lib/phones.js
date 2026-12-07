/* lib/phones.js — v4: the three phone SCREENS of the film, built from the real DOM screens (lib/screens.js + lib/iphone.js),
   each on its own paused film-time GSAP timeline:
     S  the client booking flow on the narrator's held-out phone (v5; Kenan → Petak / 17:00 → Zakaži → Zakazano)
     K  Kenan's lock screen: three "Novi termin" pushes (the sletis-s-mora / koliko-je-fade notification look)
     M  Mirza's lock screen: the "Sutra imaš termin" reminder (same look)
   capture/screens.html renders them to JPG frames (tools/capture-screens.mjs → assets/screens/<id>/NNN.jpg); lib/world.js maps
   those frames onto the screens of the rounded 3D iPhones. So every phone is ONE object from the wide shot to the close-up:
   no DOM phone on top of the 3D picture any more. Phones.segments(c) = the film-time windows that are captured (outside a
   window the screen is static, so world.js holds the first / last frame). */
(function () {
  const FPS = 30;
  const fr = (x) => Math.floor(x * FPS) / FPS;
  function segments(c) {
    const seg = (id, a, b) => { const t0 = fr(a); return { id, t0, n: Math.ceil((b - t0) * FPS) + 1 }; };
    return [seg("S", c.reveal - 0.1, c.done + 1.1), seg("K", c.n1 - 0.05, c.n3 + 0.5), seg("M", c.remind - 0.05, c.remind + 0.8)];
  }

  /* the notification look the owner liked (sletis-s-mora .nf): translucent rounded cards, 8 pt gaps, the dark Chairo icon with
     the cream chair, Inter */
  const CSS = `
  .pl-lock{position:absolute;inset:0;overflow:hidden;background:#0b0b0b;color:#F2EFE6;font-family:Inter,system-ui,sans-serif}
  .pl-lock .wp{position:absolute;inset:0;background:radial-gradient(70% 40% at 50% 0%,#2a2a2e,transparent 70%),linear-gradient(180deg,#141414,#0b0b0b)}
  .pl-lock .dt{position:absolute;left:0;right:0;top:92px;text-align:center;font-size:20px;font-weight:600;opacity:.8}
  .pl-lock .tm{position:absolute;left:0;right:0;top:112px;text-align:center;font-size:92px;font-weight:700;letter-spacing:-2px;color:rgba(242,239,230,.92);font-feature-settings:'tnum'}
  .pl-nf{position:absolute;left:8px;right:8px;top:290px;height:88px;border-radius:24px;display:flex;align-items:center;gap:12px;padding:0 14px 0 12px;
    background:rgba(72,72,84,.62);box-shadow:inset 0 .5px 0 rgba(255,255,255,.16);opacity:0;color:#F2EFE6;font-family:Inter,system-ui,sans-serif}
  .pl-nf .ic{width:44px;height:44px;border-radius:11px;background:#141414;box-shadow:inset 0 0 0 1px rgba(242,239,230,.2);display:flex;align-items:center;justify-content:center;flex:none}
  .pl-nf .tx{flex:1;min-width:0}
  .pl-nf .hd{display:flex;justify-content:space-between;align-items:baseline}
  .pl-nf .tt{font-size:18px;font-weight:700}
  .pl-nf .wh{font-size:13px;color:rgba(242,239,230,.55)}
  .pl-nf .bd{position:relative;display:inline-block;font-size:15px;margin-top:2px;white-space:nowrap;letter-spacing:-.2px;border-radius:6px}
  .pl-isl{position:absolute;left:50%;top:11px;width:126px;height:37px;margin-left:-63px;border-radius:19px;background:#000;z-index:50}
  .hl{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0;z-index:5}
  .hl .sheen{position:absolute;top:-30%;bottom:-30%;left:0;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.07) 28%,rgba(255,255,255,.24) 50%,rgba(255,255,255,.07) 72%,rgba(255,255,255,0) 100%)}`;

  function build(hosts, tls) {
    const Z = window.Z, c = Z.T.cues, B = Z.booking, K = window.CHAIRO.colors;
    const $ = (s) => document.querySelector(s);
    const lerp = (a, b, p) => a + (b - a) * p, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    Screens.injectCss();
    const chair = (s) => ChairoCTA.chairSvg(s, "#F2EFE6", 52);
    const card = (id, title, body, when) => `<div class="pl-nf" id="${id}"><span class="ic">${chair(30)}</span><div class="tx"><div class="hd"><span class="tt">${title}</span><span class="wh">${when || "sada"}</span></div><div class="bd" id="${id}b"><span>${body}</span></div></div></div>`;

    /* ================= S: the booking flow on her phone (v5: no finger; the buttons give, the thin white sweep points) ================= */
    {
      const tl = tls.S;
      tl.to({}, { duration: Z.T.total }, 0);
      const fromTo = (t, a, b, at) => tl.fromTo(t, a, Object.assign({ immediateRender: false }, b), at);
      const flip = (target, prop, from, to, t) => tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, immediateRender: false }, t);
      function bake(target, t0, t1, fn) { const n = Math.max(1, Math.ceil((t1 - t0) * FPS)), dt = (t1 - t0) / n, kf = []; tl.set(target, fn(t0), t0);
        for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" })); tl.to(target, { keyframes: kf, ease: "none" }, t0); }
      const ph = IPhone.create(hosts.S, { id: "tp", time: B.statusTime, battery: 72, glare: false, bare: true });
      ph.content.innerHTML = Screens.flow() + Screens.done();
      ph.screen.insertAdjacentHTML("beforeend", `<div class="pl-isl"></div>`);
      // a tap = the button gives (v5: no finger on screen; the sweep first points at the choice)
      const press = (t, btn) => { tl.to(btn, { scale: 0.965, duration: 0.08, ease: "power2.out" }, t - 0.06); tl.to(btn, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.06); };
      const G = Screens.GEO, pick = B.barberPick;
      const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
      B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, pick)); gsap.set(`#bi${i}`, { opacity: i === pick ? 1 : 0 }); gsap.set(`#bd${i}`, { width: i === pick ? 18 : 6, opacity: i === pick ? 1 : 0.22 }); });
      const title = (elSel, parts) => { const d = document.createElement("div"); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; d.innerHTML = Screens.titleHTML(parts, 28); $(elSel).appendChild(d); return d; };
      const tA = title("#tl0", [B.who]); gsap.set(tA, { visibility: "inherit" });
      const name = B.barbers[pick].name, d0 = B.days[B.dayStart], d1 = B.days[B.dayPick], tm0 = B.timesPick[0], tm1 = B.timesPick[B.timePick];
      const tB = title("#tl0", [{ mark: name }, " " + B.does]), tC = title("#tl1", [{ mark: B.serviceTitle }, ","]);
      const tD = title("#tl2", [d0.phrase[0], { mark: d0.phrase[1] }, " u ", { mark: tm0 }].filter((p) => p !== "")), tE = title("#tl2", [d1.phrase[0], { mark: d1.phrase[1] }, " u ", { mark: tm1 }]);
      // 1/3 → 3/3 on "Nastavi" (the sweep passes over Kenan's card first)
      sweep(tl, "#bc1", c.fTap1 - 0.42, { r: 30, dur: 0.4 });
      press(c.fTap1, "#cta");
      /* v6 (owner: "the whole content jumps up while fully visible, then blinks to 0 and fades in"): every screen change is
         out first, then in by a stagger. The old step fades out (and the button label with it); at S2 every element of the
         new step is set to 0 BEFORE the step container comes back, then they fade 0 → 1 one after another with a small eased
         rise: the title lines, the drum band + drums, the chip and notes, the button label last. No element is ever shown at
         full opacity before its fade. */
      const OUT = 0.14, IN = 0.26, S2 = c.fTap1 + 0.06 + OUT, RISE = 10;
      tl.to("#stepview", { opacity: 0, x: -22, duration: OUT, ease: "power3.in" }, c.fTap1 + 0.06);
      tl.to("#cta0", { opacity: 0, duration: OUT, ease: "power2.in" }, c.fTap1 + 0.06);
      flip("#b-barber", "visibility", "inherit", "hidden", S2); flip("#b-time", "visibility", "hidden", "inherit", S2);
      tl.to("#cnt1", { opacity: 0, duration: OUT, ease: "power2.in" }, c.fTap1 + 0.06);
      tl.to(["#bar2", "#bar3"], { backgroundColor: K.cream, duration: 0.28, ease: "power2.out" }, S2);
      flip(tA, "visibility", "inherit", "hidden", S2); [tB, tC, tD].forEach((e) => flip(e, "visibility", "hidden", "inherit", S2));
      const stag = [["#tl0", 0], ["#tl1", 0.05], ["#tl2", 0.1]].concat(Array.from($("#b-time").children).map((el, i) => [el, 0.09 + 0.035 * i]));
      stag.push(["#cnt3", 0.09], ["#cta1", 0.09 + 0.035 * $("#b-time").children.length + 0.04]);
      stag.forEach(([el]) => tl.set(el, { opacity: 0, y: RISE }, S2));                 // all hidden first …
      tl.set("#stepview", { opacity: 1, x: 0 }, S2 + 1 / 120);                         // … then the container is back (no frame sees it full)
      stag.forEach(([el, d]) => tl.to(el, { opacity: el === "#cnt3" ? 0.55 : 1, y: 0, duration: IN, ease: "power3.out" }, S2 + 0.01 + d));
      // day + time drums roll together to Petak / 17:00 (his finger drags them)
      const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
      const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
      const rowPose = (row, pos, h) => { const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1, pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
        return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } }; };
      const ease = gsap.parseEase("power3.out");
      const roll = (id, n, from, to, t0, d, h) => { const pos = (t) => lerp(from, to, ease(clamp((t - t0) / d, 0, 1)));
        for (let i = 0; i < n; i++) { const p0 = rowPose(i, from, h); gsap.set(`#${id}${i}`, p0.row); gsap.set(`#${id}${i}l`, p0.label);
          bake(`#${id}${i}`, S2, t0 + d, (t) => rowPose(i, pos(t), h).row); bake(`#${id}${i}l`, S2, t0 + d, (t) => rowPose(i, pos(t), h).label); } };
      roll("dw", B.days.length, B.dayStart, B.dayPick, c.fRoll, 0.55, G.day.row);
      roll("tb", B.timesPick.length, 0, B.timePick, c.fRoll + 0.08, 0.6, G.time.row);
      const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
      $("#fn0").textContent = `${d0.long} · ${tm0} – ${plus(tm0, B.durationMin)}`; $("#fn1").textContent = `${d1.long} · ${tm1} – ${plus(tm1, B.durationMin)}`;
      gsap.set("#fn0", { opacity: 1 });
      // v6: the title and the note change by a crossfade (old out first, the new one fades in with a small rise), never a swap
      const settled = c.fRoll + 0.68, SW = 0.12;
      tl.to(["#fn0", tD], { opacity: 0, duration: SW, ease: "power2.in" }, settled - SW);
      flip(tD, "visibility", "inherit", "hidden", settled); flip(tE, "visibility", "hidden", "inherit", settled);
      tl.set([tE, "#fn1"], { opacity: 0, y: 6 }, settled);
      tl.to(tE, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out" }, settled + 0.01);
      tl.to("#fn1", { opacity: 1, y: 0, duration: 0.24, ease: "power3.out" }, settled + 0.06);
      sweep(tl, "#fn1", settled + 0.3, { r: 6, dur: 0.42 });   // "Petak, 23. oktobar · 17:00 – 17:30"
      // "Zakaži · 15 KM" → Zakazano
      press(c.fTap2, "#cta");
      /* v6: Zakazano. v5 showed #done at full opacity at c.done while its parts only got their "from" state (opacity 0, y −25)
         when each delayed tween started: one frame of the whole screen, then a jump up + blink to 0. Now the parts are at 0
         from the build on (set statically), the flow fades out first, then the parts stagger in (header, title, the card's rows
         one by one, the buttons) with a small eased rise. */
      const D0 = c.done + 0.1, parts = [".rise > #dn-check", ".rise2", ".rise3"].map((q) => $(`#done ${q}`));
      const rows = Array.from($("#done .rise3").children), btns = Array.from($("#done .rise4").children);
      const seq = [[parts[0], 0], [parts[1], 0.06], [parts[2], 0.13]].concat(rows.map((r, i) => [r, 0.17 + 0.05 * i]), btns.map((b, i) => [b, 0.2 + 0.05 * rows.length + 0.06 * i]));
      seq.forEach(([el]) => gsap.set(el, { opacity: 0, y: 14 }));
      tl.to("#flow", { autoAlpha: 0, duration: 0.14, ease: "power2.in" }, c.done);
      fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, D0);
      seq.forEach(([el, d]) => tl.to(el, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, D0 + 0.01 + d));
      const tick = $("#dn-tick"), len = tick.getTotalLength();
      gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
      tl.to(tick, { strokeDashoffset: 0, duration: 0.32, ease: "power2.inOut" }, D0 + 0.12);
      sweep(tl, "#done .rise2", D0 + 0.62, { r: 10, dur: 0.6 });
    }

    /* ================= K: Kenan's lock screen, "Novi termin" ×3 ================= */
    {
      const tl = tls.K;
      tl.to({}, { duration: Z.T.total }, 0);
      hosts.K.innerHTML = `<div class="pl-lock"><div class="wp"></div><div class="dt">${Z.lockDate}</div><div class="tm">${Z.lockTime}</div>
        ${Z.pushes.map((p, i) => card(`kn${i}`, p.title, p.body)).join("")}<div class="pl-isl"></div></div>`;
      const STEP = 96;
      c.pushes.forEach((at, i) => {
        tl.fromTo(`#kn${i}`, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.42, ease: "power3.out", immediateRender: false }, at);
        for (let j = 0; j < i; j++) tl.to(`#kn${j}`, { y: (i - j) * STEP, duration: 0.42, ease: "power3.out" }, at);
      });
      sweep(tl, "#kn0b", c.pushes[0] + 0.42, { r: 6, dur: 0.65 });
    }

    /* ================= M: Mirza's lock screen, the reminder ================= */
    {
      const tl = tls.M, R = Z.remind;
      tl.to({}, { duration: Z.T.total }, 0);
      hosts.M.innerHTML = `<div class="pl-lock"><div class="wp"></div><div class="dt">${R.lockDate}</div><div class="tm">${R.lockTime}</div>
        ${card("mn0", R.title, R.body, R.when)}<div class="pl-isl"></div></div>`;
      tl.fromTo("#mn0", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.42, ease: "power3.out", immediateRender: false }, c.remind);
    }

    /* the thin white highlight: a soft slanted sheen passes left → right once, clipped to the item's radius (memory, koliko-je-fade) */
    function sweep(tl, sel, t, o = {}) {
      const el = $(sel), w = document.createElement("span");
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      w.className = "hl"; w.style.borderRadius = `${o.r ?? 12}px`;
      el.appendChild(w);
      const sh = document.createElement("span"); sh.className = "sheen"; w.appendChild(sh);
      const Wd = el.offsetWidth, BW = Math.round(Wd * 0.55); sh.style.width = `${BW}px`;
      gsap.set(sh, { skewX: -20 });
      tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0, immediateRender: false }, t);
      tl.fromTo(sh, { x: -BW - 40 }, { x: Wd + 40, duration: o.dur ?? 0.7, ease: "power2.inOut", immediateRender: false }, t);
      tl.fromTo(w, { opacity: 1 }, { opacity: 0, duration: 0, immediateRender: false }, t + (o.dur ?? 0.7));
    }
  }

  window.Phones = { segments, build, FPS };
})();
