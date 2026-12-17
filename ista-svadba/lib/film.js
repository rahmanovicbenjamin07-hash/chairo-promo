/* lib/film.js: the DOM layer over the drawn world: only the glass outro (dolazim-27 v5 default). Everything else is drawn in episodes/vjeran.js. */
(function () {
  const Z = window.Z, c = Z.T.cues, $ = (s) => document.querySelector(s), IR = { immediateRender: false };
  const els = [0, 1, 2].map((i) => document.getElementById("eq" + i)), tl = gsap.timeline({ paused: true }); tl.to({}, { duration: Z.T.total }, 0);
  const E = Z.endCta; E.lines.forEach((l, i) => { els[i].innerHTML = l.replace(/(\S)\.$/, '<span style="letter-spacing:-0.1em">$1</span>.'); }); $("#eq5").textContent = E.barber;
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
  tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.1);
  /* the VHS rewind (oslobodio-se): bars + ◀◀ REW between c.rew and c.rewE */
  (window.__frameHooks = window.__frameHooks || []).push((t) => { const on = t >= c.rew && t < c.rewE, v = $("#vhs"); v.style.visibility = on ? "visible" : "hidden"; v.style.opacity = on ? "1" : "0"; if (on) $("#vhsBars").style.transform = `translateY(${(((t - c.rew) * 2400) % 380 - 380).toFixed(1)}px)`; });
  window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl;
})();
