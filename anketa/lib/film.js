/* lib/film.js: the DOM layer over the drawn world: only the glass outro. Everything else is drawn in episodes/anketa.js. */
(function () {
  const Z = window.Z, c = Z.T.cues, $ = (s) => document.querySelector(s), IR = { immediateRender: false };
  const els = [0, 1, 2].map((i) => document.getElementById("eq" + i)), tl = gsap.timeline({ paused: true }); tl.to({}, { duration: Z.T.total }, 0);
  const E = Z.endCta; $("#endk").innerHTML = E.q.join("<br>"); E.lines.forEach((l, i) => { els[i].textContent = l; }); $("#eq5").textContent = E.sub;
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
  /* v5: the question comes in with the glass (her first word), the instruction as she says it; both stay */
  tl.fromTo("#endk", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.04);
  tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", ...IR }, c.ask);
  tl.set("#eq5", { opacity: 0 }, 0); tl.fromTo("#eq5", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", ...IR }, c.free);   // v6: as she says "i šaljemo"
  window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl;
})();
