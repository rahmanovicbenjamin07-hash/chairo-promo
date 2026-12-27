/* lib/film.js: in front of the drawn world, on one paused root timeline: only the glass outro (as auto-u-salonu v19: the blur eases in over 0.8 s). Pure functions of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, $ = (s) => document.querySelector(s), X = Z.endCta;
  const tl = gsap.timeline(); tl.to({}, { duration: T.total }, 0);
  ["#eq0", "#eq1", "#eq2"].forEach((s, i) => { $(s).textContent = X.lines[i]; }); $("#eqP").textContent = X.pre || ""; $("#eq5").textContent = X.chip; $("#eq6").textContent = X.url;
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "sine.inOut", immediateRender: false }, c.cta); tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", immediateRender: false }, c.cta + 0.3);
  window.__timelines = window.__timelines || {}; const root = gsap.timeline({ paused: true }); tl.timeScale(T.speed || 1); root.add(tl, 0); window.__story = tl; window.__timelines.main = root;
})();
