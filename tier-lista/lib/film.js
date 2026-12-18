/* lib/film.js: the DOM layer over the drawn world: only the glass outro (owner round 5: "Imaš li ti svoju listu klijenata?" / "Napiši FRIZER u komentar" / "i dobiješ aplikaciju besplatno"). Everything else is drawn in episodes/tier-picture.js. */
(function () {
  const Z = window.Z, c = Z.T.cues, $ = (s) => document.querySelector(s), IR = { immediateRender: false };
  const els = [0, 1, 2].map((i) => document.getElementById("eq" + i)), tl = gsap.timeline({ paused: true }); tl.to({}, { duration: Z.T.total }, 0);
  const E = Z.endCta; E.lines.forEach((l, i) => { els[i].textContent = l; }); $("#eq5").textContent = E.sub; $("#eqq0").innerHTML = E.q.replace(/\?$/, "<span style=\"margin-left:-0.1em\">?</span>");   // the "?" sits wide in Plus Jakarta Sans
  /* owner round 5: the glass as Kenan starts; then three pops, each as he starts saying it (the question, "Napiši FRIZER u komentar", the sub line);
     each pop is 0.22 s and then the line stands still */
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.backC);
  tl.set("#endq", { opacity: 1 }, c.backC);
  const pop = (sel, at, y) => { tl.set(sel, { opacity: 0 }, 0); tl.fromTo(sel, { opacity: 0, y }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", ...IR }, at); };
  pop("#eqq0", c.cta, 16); pop("#eqb", c.big, 24); pop("#eq5", c.sub, 16);
  window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl;
})();
