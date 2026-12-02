/* lib/film.js — the DOM layer on ONE paused GSAP timeline ("main"): the big type (spoken words only, each block on a soft dark
   backing so it reads over her hair or the busy shop) and the shared CTA (lib/cta.js, no brand close).
   v4: no DOM phone any more. The phone screens are captured from the real DOM (lib/phones.js → tools/capture-screens.mjs) and
   shown on the rounded 3D iPhones by lib/world.js, which renders itself from the same film time (hf-seek).
   Every time comes from timing.js (config.js cues). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: T.total }, 0);
  const fromTo = (t, a, b, at) => tl.fromTo(t, a, Object.assign({ immediateRender: false }, b), at);

  /* ---- big type: the exact spoken words, slamming in one by one with the voice; still while read ---- */
  function slam(sel, lines, times, outAt, gold, first) {
    let n = 0; const id = sel.slice(1);
    $(sel).innerHTML = `<span class="bk" id="${id}bk"></span>` + lines.map((ln) => `<span class="ln">${ln.map((w) => `<span class="w${gold && gold.test(w) ? " gold" : ""}" id="${id}${n++}">${w}</span>`).join("")}</span>`).join("");
    if (first) gsap.set(`#${id}bk`, { opacity: 1 });
    else fromTo(`#${id}bk`, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out" }, times[0] - 0.04);
    for (let i = 0; i < n; i++) {
      if (i === 0 && first) { gsap.set(`#${id}0`, { opacity: 1 }); continue; }
      fromTo(`#${id}${i}`, { opacity: 0, scale: 1.45 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power3.out" }, times[i]);
    }
    tl.to(sel, { opacity: 0, duration: 0.25, ease: "power1.in" }, outAt - 0.15);
  }
  slam("#hook", Z.hook.lines, c.hookWords, c.hookOut, /^VIŠE/, true);   // frame 0: NAJBOLJI is up (the thumbnail)
  slam("#t3", Z.t3, c.t3Words, c.t3Out, /^CIJENE/);
  /* v5: the owner's clip — the type plays with its hits (c.hits, measured). The words are up and still before hit 1 (read
     first); then each hit punches: the whole block, DIGNI, IM, CIJENE., a shake, and the last hit (the "+5 KM" lands on the
     board, the bench walks out) the biggest punch. Every punch settles in ≤ 0.24 s, so the block is still between hits. */
  {
    const H = c.hits, punch = (sel, at, s0, d = 0.22) => fromTo(sel, { scale: s0 }, { scale: 1, duration: d, ease: "power3.out" }, at);
    const shake = (sel, at) => tl.to(sel, { keyframes: [{ x: -14, duration: 0.04 }, { x: 12, duration: 0.04 }, { x: -7, duration: 0.04 }, { x: 3, duration: 0.04 }, { x: 0, duration: 0.05 }], ease: "none" }, at);
    gsap.set("#t3", { transformOrigin: "50% 50%" });
    ["#t30", "#t31", "#t32"].forEach((s) => gsap.set(s, { transformOrigin: "50% 60%" }));
    punch("#t3", H[0], 1.16);
    punch("#t30", H[1], 1.2);
    punch("#t31", H[2], 1.2);
    punch("#t32", H[3], 1.2);
    shake("#t3", H[4]);
    punch("#t3", H[5], 1.22, 0.24);
  }
  slam("#t5", Z.t5, c.t5Words, c.t5Out, /^APLIKACIJA/);

  /* ---- the CTA (lib/cta.js, comment mode, no brand close; v7: no urgency line) ---- */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);
  /* v7: the owner's full track plays under the CTA (config.js clipCta): the comment stream and the big FRIZER pulse subtly on
     its strong onsets, measured in the track (a 2–3.5 % punch that settles in 0.22 s; nothing moves between hits) */
  if (Array.isArray(c.ctaHits)) {
    gsap.set("#cc-stream", { transformOrigin: "540px 960px" }); gsap.set("#cc-bigw", { transformOrigin: "540px 840px" });
    c.ctaHits.forEach((h) => {
      if (h > c.ctaPost + 0.35) fromTo("#cc-stream", { scale: 1.022 }, { scale: 1, duration: 0.22, ease: "power2.out" }, h);
      if (h > c.ctaFinal + 0.7) fromTo("#cc-bigw", { scale: 1.035 }, { scale: 1, duration: 0.22, ease: "power2.out" }, h);
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
