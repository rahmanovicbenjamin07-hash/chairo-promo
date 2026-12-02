/* The DOM layer on ONE paused root timeline ("main"): the hook type, the DM bubbles, the two Chairo notification
   cards and the brand close. The 3D world (lib/world.js) draws under it from the same film time (hf-seek).
   Every time comes from timing.js (config.cues). Screen positions of the cards/bubbles are layout, set below (LAY)
   to sit next to the phones as world.js frames them. Seek-safe: no clocks, no randomness. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: T.total }, 0);
  const fromTo = (t, a, b, at) => tl.fromTo(t, a, Object.assign({ immediateRender: false }, b), at);

  const LAY = {
    dms: [[110, 860, -3], [190, 990, 2]],    // left, top, rotation (deg): above Kenan's phone
    card1: 250,                              // top (px): above the station phone
    card2: 250,                              // top (px): above Mirza's head
  };

  /* ---------- 1. hook: the spoken words slam in as they are spoken, then hold still ---------- */
  {
    const hot = new Set(["više."]);
    let k = 0;
    $("#hook-type").innerHTML = Z.hook.lines.map((ln) => `<span class="ln">${ln.map((w) => `<span class="w${hot.has(w) ? " hot" : ""}" id="hw${k++}">${w}</span>`).join(" ")}</span>`).join("");
    for (let i = 0; i < k; i++) {
      const t = c.hookWords[i];
      if (i === 0) { gsap.set("#hw0", { opacity: 1, scale: 1 }); continue; }
      fromTo(`#hw${i}`, { opacity: 0, scale: 1.45 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power3.out" }, t);
    }
    // leaves with the dissolve (never moves while being read)
    fromTo("#hook", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "power1.in" }, c.x1);
  }

  /* ---------- 2. BEFORE: two DMs pop over his phone, gone as he puts it down ---------- */
  {
    $("#dms").innerHTML = Z.dms.map((txt, i) => `<div class="dm" id="dm${i}" style="left:${LAY.dms[i][0]}px;top:${LAY.dms[i][1]}px;rotate:${LAY.dms[i][2]}deg">${txt}</div>`).join("");
    c.dms.forEach((t, i) => fromTo(`#dm${i}`, { opacity: 0, scale: 0.6, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "back.out(1.7)" }, t));
    Z.dms.forEach((_, i) => fromTo(`#dm${i}`, { opacity: 1, y: 0 }, { opacity: 0, y: -24, duration: 0.3, ease: "power1.in" }, c.flip));
  }

  /* ---------- the Chairo notification cards (rise out of the phone, white line sweeps the title) ---------- */
  const icon = window.ChairoCTA.chairSvg(70, "#141414", 52);
  function card(id, top, P, tIn, tOut) {
    const el = document.createElement("div");
    el.className = "card"; el.id = id; el.style.top = top + "px";
    el.innerHTML = `<div class="ic">${icon}</div><div class="tx"><div class="ap">Chairo</div><div class="t">${P.title}</div><div class="b">${P.body}</div></div><span class="sw"></span>`;
    $("#cards").append(el);
    gsap.set(el, { transformOrigin: "50% 100%" });
    fromTo(el, { opacity: 0, y: 140, scale: 0.55 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, tIn);
    fromTo(`#${id} .sw`, { opacity: 1, x: -160 }, { x: 980, duration: 0.55, ease: "power2.inOut" }, tIn + 0.5);
    tl.set(`#${id} .sw`, { opacity: 0 }, tIn + 1.06);
    if (tOut != null) tl.to(el, { opacity: 0, duration: 0.35, ease: "power1.in" }, tOut);
  }
  card("card1", LAY.card1, Z.push1, c.push1, c.x2);
  card("card2", LAY.card2, Z.push2, c.push2, null);
  tl.set("#card2", { opacity: 0 }, c.brand + 0.4);   // under the dark ground by then

  /* ---------- brand close: dark, the chair draws stroke by stroke, "Chairo", chairo.app ---------- */
  {
    $("#logo-host").innerHTML = window.ChairoCTA.chairSvg(300, "#F2EFE6", 45, "b-logo");
    $("#b-url").textContent = Z.url;
    fromTo("#brand", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, c.brand);
    const strokes = [...document.querySelectorAll("#b-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens), drawD = 1.0, stag = 0.07;
    const span = drawD - stag * (strokes.length - 1), ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      // a zero-length dash with round caps shows as a dot: each stroke stays invisible until it is >= 60 units long
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = c.endLogo + i * stag;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "power1.out" }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    fromTo("#b-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: drawD + 0.35, ease: "expo.out" }, c.endLogo);
    fromTo("#b-word", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, c.endWord);
    fromTo("#b-url", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, c.endUrl);
    fromTo("#brand-wrap", { scale: 1 }, { scale: 1.035, duration: c.filmEnd - c.endLogo, ease: "sine.inOut" }, c.endLogo);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
