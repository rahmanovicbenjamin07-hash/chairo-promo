/* lib/film.js — "Zatvoreno": the DOM layer on ONE paused GSAP timeline ("main"):
   the hook type „FRIZER. / KRIJEM SE / U VLASTITOJ / RADNJI." (= Kenan's whispered v01, each word slams in on its spoken word),
   then the shared CTA + brand close (lib/cta.js comment mode with the ask line) over the continuing scene (dark glass + blur).
   The 3D picture is lib/world.js. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: T.total }, 0);

  // the spoken start of each word of a line (the first letter of each word in the voice's letter times)
  const wordTimes = (id) => { const L = T.lines[id], out = []; let prev = " ";
    for (let k = 0; k < L.text.length; k++) { const ch = L.text[k]; if (/\S/.test(ch) && /\s/.test(prev)) out.push(L.times[k]); prev = ch; } return out; };
  const H = Z.hook, el = document.createElement("div"); el.className = "blk";
  el.innerHTML = H.lines.map((ln, i) => `<span class="ln${i ? "" : " big"}">${ln.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ")}</span>`).join("");
  $("#hook").appendChild(el);
  const words = [...el.querySelectorAll(".w")], at = wordTimes(H.id);
  tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, 0);
  // frame 0 is the thumbnail: FRIZER. is already up; every other word slams in with its voice
  gsap.set(words[0], { opacity: 1, scale: 1 });
  words.slice(1).forEach((w, k) => tl.fromTo(w, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power3.out", immediateRender: false }, (at[k + 1] ?? at[at.length - 1]) - 0.03));
  tl.to(el, { opacity: 0, y: -40, duration: 0.18, ease: "power2.in" }, c.sBeam - 0.2);

  ChairoCTA.mount($("#root"), Z.cta);
  // the glass: the dark comes over the still-playing scene, then goes deep for the logo
  const gr = $("#cc-ground");
  if (gr) { gr.style.background = "rgba(11,11,11,0.55)"; gr.style.backdropFilter = gr.style.webkitBackdropFilter = "blur(14px) saturate(.85)";
    tl.fromTo(gr, { backgroundColor: "rgba(11,11,11,0.55)" }, { backgroundColor: "rgba(11,11,11,1)", duration: 0.35, ease: "power1.inOut", immediateRender: false }, c.brand - 0.2); }
  ChairoCTA.animate(tl, c, Z.cta);

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
