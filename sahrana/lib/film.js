/* lib/film.js — sahrana: the DOM layer on ONE paused GSAP timeline ("main"): the hook type „FRIZER. / DANAS / SAHRANJUJEMO /
   KLIJENTA." (word for word with Kenan's voice, each word slamming in on its spoken word, times from timing.js), the story
   subtitles (solid box just below the centre), then the shared comment CTA + brand close (lib/cta.js, ask line on) over the
   continuing scene: dark glass + blur, then the deep ground for the logo. The 3D picture is lib/world.js. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: T.total }, 0);

  const wordTimes = (id) => { const L = T.lines[id], out = []; let prev = " ";
    for (let k = 0; k < L.text.length; k++) { const ch = L.text[k]; if (/\S/.test(ch) && /\s/.test(prev)) out.push(L.times[k]); prev = ch; } return out; };
  Z.hook.lines.forEach(([id, ...lines], b) => {
    const el = document.createElement("div"); el.className = "blk"; el.id = `hk${b}`;
    el.innerHTML = lines.map((ln, i) => `<span class="ln${i ? "" : " big"}">${ln.split(" ").map((w) => `<span class="w">${w}</span>`).join("")}</span>`).join("");
    $("#hook").appendChild(el);
    const words = [...el.querySelectorAll(".w")], at = wordTimes(id);
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, Math.max(0, c.type1 - 0.02));
    words.forEach((w, k) => tl.fromTo(w, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power3.out", immediateRender: false }, Math.max(0, (at[k] ?? at[at.length - 1]) - 0.03)));
    tl.to(el, { opacity: 0, duration: 0.12, ease: "power1.in" }, c.typeOut - 0.12);
  });

  T.caps.forEach(([a, b, text], i) => {
    const w = document.createElement("div"); w.className = "capw"; w.id = `cap${i}`;
    w.innerHTML = `<div class="cap">${text}</div>`; $("#caps").appendChild(w);
    tl.fromTo(w, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out", immediateRender: false }, a);
    tl.to(w, { opacity: 0, duration: 0.14, ease: "power1.in" }, Math.min(Math.max(a + 0.2, b - 0.06), (a < c.across ? c.across : c.cta) - 0.14));
  });

  ChairoCTA.mount($("#root"), Z.cta);
  // the glass: the dark comes over the still-playing scene (memory: CTA over the continuing scene), then goes deep for the logo
  const gr = $("#cc-ground");
  if (gr) { gr.style.background = "rgba(11,11,11,0.55)"; gr.style.backdropFilter = gr.style.webkitBackdropFilter = "blur(14px) saturate(.85)";
    tl.fromTo(gr, { backgroundColor: "rgba(11,11,11,0.55)" }, { backgroundColor: "rgba(11,11,11,1)", duration: 0.35, ease: "power1.inOut", immediateRender: false }, c.brand - 0.2); }
  ChairoCTA.animate(tl, c, Z.cta);

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
