/* lib/film.js — "Zaradi više, radi manje": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The proof, in pictures: the clock spins 9 → midnight, the register reads 140 KM. Four leaks: a call stops the haircut,
   DMs at midnight, Mirza forgets (the empty chair, half an hour on the clock), Senad wrote at midnight and booked elsewhere
   → "−20,00 KM", every working day of the month marked red. Then Chairo: Senad books himself at 00:12, Kenan wakes to
   "Novi termin", Mirza gets "Termin uskoro", Kenan cuts without a break, the register reads 160 KM, the month turns into
   "+540,00 KM", the shutter comes down in daylight. Every time is a cue from config.js (c.<name>), never a typed second.
   Seek-safe: no random, no timers, fromTo + sets. Built from trideset-prvi/lib/film.js (helpers, phone, flow, end screen).
   Framing (owner on trideset-prvi v1: "so far"): every shot is close; the people fill the frame. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const FR = 1 / 30;
  const TOP = K.TOP;

  /* ---------- small helpers (as trideset-prvi) ---------- */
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
  const mid = (t) => t + 0.17; // the middle of a whip: the moment to change the set

  /* ---------- camera places: close shots (the people fill the frame); the sticker band (screen 372–476) stays clear of
     people and props while a sticker is up ---------- */
  const S = {
    HOOK: { s: 1.85, wx: 480, wy: 880 },  // v00 hook: the register close under the calendar (the −810 must read big)
    HOOKb: { s: 1.93, wx: 478, wy: 884 },
    CLK: { s: 1.45, wx: 812, wy: 870 },   // v01: the wall clock + Kenan cutting c1 (clock top ≈ screen 482)
    CLKb: { s: 1.52, wx: 815, wy: 868 },
    KAS: { s: 2.1, wx: 450, wy: 960 },    // v12: the register close, Kenan behind the desk (display ≈ screen 1080)
    KASb: { s: 2.2, wx: 448, wy: 966 },
    CUT: { s: 1.5, wx: 1010, wy: 960 },   // v03/v11: Kenan + the chair + the counter phone
    CUTb: { s: 1.56, wx: 1005, wy: 962 },
    KAN: { s: 1.15, wx: 500, wy: 1280 },  // v04/v06: Kenan at the kasa above the phone (night)
    KANb: { s: 1.2, wx: 500, wy: 1262 },
    HM: { s: 1.45, wx: -890, wy: 960 },   // v05: Mirza on the sofa at home (day)
    HMb: { s: 1.6, wx: -890, wy: 975 },
    WAIT: { s: 1.42, wx: 850, wy: 905 },   // v05: the empty chair, the clock, Kenan waiting
    WAITb: { s: 1.48, wx: 860, wy: 912 },
    CAL: { s: 1.7, wx: 470, wy: 860 },    // v07/v13: the calendar over Kenan + the register (calendar top ≈ screen 494)
    CALb: { s: 1.76, wx: 470, wy: 862 },
    HN: { s: 1.15, wx: -890, wy: 1300 },  // v08/v10: home over the phone
    HNb: { s: 1.2, wx: -890, wy: 1282 },
    K9: { s: 1.1, wx: 900, wy: 1290 },    // v09: Kenan cutting above the phone
    K9b: { s: 1.15, wx: 900, wy: 1272 },
    ST: { s: 0.9, wx: 720, wy: 750 },     // sign wholly under the bar (top ≈ 397)     // v14: the shop front, the shutter comes down
  };
  const SIDE = TOP + 72; // a person standing on the far sidewalk (feet at world y 1300)
  const KASAX = 470;     // Kenan behind the kasa

  /* ======================================================================================================
     SET-UP
     ====================================================================================================== */
  // the wall clock: 9:00 at the start; the second hand ticks every second all film (something always moves)
  const HH = (h, m) => ((h % 12) + (m || 0) / 60) * 30, MM = (m) => m * 6;
  gsap.set("#hHour", { rotation: HH(9), svgOrigin: "0 0" });
  gsap.set("#hMin", { rotation: 0, svgOrigin: "0 0" });
  for (let k = 0; k <= Math.ceil(TOTAL); k++) tl.set("#hSec", { rotation: 40 + k * 6, svgOrigin: "0 0" }, k);
  gsap.set("#hSec", { rotation: 40, svgOrigin: "0 0" });
  const clock = (h0, m0, h1, m1, t, d, ease) => {
    tl.fromTo("#hHour", { rotation: h0 }, { rotation: h1, duration: d, ease: ease || "power2.inOut", svgOrigin: "0 0", ...IR }, t);
    tl.fromTo("#hMin", { rotation: m0 }, { rotation: m1, duration: d, ease: ease || "power2.inOut", svgOrigin: "0 0", ...IR }, t);
  };
  const clockSet = (h, m, t) => { tl.set("#hHour", { rotation: HH(h, m), svgOrigin: "0 0" }, t); tl.set("#hMin", { rotation: MM(m), svgOrigin: "0 0" }, t); };
  gsap.set("#calNov", { autoAlpha: 0 }); // one page only: DECEMBAR
  K.sit("mH", 0, 0.01);
  K.phonePose("mH", 0, true);
  K.mood("mH", "laugh", 0);
  K.sit("sH", 0, 0.01);
  K.phonePose("sH", 0, true);
  K.sit("mC", 0, 0.01, "chair");
  gsap.set(["#cape2", "#cape3"], { y: TOP + 6, autoAlpha: 0 });

  // night: a matte navy tint over the world (screen space, inside #cam: it blurs with whips; the phone stays clean) and the
  // home window's night pane (dark sky, moon, snow)
  {
    const n = document.createElement("div"); n.id = "night";
    n.style.cssText = "position:absolute;left:-540px;top:-960px;width:1080px;height:1920px;background:#0B1A33;opacity:0;pointer-events:none";
    $("#cam").appendChild(n);
    W(`<div class="wo" id="winN" style="left:-1288px;top:717px;width:206px;height:206px;z-index:8;opacity:0"><svg width="206" height="206" viewBox="0 0 206 206"><rect width="206" height="206" fill="#14284A"/><circle cx="150" cy="48" r="20" fill="#F3EBC8"/><circle cx="160" cy="42" r="18" fill="#14284A"/>${[[30, 30], [70, 60], [110, 24], [40, 92], [180, 100], [92, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#F2EFE6"/>`).join("")}<rect y="118" width="206" height="88" fill="#3E5677"/><path d="M18 118 L42 72 L66 118Z M108 118 L136 64 L164 118Z" fill="#203A3A"/></svg></div>`);
  }
  const night = (on, t, d) => { tl.to("#night", { opacity: on ? 0.42 : 0, duration: d ?? 0.01 }, t); tl.to("#winN", { opacity: on ? 1 : 0, duration: d ?? 0.01 }, t); };

  /* ---------- the snow: screen-space flakes inside #cam, shown where the street is in the shot ---------- */
  {
    const host = document.createElement("div"); host.id = "snow";
    $("#cam").insertBefore(host, $("#night"));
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
    mk(60, host, 1);
    const snow = (on, t) => tl.to(host, { opacity: on ? 1 : 0, duration: 0.2 }, t);
    snow(false, c.cam2 + 0.1); snow(true, c.cam14 + 0.1);
  }

  /* ---------- the register: a big display; counts are baked frame by frame (seek-safe) ---------- */
  const KZ = Z.kasa;
  const kasaText = (s, t) => tl.set("#kasaTx", { textContent: s }, t);
  const kasaCount = (a, b, t0, t1) => { const n = Math.max(2, Math.ceil((t1 - t0) * 30)), e = gsap.parseEase("power2.out"); for (let f = 0; f <= n; f++) kasaText(`${Math.round(a + (b - a) * e(f / n))},00 KM`, t0 + f / 30); };
  const kasaLook = (scr, ink, t) => { tl.set("#kasaScr", { attr: { fill: scr } }, t); tl.set("#kasaTx", { attr: { fill: ink } }, t); };
  const kasaBump = (t) => tl.fromTo("#kasaTx", { scale: 1, transformOrigin: "100% 50%" }, { scale: 1.18, duration: 0.14, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, t);
  const KGREEN = ["#9FD3B5", "#173B2A"], KRED = ["#F4C7C4", "#B3261E"], KBLUE = ["#CFEFDB", "#0F3320"] /* v6: green (the fixed state), name kept */;

  /* ---------- the month on the wall calendar: a mark on every working day (Mon–Sat; 1.12.2026 is a Tuesday) ---------- */
  const WORK = [];
  for (let d = 1; d <= 31; d++) if (d % 7 !== 6) WORK.push(d);
  {
    let g = "";
    WORK.forEach((d) => {
      const cx = 22 + (d % 7) * 26, cy = 102 + Math.floor(d / 7) * 18;
      const cell = (id, bg, ink) => `<g id="${id}${d}" opacity="0"><rect x="${cx - 12}" y="${cy - 13}" width="24" height="17" rx="5" fill="${bg}"/><text x="${cx}" y="${cy}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="12" fill="${ink}">${d}</text></g>`;
      g += cell("mr", "#D9363E", "#fff") + cell("mb", "#5FBF84", "#0F3320");
    });
    $("#calDec").insertAdjacentHTML("beforeend", `<svg width="200" height="200" viewBox="0 0 200 200" style="position:absolute;left:0;top:0;overflow:visible">${g}</svg>`);
  }
  const marks = (pre, t0, t1, hide) => {
    const st = (t1 - t0) / WORK.length;
    WORK.forEach((d, i) => {
      const t = t0 + i * st;
      tl.fromTo(`#${pre}${d}`, { opacity: 0, scale: 1.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.12, ease: "back.out(2)", ...IR }, t);
      if (hide) tl.set(`#${hide}${d}`, { opacity: 0 }, t + 0.06);
    });
  };

  /* ================= v01 "Radiš od devet ujutro do ponoći." — the shop builds itself (measured); c1 in the chair,
     Kenan cuts; the push lands on the clock + Kenan; the clock spins 9 → midnight ================= */
  K.opening(S.HOOK);
  pop("#calendar", c.bProps + FR, CURVE.prices, "50% 0%");
  pop("#kasa", c.bProps + 2 * FR, CURVE.mirror, "50% 100%");
  pop("#cphone", c.bProps + 3 * FR, CURVE.mirror, "50% 100%");
  K.sit("c1", 0, 0.01, "chair");
  gsap.set("#cape1", { y: TOP + 6 });
  pop("#c1", c.c1In, CURVE.chair, "80px 432px");
  pop("#cape1", c.c1In, CURVE.chair, "80px 432px");
  K.mood("c1", "smile", 0);
  K.cutting(c.cut1, c.ring3);
  /* v00 the hook: slow push while the register counts down to −810 and December fills red; reset inside the v01 whip */
  K.cam(S.HOOKb, c.push1 + 0.5, c.cam1 - (c.push1 + 0.5), "sine.inOut");
  kasaLook(...KRED, c.hook0);
  {
    const n = Math.max(2, Math.ceil((c.hookN - c.hook0) * 30)), e = gsap.parseEase("power2.out");
    for (let f = 0; f <= n; f++) kasaText(`−${Math.round(KZ.hook * e(f / n))},00 KM`, c.hook0 + f / 30);
  }
  kasaBump(c.hookN);
  // v5 (owner: "put a question mark on the money one"): a red "?" badge on the money icon while the money is lost
  $("#sl_money").insertAdjacentHTML("beforeend", `<div class="qm">?</div>`);
  tl.set("#sl_money .qm", { opacity: 1 }, c.hookN);
  tl.set("#sl_money .qm", { opacity: 0 }, c.moneyGrn);
  marks("mr", c.hookM, c.hookMe);
  gsap.set("#kenan", { x: KASAX - 80 }); // the build drops him in behind the register
  eyes("kenan", 0, 7, c.hook0);
  shock("kenan", c.hookN);
  brows("kenan", -10, c.hookN, 0.08);
  K.whip(S.CLK, c.cam1);
  {
    const r = c.cam1 + 0.17;
    place("kenan", 820, TOP, r);
    brows("kenan", 0, r, 0.01);
    WORK.forEach((d) => tl.set(`#mr${d}`, { opacity: 0 }, r));
    kasaLook(...KGREEN, r);
    kasaText(KZ.idle, r);
    K.mood("kenan", "smile", r);
    eyes("kenan", 0, 0, r);
  }
  K.cam(S.CLKb, c.cam1 + 0.34, c.cam2 - (c.cam1 + 0.34), "sine.inOut");
  clock(HH(9), 0, HH(9) + 450, 15 * 360, c.spin1, c.spin1e - c.spin1, "power2.inOut");
  eyes("kenan", -6, -5, c.spin1 + 0.3);
  K.mood("kenan", "bored", c.spin1e - 0.2);
  K.mood("c1", "bored", c.spin1e - 0.1);
  for (let k = 0; k * 0.4 < TOTAL; k++) { tl.set(`.xb${k % 4}`, { opacity: 0.7 }, k * 0.4); tl.set(`.xb${(k + 3) % 4}`, { opacity: 1 }, k * 0.4); }

  kasaText(KZ.idle, 0);

  /* ================= v03 "Jer te svaki poziv prekine usred šišanja." — whip to the chair: Kenan cuts; on "poziv" the
     counter phone rings (waves + buzz); he stops, looks at it; c1 rolls his eyes ================= */
  K.cam(S.CUT, c.cam3, 0.45);
  K.cam(S.CUTb, c.cam3 + 0.45, c.cam4 - (c.cam3 + 0.45), "sine.inOut");
  K.mood("kenan", "smile", c.cam3 + 0.1);
  eyes("kenan", 6, 4, c.cam3 + 0.1);
  K.mood("c1", "smile", c.cam3 + 0.1);
  {
    const a = c.ring3, b = c.ring3e, n = Math.max(1, Math.floor((b - a) / 0.5));
    tl.set("#cpGlow", { opacity: 1 }, a);
    tl.set("#cpWaves", { opacity: 1 }, a);
    tl.fromTo("#cpWaves .w1", { opacity: 0 }, { opacity: 1, duration: 0.25, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.fromTo("#cpWaves .w2", { opacity: 0 }, { opacity: 1, duration: 0.25, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, a + 0.12);
    tl.fromTo("#cpBody", { x: 0 }, { x: 3, duration: 0.04, repeat: Math.floor((b - a) / 0.04) - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set("#cpBody", { x: 0 }, b);
    tl.set(["#cpWaves", "#cpGlow"], { opacity: 0 }, b);
  }
  K.mood("kenan", "confused", c.ring3 + 0.05);
  eyes("kenan", 8, 0, c.ring3 + 0.05);
  R("kenan", "head", 6, c.ring3 + 0.05, 0.2);
  K.mood("c1", "bored", c.callRed);
  eyes("c1", 6, -3, c.callRed);

  /* ================= v04 "Pa na poruke odgovaraš do ponoći." — night: Kenan alone at the kasa, phone up: the DM inbox
     (23:52), messages keep popping in, the badge counts 0 → 37 ================= */
  K.whip(S.KAN, c.cam4);
  K.cam(S.KANb, c.cam4 + 0.34, c.drop5 - (c.cam4 + 0.34), "sine.inOut");
  {
    const tw = mid(c.cam4);
    night(true, tw);
    tl.set(["#c1", "#cape1"], { autoAlpha: 0 }, tw);
    R("kenan", "head", 0, tw, 0.01);
    place("kenan", KASAX, TOP, tw);
    K.phonePose("kenan", tw, true);
    K.mood("kenan", "bored", tw);
    eyes("kenan", 0, 6, tw, 0.01);
    kasaText("", tw);
    tl.set("#kasaScr", { attr: { fill: "#3A4A44" } }, tw); // the register is off at night
  }

  /* ---------- the phone (screen space): the DMs, Senad's chat, Senad's booking flow, Kenan's + Mirza's lock screens ---------- */
  const PS = 0.86, PY = 202, OFF = 1450;
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "23:52", battery: 100 });
  ph.home.style.display = "none";
  const B = Z.booking;
  let pillN = 0;
  const pills = (html, pre) => { pillN = 0; return html.replace(/<div style="margin-top:10px;height:30px;([^"]*)">([^<]*)<\/div>/g, (m, st, txt) => `<div class="npill" style="margin-top:10px;height:30px;${st}">${txt}<span class="stripe" id="${pre}ps${pillN++}"></span></div>`); };
  const ico = (path, sz, col, sw) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  const D = Z.dms, CH = Z.chat, RM = Z.remind;
  const AVC = ["#2E8B57", "#D9363E", "#3FB08E", "#E2A93B", "#6B4E9B", "#1E4D33", "#C98B62", "#5FBF84"]; // v6: no blue
  const dmRows = D.rows.map(([n, m], i) => `<div class="row" id="dmr${i}"><div class="av" style="background:${AVC[i % AVC.length]}">${n[0]}</div><div class="tx"><b>${n}</b><span>${m}</span></div><div class="dot"></div></div>`).join("");
  const lockIcons = `<div class="sc l">${ico('<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12"/><path d="M12 12v.01"/>', 22, "#fff", 2)}</div>
      <div class="sc r">${ico('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>', 22, "#fff", 2)}</div>`;
  ph.content.innerHTML = `
    <div class="scr" id="scDm"><div class="dm"><div class="hd"><b>${D.title}</b><div class="badge"><span id="dmN">0</span></div></div><div class="list">${dmRows}</div></div></div>
    <div class="scr" id="scChat"><div class="ch"><div class="hd"><span class="bk">‹</span><div class="av">${CH.name[0]}</div><b>${CH.name}</b></div>
      <div class="msg in" id="chIn"><span>${CH.inMsg}</span><i>${CH.inTime}</i></div>
      <div class="msg out" id="chOut"><span>${CH.outMsg}</span><i>${CH.outTime}</i></div>
      <div class="msg in" id="chAns"><span>${CH.ans}</span><i>${CH.outTime}</i></div>
      <div class="typ">Poruka…</div></div></div>
    ${pills(Screens.flow(), "")}${Screens.done()}
    <div class="scr" id="scLock"><div class="wall"></div><div class="ld">${Z.app.lockDate}</div><div class="lt">${Z.app.lockTime}</div>
      ${ChairoNotif.html({ id: "notif", title: Z.push.title, body: Z.push.body, time: Z.push.when, top: 268 })}${lockIcons}</div>
    <div class="scr" id="scLock2"><div class="wall"></div><div class="ld">${Z.app.lockDate}</div><div class="lt">${RM.lockTime}</div>
      ${ChairoNotif.html({ id: "notif2", title: RM.title, body: RM.body, time: RM.when, top: 268 })}${lockIcons}</div>`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
  // the status-bar clock: one stack (23:52 DMs · 00:12 Senad writes · 08:30 the reply · 00:12 Senad's own phone)
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  const SBT = [Z.app.status[0], Z.app.status[1], Z.app.status[2], B.statusTime];
  sbTime.innerHTML = `<span class="stk" id="sbStk">${SBT.map((x) => `<span>${x}</span>`).join("")}</span>`;
  const sbSpans = sbTime.querySelectorAll("#sbStk > span");
  const sbShow = (i, t) => sbSpans.forEach((el, k) => tl.set(el, { opacity: k === i ? 1 : 0 }, t));
  const screens = ["#scDm", "#scChat", "#flow", "#done", "#scLock", "#scLock2"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  const showScreen = (sel, t, clockOn) => { screens.forEach((x) => tl.set(x, { autoAlpha: x === sel ? 1 : 0 }, t)); tl.set(sbTime, { opacity: clockOn ? 1 : 0 }, t); };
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

  // v04: the inbox (23:52): rows pop in on top and push the list down; the badge counts 0 → 37
  sbShow(0, 0);
  rise(c.phone4);
  {
    const n = D.rows.length, t0 = c.phone4 + 0.15, t1 = c.count4e, step = (t1 - t0) / (n - 1), H = 74;
    D.rows.forEach((_, i) => gsap.set(`#dmr${i}`, { y: 0, autoAlpha: 0 }));
    for (let i = 0; i < n; i++) {
      const ti = t0 + i * step;
      tl.fromTo(`#dmr${i}`, { autoAlpha: 0, scale: 0.94, y: 0 }, { autoAlpha: 1, scale: 1, duration: 0.16, ease: "back.out(1.7)", ...IR }, ti);
      for (let j = i + 1; j < n; j++) tl.fromTo(`#dmr${i}`, { y: (j - 1 - i) * H }, { y: (j - i) * H, duration: 0.1, ease: "power2.out", ...IR }, t0 + j * step);
    }
    const cnt = $("#dmN"), N1 = D.total, nf = Math.ceil((c.count4e - c.count4) * 30), e = gsap.parseEase("power1.in");
    for (let f = 0; f <= nf; f++) tl.set(cnt, { textContent: String(Math.round(N1 * e(f / nf))) }, c.count4 + f / 30);
    tl.fromTo("#scDm .badge", { scale: 1 }, { scale: 1.25, duration: 0.12, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.count4e);
  }
  brows("kenan", 6, c.count4e - 0.2);

  /* ================= v05 "Mirza zaboravi termin, a ti ga čekaš pola sata." — the phone drops; whip home (day): Mirza
     laughs at his phone on the sofa; whip to the shop: the empty chair, the clock runs half an hour, Kenan waits ================= */
  drop(c.drop5);
  K.whip(S.HM, c.cam5);
  {
    const tw = mid(c.cam5);
    night(false, tw);
    K.phonePose("kenan", tw, false);
    place("kenan", 820, TOP, tw);
    clockSet(17, 0, tw);
    tl.set("#cape1", { autoAlpha: 0 }, tw);
  }
  K.cam(S.HMb, c.cam5 + 0.34, c.cam5b - (c.cam5 + 0.34), "sine.inOut"); // push in: never a still frame
  K.sway("mH", c.cam5, c.cam5b + 0.2, 3);
  K.whip(S.WAIT, c.cam5b);
  K.cam(S.WAITb, c.cam5b + 0.34, c.cam6 - (c.cam5b + 0.34), "sine.inOut");
  {
    const tw = mid(c.cam5b);
    K.mood("kenan", "smile", tw);
    brows("kenan", 0, tw, 0.01);
    eyes("kenan", -7, -5, tw, 0.01);
    R("kenan", "head", -5, tw, 0.01);
  }
  clock(HH(17), 0, HH(17, 30), 180, c.wait5, c.wait5e - c.wait5, "power1.inOut");
  K.mood("kenan", "bored", c.noshowRed - 0.1);
  brows("kenan", 5, c.noshowRed - 0.1);

  /* ================= v06 "Senad ti piše u ponoć, a ujutro je već kod drugog." — night at the kasa again: Senad's chat;
     00:12 his message lands while Kenan dozes; on "ujutro" day is back (08:30), Kenan replies; Senad: already booked
     with someone else ================= */
  K.whip(S.KAN, c.cam6);
  K.cam(S.KANb, c.cam6 + 0.34, c.drop7 - (c.cam6 + 0.34), "sine.inOut");
  {
    const tw = mid(c.cam6);
    night(true, tw);
    R("kenan", "head", -9, tw, 0.01);
    place("kenan", KASAX, TOP, tw);
    K.phonePose("kenan", tw, true);
    face("kenan", ["eyesB", "browS", "mF"], tw); // dozing
    brows("kenan", 0, tw, 0.01);
    eyes("kenan", 0, 0, tw, 0.01);
    showScreen("#scChat", tw, true);
    sbShow(1, tw);
  }
  gsap.set(["#chIn", "#chOut", "#chAns"], { autoAlpha: 0 });
  rise(c.phone6);
  tl.fromTo("#chIn", { autoAlpha: 0, scale: 0.8, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.25, ease: "back.out(2)", transformOrigin: "0% 100%", ...IR }, c.msg6);
  night(false, c.morn6, 0.3);
  sbShow(2, c.morn6);
  R("kenan", "head", 0, c.morn6, 0.2);
  K.mood("kenan", "smile", c.morn6);
  eyes("kenan", 0, 6, c.morn6);
  tl.fromTo("#chOut", { autoAlpha: 0, scale: 0.8, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.25, ease: "back.out(2)", transformOrigin: "100% 100%", ...IR }, c.reply6);
  tl.fromTo("#chAns", { autoAlpha: 0, scale: 0.8, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2)", transformOrigin: "0% 100%", ...IR }, c.ans6);
  shock("kenan", c.lostRed - 0.05);
  brows("kenan", -10, c.lostRed - 0.05, 0.08);

  /* ================= v07 "To je dvadeset maraka manje, svaki dan." — the phone drops; the calendar over Kenan and the
     register: "−20,00 KM" in red; every working day of December gets a red mark ================= */
  drop(c.drop7);
  K.phonePose("kenan", c.drop7 + 0.1, false);
  K.cam(S.CAL, c.cam7, 0.42);
  K.cam(S.CALb, c.cam7 + 0.42, c.whip8 - (c.cam7 + 0.42), "sine.inOut");
  kasaLook(...KGREEN, c.cam7);
  kasaText(KZ.idle, c.cam7);
  // "dva klijenta": the Fade price on the board pulses (2 × 15 KM = the 30 KM on the register)
  tl.fromTo("#pvo0", { scale: 1, transformOrigin: "100% 50%" }, { scale: 1.4, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.board7);
  eyes("kenan", -8, -4, c.board7);
  kasaLook(...KRED, c.minus7);
  kasaText(KZ.minus, c.minus7);
  kasaBump(c.minus7);
  marks("mr", c.marks7, c.marks7e);
  K.mood("kenan", "bored", c.cam7 + 0.2);
  brows("kenan", 6, c.cam7 + 0.2);
  eyes("kenan", -4, -6, c.marks7);

  /* ================= v08 "Pa si napravio da klijent sam zakaže, bez poziva i poruka." — whip home at night: Senad on the
     sofa books himself (00:12): 1/3 Kenan → 2/3 Fade · 10 KM → 3/3 danas, only free times, 10:00 → Zakazano ================= */
  K.whip(S.HN, c.whip8);
  K.cam(S.HNb, c.whip8 + 0.34, c.whip9 - (c.whip8 + 0.34), "sine.inOut");
  {
    const tw = mid(c.whip8);
    night(true, tw);
    tl.set("#mH", { autoAlpha: 0 }, tw);
    tl.set("#sH", { autoAlpha: 1 }, tw);
    K.mood("sH", "smile", tw);
    eyes("sH", 0, 5, tw, 0.01);
    // the shop, ready for the morning: Kenan at the chair, c2 seated
    place("kenan", 820, TOP, tw);
    K.mood("kenan", "smile", tw);
    brows("kenan", 0, tw, 0.01);
    eyes("kenan", 6, 2, tw, 0.01);
    K.sit("c2", 0, 0.01, "chair");
    tl.set(["#c2", "#cape2"], { autoAlpha: 1 }, tw);
    K.mood("c2", "smile", tw);
    clockSet(10, 5, tw);
    kasaLook(...KGREEN, tw);
    kasaText(KZ.idle, tw);
  }
  K.sway("sH", c.whip8, c.whip9, 3);
  sbShow(3, c.phone8 - 0.05);
  showScreen("#flow", c.phone8 - 0.05, true);
  rise(c.phone8);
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
  tl.fromTo("#bc0", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", ...IR }, c.phone8 + 0.2);
  stripe("#ps0", c.stripeK);
  // Nastavi → 2/3: the service drum rolls Makaze → Fade · 10 KM
  touchTap(c.tap8, 195, 785, "#cta");
  const S2 = stepChange("", c.tap8 + 0.06, "b-barber", "b-service", 2);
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
  const sv = { at: c.svc8, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
  // Nastavi → 3/3: Danas; the time wheel lists ONLY the free times and rolls to 10:00; the button becomes "Zakaži · 10 KM"
  touchTap(c.tapS, 195, 785, "#cta");
  const S3 = stepChange("", c.tapS + 0.06, "b-service", "b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  poseDrum("dw", B.days.length, B.dayPick, G.day.row);
  gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  const tv = { at: c.roll8, duration: 0.18, settle: 0.24 }, tvEnd = tv.at + tv.duration;
  const tpos = driver([[S3, 0], [tv.at, 0], [tvEnd, B.timePick + 0.3, "power1.in"], [tvEnd + tv.settle, B.timePick, "power3.out"]]);
  drag(tv.at, tv.duration, 270, 480, 270, 430);
  rollDrum("tb", B.timesPick.length, tpos, S3, tvEnd + tv.settle, G.time.row);
  flip(t3, "visibility", "hidden", "inherit", tvEnd + tv.settle);
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  $("#fn0").textContent = `${DP.long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
  tl.fromTo("#fn0", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, tvEnd + tv.settle);
  {
    const host = [...document.querySelectorAll("#b-time > div")].find((d) => d.textContent.trim() === B.onlyFree);
    if (host) { host.style.overflow = "hidden"; host.insertAdjacentHTML("beforeend", '<span class="stripe" id="stF" style="top:-6px;bottom:-6px;width:60px"></span>'); stripe("#stF", tvEnd + 0.05, 360); }
  }
  K.mood("sH", "happy", c.tapS);
  touchTap(c.tapZ, 195, 785, "#cta");
  tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, c.done);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.done);
  [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, c.done + d));
  const tick = $("#dn-tick"), len = tick.getTotalLength();
  gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
  tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, c.done + 0.24);
  K.mood("sH", "laugh", c.done + 0.2);

  /* ================= v09 "Tebi ujutro samo stigne: „Novi termin.“" — whip to the shop in the morning: Kenan cuts c2;
     the phone is his lock screen (08:01), the push from 00:12 lands ================= */
  K.whip(S.K9, c.whip9);
  K.cam(S.K9b, c.whip9 + 0.34, c.whip10 - (c.whip9 + 0.34), "sine.inOut");
  night(false, mid(c.whip9));
  K.cutting(mid(c.whip9), c.cam11);
  showScreen("#scLock", c.lock9, false);
  tl.fromTo("#scLock .ld, #scLock .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", stagger: 0.05, ...IR }, c.lock9);
  ChairoNotif.arrive(tl, "#notif", c.ban, { shake: "#phoneHost", buzz: c.lostGrn - c.ban });
  K.mood("kenan", "happy", c.lostGrn);
  eyes("kenan", -4, 3, c.lostGrn + 0.3);

  /* ================= v10 "A Mirzi podsjetnik, da ne zaboravi." — whip home (day): Mirza on the sofa, his lock screen gets
     "Termin uskoro"; he gets up ================= */
  K.whip(S.HN, c.whip10);
  K.cam(S.HNb, c.whip10 + 0.34, c.cam11 - (c.whip10 + 0.34), "sine.inOut");
  {
    const tw = mid(c.whip10);
    tl.set("#sH", { autoAlpha: 0 }, tw);
    tl.set("#mH", { autoAlpha: 1 }, tw);
    K.mood("mH", "smile", tw);
    eyes("mH", 0, 5, tw, 0.01);
  }
  showScreen("#scLock2", c.lock10, false);
  tl.fromTo("#scLock2 .ld, #scLock2 .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", stagger: 0.05, ...IR }, c.lock10);
  ChairoNotif.arrive(tl, "#notif2", c.ban10, { shake: "#phoneHost", buzz: c.noshowGrn - c.ban10 });
  K.mood("mH", "happy", c.noshowGrn);
  K.phonePose("mH", c.up10, false);
  K.stand("mH", c.up10, 0.25);

  /* ================= v11 "Sad šišaš bez prekida." — the phone drops; whip to the chair: Kenan cuts Mirza, the counter
     phone stays dark, the clock runs smoothly through the afternoon ================= */
  drop(c.drop11);
  K.whip(S.CUT, c.cam11);
  K.cam(S.CUTb, c.cam11 + 0.34, c.cam12 - (c.cam11 + 0.34), "sine.inOut");
  {
    const tw = mid(c.cam11);
    tl.set(["#c2", "#cape2"], { autoAlpha: 0 }, tw);
    tl.set(["#mC", "#cape3"], { autoAlpha: 1 }, tw);
    K.mood("mC", "happy", tw);
    eyes("mC", -5, 2, tw, 0.01);
    K.mood("kenan", "happy", tw);
    eyes("kenan", 6, 4, tw, 0.01);
    clockSet(12, 0, tw);
    K.cutting(tw + 0.05, c.cam12 + 0.1);
  }
  clock(HH(12), 0, HH(12) + 210, 7 * 360, mid(c.cam11) + 0.1, c.cam12 - mid(c.cam11), "sine.inOut");

  /* ================= v12 "Sad su ta dva klijenta tvoja, svaki dan." — whip to the register: "+30,00 KM", Kenan laughs ================= */
  K.whip(S.KAS, c.cam12);
  K.cam(S.KASb, c.cam12 + 0.34, c.cam13 - (c.cam12 + 0.34), "sine.inOut");
  {
    const tw = mid(c.cam12);
    place("kenan", KASAX, TOP, tw);
    K.mood("kenan", "smile", tw);
    eyes("kenan", -6, 6, tw, 0.01);
    kasaLook(...KGREEN, tw);
    kasaText(KZ.idle, tw);
  }
  kasaLook(...KBLUE, c.plus12);
  kasaText(KZ.plus, c.plus12);
  kasaBump(c.plus12);
  K.mood("kenan", "laugh", c.moneyGrn);

  /* ================= v13 "To je preko petsto maraka više, svaki mjesec." — the calendar + register: "+540,00 KM", every
     working day turns light blue ================= */
  K.cam(S.CAL, c.cam13, 0.42);
  K.cam(S.CALb, c.cam13 + 0.42, c.cam14 - (c.cam13 + 0.42), "sine.inOut");
  kasaLook(...KBLUE, c.plus13);
  kasaText(KZ.month, c.plus13);
  kasaBump(c.plus13);
  marks("mb", c.marks13, c.marks13e, "mr");
  eyes("kenan", -4, -6, c.marks13);
  K.mood("kenan", "happy", c.marks13);

  /* ================= v14 "A zatvaraš na vrijeme, i večer je tvoja." — whip to the street in daylight: the shutter comes
     down, the padlock clicks, Kenan steps out happy ================= */
  K.whip(S.ST, c.cam14);
  {
    const tw = mid(c.cam14);
    tl.set(["#mC", "#cape3"], { autoAlpha: 0 }, tw);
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
  K.cam({ s: 0.87, wx: 712, wy: 752 }, c.cam14 + 0.34, c.out - (c.cam14 + 0.34), "sine.inOut");

  /* ================= v15 "Čestitam, upravo si napravio Chairo." — Kenan walks off; pull back to the street; the bar
     flips into the Chairo logo on "Chairo" ================= */
  R("kenan", "head", 0, c.out, 0.2);
  K.walk("kenan", 980, 420, c.out, c.card + 0.6 - c.out, "power1.inOut");
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  K.barFlip(c.sign);
  K.cam({ s: 0.445, wx: 415, wy: 670 }, c.sign, TOTAL - c.sign, "sine.inOut");

  /* in-film comment CTAs: a sticker in the band just under the bar (screen y 372–476), never over people.
     1: "Do koliko sati ti radiš?" (v01–v02) · 2: "Koliko ti dnevno ode na poruke?" (v12–v13) */
  [[c.cta1In, c.cta1Out], [c.cta2In, c.cta2Out]].forEach(([a, b], i) => {
    const m = Z.ctaMid[i], el = $("#ctaMid" + (i + 1));
    el.innerHTML = `<span class="av">${ChairoCTA.chairSvg(40, "#F2EFE6", 48)}</span><div><div class="q">${m.q}</div><div class="s">${m.s} ↓</div></div>`;
    tl.fromTo(el, { opacity: 0, scale: 0.6, y: -20 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2)", transformOrigin: "50% 0%", ...IR }, a);
    tl.fromTo(el, { y: 0 }, { y: 5, duration: 0.5, repeat: Math.max(1, Math.floor((b - a - 0.3) / 0.5) - 1), yoyo: true, ease: "sine.inOut", ...IR }, a + 0.3);
    tl.to(el, { opacity: 0, scale: 0.8, duration: 0.18, ease: "power2.in" }, b);
  });

  /* ====================================== END BEATS ====================================== */
  const FE = c.filmEnd;
  document.querySelectorAll(".cloud").forEach((el, k) => tl.fromTo(el, { x: 0 }, { x: 90 + (k % 3) * 40, duration: FE, ease: "none", ...IR }, 0));
  [0, 1, 2].forEach((k) => {
    tl.fromTo("#bird" + k, { x: 0, y: 0 }, { x: 2600 + k * 120, y: -60 + k * 30, duration: FE, ease: "none", ...IR }, 0);
    tl.fromTo("#bird" + k + " svg", { scaleY: 1 }, { scaleY: 0.35, duration: 0.16 + k * 0.02, repeat: Math.floor(FE / (0.16 + k * 0.02)), yoyo: true, ease: "sine.inOut", transformOrigin: "50% 60%", ...IR }, k * 0.05);
  });
  /* END SCREEN (jedanaest-mirzi v5, the look the owner liked), ≈3 s: the street blurs under a navy tint, the bar leaves,
     one centred column: the Chairo icon + name, "Napiši FRIZER u komentar / i dobij aplikaciju", "besplatno", the seats pill. */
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
