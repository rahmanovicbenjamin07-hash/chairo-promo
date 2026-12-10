/* lib/film.js — "Trideset prvi": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*). THIS file is the story: December comes → everyone wants the 31st → the sveska
   (full in two days) → a story "Ko prvi javi, njegov termin." (200 DMs in ten minutes) → a holiday price ("Prošli put je
   bilo deset!") → the client sees the free times and the price himself → "Novi termin" → 1.1. locked for himself →
   "…napravio Chairo". Every time is a cue from config.js (c.<name>), never a typed second. Seek-safe: no random, no
   timers, fromTo + sets. Built from jedanaest-mirzi/lib/film.js (helpers, phone, flow, end screen). */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const FR = 1 / 30;
  const TOP = K.TOP;

  /* ---------- small helpers (as jedanaest-mirzi) ---------- */
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function flip(target, prop, from, to, t) { tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, immediateRender: false }, t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kfs = [];
    for (let i = 1; i <= n; i++) kfs.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kfs, ease: "none" }, t0);
  }
  function driver(keys) {
    const ks = keys.map(([t, v, e]) => [t, v, e ? gsap.parseEase(e) : (p) => p]);
    return (t) => {
      if (t <= ks[0][0]) return ks[0][1];
      for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const p = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](p)); }
      return ks[ks.length - 1][1];
    };
  }
  // the opening's measured per-frame curves (lib/kit.js opening(), STYLE.md §5), reused for every pop in this film
  const CURVE = {
    mirror: [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1],
    chair: [0, 0.05, 0.66, 0.93, 1.02, 1],
    prices: [0, 0.3, 0.845, 1.065, 1.115, 1.06, 1.005, 0.99, 1],
  };
  const kf = (sel, t0, track, extra) => {
    const props = Object.keys(track), n = track[props[0]].length;
    const at = (k) => Object.fromEntries(props.map((p) => [p, track[p][k]]));
    gsap.set(sel, { ...at(0), ...(extra || {}) });
    for (let k = 0; k + 1 < n; k++) tl.fromTo(sel, at(k), { ...at(k + 1), duration: FR, ease: "none", ...IR }, t0 + k * FR);
  };
  const pop = (sel, t0, v, origin) => { gsap.set(sel, { autoAlpha: 0 }); tl.set(sel, { autoAlpha: 1 }, t0); kf(sel, t0, { scale: v }, { transformOrigin: origin }); };

  const ORG = { armL: "28 198", armR: "132 198", head: "80 170", upper: "80 300" };
  const rs = {};
  function R(id, part, to, t, d, ease) {
    const k = id + "." + part, from = rs[k] ?? 0;
    tl.fromTo(q(id, part), { rotation: from, svgOrigin: ORG[part] }, { rotation: to, svgOrigin: ORG[part], duration: d ?? 0.18, ease: ease || "power2.out", ...IR }, t);
    rs[k] = to;
  }
  const ps = {};
  function eyes(id, dx, dy, t, d) {
    const f = ps[id] || [0, 0];
    tl.fromTo(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: f[0], y: f[1] }, { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out", ...IR }, t);
    ps[id] = [dx, dy || 0];
  }
  const bs = {};
  function brows(id, dy, t, d) { const f = bs[id] ?? 0; tl.fromTo(q(id, "browN"), { y: f }, { y: dy, duration: d ?? 0.14, ease: "power2.out", ...IR }, t); bs[id] = dy; }
  const FACE = ["eyesO", "eyesH", "eyesB", "browN", "browA", "browS", "mS", "mG", "mF", "mD", "mO"];
  const face = (id, on, t) => FACE.forEach((g) => tl.set(q(id, g), { opacity: on.includes(g) ? 1 : 0 }, t));
  const shock = (id, t) => face(id, ["eyesO", "browN", "mO"], t);
  const W = (html) => $("#world").insertAdjacentHTML("beforeend", html);
  const place = (id, x, y, t) => tl.set(`#${id}`, { x: x - 80, y: y ?? TOP }, t); // teleport a person (only while off camera / in a whip)

  /* ---------- camera places (next to the kit's SH). Rule (Mirzi r6): the sign is either wholly under the bar (top ≥
     screen 380) or wholly above it (bottom ≤ screen 220), never cut by it. ---------- */
  Object.assign(SH.A, { s: 0.95, wy: 718 });
  const S = {
    CAL: { s: 1.15, wx: 600, wy: 1020 },  // v02: the calendar (top-left), Kenan cutting, the snowy street below (sign above the bar)
    CALb: { s: 1.2, wx: 590, wy: 1015 },
    CR: { s: 0.74, wx: 450, wy: 722 },    // v03: the shop + the crowd on the sidewalk (sign top ≈ 478, under the sticker band)
    CRb: { s: 0.77, wx: 445, wy: 734 },
    SV: { s: 1.35, wx: 380, wy: 1000 },   // v04: the sveska close (sign above the bar)
    SV2: { s: 1.35, wx: 380, wy: 1170 },  // v05: tilt down onto the taped slip
    SV2b: { s: 1.4, wx: 380, wy: 1185 },
    K6: { s: 1.0, wx: 900, wy: 1330 },    // v06/v07/v13/v14: Kenan + the chair above the phone (top ≈ 790)
    K6b: { s: 1.05, wx: 895, wy: 1300 },
    B8: { s: 1.6, wx: 360, wy: 900 },     // v08: the price board + calendar; Kenan behind the kasa
    B8b: { s: 1.66, wx: 350, wy: 890 },
    KA: { s: 1.15, wx: 560, wy: 992 },   // v09/v10: the kasa: Kenan behind the desk, c1 paying
    KAb: { s: 1.2, wx: 555, wy: 970 },
    H11: { s: 1.0, wx: -890, wy: 1356 },  // v11/v12: Mirza on his sofa above the phone
    H11b: { s: 1.05, wx: -890, wy: 1330 },
    ST: { s: 0.62, wx: 680, wy: 900 },    // v14: the shop front, the shutter comes down, Kenan on the sidewalk
  };
  const SIDE = TOP + 72; // a person standing on the far sidewalk (feet at world y 1300)

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */
  // the wall clock: ten to ten, the second hand ticks every second all film (something always moves)
  gsap.set("#hHour", { rotation: 295, svgOrigin: "0 0" });
  gsap.set("#hMin", { rotation: 300, svgOrigin: "0 0" });
  for (let k = 0; k <= Math.ceil(TOTAL); k++) tl.set("#hSec", { rotation: 40 + k * 6, svgOrigin: "0 0" }, k);
  gsap.set("#hSec", { rotation: 40, svgOrigin: "0 0" });
  K.mood("mH", "smile", 0);
  K.sit("mH", 0, 0.01);
  K.phonePose("mH", 0, true);
  ["cr0", "cr1", "cr2", "cr3", "cr4"].forEach((id) => gsap.set(`#${id}`, { y: SIDE }));

  /* ---------- the snow: screen-space flakes inside #cam (they blur with whips and the end screen), two layers; the second
     (denser) one comes in on "dođe". Shown only where the street is in the shot (not over interior close-ups). ---------- */
  {
    const host = document.createElement("div"); host.id = "snow";
    $("#cam").appendChild(host);
    const L2 = document.createElement("div"); L2.id = "snow2"; L2.style.cssText = "position:absolute;inset:0";
    host.appendChild(L2);
    const mk = (n, layer, seed) => {
      for (let k = 0; k < n; k++) {
        const el = document.createElement("i"), sz = 5 + ((k * 7 + seed) % 6);
        el.style.cssText = `width:${sz}px;height:${sz}px;opacity:${0.75 + ((k * 3) % 4) * 0.06}`;
        layer.appendChild(el);
        const x0 = (k * 397 + seed * 131) % 1080, D = 3.2 + ((k * 13 + seed) % 7) * 0.45, ph = ((k * 0.37 + seed * 0.11) % 1) * D;
        const y = (p) => -30 + p * 1990;
        gsap.set(el, { x: x0, y: y(ph / D) });
        tl.fromTo(el, { y: y(ph / D) }, { y: y(1), duration: D - ph, ease: "none", ...IR }, 0);
        const reps = Math.ceil((TOTAL - (D - ph)) / D);
        if (reps > 0) tl.fromTo(el, { y: y(0) }, { y: y(1), duration: D, ease: "none", repeat: reps - 1, ...IR }, D - ph);
        const sw = 1.1 + (k % 5) * 0.2;
        tl.fromTo(el, { x: x0 - 14 }, { x: x0 + 14, duration: sw, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / sw), ...IR }, 0);
      }
    };
    mk(46, host, 1);
    mk(60, L2, 5);
    gsap.set(L2, { opacity: 0 });
    tl.fromTo(L2, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power1.out", ...IR }, c.snow2);
    const snow = (on, t) => tl.to(host, { opacity: on ? 1 : 0, duration: 0.2 }, t);
    snow(false, c.cam4 + 0.1); snow(true, c.cam14 + 0.1);
  }

  /* ================= v01 "Otvorio si frizerski salon." — the shop builds itself (measured) on the winter street; c1 is
     already in the chair (pops in with it), Kenan lands and cuts at once ================= */
  K.opening(SH.A);
  pop("#calendar", c.bProps + FR, CURVE.prices, "50% 0%");
  pop("#kasa", c.bProps + 2 * FR, CURVE.mirror, "50% 100%");
  K.sit("c1", 0, 0.01, "chair");
  gsap.set("#cape1", { y: TOP + 6 });
  pop("#c1", c.c1In, CURVE.chair, "80px 432px");
  pop("#cape1", c.c1In, CURVE.chair, "80px 432px");
  K.mood("c1", "smile", 0);
  K.cutting(c.cut1, c.phone6 - 0.05);
  // the bulb string: the four colours take turns being a touch lighter (matte, no glow), a step every 0.4 s
  for (let k = 0; k * 0.4 < TOTAL; k++) { tl.set(`.xb${k % 4}`, { opacity: 0.7 }, k * 0.4); tl.set(`.xb${(k + 3) % 4}`, { opacity: 1 }, k * 0.4); }

  /* ================= v02 "I dođe decembar." — push to the calendar; NOVEMBAR flips up, DECEMBAR under it, 31 ringed;
     the snow thickens ================= */
  K.cam(S.CAL, c.cam2, 0.45);
  K.cam(S.CALb, c.cam2 + 0.45, c.cam3 - (c.cam2 + 0.45), "sine.inOut");
  tl.fromTo("#calNov", { rotationX: 0, transformPerspective: 700 }, { rotationX: -100, duration: 0.3, ease: "power2.in", ...IR }, c.flip2);
  tl.set("#calNov", { autoAlpha: 0 }, c.flip2 + 0.3);
  tl.fromTo("#calRing", { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2.4)", ...IR }, c.ring2);
  eyes("kenan", -6, -4, c.flip2);
  K.mood("c1", "happy", c.ring2);

  /* ================= v03 "Svi bi da se šišaju trideset prvog." — pull out to the street: five clients pop onto the
     snowy sidewalk, one per beat, a "31.?" bubble over each ================= */
  K.cam(S.CR, c.cam3, 0.45);
  K.cam(S.CRb, c.cam3 + 0.45, c.cam4 - (c.cam3 + 0.45), "sine.inOut");
  const CROWD = [["cr0", 90], ["cr1", 250], ["cr2", 410], ["cr3", 570], ["cr4", 730]];
  CROWD.forEach(([id, x], k) => {
    pop(`#${id}`, c.crowd[k], CURVE.chair, "80px 432px");
    K.mood(id, "happy", c.crowd[k]);
    W(`<div class="wo q31" id="q31_${k}" data-layout-allow-overlap style="left:${x - 52}px;top:${786 + (k % 2) * 8}px;z-index:48">31.?</div>`);
    gsap.set(`#q31_${k}`, { autoAlpha: 0 });
    tl.fromTo(`#q31_${k}`, { autoAlpha: 0, scale: 0.3, y: 24 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2.2)", ...IR }, c.crowd[k] + 0.08);
    K.sway(id, c.crowd[k] + 0.3, c.cam4, 2.5 + (k % 2));
    tl.set([`#${id}`, `#q31_${k}`], { autoAlpha: 0 }, c.cam4 + 0.2); // they leave the shot with the push to the sveska
  });
  eyes("kenan", -7, 0, c.crowd[0]);
  K.mood("kenan", "happy", c.crowd[2]);
  K.mood("c1", "smile", c.crowd[1]);

  /* ================= v04 "Pa si ih upisivao u svesku još od novembra." — the sveska close: "31.12. · četvrtak", nine
     names fill fast; the pen follows ================= */
  const SV = { x: 120, y: 760, w: 520, h: 380 };
  {
    let rings = "", rules = "";
    for (let k = 0; k < 12; k++) rings += `<rect x="${30 + k * 42}" y="-14" width="10" height="34" rx="5" fill="#8E979D"/><circle cx="${35 + k * 42}" cy="18" r="6" fill="#2a2a2a"/>`;
    for (let k = 0; k < 5; k++) rules += `<rect x="0" y="${104 + k * 54}" width="${SV.w}" height="3" fill="#A9C6E8"/>`;
    const R9 = Z.sveska.rows.map(([t, n], i) => `<div class="sv2" id="svn${i}" style="left:${i < 5 ? 92 : 312}px;top:${58 + (i % 5) * 54}px;height:52px;display:flex;align-items:flex-end"><span class="tm">${t}</span><span class="nm">${n}</span></div>`).join("");
    const RS = Z.sveska.slip.map(([t, n], i) => `<div class="sv2" id="svs${i}" style="left:36px;top:${30 + i * 52}px;height:48px;display:flex;align-items:flex-end"><span class="tm">${t}</span><span class="nm">${n}</span></div>`).join("");
    let srules = ""; for (let k = 0; k < 5; k++) srules += `<rect x="0" y="${30 + k * 52 + 48}" width="250" height="2" fill="#A9C6E8"/>`;
    W(`<div class="wo" id="svk" data-layout-allow-overlap style="left:${SV.x}px;top:${SV.y}px;width:${SV.w}px;height:${SV.h}px;z-index:30">
      <svg width="${SV.w}" height="${SV.h + 20}" viewBox="0 -20 ${SV.w} ${SV.h + 20}" style="position:absolute;left:0;top:-20px;overflow:visible"><rect x="8" y="8" width="${SV.w}" height="${SV.h}" rx="10" fill="rgba(0,0,0,.18)"/><rect width="${SV.w}" height="${SV.h}" rx="10" fill="#FFFDF4"/>${rules}<rect x="74" y="0" width="3" height="${SV.h}" fill="#E58B8B"/>${rings}</svg>
      <div id="slip" style="position:absolute;left:150px;top:${SV.h - 24}px;width:250px;height:280px;transform-origin:50% 0%">
        <svg width="250" height="280" viewBox="0 0 250 280" style="position:absolute;left:0;top:0"><rect x="5" y="6" width="250" height="276" fill="rgba(0,0,0,.14)"/><path d="M0 0 H250 V270 L238 280 L222 270 L206 280 L190 270 L174 280 L158 270 L142 280 L126 270 L110 280 L94 270 L78 280 L62 270 L46 280 L30 270 L14 280 L0 270Z" fill="#FFFDF4"/>${srules}</svg>
        ${RS}
        <div style="position:absolute;left:84px;top:-16px;width:84px;height:34px;background:rgba(236,222,180,.85);transform:rotate(-3deg)"></div></div>
      <div class="svh">${Z.sveska.head}</div>${R9}
      <svg id="pen" width="130" height="26" viewBox="0 0 130 26" style="overflow:visible"><path d="M0 13 L16 6 L16 20Z" fill="#E9C9A0"/><path d="M0 13 L6 10.5 L6 15.5Z" fill="#1F3F95"/><rect x="16" y="5" width="96" height="16" rx="3" fill="#2F6FC4"/><rect x="16" y="5" width="96" height="5" rx="2" fill="#4FA3E3"/><rect x="104" y="5" width="22" height="16" rx="4" fill="#1D3F6E"/></svg>
    </div>`);
  }
  gsap.set("#svk", { autoAlpha: 0 });
  gsap.set([".sv2"], { clipPath: "inset(-20% 100% -20% 0%)" });
  gsap.set("#slip", { scaleY: 0 });
  gsap.set("#pen", { x: 300, y: 10, rotation: -24, transformOrigin: "0% 50%", autoAlpha: 0 });
  const write = (sel, t, d) => tl.fromTo(sel, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% 0% -20% 0%)", duration: d || 0.2, ease: "none", ...IR }, t);
  const penTo = (x, y, t, d) => tl.to("#pen", { x, y, duration: d, ease: "none" }, t);
  K.cam(S.SV, c.cam4, 0.45);
  tl.set("#svk", { autoAlpha: 1 }, c.nb4);
  kf("#svk", c.nb4, { scale: CURVE.prices }, { transformOrigin: "50% 100%" });
  tl.set("#pen", { autoAlpha: 1 }, c.names[0] - 0.12);
  tl.set("#pen", { x: 170, y: 66 }, c.names[0] - 0.12);
  c.names.forEach((t, i) => {
    const x = (i < 5 ? 92 : 312) + 70, y = 92 + (i % 5) * 54, d = Math.min(0.19, (c.names[1] - c.names[0]) * 0.9);
    write(`#svn${i}`, t, d);
    tl.set("#pen", { x, y }, t - 0.01);
    penTo(x + 110, y - 2, t, d);
  });
  // the camera drifts along with the writing (never a still frame)
  K.cam({ s: 1.4, wx: 390, wy: 990 }, c.cam4 + 0.45, c.cam5 - (c.cam4 + 0.45), "sine.inOut");

  /* ================= v05 "A taj dan ti je bio pun za dva dana." — the page is full: a slip of paper is taped on and
     unrolls down; the pen keeps writing four more names on it; the sveska icon turns red ================= */
  K.cam(S.SV2, c.cam5, 0.45);
  K.cam(S.SV2b, c.cam5 + 0.45, c.cam6 - (c.cam5 + 0.45), "sine.inOut");
  tl.fromTo("#slip", { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: "power2.out", ...IR }, c.slip5);
  c.more.forEach((t, i) => {
    const x = 150 + 36 + 60, y = SV.h - 24 + 30 + i * 52 + 30, d = Math.min(0.2, (c.more[1] - c.more[0]) * 0.8);
    write(`#svs${i}`, t, d);
    tl.set("#pen", { x, y }, t - 0.01);
    penTo(x + 100, y - 2, t, d);
  });
  tl.fromTo("#slip", { rotation: 0 }, { rotation: 2.5, duration: 0.5, yoyo: true, repeat: 2, ease: "sine.inOut", transformOrigin: "50% 0%", ...IR }, c.more[3] + 0.2);
  tl.to("#pen", { x: 470, y: 420, rotation: -40, duration: 0.35, ease: "power2.out" }, c.bookRed);

  /* ================= v06 "Pa si stavio story: „Ko prvi javi, njegov termin.“" — whip to Kenan; his phone up (screen
     space, centred x 540, scale 0.86, bottom ≈ 1534): the story frame; the text lands at once on "Ko" ================= */
  K.whip(S.K6, c.cam6);
  tl.set("#svk", { autoAlpha: 0 }, c.cam6 + 0.17);
  K.phonePose("kenan", c.phone6, true);
  eyes("kenan", 0, 6, c.phone6);
  K.mood("kenan", "smile", c.phone6);
  K.cam(S.K6b, c.cam6 + 0.34, c.drop8 - (c.cam6 + 0.34), "sine.inOut");
  R("c1", "head", -6, c.story6, 0.25);
  eyes("c1", -7, 2, c.story6);

  /* ---------- the phone (screen space): Kenan's story, his DMs, Mirza's booking flow, Kenan's lock screen, Raspored ---------- */
  const PS = 0.86, PY = 202, OFF = 1450;
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "10:00", battery: 100 });
  ph.home.style.display = "none";
  const B = Z.booking;
  let pillN = 0;
  const pills = (html, pre) => { pillN = 0; return html.replace(/<div style="margin-top:10px;height:30px;([^"]*)">([^<]*)<\/div>/g, (m, st, txt) => `<div class="npill" style="margin-top:10px;height:30px;${st}">${txt}<span class="stripe" id="${pre}ps${pillN++}"></span></div>`); };
  const ico = (path, sz, col, sw) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  const St = Z.story, D = Z.dms, RA = Z.rasp;
  const AVC = ["#2F6FC4", "#D9363E", "#3FB08E", "#E2A93B", "#6B4E9B", "#1D3F6E", "#C98B62", "#4FA3E3"];
  const dmRows = D.rows.map(([n, m], i) => `<div class="row" id="dmr${i}"><div class="av" style="background:${AVC[i % AVC.length]}">${n[0]}</div><div class="tx"><b>${n}</b><span>${m}</span></div><div class="dot"></div></div>`).join("");
  const raspRows = [["11:00", "Senad", "Fade", "15 KM"], ["12:30", "Adnan", "Fade", "15 KM"], ["14:00", "Mirza", "Fade", "15 KM"], ["15:30", "Edin", "Fade + brada", "20 KM"]];
  ph.content.innerHTML = `
    <div class="scr" id="scStory"><div class="sto">
      <div class="bars"><i></i><i></i><i></i></div>
      <div class="who"><div class="av">${ChairoCTA.chairSvg(20, "#F2EFE6", 50)}</div>${St.user} <span>sada</span></div>
      <div class="pic"><svg width="390" height="400" viewBox="0 0 390 400"><circle cx="195" cy="150" r="120" fill="rgba(124,203,245,.16)"/><g transform="translate(195 150) rotate(-30)" fill="none" stroke="#7CCBF5" stroke-width="10" stroke-linecap="round"><circle cx="-26" cy="58" r="20"/><circle cx="26" cy="58" r="20"/><path d="M-12 40 L40 -70 M12 40 L-40 -70"/></g></svg></div>
      <div class="big">${St.big}</div>
      <div class="txt" id="stTxt"><span>${St.text}</span></div>
      <div class="snd">Pošalji poruku</div></div></div>
    <div class="scr" id="scDm"><div class="dm"><div class="hd"><b>${D.title}</b><div class="badge"><span id="dmN">0</span></div></div><div class="list">${dmRows}</div></div></div>
    ${pills(Screens.flow(), "")}${Screens.done()}
    <div class="scr" id="scLock"><div class="wall"></div><div class="ld">${Z.app.lockDate}</div><div class="lt">${Z.app.lockTime}</div>
      ${ChairoNotif.html({ id: "notif", title: Z.push.title, body: Z.push.body, time: Z.push.when, top: 268 })}
      <div class="sc l">${ico('<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12"/><path d="M12 12v.01"/>', 22, "#fff", 2)}</div>
      <div class="sc r">${ico('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>', 22, "#fff", 2)}</div></div>
    <div class="scr" id="scRasp"><div class="rs"><div class="hd">${RA.title}</div>
      <div class="wkr">${RA.week.map(([d, n], i) => `<div class="wk" id="wk${i}"><span>${d}</span><b>${n}</b><div class="on" id="wkOn${i}"><span>${d}</span><b>${n}</b></div></div>`).join("")}</div>
      <div class="dt"><b id="rdt0">${RA.dates[0]}</b><b id="rdt1" style="opacity:0">${RA.dates[1]}</b><span id="rct0">${raspRows.length} termina · 65 KM</span></div>
      ${raspRows.map(([t, n, sv, p], i) => `<div class="rw" id="rw${i}" style="top:${214 + i * 72}px"><span class="t">${t}</span><span class="n">${n}<span>${sv}</span></span><span class="p">${p}</span></div>`).join("")}
      <div class="off" id="rOff"><i>${ico('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11 V8 a4 4 0 0 1 8 0 V11"/>', 30, "#7CCBF5", 2)}</i><b>${RA.off}</b><span>${RA.offSub}</span></div></div></div>`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
  // the status-bar clock: one stack (10:00 story · 10:10 the DMs · 10:41 Mirza's phone)
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  const SBT = ["10:00", "10:10", Z.app.status[0]];
  sbTime.innerHTML = `<span class="stk" id="sbStk">${SBT.map((x) => `<span>${x}</span>`).join("")}</span>`;
  const sbSpans = sbTime.querySelectorAll("#sbStk > span");
  const sbShow = (i, t) => sbSpans.forEach((el, k) => tl.set(el, { opacity: k === i ? 1 : 0 }, t));
  const screens = ["#scStory", "#scDm", "#flow", "#done", "#scLock", "#scRasp"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  const showScreen = (sel, t, clock) => { screens.forEach((x) => tl.set(x, { autoAlpha: x === sel ? 1 : 0 }, t)); tl.set(sbTime, { opacity: clock ? 1 : 0 }, t); };
  function touchTap(t, x, y, btn) {
    tl.set(touch, { x, y }, t - 0.24);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", ...IR }, t - 0.24);
    tl.fromTo(touch, { scale: 1 }, { scale: 0.82, duration: 0.08, ease: "power2.out", ...IR }, t - 0.06);
    if (btn) tl.fromTo(btn, { scale: 1 }, { scale: 0.965, duration: 0.08, ease: "power2.out", ...IR }, t - 0.06);
    tl.fromTo(touch, { scale: 0.82, opacity: 1 }, { scale: 1.1, opacity: 0, duration: 0.24, ease: "power2.out", ...IR }, t + 0.06);
    tl.set(ripple, { x, y }, t + 0.04);
    tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", ...IR }, t + 0.04);
    if (btn) tl.fromTo(btn, { scale: 0.965 }, { scale: 1, duration: 0.3, ease: "back.out(2)", ...IR }, t + 0.06);
  }
  function drag(t, dur, x0, y0, x1, y1) {
    tl.set(touchD, { x: x0, y: y0 }, t - 0.16);
    tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", ...IR }, t - 0.16);
    tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
    tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out", ...IR }, t + dur);
  }
  const stripe = (sel, t, w) => { tl.fromTo(sel, { opacity: 1, x: -60 }, { x: w || 170, duration: 0.55, ease: "power2.inOut", ...IR }, t); tl.set(sel, { opacity: 0 }, t + 0.57); };
  const rise = (t) => tl.fromTo(ph.root, { y: OFF }, { y: PY, duration: 0.45, ease: "power3.out", ...IR }, t);
  const drop = (t) => tl.fromTo(ph.root, { y: PY }, { y: OFF, duration: 0.35, ease: "power2.in", ...IR }, t);

  // v06: the story (status 10:00): the frame is up as the phone rises; the text lands on "Ko" all at once
  sbShow(0, 0);
  gsap.set("#stTxt", { autoAlpha: 0 });
  rise(c.phone6);
  tl.fromTo("#stTxt", { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: "back.out(2)", transformOrigin: "50% 50%", ...IR }, c.story6);
  tl.fromTo("#scStory .bars i:first-child", { scaleX: 0 }, { scaleX: 1, duration: c.dm7 - c.phone6, ease: "none", transformOrigin: "0% 50%", ...IR }, c.phone6);

  /* ================= v07 "I za deset minuta, dvjesto poruka." — the DM inbox: the clock jumps 10:00 → 10:10, the
     count rockets 0 → 200, messages pop in on top, the list scrolls down (no shake); Kenan's face drops ================= */
  showScreen("#scDm", c.dm7, true);
  tl.fromTo("#scDm .hd", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", ...IR }, c.dm7);
  sbShow(1, c.clock7);
  {
    const n = D.rows.length, t0 = c.dm7 + 0.12, t1 = c.count1 + 0.12, step = (t1 - t0) / (n - 1), H = 74;
    D.rows.forEach((_, i) => gsap.set(`#dmr${i}`, { y: 0, autoAlpha: 0 }));
    for (let i = 0; i < n; i++) {
      const ti = t0 + i * step;
      tl.fromTo(`#dmr${i}`, { autoAlpha: 0, scale: 0.94, y: 0 }, { autoAlpha: 1, scale: 1, duration: 0.16, ease: "back.out(1.7)", ...IR }, ti);
      for (let j = i + 1; j < n; j++) tl.fromTo(`#dmr${i}`, { y: (j - 1 - i) * H }, { y: (j - i) * H, duration: 0.1, ease: "power2.out", ...IR }, t0 + j * step);
    }
    const cnt = $("#dmN"), N1 = D.total, nf = Math.ceil((c.count1 - c.count0) * 30), e = gsap.parseEase("power2.in");
    for (let f = 0; f <= nf; f++) tl.set(cnt, { textContent: String(Math.round(N1 * e(f / nf))) }, c.count0 + f / 30);
    tl.fromTo("#scDm .badge", { scale: 1 }, { scale: 1.25, duration: 0.12, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.count1);
  }
  shock("kenan", c.chatRed - 0.1);
  brows("kenan", -10, c.chatRed - 0.1, 0.08);
  eyes("kenan", 0, 4, c.chatRed - 0.1);
  K.mood("c1", "confused", c.chatRed);

  /* ================= v08 "Pa si za taj dan digao cijenu." — the phone drops; whip to the price board (Kenan and c1 are
     at the kasa now): a red 31.12. tag, every price flips up, one per beat ================= */
  drop(c.drop8);
  K.phonePose("kenan", c.drop8 + 0.1, false);
  K.whip(S.B8, c.cam8);
  K.cam(S.B8b, c.cam8 + 0.34, c.cam9 - (c.cam8 + 0.34), "sine.inOut");
  {
    const tw = c.cam8 + 0.17; // mid-whip: the haircut is done, c1 at the kasa, Kenan behind the desk
    tl.set("#cape1", { autoAlpha: 0 }, tw);
    K.stand("c1", tw, 0.01, "chair");
    place("c1", 700, TOP, tw);
    tl.set("#c1", { zIndex: 22 }, tw);
    R("c1", "head", 0, tw, 0.01);
    eyes("c1", -6, 0, tw, 0.01);
    K.mood("c1", "smile", tw);
    place("kenan", 470, TOP, tw);
    face("kenan", ["eyesO", "browN", "mS"], tw);
    brows("kenan", 0, tw, 0.01);
    eyes("kenan", 6, 0, tw, 0.01);
  }
  tl.fromTo("#ptag", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2.4)", ...IR }, c.tag8);
  c.flips.forEach((t, i) => {
    tl.fromTo(`#pvo${i}`, { rotationX: 0, transformPerspective: 300 }, { rotationX: 90, duration: 0.1, ease: "power2.in", ...IR }, t);
    tl.set(`#pvo${i}`, { opacity: 0 }, t + 0.1);
    tl.fromTo(`#pvn${i}`, { opacity: 1, rotationX: -90, transformPerspective: 300 }, { opacity: 1, rotationX: 0, duration: 0.16, ease: "back.out(2)", ...IR }, t + 0.1);
  });
  gsap.set([".pv .n"], { opacity: 0 });
  K.mood("kenan", "happy", c.flips[0]);

  /* ================= v09 "A svaki ti na kasi kaže:" — the kasa: c1 holds out his card, the register reads 15 KM ================= */
  K.cam(S.KA, c.cam9, 0.45);
  K.cam(S.KAb, c.cam9 + 0.45, c.whip11 - (c.cam9 + 0.45), "sine.inOut");
  tl.set(q("c1", "armL"), { opacity: 0 }, c.pay9);
  tl.set(q("c1", "cardP"), { opacity: 1 }, c.pay9);
  tl.fromTo("#kasaTx", { scale: 1, transformOrigin: "100% 50%" }, { scale: 1.25, duration: 0.14, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.pay9 + 0.1);
  eyes("c1", -6, 4, c.pay9);
  eyes("kenan", 6, 4, c.pay9);
  K.mood("kenan", "smile", c.pay9);

  /* ================= v10 "„Prošli put je bilo deset!“" (the client's voice) — the big bubble; c1 annoyed (red face,
     angry brows, leans in); Kenan freezes ================= */
  W(`<div class="wo say" id="say" data-layout-allow-overlap style="left:340px;top:610px;z-index:47">${Z.bubble}</div>`);
  gsap.set("#say", { autoAlpha: 0 });
  tl.fromTo("#say", { autoAlpha: 0, scale: 0.3, y: 40 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2.2)", ...IR }, c.bub10);
  K.mood("c1", "angry", c.bub10);
  tl.fromTo(q("c1", "flush"), { opacity: 0 }, { opacity: 0.8, duration: 0.3, ease: "power1.out", ...IR }, c.bub10);
  R("c1", "head", -8, c.bub10, 0.16);
  eyes("c1", -7, 0, c.bub10);
  tl.fromTo("#c1", { x: 620 }, { x: 600, duration: 0.18, ease: "power2.out", ...IR }, c.bub10);
  shock("kenan", c.moneyRed - 0.05);
  brows("kenan", -11, c.moneyRed - 0.05, 0.08);
  eyes("kenan", 6, -3, c.moneyRed - 0.05);
  tl.set("#say", { autoAlpha: 0 }, c.whip11 + 0.2);

  /* ================= v11 "Pa si napravio da klijent sam vidi slobodne termine." — whip home: Mirza on his sofa, his
     phone (the real flow): 1/3 Kenan → 2/3 the services WITH prices (Fade · 15 KM) → 3/3 the day rolls to Četvrtak
     31. decembar and only the free times show ================= */
  K.whip(S.H11, c.whip11);
  K.cam(S.H11b, c.whip11 + 0.34, c.whip13 - (c.whip11 + 0.34), "sine.inOut");
  K.sway("mH", c.whip11, c.whip13, 3);
  eyes("mH", 0, 4, c.whip11);
  {
    // the shop while the camera is away: c1 gone; Kenan back at the chair cutting c2 (for v13)
    const tw = c.whip11 + 0.3;
    tl.set(["#c1"], { autoAlpha: 0 }, tw);
    place("kenan", 820, TOP, tw);
    face("kenan", ["eyesO", "browN", "mS"], tw);
    brows("kenan", 0, tw, 0.01);
    eyes("kenan", 6, 2, tw, 0.01);
    K.sit("c2", 0, 0.01, "chair");
    gsap.set("#cape2", { y: TOP + 6 });
    tl.set(["#c2", "#cape2"], { autoAlpha: 1 }, tw);
    K.mood("c2", "smile", tw);
    K.cutting(tw + 0.1, c.drop14);
  }
  sbShow(2, c.phone11 - 0.05);
  showScreen("#flow", c.phone11 - 0.05, true);
  rise(c.phone11);
  const G = Screens.GEO;
  const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  const infoPose = (i, pos) => ({ opacity: Math.max(0, 1 - Math.abs(i - pos) * 2.2) });
  const dotPose = (i, pos) => { const k = Math.max(0, 1 - Math.abs(i - pos)); return { width: 6 + 12 * k, opacity: 0.22 + 0.78 * k }; };
  B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, infoPose(i, 0)); gsap.set(`#bd${i}`, dotPose(i, 0)); });
  const OUT = 0.14, IN = 0.26;
  function stepChange(pre, t, fromSel, toSel, n) {
    const S2 = t + OUT;
    tl.fromTo(`#${pre}stepview`, { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
    flip(`#${pre}${fromSel}`, "visibility", "inherit", "hidden", S2);
    flip(`#${pre}${toSel}`, "visibility", "hidden", "inherit", S2);
    flip(`#${pre}cnt${n - 1}`, "opacity", 0.55, 0, S2);
    flip(`#${pre}cnt${n}`, "opacity", 0, 0.55, S2);
    tl.fromTo(`#${pre}bar${n}`, { backgroundColor: "rgba(255,255,255,.18)" }, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out", ...IR }, S2);
    tl.fromTo(`#${pre}stepview`, { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
    return S2;
  }
  const titleEl = (sel, parts, hidden) => { const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); if (hidden) el.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(el); return el; };
  // 1/3 "Kod koga ćeš?": Kenan's card, his next free time (stripe)
  const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
  tl.fromTo("#bc0", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", ...IR }, c.phone11 + 0.2);
  stripe("#ps0", c.stripeK);
  // Nastavi → 2/3: the service drum (name, time, PRICE) rolls Makaze → Fade · 15 KM
  touchTap(c.tap11, 195, 785, "#cta");
  const S2 = stepChange("", c.tap11 + 0.06, "b-barber", "b-service", 2);
  flip(t1, "visibility", "inherit", "hidden", S2);
  const DP = B.days[B.dayPick];
  const t2a = titleEl("#tl0", [{ mark: B.title[0] }, B.title[1]], true), t2b = titleEl("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
  const t3 = titleEl("#tl2", [DP.phrase[1], " u ", { mark: B.timesPick[B.timePick] }], true);
  flip(t2a, "visibility", "hidden", "inherit", S2);
  const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
  const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
  function rowPose(row, pos, h) {
    const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
    const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
    return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
  }
  function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
  function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
  const sv = { at: c.svc11, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
  // Nastavi → 3/3: the day drum rolls Danas → Četvrtak 31. decembar; the time wheel lists ONLY the free times (11:30,
  // 14:00, 17:30); it rolls to 14:00 on "termine"; the button becomes "Zakaži · 15 KM"
  touchTap(c.tapS, 195, 785, "#cta");
  const S3 = stepChange("", c.tapS + 0.06, "b-service", "b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  poseDrum("dw", B.days.length, B.dayStart, G.day.row);
  const dv = { at: c.day11, duration: 0.2, settle: 0.22 }, dvEnd = dv.at + dv.duration;
  const dpos = driver([[S3, B.dayStart], [dv.at, B.dayStart], [dvEnd, B.dayPick - 0.35, "power1.in"], [dvEnd + dv.settle, B.dayPick, "power3.out"]]);
  drag(dv.at, dv.duration, 120, 480, 120, 380);
  rollDrum("dw", B.days.length, dpos, S3, dvEnd + dv.settle, G.day.row);
  gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  const tv = { at: Math.max(c.roll11, dvEnd + dv.settle + 0.05), duration: 0.18, settle: 0.24 }, tvEnd = tv.at + tv.duration;
  const tpos = driver([[S3, 0], [tv.at, 0], [tvEnd, 1.3, "power1.in"], [tvEnd + tv.settle, B.timePick, "power3.out"]]);
  drag(tv.at, tv.duration, 270, 480, 270, 410);
  rollDrum("tb", B.timesPick.length, tpos, S3, tvEnd + tv.settle, G.time.row);
  flip(t3, "visibility", "hidden", "inherit", tvEnd + tv.settle);
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  $("#fn0").textContent = `${DP.long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
  tl.fromTo("#fn0", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, tvEnd + tv.settle);
  // the eye: a white stripe across the "only free times" line under the wheel
  {
    const host = [...document.querySelectorAll("#b-time > div")].find((d) => d.textContent.trim() === B.onlyFree);
    if (host) { host.style.overflow = "hidden"; host.insertAdjacentHTML("beforeend", '<span class="stripe" id="stF" style="top:-6px;bottom:-6px;width:60px"></span>'); stripe("#stF", c.stripeT, 360); }
  }
  K.mood("mH", "happy", c.stripeT);

  /* ================= v12 "I cijenu, prije nego što zakaže." — the stripe passes the price in "Zakaži · 15 KM"; tap →
     Zakazano (Fade · 30 min, 15 KM, Dan, Vrijeme, Plaćanje U salonu) ================= */
  {
    const btn = $("#cta");
    if (btn) { btn.style.overflow = "hidden"; btn.insertAdjacentHTML("beforeend", '<span class="stripe" id="stP" style="top:-6px;bottom:-6px;width:70px"></span>'); stripe("#stP", c.stripeP, 380); }
    tl.fromTo("#cta1", { scale: 1 }, { scale: 1.06, duration: 0.16, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.stripeP + 0.25);
  }
  touchTap(c.tapZ, 195, 785, "#cta");
  tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, c.done);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.done);
  [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, c.done + d));
  const tick = $("#dn-tick"), len = tick.getTotalLength();
  gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
  tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, c.done + 0.24);
  K.mood("mH", "smile", c.done + 0.3);

  /* ================= v13 "Tebi samo stigne: „Novi termin.“" — whip back to the shop: Kenan cuts c2 and smiles; the
     phone is now his lock screen (full battery, the flashlight + camera circles, the clock centred); the push lands ================= */
  K.whip(S.K6, c.whip13);
  K.cam(S.K6b, c.whip13 + 0.34, c.drop14 - (c.whip13 + 0.34), "sine.inOut");
  showScreen("#scLock", c.lock13, false);
  tl.fromTo("#scLock .ld, #scLock .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", stagger: 0.05, ...IR }, c.lock13);
  ChairoNotif.arrive(tl, "#notif", c.ban, { shake: "#phoneHost", buzz: c.bell - c.ban });
  K.mood("kenan", "happy", c.bell);
  eyes("kenan", -4, 3, c.bell + 0.3);

  /* ================= v14 "A prvi januar si zaključao za sebe." — Raspored: Čet 31 (4 bookings) → Pet 1: "Neradni dan" /
     "Ovaj dan je slobodan."; the phone drops; whip to the street: the shutter comes down, padlock, Kenan walks off ================= */
  showScreen("#scRasp", c.rasp14, true);
  tl.fromTo("#scRasp .hd, #scRasp .wkr, #scRasp .dt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", stagger: 0.04, ...IR }, c.rasp14);
  gsap.set("#wkOn2", { opacity: 1 });
  raspRows.forEach((_, i) => tl.fromTo(`#rw${i}`, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", ...IR }, c.rasp14 + 0.06 + i * 0.04));
  touchTap(c.day14, 18 + 3 * 72 + 33, 140, "#wk3"); // the 4th day chip (Pet 1): 5 chips of 66 pt + 6 pt gaps
  tl.to("#wkOn2", { opacity: 0, duration: 0.12 }, c.day14 + 0.04);
  tl.fromTo("#wkOn3", { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, c.day14 + 0.04);
  flip("#rdt0", "opacity", 1, 0, c.day14 + 0.06); flip("#rdt1", "opacity", 0, 1, c.day14 + 0.06); flip("#rct0", "opacity", 0.6, 0, c.day14 + 0.06);
  raspRows.forEach((_, i) => tl.to(`#rw${i}`, { opacity: 0, x: -20, duration: 0.14, ease: "power2.in" }, c.day14 + 0.04 + i * 0.03));
  tl.fromTo("#rOff", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.8)", ...IR }, c.day14 + 0.16);
  K.mood("kenan", "laugh", c.iconOff);
  drop(c.drop14);
  K.whip(S.ST, c.cam14);
  {
    const tw = c.cam14 + 0.17; // mid-whip: shop closed for the day; Kenan on the sidewalk, scarf on
    tl.set(["#c2", "#cape2"], { autoAlpha: 0 }, tw);
    place("kenan", 980, SIDE, tw);
    tl.set("#kenan", { zIndex: 46 }, tw);
    tl.set("#shutter", { opacity: 1 }, tw);
    face("kenan", ["eyesH", "browN", "mG"], tw);
    eyes("kenan", 0, 0, tw, 0.01);
  }
  gsap.set("#shutC", { clipPath: "inset(0% 0% 100% 0%)" });
  tl.fromTo("#shutC", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power2.inOut", ...IR }, c.shut14);
  tl.fromTo("#shackle", { y: -8 }, { y: 0, duration: 0.1, ease: "power2.in", ...IR }, c.lockClick);
  R("kenan", "head", 5, c.lockClick, 0.2);
  K.cam({ s: 0.6, wx: 670, wy: 890 }, c.cam14 + 0.34, c.out - (c.cam14 + 0.34), "sine.inOut");

  /* ================= v15 "Čestitam, upravo si napravio Chairo." — Kenan walks off home; one pull back to the street;
     the bar flips into the Chairo logo on "Chairo"; every icon is light blue ✓ ================= */
  R("kenan", "head", 0, c.out, 0.2);
  K.walk("kenan", 980, 420, c.out, c.card + 0.6 - c.out, "power1.inOut");
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  K.barFlip(c.sign);
  ["book", "chat"].forEach((k, i) => K.barState(k, "grn", c.green[i]));
  K.cam({ s: 0.445, wx: 415, wy: 670 }, c.sign, TOTAL - c.sign, "sine.inOut");

  /* in-film comment CTAs: a sticker in the band just under the bar (screen y 372–476), never over people.
     1: "Kad se ti šišaš za Novu godinu?" (v03–v04) · 2: "Označi frizera koji radi 31." (v09–v10) */
  [[c.cta1In, c.cta1Out], [c.cta2In, c.cta2Out]].forEach(([a, b], i) => {
    const m = Z.ctaMid[i], el = $("#ctaMid" + (i + 1));
    el.innerHTML = `<span class="av">${ChairoCTA.chairSvg(40, "#F2EFE6", 48)}</span><div><div class="q">${m.q}</div><div class="s">${m.s} ↓</div></div>`;
    tl.fromTo(el, { opacity: 0, scale: 0.6, y: -20 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2)", transformOrigin: "50% 0%", ...IR }, a);
    tl.fromTo(el, { y: 0 }, { y: 5, duration: 0.5, repeat: Math.max(1, Math.floor((b - a - 0.3) / 0.5) - 1), yoyo: true, ease: "sine.inOut", ...IR }, a + 0.3);
    tl.to(el, { opacity: 0, scale: 0.8, duration: 0.18, ease: "power2.in" }, b);
  });

  /* ====================================== END BEATS ====================================== */
  // something alive in the sky: the clouds drift right, three birds cross
  const FE = c.filmEnd;
  document.querySelectorAll(".cloud").forEach((el, k) => tl.fromTo(el, { x: 0 }, { x: 90 + (k % 3) * 40, duration: FE, ease: "none", ...IR }, 0));
  [0, 1, 2].forEach((k) => {
    tl.fromTo("#bird" + k, { x: 0, y: 0 }, { x: 2600 + k * 120, y: -60 + k * 30, duration: FE, ease: "none", ...IR }, 0);
    tl.fromTo("#bird" + k + " svg", { scaleY: 1 }, { scaleY: 0.35, duration: 0.16 + k * 0.02, repeat: Math.floor(FE / (0.16 + k * 0.02)), yoyo: true, ease: "sine.inOut", transformOrigin: "50% 60%", ...IR }, k * 0.05);
  });
  /* END SCREEN (jedanaest-mirzi v5, the look the owner liked), ≈3 s: the street blurs under a navy tint, the bar leaves,
     one centred column: the Chairo icon + name, "Napiši FRIZER u komentar / i dobij aplikaciju", "besplatno" on its word,
     the seats pill (28 → 27). */
  {
    const E = Z.end, t0 = c.card;
    $("#end").innerHTML = `<div class="eIc" id="eIc">${ChairoCTA.chairSvg(136, "#F2EFE6", 46, "endLogo")}</div><div class="eNm" id="eNm">Chairo</div>
      <div class="eL eL1" id="eL1"><span>${E.l1}</span><b>${E.word}</b><span>${E.l1b}</span></div><div class="eL eL2" id="eL2">${E.l2}</div>
      <div class="eFree" id="eFree">${E.free}</div>
      <div class="eSeats" id="eSeats"><span class="dot" id="eDot"></span><span>${E.seatsA} <span class="n" id="eN">${E.seats + 1}</span> ${E.seatsB}</span></div>`;
    tl.fromTo("#cam", { filter: "blur(0px)" }, { filter: "blur(26px)", duration: 0.45, ease: "power2.out", ...IR }, t0);
    tl.fromTo("#endBlur", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out", ...IR }, t0);
    tl.to("#bar", { autoAlpha: 0, y: -40, duration: 0.3, ease: "power2.in" }, t0);
    tl.to("#sign", { opacity: 0, duration: 0.3 }, t0 + 0.2);
    tl.fromTo("#eIc", { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.8)", ...IR }, t0 + 0.08);
    const strokes = [...document.querySelectorAll("#endLogo path")], lens = strokes.map((p) => p.getTotalLength());
    strokes.forEach((p, i) => {
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.set(p, { opacity: 1 }, t0 + 0.2 + i * 0.07 + 0.02);
      tl.fromTo(p, { strokeDashoffset: lens[i] }, { strokeDashoffset: 0, duration: 0.4, ease: "power3.inOut", ...IR }, t0 + 0.2 + i * 0.07);
    });
    // turn text at once (memory): name + the whole FRIZER line land together on "Napiši"
    tl.fromTo("#eNm", { opacity: 0 }, { opacity: 1, duration: 0.15, ...IR }, t0 + 0.12);
    tl.fromTo(["#eL1", "#eL2"], { opacity: 0 }, { opacity: 1, duration: 0.15, ...IR }, c.cardCta);
    tl.fromTo("#eFree", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2.4)", ...IR }, c.cardChip);
    tl.fromTo("#eSeats", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", ...IR }, c.cardTag);
    tl.set("#eN", { textContent: String(E.seats) }, c.cardTag + 0.6);
    tl.fromTo("#eN", { scale: 1 }, { scale: 1.35, duration: 0.12, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.cardTag + 0.6);
    tl.fromTo("#end", { scale: 1 }, { scale: 1.06, duration: c.filmEnd - t0, ease: "sine.inOut", transformOrigin: "50% 50%", ...IR }, t0);
    tl.fromTo("#eDot", { scale: 1, opacity: 1 }, { scale: 0.6, opacity: 0.45, duration: 0.42, yoyo: true, repeat: Math.max(1, Math.floor((c.filmEnd - c.cardTag) / 0.42)), ease: "sine.inOut", ...IR }, c.cardTag);
  }
  tl.set("#prices", { autoAlpha: 0 }, c.card + 0.4); // covered by the end screen: keep the checker off the board

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
