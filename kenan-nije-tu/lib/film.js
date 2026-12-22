/* lib/film.js: in front of the drawn world, on one paused root timeline: Emir's phone in his hand (lib/handphone.js, the proven grip, unchanged) and the glass outro. Pure functions of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, { E, e3, eo, eb, lin, lerp, clamp } = W2, $ = (s) => document.querySelector(s);
  const tl = gsap.timeline(); tl.to({}, { duration: T.total }, 0);
  const set = (e, k, v) => { if (typeof e === "string") e = $(e); const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const st = document.createElement("style"); st.textContent = ChairoApp.css + `.ch,.ch *{font-family:"Inter",sans-serif}`; document.head.appendChild(st);
  const R = HandPhone.create({ skin: ["#F2C6A0", "#DDA67B"], sleeve: ["#6E8B5B", "#556E45"] }); R.el.style.visibility = "inherit"; $("#hK").appendChild(R.el);
  const ph = IPhone.create(R.screenHost, { id: "pt", time: "18:42", battery: 64, glare: false }); ph.content.innerHTML = AppT.termin("t") + `<i class="tp" id="tTp"></i>`;
  const tick = (a, t) => eb(clamp((t - a) / 0.2)) * (t > a ? 1 : 0);
  (window.__frameHooks = window.__frameHooks || []).push((t) => {
    const on = t >= c.ph - 0.02 && t < c.ret + 0.36; set("#hK", "visibility", on ? "visible" : "hidden"); if (!on) return;
    const q = E(c.ph - 0.02, c.ph + 0.34, t, eo), z = E(c.t1 - 0.12, c.t1 + 0.42, t, e3), dn = E(c.ret, c.ret + 0.34, t, (x) => x * x);
    set(R.el, "transform", `translate(${lerp(316, 540, z).toFixed(1)}px,${(1010 - 14 * z + 1500 * (1 - q) + 1750 * dn).toFixed(1)}px) rotate(${(-6 * (1 - q) + 5 * dn).toFixed(2)}deg) scale(${(lerp(1.42, 2.0, z) + 0.09 * E(c.t1 + 0.42, c.ret, t, lin)).toFixed(4)})`);
    AppT.wheel("t", 3 + tick(c.t2, t) + tick(c.t3, t) - tick(c.b1, t) - tick(c.b2, t));
    const p = t > c.tap - 0.06 && t < c.tap + 0.1 ? Math.sin((t - c.tap + 0.06) / 0.16 * Math.PI) : 0; set("#tB3", "transform", `scale(${(1 - 0.05 * p).toFixed(3)})`);
    const o = E(c.tap - 0.12, c.tap - 0.04, t, lin) * (1 - E(c.tap + 0.05, c.tap + 0.13, t, lin)); set("#tTp", "opacity", o.toFixed(2)); set("#tTp", "transform", `translate(${AppT.at.book[0]}px,${AppT.at.book[1]}px) scale(${(1.25 - 0.35 * E(c.tap - 0.12, c.tap, t, eo)).toFixed(3)})`);
    const d = E(c.done, c.done + 0.18, t, eo); set("#t4", "opacity", d.toFixed(3)); set("#t4", "transform", `translateY(${(26 * (1 - d)).toFixed(1)}px)`); set("#t4", "visibility", d > 0 ? "inherit" : "hidden");
  });
  { const X = Z.endCta; ["#eq0", "#eq1", "#eq2"].forEach((s, i) => { $(s).textContent = X.lines[i]; }); $("#eq5").textContent = X.barber;
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: false }, c.cta); tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", immediateRender: false }, c.cta + 0.1); }
  window.__timelines = window.__timelines || {}; { const root = gsap.timeline({ paused: true }); tl.timeScale(T.speed || 1); root.add(tl, 0); window.__story = tl; window.__timelines.main = root; }
})();
