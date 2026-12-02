/* The DOM layer of the film on ONE paused GSAP timeline ("main"): the hook type, the DM bubbles, the Chairo
   notifications and the brand close. The 3D toon world is lib/toon.js (Three.js, seeked by HyperFrames' hf-seek);
   it also places the anchors (#a-dm, #a-push1, #a-push2) on the projected props and clips the per-state layers
   to their side of the panel wipe. Every time comes from timing.js (config.cues). Seek-safe: no clocks, no random. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const TOTAL = T.total;
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  const fromTo = (t, a, b, at) => tl.fromTo(t, a, Object.assign({ immediateRender: false }, b), at);

  /* ================= 1. hook: the spoken words slam in, word by word, next to her face ================= */
  {
    // [word, left, top, size, rotation, gold]
    const P = [
      [Z.hook.words[0], 70, 880, 150, -4, false],
      [Z.hook.words[1], 430, 1030, 150, 3, false],
      [Z.hook.words[2], 60, 1185, 146, -2, false],
      [Z.hook.words[3], 330, 1335, 196, -3, true],
    ];
    $("#hook").innerHTML = P.map(([w, x, y, s, r, g], i) => `<div class="hw${g ? " gold" : ""}" id="hw${i}" data-layout-allow-occlusion style="left:${x}px;top:${y}px;font-size:${s}px;rotate:${r}deg">${w}</div>`).join("");
    P.forEach((_, i) => {
      const t = c.hookWords[i];
      if (i === 0) { tl.set("#hw0", { opacity: 1, scale: 1 }, 0); return; }   // frame 0 already carries the first word
      fromTo(`#hw${i}`, { opacity: 0, scale: 1.9 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2.2)" }, t);
    });
    // the type leaves as the camera starts moving to the shop (a fast dissolve, never a one-frame pop)
    tl.to("#hook .hw", { opacity: 0, y: -30, duration: 0.35, ease: "power2.in", stagger: 0.03 }, c.toShop);
  }

  /* ================= 2. BEFORE: two DM bubbles + buzz marks around Kenan's phone ================= */
  {
    const a = $("#a-dm");
    a.innerHTML = Z.dms.map((txt, i) => `<div class="dm" id="dm${i}" style="left:${i ? -250 : -150}px;top:${i ? -260 : -410}px">${txt}</div>`).join("")
      + [0, 1].map((k) => `<svg class="buzz" id="bz${k}" viewBox="0 0 26 80" style="left:${k ? 150 : -176}px;top:-40px"><path d="M13 6 L13 74" stroke="#141414" stroke-width="9" stroke-linecap="round"/></svg>`).join("");
    [c.dm1, c.dm2].forEach((t, i) => fromTo(`#dm${i}`, { opacity: 0, scale: 0.5, rotate: i ? 3 : -3 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.28, ease: "back.out(1.9)" }, t));
    // the buzz: two marks shiver either side of the phone, then dissolve
    [0, 1].forEach((k) => {
      fromTo(`#bz${k}`, { opacity: 0 }, { opacity: 1, duration: 0.08 }, c.buzz);
      fromTo(`#bz${k}`, { x: 0 }, { x: k ? 8 : -8, duration: 0.05, yoyo: true, repeat: 7, ease: "sine.inOut" }, c.buzz);
      tl.to(`#bz${k}`, { opacity: 0, duration: 0.25, ease: "power1.out" }, c.buzz + 0.45);
    });
  }

  /* ================= notifications (the real Chairo copy, the app's dark card) ================= */
  const chair = (s) => window.ChairoCTA.chairSvg(s, "#141414", 52);
  function push(host, id, P, at) {
    $(host).innerHTML = `<div class="push" id="${id}" style="left:-410px;top:46px">
      <div class="top"><span class="ic">${chair(40)}</span><span class="app">Chairo</span><span class="when">${P.when}</span></div>
      <div class="tt">${P.title}</div><div class="bd">${P.body}</div><div class="wave"><i id="${id}-w"></i></div><div class="tail"></div></div>`;
    fromTo(`#${id}`, { opacity: 0, scale: 0.55, y: -50, rotate: -3 }, { opacity: 1, scale: 1, y: 0, rotate: 0, duration: 0.42, ease: "back.out(1.7)" }, at);
    // the white pass over the key text, once it has settled
    fromTo(`#${id}-w`, { opacity: 1, x: -120 }, { x: 900, duration: 0.6, ease: "power2.inOut" }, at + 0.5);
    tl.set(`#${id}-w`, { opacity: 0 }, at + 1.12);
  }
  push("#a-push1", "push1", Z.push1, c.push1);
  push("#a-push2", "push2", Z.push2, c.push2);

  /* ================= brand close: ink comes down, the chair draws itself stroke by stroke, Chairo, chairo.app ================= */
  {
    $("#brand-wrap").innerHTML = window.ChairoCTA.chairSvg(330, "#F2EFE6", 45, "brand-logo").replace("<svg ", '<svg class="logo" ')
      + `<div class="word" id="b-word">${Z.brandClose.word}</div><div class="url" id="b-url">${Z.brandClose.url}</div>`;
    fromTo("#brand", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.brand);
    fromTo("#brand .g", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.inOut" }, c.brand);
    // (lib/cta.js brand close, same draw): each stroke stays invisible until it is long enough (no round-cap dot)
    const drawD = 1.0, stag = 0.07, strokes = [...document.querySelectorAll("#brand-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens), span = drawD - stag * (strokes.length - 1);
    const ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = c.endLogo + i * stag;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "power1.out" }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    fromTo("#brand-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: drawD + 0.35, ease: "expo.out" }, c.endLogo);
    fromTo("#b-word", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, c.endWord);
    fromTo("#b-url", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, c.endUrl);
    fromTo("#brand-wrap", { scale: 1 }, { scale: 1.035, duration: TOTAL - c.endLogo, ease: "sine.inOut" }, c.endLogo);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
