/* lib/film.js: the root timeline + the glass outro (kao-prosli-put's component). Pure functions of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, $ = (s) => document.querySelector(s);
  const tl = gsap.timeline(); tl.to({}, { duration: T.total }, 0);
  { const X = Z.endCta; $("#eq0").textContent = X.lines[0]; $("#eq1").textContent = X.lines[1]; $("#eq2").innerHTML = X.lines[2].replace("”.", `<span style="letter-spacing:-0.16em">”</span>.`); $("#eq5").textContent = X.barber;
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "sine.inOut", immediateRender: false }, c.glassIn); tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", immediateRender: false }, c.cta + 0.1); }
  window.__timelines = window.__timelines || {}; { const root = gsap.timeline({ paused: true }); tl.timeScale(T.speed || 1); root.add(tl, 0); window.__story = tl; window.__timelines.main = root; }
})();
