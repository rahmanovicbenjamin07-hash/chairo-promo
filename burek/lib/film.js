/* "Burek od 9" v1: the DOM layer over the drawn world (lib/burek2d.js), on ONE paused root timeline ("main").
   From jaran-bez-reda/lib/film.js (kod-njenih style): the flash into the fantasy and on the snap back, Kenan's held phone (no
   .hshadow box), the glass quick CTA (frizer-me-ostavio). New here: (v2) the incoming call from mama on his phone at 18:00, the phone on the
   shelf on Tuesday with the shared banner (lib/notif.js) at true iOS scale. Every time is a named cue (timing.js).
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total;
  const IR = { immediateRender: false };
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  const LOGO_IN = $("#logo-src").innerHTML;
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  /* lib/notif.js draws the app icon with ChairoCTA.chairSvg (lib/cta.js is not loaded here): the same chair paths */
  window.ChairoCTA = window.ChairoCTA || { chairSvg: (size, col, sw) => logoSvg(size, Math.round(size * 500 / 560), sw, col) };

  /* ================= 1. a white flash into the fantasy and on the snap back (two frames) ================= */
  for (const t of [c.fan0, c.snap]) { tl.set("#flash", { opacity: 0.85 }, t); tl.set("#flash", { opacity: 0.35 }, t + 1 / 30); tl.set("#flash", { opacity: 0 }, t + 2 / 30); }
  gsap.set("#flash", { opacity: 0 });

  /* ================= 2. v2: 18:00, Kenan's held phone rings (lib/iphone.js; placed in his hands by the world): mama calling.
     A plain iOS incoming-call screen (no app marks): the name, "mobitel", decline / accept ================= */
  {
    const ph = IPhone.create($("#phK"), { id: "pk", time: "18:00", battery: 23, glare: false });
    const R = Z.ringScreen;
    const btn = (x, col, lbl, rot) => `<div style="position:absolute;left:${x}px;top:672px;width:78px;text-align:center"><div style="width:78px;height:78px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center"><svg width="38" height="38" viewBox="0 0 24 24" style="transform:rotate(${rot}deg)"><path fill="#fff" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></div><div style="margin-top:8px;font:500 15px/1 Inter,sans-serif;color:#fff">${lbl}</div></div>`;
    ph.content.innerHTML = `<div class="scr"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#3B4A5C 0%,#2A3340 55%,#1A1F27 100%)"></div>
      <div style="position:absolute;left:0;right:0;top:118px;text-align:center;color:#fff;font-family:Inter,sans-serif">
        <div style="width:96px;height:96px;margin:0 auto 18px;border-radius:50%;background:#8E96A3;font:600 44px/96px Inter,sans-serif">${esc(R.name[0])}</div>
        <div style="font:600 40px/1.1 Inter,sans-serif;letter-spacing:-.5px">${esc(R.name)}</div>
        <div style="margin-top:8px;font:400 19px/1.2 Inter,sans-serif;color:rgba(255,255,255,.72)">${esc(R.sub)}</div></div>
      ${btn(58, "#EB4D3D", "Odbij", 135)}${btn(254, "#34C759", "Prihvati", 0)}</div>`;
    const sk = P2.SKIN.b;   // his thumbs over the phone's edges (the palms + arms are drawn by the world, behind the phone)
    $("#kHands").innerHTML = `<g fill="${sk}"><rect x="-16" y="430" width="40" height="22" rx="11" transform="rotate(-24 4 441)"/><rect x="366" y="430" width="40" height="22" rx="11" transform="rotate(24 386 441)"/></g>`;
  }

  /* ================= 3. Tuesday 9:00: the phone on the shelf, the shared "Novi termin" banner at true iOS scale ================= */
  {
    const ph = IPhone.create($("#phT"), { id: "pt", time: "9:00", battery: 91, glare: false });
    ChairoNotif.inject();
    ph.content.innerHTML = `<div class="scr"><div class="wall"></div><div class="ld">${esc(Z.lock.date)}</div><div class="lt">${esc(Z.lock.time)}</div></div>` +
      ChairoNotif.html({ id: "pushT", title: Z.push.title, body: Z.push.body, top: 268 });
    ChairoNotif.arrive(tl, "#pushT", c.push, { shake: "#phTw" });
  }

  /* ================= 4. the END: frizer-me-ostavio's glass quick CTA over the still-playing last shot (all at once; no logo) ================= */
  {
    const E = Z.endCta;
    $("#eq0").textContent = "Pošalji ovo"; $("#eq1").textContent = "svom frizeru.";
    $("#eq2").textContent = "Kad je tvoj frizer"; $("#eq3").textContent = "zadnji put jeo?";
    $("#eq4").textContent = `${E.ask} ↓`; $("#eq5").textContent = E.barber;
    if (`${$("#eq0").textContent} ${$("#eq1").textContent}` !== E.lines[0] || `${$("#eq2").textContent} ${$("#eq3").textContent}` !== E.lines[1]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.3);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
