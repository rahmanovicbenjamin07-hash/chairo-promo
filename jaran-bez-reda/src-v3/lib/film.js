/* "Jaran si, al' termin nisi" round 2: the DOM layer over the drawn world (lib/jaran2d.js), on ONE paused root timeline ("main").
   From kod-njenih/lib/film.js: the push out of the phone, the silent end card + the mark. New here: the fight HUD (on at the genre
   break, gone in ONE frame at the snap), the flicker, Kenan's phone screens (the group chat, the lock screen; the phone itself is
   placed by the world every frame, in his hands), the Wednesday tag. Every time is a named cue (timing.js).
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set. */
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
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || FPS))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  const slam = (sel, t, from = 1.8) => { tl.set(sel, { visibility: "visible" }, t); tl.fromTo(sel, { scale: from, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.16, ease: "back.out(2.2)", ...IR }, t); };
  const LOGO_IN = $("#logo-src").innerHTML;
  const ICON = `<path d="M337 462V362C337 342.109 344.902 323.032 358.967 308.967C373.032 294.902 392.109 287 412 287H612C631.891 287 650.968 294.902 665.033 308.967C679.098 323.032 687 342.109 687 362V462"/><path d="M612 587V537C612 522.166 616.399 507.666 624.64 495.332C632.881 482.999 644.594 473.386 658.299 467.709C672.003 462.032 687.083 460.547 701.632 463.441C716.18 466.335 729.544 473.478 740.033 483.967C750.522 494.456 757.665 507.82 760.559 522.368C763.453 536.917 761.968 551.997 756.291 565.701C750.614 579.406 741.001 591.119 728.668 599.36C716.334 607.601 701.834 612 687 612V687H337V612C322.166 612 307.666 607.601 295.332 599.36C282.999 591.119 273.386 579.406 267.709 565.701C262.032 551.997 260.547 536.917 263.441 522.368C266.335 507.82 273.478 494.456 283.967 483.967C294.456 473.478 307.82 466.335 322.368 463.441C336.917 460.547 351.997 462.032 365.701 467.709C379.406 473.386 391.119 482.999 399.36 495.332C407.601 507.666 412 522.166 412 537V587"/><path d="M387 687V737"/><path d="M637 687V737"/>`;
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;

  /* ================= 1. the world's light: the flicker on "ovako", the evening (lights low), the end card ================= */
  {
    const flick = (t) => (t >= c.flick && t < c.fight0 ? [1, 0.55, 1, 0.4, 0.9, 0.3, 1][Math.floor((t - c.flick) / 0.07) % 7] : 1);
    const filterAt = (t) => {
      const eve = smooth(c.eve - 0.15, c.eve + 0.05, t) * (1 - smooth(c.wed - 0.05, c.wed + 0.05, t));
      const end = smooth(c.endCard - 0.1, c.endCard + 0.2, t);
      const br = flick(t) * lerp(1, 0.8, eve) * lerp(1, 0.86, end);
      return { filter: `brightness(${br.toFixed(3)})` };
    };
    const nF = Math.ceil(TOTAL * FPS);
    let last = "";
    for (let i = 0; i <= nF; i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
    /* a white flash into the fantasy and on the snap back (two frames) */
    for (const t of [c.fight0, c.snap]) { tl.set("#flash", { opacity: 0.85 }, t); tl.set("#flash", { opacity: 0.35 }, t + 1 / 30); tl.set("#flash", { opacity: 0 }, t + 2 / 30); }
    gsap.set("#flash", { opacity: 0 });
  }

  /* ================= 2. the FIGHT HUD: on at the genre break, gone in ONE frame at the snap ================= */
  {
    gsap.set("#hud", { visibility: "visible", opacity: 0 });
    tl.set("#hud", { opacity: 1 }, c.fight0);
    tl.set("#hud", { opacity: 0 }, c.sky);       // outside (the sky) the picture stays clean
    tl.set("#hud", { opacity: 1 }, c.ko);
    tl.set("#hud", { opacity: 0 }, c.snap);
    const hits = [c.hJab1, c.hJab2, c.hHook, c.hUp, c.hGrab + 0.1, c.hThrow, c.hGlass], lv = [100, 86, 72, 52, 34, 20, 8, 0];   // round 3: chunks per punch
    gsap.set("#h-k", { width: "100%" }); gsap.set("#h-kr", { width: "100%" }); gsap.set("#h-j", { width: "100%" }); gsap.set("#h-jr", { width: "100%" });
    tl.fromTo("#h-k", { width: "100%" }, { width: "96%", duration: 0.2, ...IR }, c.hHook + 0.3);
    hits.forEach((h, i) => {
      tl.fromTo("#h-j", { width: `${lv[i]}%` }, { width: `${lv[i + 1]}%`, duration: 0.08, ease: "power2.out", ...IR }, h);
      tl.fromTo("#h-jr", { width: `${lv[i]}%` }, { width: `${lv[i + 1]}%`, duration: 0.4, ease: "power1.in", ...IR }, h + 0.25);
    });
    const n = Math.ceil(c.snap - c.fight0) + 1;
    $("#h-tm").innerHTML = Array.from({ length: n }, (_, i) => `<span id="h-tm${i}">${99 - i}</span>`).join("");
    gsap.set("#h-tm0", { visibility: "visible" });
    for (let i = 1; i < n; i++) { const t = c.round + i; if (t >= c.snap) break; tl.set(`#h-tm${i - 1}`, { visibility: "hidden" }, t); tl.set(`#h-tm${i}`, { visibility: "visible" }, t); }
    slam("#h-round", c.round, 1.4); tl.set("#h-round", { visibility: "hidden" }, c.fightW);
    slam("#h-fight", c.fightW, 2.0); tl.to("#h-fight", { opacity: 0, scale: 1.3, duration: 0.12, ease: "power1.in" }, c.act0 - 0.1); tl.set("#h-fight", { visibility: "hidden" }, c.act0 + 0.03);
    [[hits[1], "2", "HIT"], [hits[2], "3", "HIT COMBO!"], [hits[3], "5", "HIT COMBO!"], [hits[4], "6", "HIT COMBO!"], [hits[5], "7", "HIT COMBO!"], [hits[6], "8", "HIT COMBO!"]].forEach(([t, nn, tx], i) => {
      tl.set("#h-cbn", { textContent: nn }, t); tl.set("#h-cbt", { textContent: tx }, t);
      if (!i) tl.set("#h-cb", { visibility: "visible" }, t);
      tl.fromTo("#h-cb", { scale: 1.5 }, { scale: 1, duration: 0.18, ease: "back.out(2)", ...IR }, t);
    });
    tl.set("#h-cb", { visibility: "hidden" }, c.sky);
    /* impact frames: a white hit-flash held 2 frames on each punch, then gone in 0.1 s */
    [c.hJab1, c.hJab2, c.hHook, c.hUp].forEach((h, i) => { tl.set("#flash", { opacity: [0.12, 0.13, 0.16, 0.2][i] }, h); tl.to("#flash", { opacity: 0, duration: 0.1, ease: "none" }, h + 0.067); });
    slam("#h-ko", c.ko, 2.4);
  }

  /* ================= 3. Kenan's phone (lib/iphone.js; placed in his hands by the world): the group chat, then the lock screen ================= */
  {
    const ph = IPhone.create($("#phK"), { id: "pk", time: "", battery: 72, glare: false });
    const sbTime = ph.root.querySelector(".iph-stb .tm");
    if (sbTime) gsap.set(sbTime, { opacity: 0 });
    const G = Z.chat, P = Z.push;
    const row = (id, y, m) => `<div class="row" id="${id}" style="top:${y}px"><div class="av" style="background:${m.col}">${esc(m.who[0])}</div><div class="msg"><div class="nm" style="color:${m.col}">${esc(m.who)}</div><div class="tx">${esc(m.text)}</div></div></div>`;
    ph.content.innerHTML = `
      <div class="scr" id="scChat"><div class="gc">
        <div class="hd"><span class="bk">${ico('<path d="m15 18-6-6 6-6"/>', 26, "#2F6FDC", 2.4)}</span><div class="gav">E</div><div class="gn">${esc(G.name)}</div><div class="gs">${esc(G.sub)}</div></div>
        <div class="day">${esc(G.day)}</div>
        ${G.before.map((m, i) => row(`gc-b${i}`, 150 + i * 80, m)).join("")}
        ${row("gc-msg", 150 + G.before.length * 80, G.msg)}
        <div class="rx" id="gc-rx" style="left:58px;top:${150 + G.before.length * 80 + 84}px"><span id="gc-r1">${G.reacts[0]}</span><span id="gc-r2">${G.reacts[1]}</span><span id="gc-rn" style="color:#6B7280">2</span></div>
      </div></div>
      <div class="scr" id="scLock"><div class="wall"></div><div class="ld">${esc(Z.lock.date)}</div><div class="lt">${esc(Z.lock.time)}</div></div>`;
    gsap.set("#scLock", { autoAlpha: 0 });
    gsap.set("#gc-msg", { autoAlpha: 0, transformOrigin: "0% 100%" });
    tl.fromTo("#gc-msg", { autoAlpha: 0, y: 14, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.22, ease: "back.out(1.7)", ...IR }, c.msg);
    gsap.set(["#gc-rx", "#gc-r2", "#gc-rn"], { autoAlpha: 0 });
    tl.fromTo("#gc-rx", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.18, ease: "back.out(2)", ...IR }, c.react1);
    tl.fromTo("#gc-r2", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.react2);
    tl.fromTo("#gc-rn", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.react2);
    tl.fromTo("#gc-rx", { scale: 1.25 }, { scale: 1, duration: 0.16, ease: "back.out(2)", ...IR }, c.react2);
    tl.set("#scChat", { autoAlpha: 0 }, c.eve); tl.set("#scLock", { autoAlpha: 1 }, c.eve);
    /* his thumbs over the phone's edges (the palms + arms are drawn by the world, behind the phone) */
    const sk = P2.SKIN.b;
    $("#kHands").innerHTML = `<g fill="${sk}"><rect x="-16" y="430" width="40" height="22" rx="11" transform="rotate(-24 4 441)"/><rect x="366" y="430" width="40" height="22" rx="11" transform="rotate(24 386 441)"/></g>`;

    /* the push: true iOS banner look, big, out of the phone on "gle", up above Kenan's head (clear of the app buttons on the right) */
    $("#bnP").innerHTML = `<div class="ai">${logoSvg(88, 79, 56)}</div><div class="tx"><div class="h"><span>${esc(P.app)}</span><span>${esc(P.when)}</span></div><div class="m">${esc(P.title)}</div><div class="s">${esc(P.body)}</div><div class="s">${esc(P.body2)}</div></div>`;
    gsap.set("#bnP", { x: 540, y: 1100, scale: 0.4, autoAlpha: 0 });
    tl.set("#bnP", { autoAlpha: 1 }, c.push);
    tl.fromTo("#bnP", { y: 1160, scale: 0.36 }, { y: 300, scale: 1, duration: 0.3, ease: "back.out(1.5)", ...IR }, c.push);
    tl.fromTo("#bnP", { y: 300, scale: 1 }, { y: 294, scale: 1.02, duration: Math.max(0.1, c.pocket - c.push - 0.3), ease: "none", ...IR }, c.push + 0.3);
    bake("#bnP", c.push + 0.3, c.push + 0.6, (t) => ({ rotation: 1.2 * Math.sin((t - c.push - 0.3) * 60) * (1 - (t - c.push - 0.3) / 0.3) }), 30);
    tl.fromTo("#bnP", { y: 294 }, { y: -300, duration: 0.2, ease: "power2.in", ...IR }, c.pocket + 0.1); tl.set("#bnP", { autoAlpha: 0 }, c.pocket + 0.3);
  }

  /* ================= 4. Wednesday 10:00 (with the clock in the shop) ================= */
  {
    $("#tg-d").textContent = Z.tag.day; $("#tg-n").textContent = Z.tag.num; $("#tg-t").textContent = Z.tag.text;
    gsap.set("#tag", { opacity: 0 });
    tl.set("#tag", { opacity: 1 }, c.wed + 0.12);
    tl.fromTo("#tag", { y: -30, scale: 0.9 }, { y: 0, scale: 1, duration: 0.24, ease: "back.out(1.8)", ...IR }, c.wed + 0.12);
    tl.set("#tag", { opacity: 0 }, c.ken14);
  }

  /* ================= 5. the END card (kod-njenih / ne-javljaj-se): silent; the mark, „Napiši u komentare", FRIZER, besplatno ================= */
  {
    const E = Z.endCta;
    $("#ec-q").textContent = E.word; $("#ec-s").textContent = ""; $("#ec-b").textContent = E.sub; $("#ec-k").textContent = E.ask || "";
    const BUBD = "M38 116 A66 66 0 1 1 62 134 L16 146 Z";
    $("#ec-i").innerHTML =
      `<svg width="184" height="170" viewBox="0 0 184 170" aria-hidden="true">` +
        `<path d="${BUBD}" transform="translate(9 9)" fill="#141414" stroke="#141414" stroke-width="10" stroke-linejoin="round"/>` +
        `<path d="${BUBD}" fill="#F2EFE6" stroke="#141414" stroke-width="10" stroke-linejoin="round"/>` +
        `<g fill="#141414"><circle cx="58" cy="78" r="10"/><circle cx="90" cy="78" r="10"/><circle cx="122" cy="78" r="10"/></g>` +
      `</svg>` +
      `<svg id="ec-arrow" width="92" height="104" viewBox="0 0 92 104" aria-hidden="true">` +
        `<g transform="translate(7 7)" fill="none" stroke="#141414" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M39 8V80M12 55L39 82L66 55"/></g>` +
        `<path d="M39 8V80M12 55L39 82L66 55" fill="none" stroke="#E7C266" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</svg>`;
    bake("#ec-arrow", c.endCard, TOTAL, (t) => ({ y: 9 * Math.sin((t - c.endCard) * 7.5) }), 30);
    tl.set("#endscrim", { opacity: 1 }, c.endCard);
    tl.set("#endcta", { opacity: 1 }, c.endCard);
    tl.fromTo("#endcta", { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(1.8)", ...IR }, c.endCard);
    $("#brand").innerHTML = `<svg viewBox="0 0 1024 1024" width="230" height="230" aria-hidden="true"><circle cx="512" cy="512" r="512" fill="#000"/><g transform="translate(512 512) scale(1.12) translate(-512 -512)" fill="none" stroke="#fff" stroke-width="58" stroke-linecap="round" stroke-linejoin="round">${ICON}</g></svg>`;
    tl.set("#brand", { opacity: 1 }, c.logoUp);
    tl.fromTo("#brand", { y: 620, scale: 0.35 }, { y: 0, scale: 1, duration: 0.42, ease: "back.out(1.7)", ...IR }, c.logoUp);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
