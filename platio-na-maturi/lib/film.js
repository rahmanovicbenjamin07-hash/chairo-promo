/* lib/film.js: "Platio je na maturi", everything in front of the drawn world, on ONE paused root timeline ("main"), posed per frame by
   window.__frameHooks (lib/engine2d.js renderAt): the 2016 roller door · the printed photo · the two held phones (lib/handphone.js, the proven
   grip) with the real app (lib/app-posebni.js) · the flash · the glass outro. Seek-safe: pure functions of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, { E, e3, eo, eb, lin, lerp, clamp, sm, inW } = W2, $ = (s) => document.querySelector(s);
  const tl = gsap.timeline({ paused: true }); tl.to({}, { duration: T.total }, 0);
  const set = (e, k, v) => { if (typeof e === "string") e = $(e); const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };

  /* ---- the roller door, outside, "2016" on it ---- */
  { let s = `<rect width="1080" height="2000" fill="#4F8A80"/>`; for (let y = 0; y < 1900; y += 92) s += `<rect y="${y}" width="1080" height="12" fill="#3D7168"/><rect y="${y + 12}" width="1080" height="12" fill="#66A197"/>`;
    s += `<rect y="1900" width="1080" height="46" fill="#2F3A38"/><rect x="440" y="1846" width="200" height="30" rx="15" fill="#2F3A38"/><text x="540" y="1010" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="380" letter-spacing="-14" fill="#F7F0DC">2016</text>`;
    $("#roll").innerHTML = `<svg width="1080" height="1946" viewBox="0 0 1080 1946" style="position:absolute;left:0;top:0">${s}</svg>`; }
  /* ---- the print: a white photo frame lying on the bench (oak round it) ---- */
  $("#print").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible"><g transform="rotate(-2.5 540 960)"><path fill-rule="evenodd" d="M-900 -900 H1980 V2900 H-900Z M100 352 V1342 H980 V352Z" fill="#BE9670" id="prWood"/><path d="M-900 120 H1980 M-900 420 H1980 M-900 760 H1980 M-900 1180 H1980 M-900 1560 H1980" stroke="#A47E58" stroke-width="6" id="prL"/><path fill-rule="evenodd" d="M56 308 H1024 V1560 H56Z M100 352 V1342 H980 V352Z" fill="#FBF8F0"/><text x="540" y="1487" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="112" letter-spacing="-3" fill="#141414">MATURA 2016</text></g></svg>`;
  { const cl = `<clipPath id="prc"><path clip-rule="evenodd" d="M-900 -900 H1980 V2900 H-900Z M56 308 V1560 H1024 V308Z"/></clipPath>`; $("#print svg").insertAdjacentHTML("afterbegin", cl); $("#prL").setAttribute("clip-path", "url(#prc)"); }

  /* ---- the phones ---- */
  const st = document.createElement("style"); st.textContent = ChairoApp.css + `.ch,.ch *{font-family:"Inter",sans-serif}`; document.head.appendChild(st);
  const PH = { s: 1.44, y: 992 };
  function phone(host, id, skin, sleeve, time) { const R = HandPhone.create({ skin, sleeve }); R.el.style.visibility = "inherit"; $(host).appendChild(R.el); const ph = IPhone.create(R.screenHost, { id, time, battery: 72, glare: false }); return { R, ph }; }
  const K = phone("#hK", "pk", ["#E4AE84", "#CB9268"], ["#DDA67B", "#DDA67B"], "12:36"), M = phone("#hM2", "pm", ["#F2C6A0", "#DBA981"], [CAST.LOOK.m28.shirt, "#5C7A4A"], "18:20");
  const home = ChairoApp.html("k").split(`<div class="ch" id="kLs">`)[0], tail = ChairoApp.html("k").slice(ChairoApp.html("k").lastIndexOf(`<div class="ch" id="kSp"`));
  K.ph.content.innerHTML = home + AppP.kenan("k") + tail; M.ph.content.innerHTML = AppP.mirza("m") + `<div id="mTp" class="tp"></div>`; K.ph.content.querySelector("#kTp").className = "tp"; K.ph.content.querySelector("#kTp").removeAttribute("style");
  const sweeps = [];
  function sweep(sel, t0, d, w, wo = 0.55, bw = 90) { const e = $(sel), s = document.createElement("span"); if (getComputedStyle(e).position === "static") e.style.position = "relative"; e.style.overflow = "hidden"; e.style.isolation = "isolate"; s.style.zIndex = "-1"; s.className = "sweep2"; s.style.width = bw + "px"; s.style.setProperty("--wo", wo); e.appendChild(s); sweeps.push([s, t0, d, w, bw]); }
  sweep("#kRwC", c.row + 0.14, 0.5, 354, 0.3); sweep("#kFr", c.tapFree, 0.36, 174, 0.95, 70); sweep("#mFy", c.forYou, 0.55, 230, 0.3); sweep("#mPr", c.tapNext2 + 0.1, 0.36, 140, 0.3);
  /* on the cream "Besplatno" tab a white sweep cannot read: the pass goes over a slightly warmer tab */
  const USER = "mirza.kovac", tapDot = (id, taps, t) => { const q = taps.find(([a]) => t > a - 0.12 && t < a + 0.16); set(id, "opacity", q ? String(+(E(q[0] - 0.12, q[0] - 0.04, t, lin) * (1 - E(q[0] + 0.06, q[0] + 0.16, t, lin))).toFixed(2)) : "0"); if (q) set(id, "transform", `translate(${q[1][0]}px,${q[1][1]}px) scale(${(1.25 - 0.35 * E(q[0] - 0.12, q[0], t, eo)).toFixed(3)})`); };
  const rise = (sel, t0, t) => { const q = E(t0, t0 + 0.16, t, eo); set(sel, "opacity", q.toFixed(2)); set(sel, "transform", `translateY(${(14 * (1 - q)).toFixed(1)}px)`); };
  const press = (sel, a, t) => set(sel, "transform", `scale(${(1 - 0.04 * (t > a - 0.06 && t < a + 0.1 ? Math.sin((t - a + 0.06) / 0.16 * Math.PI) : 0)).toFixed(3)})`);
  function kenanApp(t) {
    const op = E(c.tapIcon, c.tapIcon + 0.16, t, e3), sp = t < c.tapIcon ? 0 : 1 - E(c.tapIcon + 0.34, c.tapIcon + 0.46, t, lin), list = t >= c.tapIcon + 0.3, sv = t >= c.row;
    set("#kHm", "visibility", t < c.tapIcon + 0.3 ? "inherit" : "hidden"); set("#kIc", "opacity", inW(t, c.tapIcon - 0.06, c.tapIcon + 0.3) ? "0.6" : "1");
    const k = op, x0 = 157 * (1 - k), y0 = 432 * (1 - k), y1 = 336 * (1 - k); set("#kSp", "visibility", sp > 0 && op > 0 ? "inherit" : "hidden"); set("#kSp", "opacity", sp.toFixed(2)); set("#kSp", "clipPath", `inset(${y0.toFixed(1)}px ${x0.toFixed(1)}px ${y1.toFixed(1)}px ${x0.toFixed(1)}px round ${(18 + 30 * k).toFixed(1)}px)`); set("#kSc", "transform", `translateY(${(48 * (1 - k)).toFixed(1)}px) scale(${(0.54 + 0.46 * k).toFixed(3)})`);
    set("#kLs", "visibility", list ? "inherit" : "hidden");
    const sh = E(c.tapAdd, c.tapAdd + 0.24, t, eo) * (1 - E(c.tapSave, c.tapSave + 0.2, t, e3)); set("#kDm", "opacity", (0.6 * sh).toFixed(2)); set("#kSh", "transform", `translateY(${(690 * (1 - sh)).toFixed(1)}px)`); set("#kSh", "visibility", sh > 0.001 ? "inherit" : "hidden");
    set("#kEm", "visibility", sv ? "hidden" : "inherit"); set("#kRw", "visibility", sv ? "inherit" : "hidden"); set("#kAd", "transform", `translateY(${sv ? 371 : 369}px)`);
    const n = Math.round(USER.length * E(c.type, c.tapFree - 0.16, t, lin)), ty = $("#kTy"), s = USER.slice(0, n); if (ty.textContent !== s) ty.textContent = s; set("#kPh", "visibility", n ? "hidden" : "inherit");
    set("#kFr", "transform", `scale(${(1 + 0.05 * (t > c.tapFree && t < c.tapFree + 0.24 ? Math.sin((t - c.tapFree) / 0.24 * Math.PI) : 0)).toFixed(3)})`);
    press("#kSv", c.tapSave, t); tapDot("#kTp", [[c.tapIcon, AppP.at.icon], [c.tapAdd, [195, 392]], [c.tapFree, AppP.at.free], [c.tapSave, AppP.at.save]], t);
  }
  function mirzaApp(t) {
    const n = t < c.tapNext1 ? 1 : t < c.tapNext2 ? 2 : t < c.done ? 3 : 4; [1, 2, 3, 4].forEach((i) => set(`#m${i}`, "visibility", i === n ? "inherit" : "hidden"));
    [1, 2, 3].forEach((i) => { const q = E([0, c.tapNext1, c.tapNext2][i - 1], [0.01, c.tapNext1 + 0.16, c.tapNext2 + 0.16][i - 1], t, eo); set(`#m${i}`, "transform", `translateX(${(26 * (1 - q)).toFixed(1)}px)`); });
    press("#mB1", c.tapNext1, t); press("#mB2", c.tapNext2, t); press("#mB3", c.tapBook, t); [0, 1, 2, 3].forEach((i) => rise(`#mD${i}`, c.done - 0.05 + i * 0.05, t));
    tapDot("#mTp", [[c.tapNext1, AppP.at.next], [c.tapNext2, AppP.at.next], [c.tapBook, AppP.at.next]], t);
  }
  const put = (o, dx, dy, rot, t, P) => set(o.R.el, "transform", `translate(${(540 + dx).toFixed(1)}px,${(P.cy + dy + 3 * Math.sin(t * 1.7)).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${(PH.s * P.f).toFixed(4)})`);
  (window.__frameHooks = window.__frameHooks || []).push((t) => {
    /* the roller door */
    { const dn = E(c.rollDn, c.rollDn + 0.34, t, (x) => x * x), up = E(c.rollUp, c.rollUp + 0.5, t, e3), bump = t > c.rollDn + 0.34 && t < c.rollDn + 0.5 ? -16 * Math.sin((t - c.rollDn - 0.34) / 0.16 * Math.PI) : 0; const on = t > c.rollDn && up < 1; set("#roll", "visibility", on ? "visible" : "hidden"); if (on) set("#roll", "transform", `translateY(${(-1950 * (1 - dn) - 1950 * up + bump).toFixed(1)}px)`); }
    /* the print */
    { const on = t >= c.photo && t < c.shut + 0.3; set("#print", "visibility", on ? "visible" : "hidden"); if (on) { const q = E(c.photo, c.photo + 0.2, t, eo); set("#print", "transform", `translateY(${W2.printDrop(t).toFixed(1)}px) scale(${lerp(1.3, 1, q).toFixed(4)})`); const w = t < c.shut ? "inherit" : "hidden"; set("#prWood", "visibility", w); set("#prL", "visibility", w); } }
    set("#flash", "opacity", t < c.flash ? "0" : (0.78 * (1 - E(c.flash + 0.04, c.flash + 0.36, t, lin))).toFixed(3));
    /* the phones: they ride on the same edge as their set */
    const sl = W2.slideAt(t), kOn = t >= c.phUp && t < c.cafe + 0.34, mOn = t >= c.cafe && t < c.shop2 + 0.34;
    set("#hK", "visibility", kOn ? "visible" : "hidden"); set("#hM2", "visibility", mOn ? "visible" : "hidden"); $("#hK").style.setProperty("--x", 0);
    const toC = sl && sl.to === "cafe", toS = sl && sl.to === "shop", p = sl ? sl.p * 1080 : 0;
    set("#hK", "clipPath", toC ? `inset(0px ${p.toFixed(1)}px 0px 0px)` : "none"); set("#hM2", "clipPath", toC ? `inset(0px 0px 0px ${(1080 - p).toFixed(1)}px)` : toS ? `inset(0px ${p.toFixed(1)}px 0px 0px)` : "none");
    if (kOn) { const q = E(c.phUp, c.phUp + 0.34, t, eo); put(K, toC ? -p : 0, 1250 * (1 - q), -5 * (1 - q), t, W2.pushAt(t)); kenanApp(t); }
    if (mOn) { put(M, toC ? 1080 - p : toS ? -p : 0, 0, 0, t, W2.pushM(t)); mirzaApp(t); }
    for (const [s, t0, d, w, bw] of sweeps) { const q = E(t0, t0 + d, t, lin); set(s, "opacity", q > 0 && q < 1 ? Math.sin(q * Math.PI).toFixed(2) : "0"); set(s, "transform", `translateX(${lerp(-bw, w, q).toFixed(1)}px) skewX(-18deg)`); }
  });

  /* ---- the END: glass over the still-playing shop, one line, one label ---- */
  { const X = Z.endCta; $("#eq0").textContent = X.lines[0]; $("#eq1").textContent = X.lines[1]; const m = /^(.*)(\S)\.$/.exec(X.lines[2]); $("#eq2").innerHTML = `${m[1]}<span style="letter-spacing:-0.1em">${m[2]}</span>.`; $("#eq5").textContent = X.barber;
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: false }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", immediateRender: false }, c.cta + 0.1); }
  window.__timelines = window.__timelines || {}; window.__timelines.main = tl;
})();
