/* "Kviz" v1: the DOM layer over the drawn studio (lib/studio2d.js), on ONE paused root timeline ("main"). Every time is a named
   cue (timing.js). The phones are HELD in the scene (house rule: never a phone floating alone over blur), with the person around it:
     C  Kenan's own phone, held up to the host: this morning's chat with Mirza, 11 messages for one haircut (+ the counter)
     A  Mirza's phone, over his shoulder in the front row: the real Chairo client app: Kenan → Muško šišanje → 17:00 → Zakazano
     L  Kenan's phone again: the lock screen + ONE real "Novi termin" banner
   Around them: the hook headline (frame 0, all at once); the end card + the brand (all at once, never leave). Phones at x 540.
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
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  function touchOf(ph, dark) { const t = document.createElement("div"); t.className = dark ? "touch dk2" : "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", ...IR }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  /* the rig puts phone point (px, py) on screen (sx, sy) at scale s (the rig origin is screen 540, 960; the screen centre is point 195, 422) */
  const PX = Z.phone.x;
  const frameAt = (px, py, sx, sy, s) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s });
  const F = (s, sy) => frameAt(195, 422, PX, sy, s);
  const camState = {};
  const drift = (rig, t0, t1, k = 1.015) => { const s = camState[rig]; if (t1 - t0 < 0.25) return;
    const to = { x: s.x, y: s.y - 6, scale: s.scale * k }; move(rig, { x: s.x, y: s.y, scale: s.scale }, to, t0, t1 - t0, "sine.inOut"); camState[rig] = to; };
  /* a held phone comes UP into the frame (lifted from below) and goes back DOWN */
  function phoneIn(rig, st, t) {
    tl.set(rig, { x: st.x, y: st.y + 560, scale: st.scale, rotation: -4, opacity: 0 }, t);
    show(rig, t);
    tl.fromTo(rig, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.out", ...IR }, t);
    move(rig, { y: st.y + 560, rotation: -4 }, { y: st.y, rotation: 0 }, t, 0.4, "power3.out");
    camState[rig] = st;
  }
  function phoneOut(rig, t, d = 0.26) {
    const s = camState[rig];
    tl.to(rig, { y: s.y + 620, rotation: 5, duration: d, ease: "power2.in" }, t);
    hide(rig, t + d);
  }
  /* the hands holding a phone (flat matte, no outlines): the forearms come up from below, the thumbs over the edges */
  const handsSvg = (skin, sleeve) => `<svg class="hands" width="720" height="1300" viewBox="-360 -560 720 1300" aria-hidden="true">
      <path d="M-262 740 L-228 330 Q-224 280 -184 286 L-150 300 L-170 740Z" fill="${sleeve}"/><path d="M262 740 L228 330 Q224 280 184 286 L150 300 L170 740Z" fill="${sleeve}"/>
      <path d="M-236 330 Q-252 170 -214 120 Q-196 100 -188 132 L-182 360 Q-206 380 -236 330Z" fill="${skin}"/><path d="M236 330 Q252 170 214 120 Q196 100 188 132 L182 360 Q206 380 236 330Z" fill="${skin}"/>
      <path d="M-214 260 Q-170 224 -150 196 Q-136 182 -126 196 Q-134 232 -184 292Z" fill="${skin}"/><path d="M214 260 Q170 224 150 196 Q136 182 126 196 Q134 232 184 292Z" fill="${skin}"/>
      <path d="M-196 170 Q-214 200 -206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M196 170 Q214 200 206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  gsap.set(["#rigA", "#rigL", "#rigC"], { autoAlpha: 0 });
  const SK = window.P2 ? P2.SKIN : { b: "#E4AE84" };

  /* ================= 1. the world's look: a touch softer + darker while a phone is held up (the scene stays readable) ================= */
  {
    const win = (a, b, t, e = 0.2) => smooth(a - e, a + 0.05, t) * (1 - smooth(b - 0.05, b + e, t));
    const PH = [[c.chatIn, c.chatOut], [c.phIn + 0.1, c.lockOut]];
    const filterAt = (t) => {
      const soft = Math.max(...PH.map(([a, b]) => win(a, b, t)));
      const end = smooth(c.endCard - 0.1, c.endCard + 0.2, t);
      const br = lerp(1, 0.86, soft) * lerp(1, 0.86, end), bl = 1.6 * soft;
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)` };
    };
    const nF = Math.ceil(TOTAL * FPS);
    let last = "";
    for (let i = 0; i <= nF; i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
  }

  /* ================= C. Kenan's chat with Mirza (held up to the host): 11 messages for one haircut ================= */
  const phC = IPhone.create($("#phC"), { id: "pc", time: Z.chat.time, battery: 100, glare: false });
  {
    const CH = Z.chat, B0 = 122, H = 46, G = 7;
    const bubbles = CH.msgs.map(([w, m], i) => {
      const me = w === "k", y = B0 + i * (H + G), tm = `08:${String(14 + Math.floor(i * 0.7)).padStart(2, "0")}`;
      return `<div class="cb ${me ? "me" : "them"}" id="cb${i}" style="top:${y}px">${esc(m)}<span class="tm">${tm}${me ? " ✓✓" : ""}</span></div>`;
    }).join("");
    phC.content.innerHTML = `<div class="cht"><div class="chh"><span class="bk">${ico('<path d="m15 18-6-6 6-6"/>', 26, "#2f6fdc", 2.4)}</span>
        <span class="av"><img data-p="Mirza" alt=""></span><span class="nm"><b>${esc(CH.who)}</b><i>na mreži</i></span></div>
        ${bubbles}<div class="chi"><div class="fld">Poruka</div></div></div>`;
    $("#rigC").insertAdjacentHTML("beforeend", handsSvg(SK.b, SK.b));
    phoneIn("#rigC", F(1.35, 1085), c.chatIn);
    CH.msgs.forEach((_, i) => {
      const t = c.msgs[i];
      tl.fromTo(`#cb${i}`, { opacity: 0, y: 12, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.16, ease: "back.out(2)", ...IR }, t);
    });
    gsap.set(".cb", { opacity: 0 });
    drift("#rigC", c.chatIn + 0.45, c.chatOut, 1.02);
    phoneOut("#rigC", c.chatOut, 0.24);
    /* the counter (a quiz-show tally by the phone's corner): 1 … 11, one per message, a small pop each */
    $("#cnt").innerHTML = `<span class="cn-in">${CH.msgs.map((_, i) => `<b id="cn${i}">${i + 1}</b>`).join("")}</span>`;
    gsap.set("#cnt", { autoAlpha: 0 }); gsap.set("#cnt b", { autoAlpha: 0 });
    show("#cnt", c.msgs[0]);
    CH.msgs.forEach((_, i) => {
      show(`#cn${i}`, c.msgs[i]); if (i) hide(`#cn${i - 1}`, c.msgs[i]);
      tl.fromTo("#cnt .cn-in", { scale: 1.32 }, { scale: 1, duration: 0.16, ease: "power2.out", ...IR }, c.msgs[i]);
    });
    tl.to("#cnt", { y: 260, autoAlpha: 0, duration: 0.2, ease: "power2.in" }, c.chatOut);
  }

  /* ================= A. Mirza's phone in the front row (over his shoulder): the real Chairo client app ================= */
  const phA = IPhone.create($("#phA"), { id: "pa", time: Z.booking.statusTime, battery: 100, glare: false });
  {
    Screens.injectCss();
    phA.content.innerHTML = `<div class="lay" id="L-app" style="visibility:visible">${Screens.flow()}${Screens.done()}</div>`;
    $("#rigA").insertAdjacentHTML("beforeend", handsSvg(SK.b, "#3F6FB0"));
    phoneIn("#rigA", F(1.3, 1060), c.phIn);
    /* over his shoulder: Mirza's own head + shoulders in the foreground (bottom-left), closer to the lens than his phone */
    $("#ots").innerHTML = `<div class="pp" id="otsM">${P2.wrap(P2.svgBack("otsM", World2D.LOOK.mirza))}</div>`;
    gsap.set("#otsM", { x: 150 - 80 * 2.5, y: 1500 - 106 * 2.5, scale: 2.5 });
    tl.set("#ots", { visibility: "visible" }, c.mirza + 0.02); tl.set("#ots", { visibility: "hidden" }, c.lockIn);
    move("#otsM", { x: 150 - 80 * 2.5 - 40, y: 1500 - 106 * 2.5 + 30 }, { x: 150 - 80 * 2.5, y: 1500 - 106 * 2.5 }, c.mirza + 0.02, 0.4, "power3.out");
    move("#otsM", { scale: 2.5 }, { scale: 2.56 }, c.mirza + 0.45, c.lockIn - c.mirza - 0.45, "sine.inOut");
    const B = Z.booking, G = Screens.GEO;
    const tapA = mkTap(touchOf(phA)), touchD = touchOf(phA);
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
    const btn = (t) => { tapA({ x: 195, y: 785 }, t); tl.fromTo("#cta", { scale: 1 }, { scale: 0.965, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, t - 0.04); };
    gsap.set("#bc0", { transformPerspective: 700, borderRadius: 30, zIndex: 10 }); gsap.set("#bi0", { opacity: 1 }); gsap.set("#bd0", { width: 18, opacity: 1 });
    const OUT = 0.14, IN = 0.26;
    function stepChange(t, fromSel, toSel, n) {
      const S2 = t + OUT;
      tl.fromTo("#stepview", { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
      flip(`#${fromSel}`, "visibility", "inherit", "hidden", S2);
      flip(`#${toSel}`, "visibility", "hidden", "inherit", S2);
      flip(`#cnt${n - 1}`, "opacity", 0.55, 0, S2);
      flip(`#cnt${n}`, "opacity", 0, 0.55, S2);
      tl.fromTo(`#bar${n}`, { backgroundColor: "rgba(255,255,255,.18)" }, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out", ...IR }, S2);
      tl.fromTo("#stepview", { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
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
    function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const q = rowPose(i, pos, h); gsap.set(`#${id}${i}`, q.row); gsap.set(`#${id}${i}l`, q.label); } }
    function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }

    // 1/3 "Kod koga ćeš?" — Kenan ("izabere mene")
    const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
    tl.fromTo("#bc0", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", ...IR }, c.appIn + 0.15);
    drift("#rigA", c.appIn + 0.45, c.tapB - 0.05, 1.02);
    // Nastavi → 2/3: "Kenan mi radi" + the service wheel → Muško šišanje
    btn(c.tapB);
    const S2 = stepChange(c.tapB + 0.06, "b-barber", "b-service", 2);
    flip(t1, "visibility", "inherit", "hidden", S2);
    const t2a = titleEl("#tl0", [{ mark: B.title[0] }, B.title[1]], true), t2b = titleEl("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
    const t3 = titleEl("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }], true);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    const sv = { at: c.svc, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
    const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    drag(sv.at, sv.duration, 200, 520, 200, 440);
    rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
    flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
    // Nastavi → 3/3: only the free times ("vidi samo slobodne termine"); the wheel rolls to 17:00; "Zakaži · 15 KM"
    btn(c.tapS);
    const S3 = stepChange(c.tapS + 0.06, "b-service", "b-time", 3);
    flip("#cta0", "opacity", 1, 0, S3);
    flip("#cta1", "opacity", 0, 1, S3);
    poseDrum("dw", B.days.length, 0, G.day.row);
    rollDrum("dw", B.days.length, () => 0, S3, S3 + 0.05, G.day.row);
    gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
    poseDrum("tb", B.timesPick.length, 0, G.time.row);
    const tv = { at: c.roll, duration: 0.2, settle: 0.26 }, tvEnd = tv.at + tv.duration;
    const tpos = driver([[S3, 0], [tv.at, 0], [tvEnd, B.timePick + 0.3, "power1.in"], [tvEnd + tv.settle, B.timePick, "power3.out"]]);
    drag(tv.at, tv.duration, 270, 480, 270, 400);
    rollDrum("tb", B.timesPick.length, tpos, S3, tvEnd + tv.settle, G.time.row);
    flip(t3, "visibility", "hidden", "inherit", tvEnd + tv.settle);
    $("#fn0").textContent = `${B.days[0].long} · ${B.timesPick[B.timePick]} – 17:30`;
    tl.fromTo("#fn0", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, tvEnd + tv.settle);
    { const host = [...document.querySelectorAll("#b-time > div")].find((d) => d.textContent.trim() === B.onlyFree);
      if (host) { host.id = "pa-free"; stripe("#pa-free", c.stripeT, 0.45, { w: 60, width: 354 }); } }
    // Zakaži → Zakazano ("i sam se zakaže")
    btn(c.tapZ);
    tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, c.done);
    tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.done);
    [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([q, d]) => tl.fromTo(`#done ${q}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, c.done + d));
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, c.done + 0.24);
    drift("#rigA", c.done + 0.1, c.phOut, 1.02);
    phoneOut("#rigA", c.phOut, 0.22);
  }

  /* ================= L. Kenan's phone on the podium: the lock screen, ONE real Chairo banner "Novi termin" ================= */
  const phL = IPhone.create($("#phL"), { id: "pl", carrier: "BH Mobile", battery: 100, glare: false });
  {
    const ic = (d) => ico(d, 22, "#fff", 2);
    phL.content.innerHTML = `<div class="lock"><div class="wall"></div><div class="ld">Petak, 11. decembar</div><div class="lt"><span style="visibility:visible">10:43</span></div>
      <div class="pn" id="pl-pn" style="top:236px"><div class="ic">${logoSvg(24, 22, 60)}</div><div class="b"><div class="h"><b>${esc(Z.push.app)}</b><span>sada</span></div><div class="m">${esc(Z.push.title)}</div><div class="s">${esc(Z.push.body)}</div></div></div>
      <div class="sc l">${ic('<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12"/><path d="M12 12v.01"/>')}</div>
      <div class="sc r">${ic('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>')}</div></div>`;
    $("#rigL").insertAdjacentHTML("beforeend", handsSvg(SK.b, SK.b));
    phoneIn("#rigL", F(1.35, 1085), c.lockIn);
    gsap.set("#pl-pn", { opacity: 0 });
    tl.fromTo("#pl-pn", { opacity: 0, y: -14, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "back.out(1.7)", ...IR }, c.push);
    drift("#rigL", c.lockIn + 0.45, c.lockOut, 1.02);
    phoneOut("#rigL", c.lockOut, 0.22);
  }

  /* ================= the HOOK headline (frame 0 = the thumbnail): "PITANJE ZA" on the red tape + "1000 KM" on the gold label ================= */
  {
    const H = Z.hookText;
    $("#hookA").innerHTML = `<span class="tw"><span class="tape">${esc(H[0])}</span></span><span class="lab">${esc(H[1])}</span>`;
    gsap.set("#hookA", { opacity: 1 }); hide("#hookA", c.hookOff);
    tl.fromTo("#hookA", { y: 0 }, { y: -10, duration: c.hookOff, ease: "none", ...IR }, 0);
  }

  /* ================= the END card: the scrim, the comment question, the barber line (all at once with the brand; never leaves) ================= */
  {
    const E = Z.endCta;
    $("#ec-q").textContent = E.ask; $("#ec-s").textContent = `${E.askSub} 👇`; $("#ec-b").textContent = E.barber;
    tl.set("#endscrim", { opacity: 1 }, c.endCard);
    tl.set("#endcta", { opacity: 1 }, c.endCard);
    tl.fromTo("#endcta", { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(1.8)", ...IR }, c.endCard);
    $("#brand-logo").innerHTML = LOGO_IN;
    tl.set("#brand", { opacity: 1 }, c.endCard);
    tl.fromTo("#brand", { scale: 0.86 }, { scale: 1, duration: 0.45, ease: "expo.out", ...IR }, c.endCard);
  }

  /* ================= POLISH: the handheld camera (small) ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 3 * e * Math.sin(t * 2.7), y: 3 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.15 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
