/* lib/film.js: the DOM layer over the drawn world: only the glass outro (FRIZER comment card, one block, all at once). Everything else is drawn in episodes/ubaci.js. */
(function () {
  const Z = window.Z, c = Z.T.cues, $ = (s) => document.querySelector(s), IR = { immediateRender: false };
  const els = [0, 1, 2].map((i) => document.getElementById("eq" + i)), tl = gsap.timeline({ paused: true }); tl.to({}, { duration: Z.T.total }, 0);
  const E = Z.endCta; E.lines.forEach((l, i) => { els[i].textContent = l; }); $("#eq5").textContent = E.chip; $("#eq6").textContent = E.url;
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
  tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", ...IR }, c.cta);
  window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl;
})();
