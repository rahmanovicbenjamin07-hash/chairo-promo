/* The whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues), so a new
   voice take re-times the picture by itself. Replace the example scenes; keep the helpers, subtitles and end card.

   Seek-safe rules (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout,
   nothing that depends on the previous frame. Use hash(n) for "random" and tl.* for everything that moves. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const TOTAL = T.total;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  // a scene is visible from a to b (hard cut in, hard cut out)
  function win(sel, a, b) { tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a); tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, b); }
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function pop(sel, t, d, from) { tl.fromTo(sel, { opacity: 0, scale: from ?? 0.6 }, { opacity: 1, scale: 1, duration: d || 0.4, ease: "back.out(1.8)", immediateRender: false }, t); }
  // a slow push-in for the life of a scene (one continuous move, never stepped)
  function push(sel, a, b, to) { tl.fromTo(sel, { scale: 1 }, { scale: to || 1.06, duration: b - a, ease: "sine.inOut", immediateRender: false }, a); }

  /* ---------------- scenes: when each one is on screen ---------------- */
  win("#s-hook", 0, c.phoneIn);
  win("#s-phone", c.phoneIn, Z.endSeconds > 0 ? c.endIn : TOTAL + 1);
  if (Z.endSeconds > 0) win("#s-end", c.endIn, TOTAL + 1);

  /* ================= 1. hook ================= */
  {
    const H = Z.hook;
    // each word lands as it is spoken
    const words = H.lines.join(" ").split(" ");
    $("#hook-type").innerHTML = words.map((w, i) => `<span class="w" id="hw${i}">${w}</span>${i === H.lines[0].split(" ").length - 1 ? "<br>" : ""}`).join("");
    words.forEach((_, i) => (i ? fadeIn(`#hw${i}`, c.hookWords[Math.min(i, c.hookWords.length - 1)], 0.35, 30) : tl.set(`#hw0`, { opacity: 1 }, 0)));
    // messages pile up around the words, one per ping cue
    const spots = [[140, 330, -3], [470, 455, 3], [170, 580, -2]];
    $("#hook-msgs").innerHTML = H.chats.map((txt, i) => `<div class="msg" id="hm${i}" style="left:${spots[i][0]}px;top:${spots[i][1]}px;rotate:${spots[i][2]}deg">${txt}</div>`).join("");
    c.pings.forEach((t, i) => pop(`#hm${i}`, t, 0.35, 0.7));
    push("#hook-cam", 0, c.phoneIn, 1.07);
  }

  /* ================= 2. + 3. phone: the header first, then the one selling point ================= */
  {
    const A = Z.app;
    const ph = IPhone.create($("#hA"), { id: "pa", time: "16:44", battery: 64 });
    ph.home.style.display = "none";
    ph.content.innerHTML = `<div class="ap">
      <div class="hd"><div class="k">${A.sub}</div><div class="t">${A.title}</div></div>
      <div class="list">
        ${A.rows.map(([tm, nm, sv]) => `<div class="row"><span class="tm">${tm}</span><div><div class="nm">${nm}</div><div class="sv">${sv}</div></div></div>`).join("")}
        <div class="row new" id="newrow"><span class="tm">${A.newRow[0]}</span><div><div class="nm">${A.newRow[1]}</div><div class="sv">${A.newRow[2]}</div></div><span class="wave" id="wave"></span></div>
      </div><div class="home"></div></div>`;
    const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);
    gsap.set(touch, { xPercent: -50, yPercent: -50 });

    // the phone rises in, big; scale/move ph.root with GSAP only (never a CSS transform)
    tl.fromTo(ph.root, { y: 900, scale: 1.5, rotate: -4 }, { y: 60, scale: 1.75, rotate: 0, duration: 0.8, ease: "expo.out", immediateRender: false }, c.phoneIn);
    tl.to(ph.root, { scale: 1.85, duration: c.wave - c.phoneIn, ease: "sine.inOut" }, c.phoneIn + 0.8);
    // the tap (a soft finger dot) → the new booking slides into the schedule
    tl.set(touch, { x: 195, y: 560 }, c.tap - 0.1);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.08, ease: "power2.out", immediateRender: false }, c.tap - 0.1);
    tl.to(touch, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1 }, c.tap);
    tl.to(touch, { opacity: 0, duration: 0.08 }, c.tap + 0.04); // the screen answers at once (README §5)
    tl.fromTo("#newrow", { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.5, ease: "back.out(1.6)", immediateRender: false }, c.rowIn);
    // the white stripe passes over the key text
    tl.fromTo("#wave", { opacity: 1, x: -90 }, { x: 400, duration: 0.7, ease: "power2.inOut", immediateRender: false }, c.wave);
    tl.set("#wave", { opacity: 0 }, c.wave + 0.72);
  }

  /* ================= end card ================= */
  if (Z.endSeconds > 0) {
    const E = Z.endCard;
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    const strokes = [...document.querySelectorAll("#e-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const t0 = c.endLogo, span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    strokes.forEach((p, i) => {
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.set(p, { opacity: 1 }, t0 + i * E.drawStagger);
      tl.to(p, { strokeDashoffset: 0, duration: span * (0.55 + 0.45 * lens[i] / maxLen), ease: "power3.inOut" }, t0 + i * E.drawStagger);
    });
    tl.fromTo("#e-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
    fadeIn("#e-word", t0 + 0.7, 0.5, 28);
    fadeIn("#e-l0", c.endLines - 0.05, 0.45, 28);
    fadeIn("#e-l1", c.endLine2, 0.45, 28);
    fadeIn("#e-url", c.endUrl, 0.5, 20);
  }

  /* ================= subtitles (from timing.js; lines with noCap have none) ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a, b, text], i) => {
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
