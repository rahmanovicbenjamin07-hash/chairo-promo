/* lib/film.js — the DOM layer on ONE paused GSAP timeline ("main"): the hook caption (frame 0 at full opacity, never moves,
   dissolves while the orbit is still gentle) and the brand close (lib/cta.js mode "brand": dark ground → the chair draws
   itself → "Chairo" → chairo.app). The 3D picture is lib/world.js (same film time via hf-seek).
   Every time comes from timing.js (config.js cues). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: T.total }, 0);

  $("#hook").innerHTML = Z.caption.map((l) => `<div class="ln">${l}</div>`).join("");
  gsap.set("#hook", { opacity: 1 });
  tl.fromTo("#hook", { opacity: 1 }, { opacity: 0, duration: c.capOutEnd - c.capOut, ease: "sine.inOut", immediateRender: false }, c.capOut);

  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
