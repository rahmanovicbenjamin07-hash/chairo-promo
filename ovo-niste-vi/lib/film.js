/* lib/film.js: everything in front of the drawn world, on ONE paused root timeline ("main"), posed per frame by window.__frameHooks:
   the two flashes · Tarik's held phone (lib/handphone.js, the proven grip) with the real booking flow (lib/app-booking.js) · the glass outro. Pure functions of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, { E, e3, eo, lin, inW } = W2, $ = (s) => document.querySelector(s);
  const SPD = T.speed || 1;   // the timeline runs in film seconds, the hooks below get story seconds
  const tl = gsap.timeline({ paused: true }); tl.to({}, { duration: T.total / SPD }, 0);
  const set = (e, k, v) => { if (typeof e === "string") e = $(e); const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const st = document.createElement("style"); st.textContent = ChairoApp.css + `.ch,.ch *{font-family:"Inter",sans-serif}`; document.head.appendChild(st);
  /* ---- the phone ---- */
  const R = HandPhone.create({ skin: ["#F2C6A0", "#DBA981"], sleeve: [CAST.LOOK.t30.shirt, "#2F6153"] }); R.el.style.visibility = "inherit"; $("#hT").appendChild(R.el);
  const ph = IPhone.create(R.screenHost, { id: "pt", time: "8:41", battery: 72, glare: false });
  const all = ChairoApp.html("k"), home = all.split(`<div class="ch" id="kLs">`)[0], tail = all.slice(all.lastIndexOf(`<div class="ch" id="kSp"`));
  ph.content.innerHTML = home + AppB.html("m") + tail; { const d = ph.content.querySelector("#kTp"); d.className = "tp"; d.removeAttribute("style"); }
  const press = (sel, a, t) => set(sel, "transform", `scale(${(1 - 0.04 * (t > a - 0.06 && t < a + 0.1 ? Math.sin((t - a + 0.06) / 0.16 * Math.PI) : 0)).toFixed(3)})`);
  const rise = (sel, t0, t) => { const q = E(t0, t0 + 0.16, t, eo); set(sel, "opacity", q.toFixed(2)); set(sel, "transform", `translateY(${(14 * (1 - q)).toFixed(1)}px)`); };
  const TAPS = [[c.tapIcon, AppB.at.icon], [c.tapK, AppB.at.next], [c.tapF, AppB.at.next], [c.tapBook, AppB.at.next]];
  function app(t) {
    const k = E(c.tapIcon, c.tapIcon + 0.16, t, e3), sp = t < c.tapIcon ? 0 : 1 - E(c.tapIcon + 0.28, c.tapIcon + 0.4, t, lin), n = t < c.tapIcon + 0.26 ? 0 : t < c.tapK ? 1 : t < c.tapF ? 2 : t < c.done ? 3 : 4;
    set("#kHm", "visibility", t < c.tapIcon + 0.26 ? "inherit" : "hidden"); set("#kIc", "opacity", inW(t, c.tapIcon - 0.06, c.tapIcon + 0.26) ? "0.6" : "1");
    const x0 = 157 * (1 - k), y0 = 432 * (1 - k), y1 = 336 * (1 - k); set("#kSp", "visibility", sp > 0 && k > 0 ? "inherit" : "hidden"); set("#kSp", "opacity", sp.toFixed(2)); set("#kSp", "clipPath", `inset(${y0.toFixed(1)}px ${x0.toFixed(1)}px ${y1.toFixed(1)}px ${x0.toFixed(1)}px round ${(18 + 30 * k).toFixed(1)}px)`); set("#kSc", "transform", `translateY(${(48 * (1 - k)).toFixed(1)}px) scale(${(0.54 + 0.46 * k).toFixed(3)})`);
    [1, 2, 3, 4].forEach((i) => set(`#m${i}`, "visibility", i === n ? "inherit" : "hidden"));
    [[2, c.tapK], [3, c.tapF]].forEach(([i, a]) => set(`#m${i}`, "transform", `translateX(${(26 * (1 - E(a, a + 0.16, t, eo))).toFixed(1)}px)`));
    AppB.service("m", 1 - E(c.roll, c.roll + 0.26, t, e3)); AppB.wheel("m", 2 * E(c.wheel, c.at18, t, e3));
    press("#mB1", c.tapK, t); press("#mB2", c.tapF, t); press("#mB3", c.tapBook, t); [0, 1, 2, 3].forEach((i) => rise(`#mD${i}`, c.done - 0.04 + i * 0.05, t));
    const q = TAPS.find(([a]) => t > a - 0.12 && t < a + 0.16); set("#kTp", "opacity", q ? String(+(E(q[0] - 0.12, q[0] - 0.04, t, lin) * (1 - E(q[0] + 0.06, q[0] + 0.16, t, lin))).toFixed(2)) : "0"); if (q) set("#kTp", "transform", `translate(${q[1][0]}px,${q[1][1]}px) scale(${(1.25 - 0.35 * E(q[0] - 0.12, q[0], t, eo)).toFixed(3)})`);
  }
  (window.__frameHooks = window.__frameHooks || []).push((t) => {
    { const f = t < c.flash2 ? [c.flash, c.close] : [c.flash2, c.close2]; set("#flash", "opacity", t < f[0] ? "0" : t < f[1] + 0.02 ? "0.96" : (0.96 * (1 - E(f[1] + 0.02, f[1] + 0.26, t, lin))).toFixed(3)); }
    const on = t >= c.phUp && t < c.phDn + 0.3; set("#hT", "visibility", on ? "visible" : "hidden");
    if (on) { const q = E(c.phUp, c.phUp + 0.36, t, eo), d = E(c.phDn, c.phDn + 0.3, t, (x) => x * x); set(R.el, "transform", `translate(${(728 - 20 * q).toFixed(1)}px,${(992 + 1300 * (1 - q) + 1300 * d).toFixed(1)}px) rotate(${(-5 * (1 - q) - 4 * d).toFixed(2)}deg) scale(1.36)`); app(t); }
  });
  /* ---- the END: glass over the still-playing airport, one sentence, one label ---- */
  { const X = Z.endCta; $("#eq0").textContent = X.lines[0]; $("#eq1").textContent = X.lines[1]; const m = /^(.*)(\S)\.$/.exec(X.lines[2]); $("#eq2").innerHTML = `${m[1]}<span style="letter-spacing:-0.1em">${m[2]}</span>.`; $("#eq5").textContent = X.barber;
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3 / SPD, ease: "power1.out", immediateRender: false }, c.cta / SPD);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25 / SPD, ease: "power3.out", immediateRender: false }, (c.cta + 0.1) / SPD); }
  window.__timelines = window.__timelines || {}; window.__timelines.main = tl;
})();
