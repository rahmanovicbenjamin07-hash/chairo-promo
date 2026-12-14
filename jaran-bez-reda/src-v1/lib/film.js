/* "Jaran si, al' termin nisi" — the DOM layer over the drawn 2.5D world (lib/world2d.js), on ONE paused root timeline ("main").
   Every time is a named cue (timing.js). Here: the frame-0 headline (red tape + gold label), the light flicker into the fantasy, the
   fight HUD (gone in one frame at the snap), Kenan's phone HELD in his left hand (the approved ne-dodje-b rig: the group chat, then
   the lock screen with the real Chairo banner), the Wednesday tag, the glass quick CTA (lib/cta.js), the handheld camera.
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set (they revert on backwards seeks). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total, FPS = 30, IR = { immediateRender: false };

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  const move = (sel, from, to, t, d, ease) => tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t);
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || FPS))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  /* a slam: in at once (scale from big), a little settle */
  const slam = (sel, t, from = 1.8) => { tl.set(sel, { visibility: "visible" }, t); tl.fromTo(sel, { scale: from, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.16, ease: "back.out(2.2)", ...IR }, t); };

  /* ================= 1. the world's light: the flicker on "ovako" (3 short dips) into the fantasy; full light everywhere else ================= */
  {
    const dip = (t) => { if (t < c.flick || t >= c.fight0) return 1; const u = (t - c.flick) / (c.fight0 - c.flick); return [1, 0.55, 1, 0.62, 1, 0.5][Math.min(5, Math.floor(u * 6))]; };
    const nF = Math.ceil(TOTAL * FPS); let last = "";
    for (let i = 0; i <= nF; i++) { const f = `brightness(${dip(i / FPS).toFixed(2)})`; if (f !== last) { tl.set("#glwrap", { filter: f }, i / FPS); last = f; } }
    gsap.set("#glwrap", { filter: "brightness(1)" });
  }

  /* ================= 2. the HOOK headline: complete on frame 0, the spoken words (UBACI ME, / JARANI SMO.) ================= */
  {
    $("#hookA").innerHTML = `<span class="tw"><span class="tape">UBACI ME,</span></span><span class="lab">JARANI SMO.</span>`;
    gsap.set("#hookA", { opacity: 1 });
    tl.fromTo("#hookA", { y: 0 }, { y: -10, duration: c.hookOff, ease: "none", immediateRender: false }, 0);
    tl.set("#hookA", { opacity: 0 }, c.hookOff);
  }

  /* ================= 3. the FIGHT HUD: on at the genre break, gone in ONE frame at the snap ================= */
  {
    gsap.set("#hud", { visibility: "visible", opacity: 0 });   // opacity (not visibility): the children set visibility themselves
    tl.set("#hud", { opacity: 1 }, c.fight0);
    tl.set("#hud", { opacity: 0 }, c.snap);
    /* the bars: Kenan almost full; the jaran's drops on every hit (a lag bar follows) */
    const hits = [c.hSpray + 0.08, c.hCape + 0.1, c.hClip + 0.25, c.hGrab + 0.3, c.hGlass], lv = [100, 78, 56, 36, 18, 0];
    gsap.set("#h-k", { width: "96%" }); gsap.set("#h-kr", { width: "96%" });
    gsap.set("#h-j", { width: "100%" }); gsap.set("#h-jr", { width: "100%" });
    tl.fromTo("#h-k", { width: "100%" }, { width: "96%", duration: 0.2, ...IR }, c.hCape + 0.4);
    hits.forEach((h, i) => {
      tl.fromTo("#h-j", { width: `${lv[i]}%` }, { width: `${lv[i + 1]}%`, duration: 0.08, ease: "power2.out", ...IR }, h);
      tl.fromTo("#h-jr", { width: `${lv[i]}%` }, { width: `${lv[i + 1]}%`, duration: 0.4, ease: "power1.in", ...IR }, h + 0.25);
    });
    /* the 99 timer (ticks down once a second through the fantasy) */
    const n = Math.ceil(c.snap - c.fight0) + 1;
    $("#h-tm").innerHTML = Array.from({ length: n }, (_, i) => `<span id="h-tm${i}">${99 - i}</span>`).join("");
    gsap.set("#h-tm0", { visibility: "visible" });
    for (let i = 1; i < n; i++) { const t = c.round + i; if (t >= c.snap) break; tl.set(`#h-tm${i - 1}`, { visibility: "hidden" }, t); tl.set(`#h-tm${i}`, { visibility: "visible" }, t); }
    /* ROUND 1 → FIGHT! (the announcer's words) */
    slam("#h-round", c.round, 1.4); tl.set("#h-round", { visibility: "hidden" }, c.fightW);
    slam("#h-fight", c.fightW, 2.0); tl.to("#h-fight", { opacity: 0, scale: 1.3, duration: 0.2, ease: "power1.in" }, c.act0 + 0.25); tl.set("#h-fight", { visibility: "hidden" }, c.act0 + 0.46);
    /* the combo counter: 2 HIT → 3 HIT COMBO! → 4 HIT → 5 HIT COMBO! */
    [[c.hSpray + 0.08, "2", "HIT"], [c.hCape + 0.1, "3", "HIT COMBO!"], [c.hClip + 0.25, "4", "HIT COMBO!"], [c.hGrab + 0.3, "5", "HIT COMBO!"], [c.hGlass, "6", "HIT COMBO!"]].forEach(([t, nn, tx], i) => {
      tl.set("#h-cbn", { textContent: nn }, t); tl.set("#h-cbt", { textContent: tx }, t);
      if (!i) tl.set("#h-cb", { visibility: "visible" }, t);
      tl.fromTo("#h-cb", { scale: 1.5 }, { scale: 1, duration: 0.18, ease: "back.out(2)", ...IR }, t);
    });
    tl.set("#h-cb", { visibility: "hidden" }, c.sky);
    /* K.O. */
    slam("#h-ko", c.ko, 2.4);
  }

  /* ================= 4. Kenan's phone, HELD in his LEFT hand inside the scene (ne-dodje-b's rig, as is) =================
     #rig moves like the camera framing (x / y / scale / rotation about its centre, screen 540,960); the hand rides with the phone. */
  ChairoNotif.inject();
  const ph = IPhone.create($("#ph-host"), { id: "pp", time: "", battery: 72 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  const sbTime = ph.root.querySelector(".iph-stb .tm");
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
  hand("k", ["#E3BE9E", "#BF9373"], ["#B98A2E", "#8E6A22"], false);   // Kenan: left hand, mustard sleeve (poziv / ne-dodje-b)
  {
    const G = Z.chat, P = Z.push;
    const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
    const row = (id, y, m) => `<div class="row" id="${id}" style="top:${y}px"><div class="av" style="background:${m.col}">${esc(m.who[0])}</div><div class="msg"><div class="nm" style="color:${m.col}">${esc(m.who)}</div><div class="tx">${esc(m.text)}</div></div></div>`;
    ph.content.innerHTML = `
      <div class="scr" id="scChat"><div class="gc">
        <div class="hd"><span class="bk">${ico('<path d="m15 18-6-6 6-6"/>', 26, "#2F6FDC", 2.4)}</span><div class="gav">E</div><div class="gn">${esc(G.name)}</div><div class="gs">${esc(G.sub)}</div></div>
        <div class="day">${esc(G.day)}</div>
        ${G.before.map((m, i) => row(`gc-b${i}`, 150 + i * 74, m)).join("")}
        ${row("gc-msg", 150 + G.before.length * 74, G.msg)}
        <div class="rx" id="gc-rx" style="left:58px;top:${150 + G.before.length * 74 + 78}px"><span id="gc-r1">${G.reacts[0]}</span><span id="gc-r2">${G.reacts[1]}</span><span id="gc-rn" style="color:#6B7280">2</span></div>
      </div></div>
      <div class="scr" id="scLock"><div class="wall"></div><div class="ld">${esc(P.lockDate)}</div><div class="lt">${esc(P.lockTime)}</div>
        ${ChairoNotif.html({ id: "pN", title: P.title, body: P.body, top: 268 })}</div>`;
    gsap.set(sbTime, { opacity: 0 });
    /* the chat: the older messages are there; the jaran's lands on "neki" (pop), the reactions on "zaborave" / "odakle" */
    gsap.set("#scLock", { autoAlpha: 0 });
    tl.fromTo("#gc-msg", { autoAlpha: 0, y: 14, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.22, ease: "back.out(1.7)", ...IR }, c.msg);
    gsap.set("#gc-msg", { autoAlpha: 0, transformOrigin: "0% 100%" });
    gsap.set(["#gc-rx", "#gc-r2"], { autoAlpha: 0 }); gsap.set("#gc-rn", { autoAlpha: 0 });
    tl.fromTo("#gc-rx", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.18, ease: "back.out(2)", ...IR }, c.react1);
    tl.fromTo("#gc-r2", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.react2);
    tl.fromTo("#gc-rn", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.react2);
    tl.fromTo("#gc-rx", { scale: 1.25 }, { scale: 1, duration: 0.16, ease: "back.out(2)", ...IR }, c.react2);
    /* the lock screen (evening): the banner lands on "gle" */
    tl.set("#scChat", { autoAlpha: 0 }, c.eve); tl.set("#scLock", { autoAlpha: 1 }, c.eve);
    ChairoNotif.arrive(tl, "#pN", c.push, { shake: "#rigS" });
    /* the framings (ne-dodje-b KP0 / KP1): the phone low in the frame, the shop sharp above it; up in, down out */
    const KP0 = { x: -150, y: 560, scale: 1.25, rotation: -3 }, KP1 = { x: -154, y: 548, scale: 1.27, rotation: -3.4 };
    gsap.set("#rig", { ...KP0, visibility: "hidden" });
    for (const [a, b] of [[c.chat, c.lapse], [c.eve, c.ken12]]) {
      tl.set("#rig", { visibility: "visible" }, a);
      tl.fromTo("#rig", { x: KP0.x, y: KP0.y + 70, scale: KP0.scale, rotation: KP0.rotation - 2 }, { ...KP0, duration: 0.3, ease: "power2.out", ...IR }, a);
      move("#rig", KP0, KP1, a + 0.3, b - a - 0.5);
      tl.fromTo("#rig", { ...KP1 }, { y: KP1.y + 260, rotation: KP1.rotation - 4, duration: 0.2, ease: "power2.in", ...IR }, b - 0.2);
      tl.set("#rig", { visibility: "hidden" }, b);
    }
  }

  /* ================= 5. Wednesday 10:00: the date tag (all at once, through the v13 shot) ================= */
  tl.set("#tag", { opacity: 1 }, c.wed + 0.05);
  tl.fromTo("#tag", { scale: 0.9 }, { scale: 1, duration: 0.25, ease: "back.out(2)", ...IR }, c.wed + 0.05);
  tl.set("#tag", { opacity: 0 }, c.ken14 + 0.2);

  /* ================= 6. the glass quick CTA over the still-playing last scene ================= */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  /* ================= 7. the handheld camera (small) ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 3 * e * Math.sin(t * 2.7), y: 3 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.15 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
