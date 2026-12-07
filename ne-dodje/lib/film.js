/* lib/film.js — "Ne dođe": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*). THIS file is the story: the no-show chain (Mirza doesn't come → calls the evening
   before → messages → "javi ako ne možeš" → the app reminds him, he moves it himself, the freed 17:00 is booked again).
   Every time is a cue from config.js (c.<name>), never a typed second. Seek-safe: no random, no timers.
   Pieces copied from telefon-zvoni/lib/film.js: the counter phone ring, phone at the ear, bubbles, the phone + its screens,
   taps/drags, the time drum, the lock screen + lib/notif.js pushes, the whips. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------- small helpers (from telefon-zvoni) ---------- */
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function flip(target, prop, from, to, t) { tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, immediateRender: false }, t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function driver(keys) {
    const ks = keys.map(([t, v, e]) => [t, v, e ? gsap.parseEase(e) : (p) => p]);
    return (t) => {
      if (t <= ks[0][0]) return ks[0][1];
      for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const p = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](p)); }
      return ks[ks.length - 1][1];
    };
  }
  const eyes = (id, dx, dy, t, d) => tl.to(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out" }, t);
  const ear = (id, t, on) => { tl.set(q(id, "earP"), { opacity: on ? 1 : 0 }, t); tl.set(q(id, "armL"), { opacity: on ? 0 : 1 }, t); };
  const head = (id, rot, t, d) => tl.to(q(id, "head"), { rotation: rot, svgOrigin: "80 170", duration: d ?? 0.2, ease: "power2.out" }, t);
  const arm = (id, side, rot, t, d, ease) => tl.to(q(id, side === "L" ? "armL" : "armR"), { rotation: rot, svgOrigin: side === "L" ? "28 198" : "132 198", duration: d ?? 0.18, ease: ease || "power2.out" }, t);
  const nod = (id, t) => { tl.fromTo(q(id, "head"), { y: 0 }, { y: 7, duration: 0.1, ease: "power2.out", ...IR }, t); tl.fromTo(q(id, "head"), { y: 7 }, { y: 0, duration: 0.14, ease: "power2.inOut", ...IR }, t + 0.1); };
  // a speech bubble over a head (world space, white, tail down; 60 px type so it reads at 720p)
  function say(id, x, top, text, t, tOut, size) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 400}px;top:${top}px;width:800px;height:0;z-index:33"><div class="sb" style="left:50%;transform:translateX(-50%);font-size:${size || 60}px;padding:12px 30px 16px;border-radius:34px">${text}</div></div>`);
    gsap.set(`#${id}`, { autoAlpha: 0 });
    tl.fromTo(`#${id}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, t);
    tl.to(`#${id}`, { autoAlpha: 0, duration: 0.12 }, tOut);
  }
  // the wall clock, in minutes of the day (continuous, so the hands only go forward): minute hand T·6°, hour hand T·0.5°
  const hands = (T) => [["#hMin", T * 6], ["#hHour", T * 0.5]];
  function clockSet(T) { hands(T).forEach(([h, r]) => gsap.set(h, { rotation: r, svgOrigin: "0 0" })); }
  function clock(T0, T1, t, d, ease) { hands(T0).forEach(([h, r], i) => tl.fromTo(h, { rotation: r }, { rotation: hands(T1)[i][1], svgOrigin: "0 0", duration: d, ease: ease || "power1.inOut", ...IR }, t)); }
  const DAY = 1440;

  /* ---------- extra camera places (next to the kit's SH) ---------- */
  const S = {
    T2: { s: 0.85, wx: 700, wy: 940 },     // v02: the shop: clock, Kenan with the cape, the empty chair
    T2b: { s: 0.885, wx: 700, wy: 948 },   // r5: its slow push-in end (the take's comma after "termine" left a still)
    C3: { s: 1.15, wx: 820, wy: 860 },     // v03: close on the empty chair + clock (clock top under the caption band)
    N4: { s: 0.9, wx: 540, wy: 900 },      // v04–05: the notebook (left), the clock, Kenan on the phone (right)
    N5: { s: 0.96, wx: 545, wy: 890 },     // v05: its slow push-in end
    S6: { s: 0.95, wx: 470, wy: 1123 },    // v06–07: the big phone centred, Kenan texting right of it
    S6b: { s: 0.985, wx: 478, wy: 1118 },  // r4: its slow push-in end (no still while the rows wait to be read)
    S8: { s: 0.9, wx: 520, wy: 940 },      // v08: Kenan sees the client out at the door
    S8b: { s: 0.94, wx: 520, wy: 950 },    // r5: its slow push-in end (the take pauses between "rekao" and "Javi")
    S9: { s: 1.1, wx: 930, wy: 870 },      // v09: punch in: clock, Kenan with the cape, the counter phone
    H2b: { s: 1.06, wx: -890, wy: 1140 },  // v10–12: home over the phone, slow push-in end
    G8: { s: 1.0, wx: 977, wy: 1153 },     // v13: the shop over the phone (chair + arch on the phone's axis)
    W14b: { s: 0.44, wx: 425, wy: 660 },   // r6: the end street, slow push toward the new Chairo sign (the retake's long "Čero" left a 0.63 s still)
  };

  /* ---------- props for this film ---------- */
  // the cape folded over Kenan's hand (inside his element so it moves with him)
  $("#kenan").insertAdjacentHTML("beforeend", World.heldCape("hcape"));
  const HC = "#hcape .hc";
  const capeIn = (t, on) => tl.set("#hcape", { autoAlpha: on ? 1 : 0 }, t);
  // the notebook: placed left of the clock; page 2 rows; a tick per row
  gsap.set("#notebook", { x: -270, y: 20 });
  $("#notebook").setAttribute("data-layout-allow-overlap", ""); // it floats in front of the price board on purpose (covers it fully)
  // r5: in the v06–v07 chat shot (S6/S6b) the price board sits dimmed behind the caption band, as in v7 (the owner's take re-timed
  // the check's samples onto it). The caption wins; reframing would hide Kenan behind the phone or the sign behind the top bar.
  $("#prices").setAttribute("data-layout-allow-overlap", "");
  gsap.set("#notebook .nbt .n", { opacity: 0 });
  const TICK = (id) => `<svg id="${id}" width="34" height="30" viewBox="0 0 34 30" style="position:absolute;right:-46px;bottom:10px;overflow:visible"><path d="M4 16 L13 25 L30 4" fill="none" stroke="#1C8A50" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  Z.notebook.forEach((_, i) => $(`#nbr${i}`).insertAdjacentHTML("beforeend", TICK(`nk${i}`)));
  $("#notebook").insertAdjacentHTML("beforeend", Z.notebook2.map(([n, t], i) => `<div class="nbrow" id="nbq${i}" style="top:${24 + i * 54}px;visibility:hidden"><span class="nbn">${n}</span><span class="nbt">${t}</span>${TICK(`nq${i}`)}</div>`).join(""));
  const tickPaths = (pre, n) => [...Array(n)].map((_, i) => $(`#${pre}${i} path`));
  const nk = tickPaths("nk", 4), nq = tickPaths("nq", 4);
  [...nk, ...nq].forEach((p) => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
  const drawTick = (p, t) => tl.fromTo(p, { strokeDashoffset: p.getTotalLength() }, { strokeDashoffset: 0, duration: 0.18, ease: "power2.out", ...IR }, t);

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Otvorio si frizerski salon." — the shop builds itself (measured), the marquee chases, the bar rises, push in.
  // Kenan drops in holding the cape (ready for his 17:00); the counter phone pops with the counter.
  K.opening(SH.A);
  const FR = 1 / 30;
  const pop = (sel, t0, v, origin) => {
    gsap.set(sel, { scale: v[0], transformOrigin: origin });
    for (let k = 0; k + 1 < v.length; k++) tl.fromTo(sel, { scale: v[k] }, { scale: v[k + 1], duration: FR, ease: "none", ...IR }, t0 + k * FR);
  };
  pop("#cphone", c.bProps + FR, [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1], "50% 100%");
  const T0 = 16 * 60 + 58;               // 16:58
  clockSet(T0);
  gsap.set("#hSec", { rotation: 40, svgOrigin: "0 0" });
  tl.fromTo("#hSec", { rotation: 40 }, { rotation: 40 + TOTAL * 6, svgOrigin: "0 0", duration: TOTAL, ease: "none", ...IR }, 0);

  // v02 "Zakazuješ termine, ali Mirza ne dođe." — the shop; the clock hits 17:00 on "Mirza"; Kenan looks out to the street; nobody
  K.cam(S.T2, c.cam2, 0.45);
  K.cam(S.T2b, c.cam2 + 0.45, c.cam3 - (c.cam2 + 0.45), "sine.inOut");
  K.sway("kenan", c.cam2 + 0.1, c.clock2, 2);
  head("kenan", -5, c.clock2, 0.25);
  eyes("kenan", -6, -6, c.clock2);
  head("kenan", -2, c.clock2 + 0.25, Math.max(0.2, c.look2 - c.clock2 - 0.25)); // r5: the take's comma after "termine": a slow settle, no still
  head("kenan", -7, c.look2);
  eyes("kenan", -7, 0, c.look2);
  clock(T0, T0 + 2, c.five2, 0.3, "back.out(2)");
  K.mood("kenan", "confused", c.q2);
  K.qBubble(0, 862, 742, c.q2, c.cam3 + 0.05);
  tl.fromTo(q("kenan", "upper"), { y: 0 }, { y: -9, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, c.shrug2);
  head("kenan", 6, c.shrug2, c.cam3 + 0.3 - c.shrug2);
  eyes("kenan", 4, 0, c.shrug2 + 0.1);

  // v03 "Stolica prazna, sat bačen." — close on the empty chair; the minute hand sweeps on; he taps the clipper on his palm
  K.cam(S.C3, c.cam3, 0.45);
  K.mood("kenan", "bored", c.chair3);
  eyes("kenan", 6, 2, c.chair3);
  head("kenan", 5, c.chair3, 0.3);
  clock(T0 + 2, T0 + 22, c.sat3, c.cam4 - c.sat3);
  tl.fromTo(q("kenan", "armR"), { rotation: 0, svgOrigin: "132 198" }, { rotation: -26, svgOrigin: "132 198", duration: 0.11, repeat: Math.max(1, Math.floor((c.cam4 - c.tap3) / 0.11) - 1), yoyo: true, ease: "sine.inOut", ...IR }, c.tap3);
  tl.set(q("kenan", "armR"), { rotation: 0 }, c.cam4);

  // v04 "Pa si svakog zvao dan ranije." — evening (dusk tint); the notebook; phone at his ear; names ticked off; phone gold
  K.cam(S.N4, c.cam4, 0.45);
  tl.fromTo("#dusk", { opacity: 0 }, { opacity: 0.36, duration: 0.45, ease: "power1.inOut", ...IR }, c.cam4);
  capeIn(c.cam4 + 0.1, false);
  head("kenan", 0, c.cam4);
  eyes("kenan", 0, 0, c.cam4);
  tl.fromTo("#notebook", { autoAlpha: 0, scale: 0.4, rotation: -8, transformOrigin: "50% 50%" }, { autoAlpha: 1, scale: 1, rotation: -2, duration: 0.4, ease: "back.out(1.8)", ...IR }, c.book4);
  ear("kenan", c.ear4, true);
  K.mood("kenan", "smile", c.ear4);
  head("kenan", -6, c.ear4);
  c.tick4.forEach((t, i) => drawTick(nk[i], t));
  clock(T0 + 22, 18 * 60, c.cam4, c.spin5 - c.cam4);
  K.sway("kenan", c.ear4 + 0.2, c.page5, 3);

  // v05 "Čitav dan na telefonu." — the page turns, the list keeps going; the clock spins to 23:00; still on the phone; phone red
  K.cam(S.N5, c.cam4 + 0.47, c.cam6 - (c.cam4 + 0.47), "sine.inOut");
  tl.fromTo("#notebook", { scaleY: 1 }, { scaleY: 0.06, duration: 0.09, ease: "power2.in", transformOrigin: "50% 0%", ...IR }, c.page5);
  Z.notebook.forEach((_, i) => flip(`#nbr${i}`, "visibility", "inherit", "hidden", c.page5 + 0.09));
  Z.notebook2.forEach((_, i) => flip(`#nbq${i}`, "visibility", "hidden", "inherit", c.page5 + 0.09));
  tl.fromTo("#notebook", { scaleY: 0.06 }, { scaleY: 1, duration: 0.14, ease: "power2.out", transformOrigin: "50% 0%", ...IR }, c.page5 + 0.09);
  c.tick5.forEach((t, i) => drawTick(nq[i], t));
  clock(18 * 60, 23 * 60, c.spin5, c.spin5e - c.spin5, "power1.inOut");
  tl.fromTo("#dusk", { opacity: 0.36 }, { opacity: 0.5, duration: c.spin5e - c.spin5, ease: "none", ...IR }, c.spin5);
  K.mood("kenan", "bored", c.spin5 + 0.1);
  head("kenan", -9, c.page5 + 0.45, 0.35);

  /* ---------- the phone (screen space; lib/iphone.js) with this film's screens ---------- */
  const PS = 0.92, PY = 295, OFF = 1450;
  const P6 = 1.3, PY6 = 356;             // v06–07: the chat list, bigger for this beat so the rows read at 720p (telefon-zvoni r2)
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "", battery: 72 });
  ph.home.style.display = "none";
  const B = Z.booking, A = Z.app, Mg = Z.msgs;
  // status-bar clock: a stack (19:42 for the chat, 15:00 for the app)
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  sbTime.innerHTML = `<span class="stk"><span id="sb0">${Mg.time}</span><span id="sb1">${A.status}</span></span>`;
  const tick1 = `<svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="#8a8a8e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7 L6 11 L14 3"/></svg>`;
  const tick2 = `<svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="#F2EFE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7 L6 11 L14 3"/><path d="M9 10 L10 11 L18 3"/></svg>`;
  const chatRows = Mg.rows.map((r, i) => `<div class="rw" id="mr${i}" style="top:${118 + i * 84}px"><span class="av" style="background:${r.c}">${r.who[0]}</span>
      <div class="tx"><div class="nm">${r.who}<i>${Mg.time}</i></div><div class="pv"><span class="sn"><span class="tk"><span id="tk1_${i}">${tick1}</span><span id="tk2_${i}" style="position:absolute;left:0;top:0;opacity:0">${tick2}</span></span>${r.text}</span>${r.reply ? `<span class="rp" id="rp${i}">${r.reply}</span>` : ""}</div></div>
      <span class="stripe" id="ms${i}"></span></div>`).join("");
  const bellI = `<svg width="20" height="20" viewBox="0 0 40 40" fill="none" stroke="#F2EFE6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 27 V18 Q11 10 20 10 Q29 10 29 18 V27 L31 29 H9Z"/><path d="M17 32 Q20 35 23 32"/></svg>`;
  const LM = Z.lockM;
  ph.content.innerHTML = `
    <div class="scr msl" id="scChat"><div class="hd">${Mg.title}</div>${chatRows}</div>
    <div class="scr" id="scLockM"><div class="wpk"></div>
      <div class="ld"><span class="stk"><span id="ldm0">${LM[0].date}</span><span id="ldm1">${LM[1].date}</span></span></div>
      <div class="lt"><span class="stk"><span id="ltm0">${LM[0].time}</span><span id="ltm1">${LM[1].time}</span></span></div>
      ${ChairoNotif.html({ id: "p10", title: Z.push10.title, body: Z.push10.body, top: 268 })}
      ${ChairoNotif.html({ id: "p11", title: Z.push11.title, body: Z.push11.body, top: 268 })}</div>
    <div class="scr" id="scHome"><div class="ap">
      <div class="top" id="apTop"><span class="shop">${ChairoCTA.chairSvg(22, "#F2EFE6", 50)}${A.shop}</span><span class="bellb">${bellI}</span></div>
      <div class="hi" id="apHi">${A.hi}</div>
      <div class="card" id="apCard">${Screens.portrait("kenan", 354, 330)}
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,#0b0b0b 100%)"></div>
        <span class="pill" id="apDay" style="left:14px;background:rgba(0,0,0,.4)">${A.day}</span>
        <span class="pill" id="apLeft" style="right:14px;background:#515151;color:#fff;font-weight:700">${A.left}</span>
        <div id="apTime" style="position:absolute;left:18px;right:18px;bottom:16px"><div class="tm" style="position:relative;display:inline-block;overflow:hidden">${A.time}</div>
          <div style="font-size:15px;opacity:.85;margin:4px 0 12px">${A.line}</div><div class="acts"><span id="apPom" style="display:inline-block">Pomjeri</span><span>Upute</span><span>Otkaži</span></div></div>
      </div></div></div>
    ${Screens.flow()}
    <div class="scr" id="scLockK"><div class="wpk"></div><div class="ld">${Z.lockK.date}</div><div class="lt">${Z.lockK.time}</div>
      ${ChairoNotif.html({ id: "pA", title: Z.pushA.title, body: Z.pushA.body, top: 268 })}
      ${ChairoNotif.html({ id: "p13", title: Z.push13.title, body: Z.push13.body, top: 268 })}</div>`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  const offY = (s) => Math.max(OFF, 1010 + 434 * s); // fully below the frame at any scale
  gsap.set(ph.root, { x: 0, y: offY(P6), scale: P6 });
  const screens = ["#scChat", "#scLockM", "#scHome", "#flow", "#scLockK"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  const showScreen = (sel, t, clockOn) => { screens.forEach((x) => tl.set(x, { autoAlpha: x === sel ? 1 : 0 }, t)); tl.set(sbTime, { opacity: clockOn ? 1 : 0 }, t); };
  const rise = (t, s, y) => tl.fromTo(ph.root, { y: offY(s), scale: s }, { y, scale: s, duration: 0.45, ease: "power3.out", ...IR }, t);
  const drop = (t, s, y) => { tl.fromTo(ph.root, { y, scale: s }, { y: offY(s), scale: s, duration: 0.35, ease: "power2.in", ...IR }, t); };
  function touchTap(t, x, y, btn) {
    tl.set(touch, { x, y }, t - 0.24);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", ...IR }, t - 0.24);
    tl.to(touch, { scale: 0.82, duration: 0.08, ease: "power2.out" }, t - 0.06);
    if (btn) tl.to(btn, { scale: 0.965, duration: 0.08, ease: "power2.out" }, t - 0.06);
    tl.to(touch, { scale: 1.1, opacity: 0, duration: 0.24, ease: "power2.out" }, t + 0.06);
    tl.set(ripple, { x, y }, t + 0.04);
    tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", ...IR }, t + 0.04);
    if (btn) tl.to(btn, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.06);
  }
  function drag(t, dur, x0, y0, x1, y1) {
    tl.set(touchD, { x: x0, y: y0 }, t - 0.16);
    tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", ...IR }, t - 0.16);
    tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
    tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out", ...IR }, t + dur);
  }

  // v06 "Pa si slao poruke." — notebook away, phone down from his ear; he types; the big phone: the same reminder to four clients
  K.cam(S.S6, c.cam6, 0.45);
  K.cam(S.S6b, c.cam6 + 0.45, c.cam8 - (c.cam6 + 0.45), "sine.inOut");
  tl.to("#notebook", { autoAlpha: 0, scale: 0.85, duration: 0.2 }, c.cam6);
  ear("kenan", c.phone6 - 0.1, false);
  K.phonePose("kenan", c.phone6 - 0.1, true);
  K.mood("kenan", "smile", c.phone6 - 0.1);
  head("kenan", 4, c.phone6, 0.3);
  K.barToTop(c.barUp6);
  showScreen("#scChat", 0, true);
  gsap.set("#sb1", { opacity: 0 });
  rise(c.phone6, P6, PY6);
  Mg.rows.forEach((_, i) => {
    gsap.set(`#mr${i}`, { opacity: 0 });
    tl.fromTo(`#mr${i}`, { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.sent6[i]);
  });
  K.sway("kenan", c.phone6 + 0.3, c.drop8, 2);

  // v07 "Pola ih ne pročita." (r6 retake) — Senad + Adnan read (✓✓) and answer; the stripe passes Mirza and Edin: one grey tick; chat red
  [1, 2].forEach((r, k) => {
    flip(`#tk1_${r}`, "opacity", 1, 0, c.read7[k]);
    tl.fromTo(`#tk2_${r}`, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.16, ease: "back.out(2)", transformOrigin: "0% 50%", ...IR }, c.read7[k]);
    tl.to(`#mr${r} .sn`, { opacity: 0, duration: 0.12 }, c.read7[k] + 0.3);
    tl.fromTo(`#rp${r}`, { opacity: 0, x: 8 }, { opacity: 1, x: 0, duration: 0.2, ease: "power2.out", ...IR }, c.read7[k] + 0.32);
  });
  [0, 3].forEach((r, k) => {
    tl.fromTo(`#ms${r}`, { opacity: 1, x: -100 }, { x: 420, duration: 0.5, ease: "power2.inOut", ...IR }, c.stripe7 + k * 0.1);
    tl.set(`#ms${r}`, { opacity: 0 }, c.stripe7 + k * 0.1 + 0.52);
  });
  K.mood("kenan", "bored", c.red7);
  // r3: the tilt runs on until v08 starts (a 0.3 s still sat before the cut once v04/v05 changed)
  tl.to(q("kenan", "head"), { rotation: 9, svgOrigin: "80 170", duration: Math.max(0.3, c.drop8 - c.red7), ease: "sine.inOut" }, c.red7);

  // v08 "Pa si rekao: „Javi ako ne možeš.“" — next day: the clock runs on to 14:00, the dusk lifts; he sees a client out:
  // "Javi ako ne možeš." — "Važi."
  drop(c.drop8, P6, PY6);
  tl.set(ph.root, { scale: PS, y: OFF }, c.drop8 + 0.37);
  K.barToBottom(c.barDown8);
  K.cam(S.S8, c.cam8, 0.45);
  K.cam(S.S8b, c.cam8 + 0.45, c.cam9 - (c.cam8 + 0.45), "sine.inOut");
  tl.to("#dusk", { opacity: 0, duration: 0.45, ease: "power1.inOut" }, c.cam8);
  clock(23 * 60, DAY + 14 * 60, c.cam8, 0.45, "power2.inOut");
  K.phonePose("kenan", c.drop8, false);
  head("kenan", 0, c.drop8);
  K.mood("kenan", "smile", c.drop8);
  K.show("c1", c.drop8, true);
  K.mood("c1", "happy", 0);
  K.walk("kenan", 862, 640, c.cam8, 0.4, "power2.out");
  head("c1", 6, c.drop8 + 0.3);
  head("kenan", -6, c.turn8, 0.3);                  // r5: turns to the client on "rekao"
  arm("kenan", "L", 12, c.turn8, Math.max(0.2, c.say8 - c.turn8), "sine.inOut");
  say("sb8", 640, 700, Z.say8, c.say8, c.ok8 - 0.04);
  K.mood("kenan", "happy", c.say8);
  arm("kenan", "L", 30, c.say8, 0.16);
  arm("kenan", "L", 0, c.ok8 - 0.1, 0.16);
  say("ok8b", 430, 700, Z.ok8, c.ok8, c.cam9 + 0.05);
  K.mood("c1", "smile", c.ok8);
  nod("c1", c.ok8);
  K.walk("c1", 470, 160, c.ok8 + 0.08, 0.7, "power1.in");
  K.show("c1", c.ok8 + 0.8, false);
  K.walk("kenan", 640, 862, c.ok8 + 0.08, c.cam9 - (c.ok8 + 0.08), "power2.inOut");

  // v09 "A on javi pet minuta prije." — punch in; 16:55, the cape ready in his hand; the counter phone lights: Mirza, "Brate ne
  // mogu danas"; on "prije" the cape drops to the floor; javi red
  K.cam(S.S9, c.cam9, 14 / 30, K.pushEase);
  clock(DAY + 14 * 60, DAY + 16 * 60 + 55, c.cam9, 0.47, "power2.inOut");
  capeIn(c.cam9, true);
  K.mood("kenan", "smile", c.cam9);
  tl.set("#cpPush", { opacity: 1 }, c.ring9);
  tl.set("#cpWaves", { opacity: 1 }, c.ring9);
  const nW = Math.max(1, Math.floor((c.whip10 - c.ring9) / 0.5));
  tl.fromTo("#cpWaves .w1", { opacity: 0 }, { opacity: 1, duration: 0.25, repeat: nW * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, c.ring9);
  tl.fromTo("#cpWaves .w2", { opacity: 0 }, { opacity: 1, duration: 0.25, repeat: nW * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, c.ring9 + 0.12);
  tl.fromTo("#cpBody", { x: 0 }, { x: 3, duration: 0.04, repeat: 9, yoyo: true, ease: "sine.inOut", ...IR }, c.ring9);
  tl.set("#cpBody", { x: 0 }, c.ring9 + 0.42);
  head("kenan", 8, c.ring9 + 0.05);
  eyes("kenan", 7, 0, c.ring9 + 0.05);
  $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="msg9" data-layout-allow-overlap style="left:760px;top:790px;width:540px;height:0;z-index:34"><div class="mb in" style="top:auto;bottom:0;left:auto;right:0;font-size:44px;padding:14px 28px 18px;border-radius:32px;border-bottom-left-radius:32px;border-bottom-right-radius:8px;opacity:1"><div style="font-size:26px;font-weight:700;color:#8a8a8e;margin-bottom:2px">Mirza</div>${Z.msg9}</div></div>`);
  gsap.set("#msg9", { autoAlpha: 0 });
  tl.fromTo("#msg9", { autoAlpha: 0, scale: 0.5, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", transformOrigin: "100% 100%", ...IR }, c.msg9);
  tl.set("#msg9", { autoAlpha: 0 }, c.whip10 + 0.2);
  K.mood("kenan", "confused", c.huh9);
  K.mood("kenan", "angry", c.red9);
  tl.fromTo(q("kenan", "flush"), { opacity: 0 }, { opacity: 0.8, duration: 0.3, ease: "power1.out", ...IR }, c.red9);
  tl.fromTo(HC, { y: 0, scaleY: 1, rotation: 0 }, { y: 22, scaleY: 0.22, rotation: -10, transformOrigin: "50% 100%", duration: 0.22, ease: "power2.in", ...IR }, c.red9);
  tl.fromTo(q("kenan", "upper"), { y: 0 }, { y: 8, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.red9);
  // reset the shop while the camera is at home
  const R = c.whip10 + 0.3;
  tl.set(HC, { y: 0, scaleY: 1, rotation: 0 }, R);
  tl.set(q("kenan", "flush"), { opacity: 0 }, R);
  tl.set(["#cpPush", "#cpWaves"], { opacity: 0 }, R);
  tl.set(q("kenan", "head"), { rotation: 0 }, R);
  eyes("kenan", 0, 0, R, 0.01);
  K.mood("kenan", "smile", R);
  clock(DAY + 16 * 60 + 55, 2 * DAY + 15 * 60 + 1, R, 0.01, "none");

  // v10 "Pa si napravio da mu telefon sam javi dan pred termin," — whip home, evening; Mirza's lock screen: "Sutra imaš termin"
  K.sit("mirzaH", 0, 0.01);
  K.phonePose("mirzaH", 0, true);
  K.mood("mirzaH", "smile", 0);
  K.whip(SH.H2, c.whip10);
  tl.set("#dusk", { opacity: 0.34 }, c.whip10 + 0.17);
  K.cam(S.H2b, c.whip10 + 0.36, c.whip13 - (c.whip10 + 0.36), "sine.inOut");
  K.sway("mirzaH", c.whip10 + 0.36, c.ban10, 3);
  K.barToTop(c.barUp10);
  showScreen("#scLockM", c.drop8 + 0.4, false);
  ["#p10", "#p11", "#ldm1", "#ltm1"].forEach((x) => gsap.set(x, { opacity: 0 }));
  rise(c.phone10, PS, PY);
  tl.fromTo("#scLockM .ld, #scLockM .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", stagger: 0.08, ...IR }, c.lock10);
  ChairoNotif.arrive(tl, "#p10", c.ban10, { shake: "#phoneHost", buzz: c.bell10 - c.ban10 });
  K.mood("mirzaH", "happy", c.bell10);
  nod("mirzaH", c.bell10 + 0.05);

  // v11 "i dva sata prije termina," — next day 15:00, daylight; the second push: "Termin uskoro"
  tl.to("#dusk", { opacity: 0, duration: 0.4, ease: "power1.inOut" }, c.day11);
  tl.to("#p10", { opacity: 0, y: -40, duration: 0.22, ease: "power2.in" }, c.day11);
  [["#ldm0", "#ldm1"], ["#ltm0", "#ltm1"]].forEach(([a, b]) => { tl.to(a, { opacity: 0, duration: 0.12 }, c.day11 + 0.05); tl.fromTo(b, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.2, ...IR }, c.day11 + 0.12); });
  K.mood("mirzaH", "smile", c.day11);
  ChairoNotif.arrive(tl, "#p11", c.ban11, { shake: "#phoneHost", buzz: c.bell11 - c.ban11 });
  K.sway("mirzaH", c.bell11 + 0.1, c.whip13, 2);

  // v12 "a ako ne može, on ga samo pomjeri." — he opens the app (client home, kit look); Pomjeri → the time wheel (only free
  // times) rolls 17:00 → 18:30 → Pomjeri; move ✓ green
  tl.to("#scLockM", { y: -260, autoAlpha: 0, duration: 0.24, ease: "power2.in" }, c.home12);
  tl.set("#scHome", { autoAlpha: 1 }, c.home12);
  tl.set(sbTime, { opacity: 1 }, c.home12 + 0.05);
  flip("#sb0", "opacity", 1, 0, c.home12);
  flip("#sb1", "opacity", 0, 1, c.home12);
  const homeEls = ["#apTop", "#apHi", "#apCard", "#apDay", "#apLeft", "#apTime"];
  homeEls.forEach((x) => gsap.set(x, { opacity: 0 }));
  homeEls.forEach((x, i) => tl.fromTo(x, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out", ...IR }, c.home12 + 0.04 + i * 0.045));
  K.mood("mirzaH", "confused", c.home12);
  touchTap(c.tapP12, 75, 458, "#apPom");
  const OUT = 0.14, IN = 0.26, S3 = c.tapP12 + 0.06;
  tl.to("#scHome", { opacity: 0, x: -22, duration: OUT, ease: "power3.in" }, S3);
  // the flow opens on its time step (barber + service already set: it's his booking)
  gsap.set("#b-barber", { visibility: "hidden" });
  gsap.set("#b-time", { visibility: "inherit" });
  gsap.set("#cnt1", { opacity: 0 }); gsap.set("#cnt3", { opacity: 0.55 });
  ["#bar2", "#bar3"].forEach((x) => gsap.set(x, { backgroundColor: Z.colors.cream }));
  tl.fromTo("#flow", { autoAlpha: 0, x: 22 }, { autoAlpha: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S3 + OUT);
  const addTitle = (sel, parts, vis) => { const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); el.style.cssText = `position:absolute;left:0;top:0;visibility:${vis ? "inherit" : "hidden"}`; $(sel).appendChild(el); return el; };
  addTitle("#tl0", [{ mark: B.title[0] }, B.title[1]], true);
  addTitle("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
  const when = (hm) => [B.days[0].phrase[1], " u ", { mark: hm }];
  const tA = addTitle("#tl2", when(B.timesPick[0]), true);
  const tB = addTitle("#tl2", when(B.timesPick[B.timePick]), false);
  const G = Screens.GEO;
  const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
  const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
  function rowPose(row, pos, h) {
    const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
    const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
    return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
  }
  function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
  function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
  poseDrum("dw", B.days.length, 0, G.day.row);
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  gsap.set("#ta", { autoAlpha: 0 });
  const tf = { at: c.flick12, duration: 0.2, settle: Math.max(0.2, c.tapM12 - 0.12 - (c.flick12 + 0.2)) }, tfEnd = tf.at + tf.duration;
  const tpos = driver([[tf.at, 0], [tfEnd, B.timePick + 0.45, "power1.in"], [tfEnd + tf.settle, B.timePick, "power2.out"]]);
  drag(tf.at, tf.duration, 285, 560, 285, 430);
  rollDrum("tb", B.timesPick.length, tpos, S3, tfEnd + tf.settle, G.time.row);
  const timeAt = tfEnd + tf.settle * 0.5;
  flip(tA, "visibility", "inherit", "hidden", timeAt);
  flip(tB, "visibility", "hidden", "inherit", timeAt);
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  const d0 = B.days[0];
  $("#fn0").textContent = `${d0.long} · ${B.timesPick[0]} – ${plus(B.timesPick[0], B.durationMin)}`;
  $("#fn1").textContent = `${d0.long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
  gsap.set("#fn0", { opacity: 1 });
  flip("#fn0", "opacity", 1, 0, timeAt);
  flip("#fn1", "opacity", 0, 1, timeAt);
  touchTap(c.tapM12, 195, 785, "#cta");
  K.mood("mirzaH", "happy", c.tapM12);

  // v13 "A termin u pet odmah uzme Adnan." — whip to the shop (the phone stays put): Kenan's lock screen, "Termin
  // pomjeren" lands; on "odmah" the freed 17:00 is booked: "Novi termin" (Adnan) on top; Adnan walks in with his phone and
  // sits, the cape drops; phone, chat, javi turn green
  K.whip(S.G8, c.whip13);
  showScreen("#scLockK", c.whip13 + 0.17, false);
  tl.fromTo("#scLockK .ld, #scLockK .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", stagger: 0.08, ...IR }, c.lock13);
  ChairoNotif.arrive(tl, "#pA", c.banA, { shake: "#phoneHost", buzz: c.bellA - c.banA });
  ChairoNotif.arrive(tl, "#p13", c.ban13, { shake: "#phoneHost", buzz: c.bell13 - c.ban13 });
  tl.fromTo("#pA", { y: 0 }, { y: 92, duration: 0.3, ease: "power2.out", ...IR }, c.ban13);
  tl.set("#cpPush", { opacity: 1 }, c.banA);
  tl.set("#cpPush", { opacity: 0 }, c.go + 1.2);
  K.mood("kenan", "smile", c.whip13);
  eyes("kenan", 4, 5, c.banA);
  K.mood("kenan", "happy", c.bell13);
  eyes("kenan", -5, 0, c.walk13);
  head("kenan", -5, c.walk13);
  head("kenan", 0, c.sit13);
  eyes("kenan", 0, 0, c.sit13);
  K.sway("kenan", c.lock13, c.bell13, 2);
  ["phone", "chat", "javi"].forEach((k, i) => K.barState(k, "grn", c.green13[i]));
  K.mood("adnan", "smile", 0);
  K.show("adnan", c.adnan13, true);
  K.phonePose("adnan", c.adnan13, true);
  K.walk("adnan", 300, 520, c.adnan13, c.ban13 - c.adnan13, "power1.out");
  K.phonePose("adnan", c.walk13, false);
  K.mood("adnan", "happy", c.walk13);
  K.toChair("adnan", "capeA", 520, c.walk13, c.sit13 - c.walk13);
  capeIn(c.sit13 + 0.05, false);

  // v14 "Čestitam, upravo si napravio Chairo." — the phone drops; he cuts; one pull back to the street; the sign turns on "Chairo"
  drop(c.go, PS, PY);
  K.barToBottom(c.barDown);
  K.cutting(c.cut14, TOTAL);
  K.mood("adnan", "smile", c.cut14);
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  K.signFlip(c.sign);
  K.cam(S.W14b, c.rest14, c.card + 0.6 - c.rest14, "sine.inOut"); // r6: no still on the sign before the card
  K.barOut(c.barOut);

  /* ====================================== END BEATS ====================================== */

  K.captions();
  K.endCard();

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
