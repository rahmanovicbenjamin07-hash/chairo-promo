/* lib/phones.js — "Zatvoreno": the phone SCREENS (390 × 844 pt), real DOM on their own film-time GSAP timelines.
     Z  DINO's phone: the real Chairo „Zakazano" (lib/screens.js done(), the design board's copy: Fade · 15 KM, Subota, 24. oktobar,
        09:00 – 09:30, U salonu, Brko Barber, Ferhadija 12), staggered in element by element, then the stripe over the title.
     K  KENAN's lock screen (20:01): four „Novi termin" pushes, the established notification look (ovako-zaradjujes-b K /
        sletis-s-mora .nf: translucent rounded cards, 8 pt gaps, the dark Chairo icon), true scale on the 390 pt screen.
   tools/capture-screens.mjs renders Phones.segments(c) to JPG frames; lib/world.js maps them onto the rounded 3D iPhones. */
(function () {
  const FPS = 30;
  const fr = (x) => Math.floor(x * FPS) / FPS;
  function segments(c) {
    const seg = (id, a, b) => { const t0 = fr(a); return { id, t0, n: Math.ceil((b - t0) * FPS) + 1 }; };
    return [seg("Z", c.zakIn - 0.1, c.phonesOut + 0.3), seg("K", c.ring - 0.1, c.pushes[3] + 0.8)];
  }
  const CSS = `
  .pl-isl{position:absolute;left:50%;top:11px;width:126px;height:37px;margin-left:-63px;border-radius:19px;background:#000;z-index:50}
  .pl-lock{position:absolute;inset:0;overflow:hidden;background:#0b0b0b;color:#F2EFE6;font-family:Inter,system-ui,sans-serif}
  .pl-lock .wp{position:absolute;inset:0;background:radial-gradient(70% 40% at 50% 0%,#2a3448,transparent 70%),linear-gradient(180deg,#161a22,#0b0b0b)}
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
  .hl{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0;z-index:5}
  .hl .sheen{position:absolute;top:-30%;bottom:-30%;left:0;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.12) 30%,rgba(255,255,255,.6) 50%,rgba(255,255,255,.12) 70%,rgba(255,255,255,0) 100%)}`;

  function build(hosts, tls) {
    const Z = window.Z, c = Z.T.cues;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    Screens.injectCss();
    const fromTo = (tl, t, a, b, at) => tl.fromTo(t, a, Object.assign({ immediateRender: false }, b), at);

    /* ---- Z: Dino's „Zakazano" ---- */
    if (hosts.Z) {
      const tl = tls.Z, host = hosts.Z; tl.to({}, { duration: Z.T.total }, 0);
      host.innerHTML = Screens.done() + `<div class="pl-isl"></div>`;
      const root = host.querySelector("#done"), q = (sel) => root.querySelectorAll(sel);
      gsap.set(root, { opacity: 1, visibility: "inherit" });
      [".rise", ".rise3", ".rise4"].forEach((sel) => gsap.set(q(sel), { opacity: 0 }));
      fromTo(tl, host.querySelector("#dn-check"), { scale: 0.6 }, { scale: 1, duration: 0.3, ease: "back.out(2)" }, c.zakIn);
      fromTo(tl, q(".rise"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" }, c.zakIn);
      fromTo(tl, q(".rise3"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, c.zakIn + 0.22);
      fromTo(tl, q(".rise4"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, c.zakIn + 0.4);
      const ttl = q(".rise2 > div");
      sweep(tl, ttl[ttl.length - 1], c.zakStripe, { r: 8, dur: 0.6 });
    }

    /* ---- K: Kenan's lock screen, four „Novi termin" ---- */
    if (hosts.K) {
      const tl = tls.K; tl.to({}, { duration: Z.T.total }, 0);
      const chair = (s) => ChairoCTA.chairSvg(s, "#F2EFE6", 52);
      const card = (id, p) => `<div class="pl-nf" id="${id}"><span class="ic">${chair(30)}</span><div class="tx"><div class="hd"><span class="tt">${p.title}</span><span class="wh">sada</span></div><div class="bd" id="${id}b"><span>${p.body}</span></div></div></div>`;
      hosts.K.innerHTML = `<div class="pl-lock"><div class="wp"></div><div class="dt">${Z.lockDate}</div><div class="tm">${Z.lockTime}</div>
        ${Z.pushes.map((p, i) => card(`kn${i}`, p)).join("")}<div class="pl-isl"></div></div>`;
      const STEP = 96;
      c.pushes.forEach((at, i) => {
        tl.fromTo(`#kn${i}`, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, at);
        for (let j = 0; j < i; j++) tl.to(`#kn${j}`, { y: (i - j) * STEP, duration: 0.3, ease: "power3.out" }, at);
      });
    }

    function sweep(tl, sel, t, o = {}) {
      const el = typeof sel === "string" ? document.querySelector(sel) : sel, w = document.createElement("span");
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      w.className = "hl"; w.style.borderRadius = `${o.r ?? 12}px`; el.appendChild(w);
      const sh = document.createElement("span"); sh.className = "sheen"; w.appendChild(sh);
      const Wd = el.offsetWidth || 300, BW = Math.max(40, Math.round(Wd * 0.32));
      sh.style.width = `${BW}px`; gsap.set(sh, { skewX: -20 });
      tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0, immediateRender: false }, t);
      tl.fromTo(sh, { x: -BW - 40 }, { x: Wd + 40, duration: o.dur ?? 0.7, ease: "power2.inOut", immediateRender: false }, t);
      tl.fromTo(w, { opacity: 1 }, { opacity: 0, duration: 0, immediateRender: false }, t + (o.dur ?? 0.7));
    }
  }
  window.Phones = { segments, build, FPS };
})();
