/* lib/film.js: in front of the drawn world, on one paused root timeline: the grandson's phone in his hand (lib/handphone.js, the proven grip, unchanged; lib/app-termin.js on it) and the glass outro. Pure functions of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, { E, e3, eo, eb, lin, lerp, clamp } = W2, $ = (s) => document.querySelector(s);
  const tl = gsap.timeline(); tl.to({}, { duration: T.total }, 0);
  const set = (e, k, v) => { if (typeof e === "string") e = $(e); const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const st = document.createElement("style"); st.textContent = ChairoApp.css + `.ch,.ch *{font-family:"Inter",sans-serif}`; document.head.appendChild(st);
  const R = HandPhone.create({ skin: ["#F2C6A0", "#DDA67B"], sleeve: ["#4A7FC4", "#38659F"] }); R.el.style.visibility = "inherit"; $("#hK").appendChild(R.el);
  const st2 = document.createElement("style"); st2.textContent = AppMT.css; document.head.appendChild(st2);
  const ph = IPhone.create(R.screenHost, { id: "pt", time: "16:58", battery: 71, glare: false }); ph.content.innerHTML = AppMT.html("t");
  (window.__frameHooks = window.__frameHooks || []).push((t) => {
    const on = t >= c.ph - 0.02 && t < c.ret + 0.36; set("#hK", "visibility", on ? "visible" : "hidden"); if (!on) return;
    const q = E(c.ph - 0.02, c.ph + 0.34, t, eo), dn = E(c.ret, c.ret + 0.34, t, (x) => x * x), PH = Z.phone || { x: 590, y: 1636, s: 1.5 };   /* up from the chair, held low so both faces stay above it (the camera tilts down meanwhile) */
    set(R.el, "transform", `translate(${PH.x}px,${(PH.y + 1300 * (1 - q) + 1400 * dn).toFixed(1)}px) rotate(${(-6 * (1 - q) + 5 * dn).toFixed(2)}deg) scale(${PH.s})`);
    set("#tS", "opacity", (1 - E(c.ph + 0.5, c.ph + 0.66, t, lin)).toFixed(3));
  });
  { const X = Z.endCta; ["#eq0", "#eq1", "#eq2"].forEach((s, i) => { $(s).textContent = X.lines[i]; }); $("#eq5").textContent = X.chip; $("#eq6").textContent = X.url;
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "sine.inOut", immediateRender: false }, c.cta); tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", immediateRender: false }, c.cta + 0.3); }
  window.__timelines = window.__timelines || {}; { const root = gsap.timeline({ paused: true }); tl.timeScale(T.speed || 1); root.add(tl, 0); window.__story = tl; window.__timelines.main = root; }
})();
