/* lib/film.js — "Klupa": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   Frame 0: Kenan mid-cut, five walk-ins on the bench, each sure he is next → "JA!" → THE BREAK: a fully dressed boxing
   arena (ring bell ×3, gloves go on, the announcer + lower-third SENAD vs ADNAN: KO JE BIO PRIJE?, nose to nose, crowd,
   flashes, spotlight) → whip back → the paper list (lost, the fight again) → "ti si poslije njega" (he walks out, one
   star) → the full bench scares off passers-by (−15 KM) → THE TURN: Senad books his own free time in Kenan's real
   booking flow on his sofa → Senad at 17:00, Adnan at 17:30 (fist bump), nobody waits → the empty bench is carried out.
   Glass quick CTA. Every time is a cue from config.js (c.<name>). Seek-safe: no random, no timers.
   Helpers from preko-puta/lib/film.js. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const FR = 1 / 30;

  /* ---------- small helpers (preko-puta) ---------- */
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function flip(target, prop, from, to, t) { tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, immediateRender: false }, t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function driver(keys) {
    const ks = keys.map(([t, v, e]) => [t, v, e ? gsap.parseEase(e) : (p) => p]);
    return (t) => {
      if (t <= ks[0][0]) return ks[0][1];
      for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const p = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](p)); }
      return ks[ks.length - 1][1];
    };
  }
  const eyesIn = (root, dx, dy, t, d) => tl.to(root.querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out" }, t);
  const eyes = (id, dx, dy, t, d) => eyesIn(document.getElementById(id), dx, dy, t, d);
  const head = (id, rot, t, d) => tl.to(q(id, "head"), { rotation: rot, svgOrigin: "80 170", duration: d ?? 0.2, ease: "power2.out" }, t);
  const arm = (id, side, rot, t, d, ease) => tl.to(q(id, side === "L" ? "armL" : "armR"), { rotation: rot, svgOrigin: side === "L" ? "28 198" : "132 198", duration: d ?? 0.18, ease: ease || "power2.out" }, t);
  const hop = (id, t, h, base) => { const y0 = base ?? K.TOP; tl.fromTo(`#${id}`, { y: y0 }, { y: y0 - (h || 30), duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t); };
  const up = (id, side, t, on) => {
    const g = q(id, "armUp" + side);
    tl.set(q(id, "arm" + side), { opacity: on ? 0 : 1 }, t);
    if (on) { tl.set(g, { opacity: 1 }, t); tl.fromTo(g, { y: 60 }, { y: 0, duration: 0.16, ease: "back.out(1.8)", ...IR }, t); }
    else tl.set(g, { opacity: 0 }, t);
  };
  const FACEG = ["eyesO", "eyesH", "eyesB", "browN", "browA", "browS", "mS", "mG", "mF", "mD", "mO"];
  const face = (id, groups, t) => FACEG.forEach((g) => tl.set(q(id, g), { opacity: groups.includes(g) ? 1 : 0 }, t));
  const SHOUT = ["eyesO", "browA", "mG"];
  function say(id, x, bottom, text, t, tOut, size, cls) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 400}px;top:${bottom}px;width:800px;height:0;z-index:44"><div class="sb ${cls || ""}" style="left:50%;bottom:16px;transform:translateX(-50%);font-size:${size || 72}px;padding:12px 30px 16px;border-radius:34px">${text}</div></div>`);
    gsap.set(`#${id}`, { autoAlpha: 0 });
    tl.fromTo(`#${id}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, t);
    if (tOut != null) tl.to(`#${id}`, { autoAlpha: 0, duration: 0.12 }, tOut);
  }
  function popIn(id, t) {
    K.show(id, t, true);
    tl.fromTo(`#${id}`, { scale: 0.3, transformOrigin: "80px 432px" }, { scale: 1, duration: 0.26, ease: "back.out(2.2)", ...IR }, t);
  }
  const HM = (h, m) => h * 60 + m;
  const handsOf = (pre) => (T) => [[`#${pre}Min`, T * 6], [`#${pre}Hour`, T * 0.5]];
  function clockSet(pre, T, t) { handsOf(pre)(T).forEach(([h, r]) => (t == null ? gsap.set(h, { rotation: r, svgOrigin: "0 0" }) : tl.set(h, { rotation: r, svgOrigin: "0 0" }, t))); }
  function clock(pre, T0, T1, t, d, ease) { const H = handsOf(pre); H(T0).forEach(([h, r], i) => tl.fromTo(h, { rotation: r }, { rotation: H(T1)[i][1], svgOrigin: "0 0", duration: d, ease: ease || "power1.inOut", ...IR }, t)); }
  function seat(id, cape, t) {
    K.posX(id, K.CHAIRX, t);
    tl.set(`#${id}`, { zIndex: 16, scale: 1, y: K.TOP }, t);
    K.sit(id, t, 0.01, "chair");
    K.show(id, t, true);
    tl.set(`#${cape}`, { autoAlpha: 1, y: K.TOP + 6 }, t);
  }
  // a small idle fidget for a seated person (head sway + a foot tap), so the bench is never frozen
  function fidget(id, a, b, k) {
    K.sway(id, a + k * 0.11, b, 2.5 + (k % 2));
    const st = 0.2, n = Math.max(2, Math.floor((b - a - k * 0.07) / (st * 2)) * 2);
    tl.fromTo(q(id, k % 2 ? "legR" : "legL"), { rotation: 0, svgOrigin: k % 2 ? "97 300" : "63 300" }, { rotation: k % 2 ? -7 : 7, svgOrigin: k % 2 ? "97 300" : "63 300", duration: st, yoyo: true, repeat: n - 1, ease: "sine.inOut", ...IR }, a + k * 0.07);
  }

  /* ---------- camera places ---------- */
  const S = {
    H0: { s: 1.0, wx: 590, wy: 1000 },        // frame 0: the bench (left) + Kenan cutting Mirza (right)
    HB: { s: 1.1, wx: 500, wy: 990 },       // the push to the bench (v01 "pet")
    HJ: { s: 1.16, wx: 470, wy: 985 },        // "JA!": the five hands up
    P3: { s: 1.22, wx: 330, wy: 790 },       // v03: the paper list over the price board (the heads under it)
    E4: { s: 1.0, wx: 640, wy: 960 },        // v04: Edin + Kenan pointing
    E4b: { s: 1.05, wx: 660, wy: 950 },      // its slow push end
    W5: { s: 0.55, wx: 1000, wy: 840 },      // v05: the street: the shop + the passers-by on the right
    H2b: { s: 1.05, wx: -890, wy: 1146 },    // v06: home over the phone, slow push end
    S7: { s: 0.85, wx: 960, wy: 950 },       // v07: the chair + the way in from the right
    N7: { s: 0.85, wx: 470, wy: 960 },       // v07 "Niko ne čeka": the empty bench
    N7b: { s: 0.9, wx: 470, wy: 960 },
    C8: { s: 0.62, wx: 520, wy: 900 },       // v08: the whole shop, the bench going out left
    C8b: { s: 0.66, wx: 600, wy: 900 },
  };
  const off = (sh, dx) => ({ ...sh, wx: sh.wx + dx });

  /* ---------- setup ---------- */
  gsap.set(["#couch", "#bar"], { autoAlpha: 0 });
  gsap.set("#plist", { autoAlpha: 0 });
  gsap.set(".pln[id]", { clipPath: "inset(0 100% 0 0)" });
  $("#prices").setAttribute("data-layout-allow-overlap", ""); $("#prices").setAttribute("data-layout-ignore", "");
  $("#clock").setAttribute("data-layout-allow-overlap", "");
  [["capeS", "#DCE9F7", "#CBDDF0"], ["capeA", "#E1F3E3", "#CFE8D2"]].forEach(([id, a, b]) => {
    document.querySelectorAll("#" + id + " path").forEach((p, i) => p.setAttribute("fill", i === 0 ? a : b));
  });
  clockSet("h", HM(16, 10));
  K.marquee();
  const BENCH = ["sage", "senad", "adnan", "red", "edin"]; // in seat order (x = Z.benchX)
  const BX = Z.benchX;
  // seated on frame 0 (a set, not a tween: a tween at t = 0 would show one standing frame)
  const sitNow = (id, k) => { const s = K.SIT[k || "couch"]; gsap.set(q(id, "upper"), { y: s.up }); gsap.set(q(id, "legs"), { scaleY: s.legs, svgOrigin: "80 432" }); };
  BENCH.forEach((id) => { sitNow(id); K.mood(id, "bored", 0); });
  sitNow("p3"); K.mood("p3", "bored", 0);
  gsap.set("#mirza", { x: K.CHAIRX - 80, zIndex: 16 }); sitNow("mirza", "chair"); gsap.set("#capeM", { autoAlpha: 1, y: K.TOP + 6 });
  K.mood("mirza", "smile", 0);
  sitNow("senadH");
  K.phonePose("senadH", 0, true);
  K.mood("senadH", "smile", 0);
  K.mood("kenan", "smile", 0);
  // frame 0 = S.H0: the kit's current shot is K.SH.wide0 (the same object), so it becomes H0 in place
  Object.assign(K.SH.wide0, S.H0);
  gsap.set("#zoom", { scale: S.H0.s }); gsap.set("#world", { x: -S.H0.wx, y: -S.H0.wy });

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Frizeru, pet ljudi na klupi, i svaki misli da je on sljedeći." — frame 0: Kenan mid-cut, the bench full and
  // fidgeting; push to the bench; on "svaki" each leans toward the chair, one by one; on "sljedeći" they all sit up
  K.cutting(0, c.ja);
  eyes("kenan", 6, 4, 0, 0.01);
  BENCH.forEach((id, k) => fidget(id, 0, c.svaki, k));
  K.cam(S.HB, c.push1, c.svaki - c.push1, "sine.inOut");
  BENCH.forEach((id, k) => {
    const t = c.svaki + k * 0.09;
    tl.to(`#${id}`, { x: BX[k] - 80 + 10, duration: 0.2, ease: "power2.out" }, t);
    head(id, 7, t, 0.2);
    eyes(id, 8, 0, t);
    K.mood(id, "smile", t);
  });
  K.cam(S.HJ, c.sljed - 0.1, 0.4, K.pushEase);

  // THE STYLE BREAK. "JA!" — all five hands up, shouting; Kenan stops, confused
  BENCH.forEach((id, k) => {
    const t = c.ja + k * 0.035;
    up(id, "R", t, true);
    face(id, SHOUT, t);
    head(id, k % 2 ? -4 : 4, t, 0.12);
    eyes(id, 0, -4, t);
    hop(id, t, 18, K.TOP);
  });
  say("ja0", 420, 850, "JA!", c.ja + 0.02, null, 96);
  K.mood("kenan", "confused", c.ja);
  eyes("kenan", -8, 0, c.ja);

  // r2 (owner: "make sure 2 of those guys actually want to fight, then boxing ring"): Senad jumps up at Adnan ("Ja sam bio
  // prvi!"), Adnan up in his face ("Ma kakav ti, ja sam!"); they square up, shove twice, boil; the others lean away; push in
  const F2 = { s: 1.32, wx: 365, wy: 925 };
  tl.set("#ja0", { autoAlpha: 0 }, c.senUp);
  K.cam(F2, c.senUp, 0.4, K.pushEase);
  ["sage", "red", "edin"].forEach((id) => {
    const k = BENCH.indexOf(id);
    up(id, k % 2 ? "L" : "R", c.senUp + 0.05, false);
    K.mood(id, "confused", c.senUp + 0.05);
    head(id, id === "sage" ? -10 : 10, c.senUp + 0.1, 0.2);
    eyes(id, id === "sage" ? 8 : -8, 0, c.senUp + 0.1);
    tl.to(`#${id}`, { x: BX[k] - 80 + (id === "sage" ? -16 : 16), duration: 0.2, ease: "power2.out" }, c.senUp + 0.1);
  });
  // Senad: up, a step at Adnan, finger in his face
  up("senad", "R", c.senUp, false);
  K.stand("senad", c.senUp, 0.16, "couch");
  tl.set("#senad", { zIndex: 21 }, c.senUp);
  tl.to("#senad", { x: 285 - 80, duration: 0.18, ease: "power2.out" }, c.senUp + 0.05);
  K.mood("senad", "angry", c.senUp);
  head("senad", 9, c.senUp + 0.05, 0.15); eyes("senad", 9, -2, c.senUp + 0.05);
  arm("senad", "R", -72, c.senUp + 0.12, 0.14);
  tl.fromTo(q("senad", "armR"), { rotation: -72 }, { rotation: -60, svgOrigin: "132 198", duration: 0.1, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, c.senUp + 0.3);
  // Adnan: up into his face, chest out
  up("adnan", "R", c.adnUp, false);
  K.stand("adnan", c.adnUp, 0.16, "couch");
  tl.set("#adnan", { zIndex: 22 }, c.adnUp);
  tl.to("#adnan", { x: 445 - 80, duration: 0.18, ease: "power2.out" }, c.adnUp + 0.05);
  K.mood("adnan", "angry", c.adnUp);
  head("adnan", -9, c.adnUp + 0.05, 0.15); eyes("adnan", -9, -2, c.adnUp + 0.05);
  arm("senad", "R", 0, c.adnUp, 0.12);
  // the shoves: Adnan's hands into Senad's chest (Senad knocked back), then Senad shoves back
  c.shove.forEach((t, i) => {
    const [a, b] = i ? ["senad", "adnan"] : ["adnan", "senad"];
    const ax = i ? 285 : 445, bx = i ? 445 : 285, dir = i ? 1 : -1;
    arm(a, i ? "L" : "R", i ? -80 : 80, t - 0.08, 0.08);
    arm(a, i ? "L" : "R", 0, t + 0.14, 0.14);
    tl.fromTo(`#${b}`, { x: bx - 80 }, { x: bx - 80 - dir * 26, duration: 0.09, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t);
    tl.fromTo(`#${a}`, { x: ax - 80 }, { x: ax - 80 + dir * 10, duration: 0.09, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t - 0.04);
  });
  K.boil("senad", c.adnUp + 0.1, c.build);
  K.boil("adnan", c.adnUp + 0.2, c.build);
  tl.fromTo("#cam", { x: 0 }, { x: 6, duration: 0.035, ease: "sine.inOut", yoyo: true, repeat: 3, ...IR }, c.shove[0]);
  tl.set("#cam", { x: 0 }, c.shove[0] + 0.16);
  tl.fromTo("#cam", { x: 0 }, { x: 8, duration: 0.035, ease: "sine.inOut", yoyo: true, repeat: 5, ...IR }, c.ja);
  tl.set("#cam", { x: 0 }, c.ja + 0.22);

  /* ---------- THE RING (screen space): a fully dressed arena ---------- */
  const R = Z.ring;
  const ring = $("#ring");
  const crowdRows = [[690, 48, "#1c2030", 0], [760, 54, "#232839", 1], [840, 60, "#2b3146", 2]].map(([y, r, col, row]) => {
    let o = "";
    for (let k = -1; k < 13; k++) {
      const x = k * 92 + (row % 2) * 46 + ((k * 37) % 19), yy = y + ((k * 53) % 17);
      const tone = (k * 7 + row) % 5 === 0 ? "#3a4058" : col;
      o += `<rect x="${x - r}" y="${yy + r * 0.6}" width="${r * 2}" height="${300}" rx="${r * 0.8}" fill="${tone}"/><circle cx="${x}" cy="${yy}" r="${r * 0.62}" fill="${tone}"/>`;
      if ((k + row) % 4 === 1) o += `<g class="cArm" style="transform-origin:${x + r * 0.7}px ${yy + r}px"><path d="M${x + r * 0.7} ${yy + r} L${x + r * 1.1} ${yy - r * 1.3}" stroke="${tone}" stroke-width="${r * 0.42}" stroke-linecap="round"/></g>`;
    }
    return o;
  }).join("");
  // the ringside front row (big dark silhouettes, a few phones up filming): fills the arena's lower third, depth
  const frontRow = Array.from({ length: 7 }, (_, k) => {
    const x = 70 + k * 160 + (k % 2) * 22, y = 1610 + (k % 3) * 34, r = 96, col = k % 2 ? "#07080d" : "#0c0e16";
    const ph = false ? `<g class="fPh"><path d="M${x + 50} ${y + 40} L${x + 86} ${y - 120}" stroke="${col}" stroke-width="36" stroke-linecap="round"/><rect x="${x + 62}" y="${y - 210}" width="54" height="96" rx="10" fill="#1d2233"/><rect x="${x + 67}" y="${y - 204}" width="44" height="84" rx="6" fill="#9fc3ff" opacity=".85"/></g>` : "";
    return `<rect x="${x - r * 1.5}" y="${y + r * 0.7}" width="${r * 3}" height="400" rx="${r}" fill="${col}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>${ph}`;
  }).join("");
  const glove = (col, dk) => `<g><rect x="-22" y="8" width="44" height="26" rx="8" fill="#F4F2EC"/><path d="M-12 12 L12 30 M12 12 L-12 30" stroke="#C9C4B6" stroke-width="3"/>
    <path d="M-30 12 Q-36 -36 0 -40 Q36 -36 30 12 Z" fill="${col}"/><ellipse cx="-27" cy="-4" rx="11" ry="17" fill="${dk}"/><path d="M-14 -28 Q2 -36 16 -26" stroke="rgba(255,255,255,.45)" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;
  ring.innerHTML = `<div id="ringIn">
    <svg class="abs" width="1080" height="1920" viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="rgBg" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#232a44"/><stop offset=".55" stop-color="#10131f"/><stop offset="1" stop-color="#05060a"/></radialGradient>
        <linearGradient id="rgBeam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="rgCanvas" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#C9D2DE"/><stop offset="1" stop-color="#EEF2F6"/></linearGradient>
        <radialGradient id="rgPool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      </defs>
      <rect id="rgBgL" width="1080" height="1920" fill="url(#rgBg)"/>
      <g id="rgBeams">${[[150, 0.10], [930, 0.10]].map(([x, o]) => `<path d="M${x - 30} 0 L${x + 30} 0 L${540 + (x - 540) * 0.2 + 300} 1300 L${540 + (x - 540) * 0.2 - 300} 1300Z" fill="url(#rgBeam)" opacity="${o * 2}"/>`).join("")}</g>
      <g id="rgCrowdW"><g id="rgCrowd">${crowdRows}</g></g>
      <g id="rgFloor"><path d="M210 980 L870 980 L1140 1300 L-60 1300Z" fill="url(#rgCanvas)"/>
      <ellipse cx="540" cy="1220" rx="430" ry="80" fill="url(#rgPool)" opacity=".8"/></g>
      <g id="rgBackPosts"><rect x="196" y="760" width="18" height="240" fill="#9AA3AD"/><rect x="866" y="760" width="18" height="240" fill="#9AA3AD"/>
      <rect x="190" y="756" width="30" height="40" rx="6" fill="#F2EFE6"/><rect x="860" y="756" width="30" height="40" rx="6" fill="#F2EFE6"/></g>
      ${[0, 1, 2].map((k) => `<path class="rope rB" pathLength="1" d="M540 ${790 + k * 64} L205 ${790 + k * 64}" stroke="${["#E5484D", "#F4F4F0", "#3D7BE0"][k]}" stroke-width="9"/><path class="rope rB" pathLength="1" d="M540 ${790 + k * 64} L875 ${790 + k * 64}" stroke="${["#E5484D", "#F4F4F0", "#3D7BE0"][k]}" stroke-width="9"/>
        <path class="rope rS" pathLength="1" d="M205 ${790 + k * 64} L60 ${760 + k * 128}" stroke="${["#E5484D", "#F4F4F0", "#3D7BE0"][k]}" stroke-width="12"/><path class="rope rS" pathLength="1" d="M875 ${790 + k * 64} L1020 ${760 + k * 128}" stroke="${["#E5484D", "#F4F4F0", "#3D7BE0"][k]}" stroke-width="12"/>`).join("")}
      <path id="rgTopBeam" d="M540 -40 L330 1300 L750 1300Z" fill="url(#rgBeam)" opacity=".28"/>
    </svg>
    <div id="rgFlashes" class="abs">${Array.from({ length: 14 }, (_, k) => `<div class="fl" id="fl${k}" style="left:${40 + ((k * 389) % 1000)}px;top:${690 + ((k * 151) % 200)}px"></div>`).join("")}</div>
    <div class="abs" id="fSw" style="width:1080px;height:1920px"><div class="abs" id="fS" style="left:${250 - 128}px;top:540px;transform-origin:0 0;transform:scale(1.6)"></div></div>
    <div class="abs" id="fAw" style="width:1080px;height:1920px"><div class="abs" id="fA" style="left:${830 - 128}px;top:540px;transform-origin:0 0;transform:scale(1.6)"></div></div>
    <svg class="abs" width="1080" height="1920" viewBox="0 0 1080 1920">
      <g id="rgApron"><rect x="0" y="1300" width="1080" height="620" fill="#141c36"/><rect x="0" y="1300" width="1080" height="14" fill="#2c3a66"/>
      <rect x="0" y="1296" width="1080" height="10" fill="#D9A62E" opacity=".8"/></g>
      ${[0, 1, 2].map((k) => `<path class="rope rF" pathLength="1" d="M540 ${1100 + k * 70} L-20 ${1100 + k * 70}" stroke="${["#E5484D", "#F4F4F0", "#3D7BE0"][k]}" stroke-width="16"/><path class="rope rF" pathLength="1" d="M540 ${1100 + k * 70} L1100 ${1100 + k * 70}" stroke="${["#E5484D", "#F4F4F0", "#3D7BE0"][k]}" stroke-width="16"/>`).join("")}
      <g id="rgFPostL"><rect x="40" y="620" width="46" height="700" rx="8" fill="#B7C0CA"/><rect x="30" y="1060" width="66" height="250" rx="14" fill="#C8303A"/>
      <rect x="30" y="1060" width="66" height="250" rx="14" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="4"/></g>
      <g id="rgFPostR"><rect x="994" y="620" width="46" height="700" rx="8" fill="#B7C0CA"/><rect x="984" y="1060" width="66" height="250" rx="14" fill="#2456B8"/></g>
    </svg>
    <div class="abs" id="rgFrontW" style="width:1080px;height:1920px"><svg class="abs" id="rgFront" width="1080" height="1920" viewBox="0 0 1080 1920">${frontRow}</svg></div>
    <svg class="abs" id="rgPow" width="1080" height="1920" viewBox="0 0 1080 1920" style="opacity:0"><g id="rgPowG" style="transform-origin:0 0">
      <path d="${Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2, r = k % 2 ? 70 : 150; return `${k ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(" ")}Z" fill="#FFE14D" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>
      <path d="${Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2 + 0.2, r = k % 2 ? 34 : 78; return `${k ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(" ")}Z" fill="#fff"/></g></svg>
    <div class="abs" id="rgWhite" style="width:1080px;height:1920px;background:#fff;opacity:0"></div>
    <div class="abs" id="rgBell" style="left:76px;top:600px;width:120px;height:120px">
      <svg width="120" height="120" viewBox="-60 -60 120 120"><rect x="-10" y="20" width="20" height="40" fill="#6B4527"/><circle r="46" fill="#B98A34"/><circle r="40" fill="#E2B550"/><circle r="14" fill="#B98A34"/><path d="M-26 -22 Q-10 -34 8 -32" stroke="#FFF3C4" stroke-width="6" stroke-linecap="round" fill="none"/></svg>
      <div id="rgHammer" style="position:absolute;left:84px;top:-18px;width:60px;height:70px;transform-origin:50px 60px"><svg width="60" height="70" viewBox="0 0 60 70"><rect x="44" y="6" width="9" height="62" rx="4" fill="#6B4527"/><rect x="24" y="0" width="34" height="18" rx="6" fill="#8E979D"/></svg></div>
    </div>
  </div>
  <div id="lt"><div class="nm nmS" id="ltS">${R.red}</div><div class="vs" id="ltV">${R.vs}</div><div class="nm nmA" id="ltA">${R.blue}</div><div class="q" id="ltQ">${R.q}</div></div>`;
  // the two fighters: the same Senad / Adnan, big, with the gloves on their hands (hidden until laced on) and a guard pose
  $("#fS").innerHTML = World.person("fSp", K.LOOK.senad);
  $("#fA").innerHTML = World.person("fAp", K.LOOK.adnan);
  const GLC = { fS: ["#E5484D", "#B4262C"], fA: ["#3D7BE0", "#1F4FA8"] };
  const NS = "http://www.w3.org/2000/svg";
  ["fS", "fA"].forEach((f) => {
    const p = document.getElementById(f + "p"), L = f === "fS" ? K.LOOK.senad : K.LOOK.adnan, [col, dk] = GLC[f];
    // gloves on the hanging hands (inside the arm groups, so they swing with them)
    [["armL", 27, 300], ["armR", 133, 300]].forEach(([a, x, y]) => {
      const g = document.createElementNS(NS, "g"); g.setAttribute("class", "glDown"); g.setAttribute("opacity", "0");
      g.innerHTML = `<g transform="translate(${x} ${y + 4})">${glove(col, dk)}</g>`;
      p.querySelector("." + a).appendChild(g);
    });
    // the guard: elbows down, gloves up in front of the chest
    const gu = document.createElementNS(NS, "g"); gu.setAttribute("class", "glUp"); gu.setAttribute("opacity", "0");
    gu.innerHTML = `<g class="gl0"><path d="M28 200 L14 262 L44 232" stroke="${L.shirt}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <g transform="translate(46 218) rotate(-12)">${glove(col, dk)}</g></g>
      <g class="gl1"><path d="M132 200 L146 262 L116 232" stroke="${L.shirt}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <g transform="translate(114 218) rotate(12) scale(-1 1)">${glove(col, dk)}</g></g>`;
    p.querySelector(".upper").appendChild(gu);
  });
  const fq = (f, cls) => document.querySelector("#" + f + "p ." + cls);
  const fmood = (f, groups, t) => FACEG.forEach((g) => tl.set(fq(f, g), { opacity: groups.includes(g) ? 1 : 0 }, t));
  ["fS", "fA"].forEach((f) => FACEG.forEach((g) => gsap.set(fq(f, g), { opacity: ["eyesO", "browA", "mD"].includes(g) ? 1 : 0 })));
  gsap.set(["#ltS", "#ltA", "#ltV", "#ltQ"], { autoAlpha: 0 });

  // r3 THE BUILD (owner: "transition part by part ... like we are upgrading the current scene instead of putting a new
  // prepared one"): no slide. The bell pops in over the shop and rings on the second shove; on the build the two arguing
  // become the boxers in place (the ring fighters start exactly where the world Senad / Adnan stand on screen, then step
  // back into their corners, growing), the gloves pop on, the shop darkens under the arena, the crowd rises from below,
  // the floor and the posts come up, the ropes draw out from the middle, the front row rises; then the announcer.
  const WD = 0.34;
  const F2s = 1.32, scrX = (wx) => 540 + F2s * (wx - 365), scrTop = 960 + F2s * (K.TOP - 925);
  const kF = F2s / 1.6;
  [["fSw", 285, 250], ["fAw", 445, 830]].forEach(([w, wx, cx]) => gsap.set("#" + w, { transformOrigin: `${cx}px 540px`, scale: kF, x: scrX(wx) - cx, y: scrTop - 540 }));
  gsap.set(["#rgBgL", "#rgBeams", "#rgTopBeam"], { opacity: 0 });
  gsap.set("#rgCrowdW", { y: 900, autoAlpha: 0 });
  gsap.set("#rgFloor", { scaleY: 0, transformOrigin: "540px 1300px" });
  gsap.set(["#rgBackPosts"], { y: 560, autoAlpha: 0 });
  gsap.set(["#rgFPostL", "#rgFPostR"], { y: 900, autoAlpha: 0 });
  gsap.set("#rgApron", { y: 700, autoAlpha: 0 });
  gsap.set("#rgFrontW", { y: 700, autoAlpha: 0 });
  gsap.set(document.querySelectorAll("#ring .rope"), { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set("#rgBell", { scale: 0, transformOrigin: "60px 60px" });
  gsap.set(["#fSw", "#fAw"], { autoAlpha: 0 });
  const BLD = c.build;
  tl.set(ring, { visibility: "visible" }, c.bell1 - 0.16);
  tl.fromTo("#rgBell", { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.16, ease: "back.out(2.4)", ...IR }, c.bell1 - 0.16);
  // the swap: the world pair hides, the ring pair (same people, same spot) shows
  tl.set(["#fSw", "#fAw"], { autoAlpha: 1 }, BLD);
  tl.set(["#senad", "#adnan"], { autoAlpha: 0 }, BLD);
  ["fS", "fA"].forEach((f, i) => {
    tl.set(fq(f, "flush"), { opacity: 0.8 }, BLD);
    tl.set(fq(f, "head"), { rotation: i ? -9 : 9, svgOrigin: "80 170" }, BLD);
    tl.to(fq(f, "head"), { rotation: 0, svgOrigin: "80 170", duration: 0.4, ease: "power2.inOut" }, BLD + 0.5);
    tl.to(fq(f, "flush"), { opacity: 0.25, duration: 0.6, ease: "power1.inOut" }, BLD + 0.6);
  });
  // the shop goes dark under the arena, the spots come on
  tl.to("#rgBgL", { opacity: 1, duration: 0.55, ease: "power1.in" }, BLD + 0.08);
  tl.to("#rgBeams", { opacity: 1, duration: 0.3, ease: "power2.out" }, BLD + 0.4);
  tl.to("#rgTopBeam", { opacity: 0.28, duration: 0.25, ease: "power2.out" }, BLD + 0.5);
  // the crowd rises from below
  tl.set("#rgCrowdW", { autoAlpha: 1 }, c.crowdUp);
  tl.to("#rgCrowdW", { y: 0, duration: 0.55, ease: "power3.out" }, c.crowdUp);
  // the boxers step back into their corners (and grow to the ring size)
  tl.to(["#fSw", "#fAw"], { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power2.inOut" }, BLD + 0.45);
  // the floor and the back posts come up, the back ropes draw out from the middle
  tl.to("#rgFloor", { scaleY: 1, duration: 0.3, ease: "power2.out" }, BLD + 0.55);
  tl.set("#rgBackPosts", { autoAlpha: 1 }, BLD + 0.62);
  tl.to("#rgBackPosts", { y: 0, duration: 0.28, ease: "back.out(1.6)" }, BLD + 0.62);
  tl.to(document.querySelectorAll("#ring .rB"), { strokeDashoffset: 0, duration: 0.24, stagger: 0.025, ease: "power2.out" }, BLD + 0.78);
  tl.to(document.querySelectorAll("#ring .rS"), { strokeDashoffset: 0, duration: 0.18, stagger: 0.02, ease: "power2.out" }, BLD + 0.92);
  // the front: the apron and the corner posts rise, the front ropes draw, the front row rises
  tl.set(["#rgApron", "#rgFPostL", "#rgFPostR", "#rgFrontW"], { autoAlpha: 1 }, BLD + 0.84);
  tl.to("#rgApron", { y: 0, duration: 0.3, ease: "power3.out" }, BLD + 0.84);
  tl.to("#rgFPostL", { y: 0, duration: 0.3, ease: "back.out(1.5)" }, BLD + 0.88);
  tl.to("#rgFPostR", { y: 0, duration: 0.3, ease: "back.out(1.5)" }, BLD + 0.94);
  tl.to(document.querySelectorAll("#ring .rF"), { strokeDashoffset: 0, duration: 0.26, stagger: 0.03, ease: "power2.out" }, BLD + 1.02);
  tl.to("#rgFrontW", { y: 0, duration: 0.4, ease: "power3.out" }, BLD + 1.06);
  // the slow push through the whole break, a bump on every bell
  tl.fromTo("#ringIn", { scale: 1 }, { scale: 1.12, duration: c.whipB - c.ringFull, ease: "sine.inOut", ...IR }, c.ringFull);
  c.bells.forEach((t) => {
    tl.fromTo("#rgHammer", { rotation: 0 }, { rotation: -38, duration: 0.06, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t - 0.06);
    tl.fromTo("#rgBell", { x: 0 }, { x: 4, duration: 0.03, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, t);
    tl.fromTo("#ringIn", { y: 0 }, { y: 7, duration: 0.035, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, t);
  });
  // the crowd: arms pump, flashes pop all through
  tl.fromTo("#rgCrowd .cArm", { rotation: -10 }, { rotation: 14, duration: 0.26, yoyo: true, repeat: Math.floor((c.whipB - c.whipR) / 0.26), stagger: 0.05, ease: "sine.inOut", ...IR }, c.whipR);
  tl.fromTo("#rgCrowd", { y: 0 }, { y: -8, duration: 0.27, yoyo: true, repeat: Math.floor((c.whipB - c.whipR) / 0.27), ease: "sine.inOut", ...IR }, c.whipR);
  tl.fromTo("#rgFront", { y: 0 }, { y: -10, duration: 0.31, yoyo: true, repeat: Math.floor((c.whipB - c.whipR) / 0.31), ease: "sine.inOut", ...IR }, c.whipR + 0.1);
  for (let k = 0; k < 14; k++) {
    const t = c.ringFull - 0.2 + ((k * 0.613) % 1) * (c.whipB - c.ringFull - 0.2);
    tl.fromTo(`#fl${k}`, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.2, duration: 0.05, ease: "power2.out", ...IR }, t);
    tl.to(`#fl${k}`, { opacity: 0, scale: 1.4, duration: 0.18, ease: "power1.in" }, t + 0.06);
  }
  // the fighters in their corners (r2, owner: "hands must be up in a guard, them jumping, moving a bit left and right"):
  // on the gloves cue the arms snap up into the guard and the gloves pop on (a slap); from then on boxer footwork: bouncing
  // on the toes, shuffling left/right, leaning, all the way to the face-off
  ["fS", "fA"].forEach((f, i) => {
    const tg = i ? c.gloveA : c.gloveS;
    const b0 = c.build + 0.1 + i * 0.09, nB = Math.floor((c.walkF - b0) / 0.18);
    tl.fromTo(`#${f}`, { y: 0 }, { y: -16, duration: 0.18, yoyo: true, repeat: nB, ease: "sine.inOut", ...IR }, b0);
    tl.set(fq(f, "armsDown"), { opacity: 0 }, tg);
    tl.set(fq(f, "glUp"), { opacity: 1 }, tg);
    tl.fromTo(fq(f, "glUp"), { y: 20 }, { y: -34, duration: 0.14, ease: "back.out(2)", ...IR }, tg);
    tl.fromTo(document.querySelectorAll("#" + f + "p .glUp > g > g > g"), { scale: 2.2 }, { scale: 1, duration: 0.16, ease: "back.out(2.5)", ...IR }, tg);
    // the guard bobs: gloves pump a little in and out
    tl.fromTo(fq(f, "glUp"), { y: -34 }, { y: -42, duration: 0.18, yoyo: true, repeat: Math.max(1, Math.floor((c.punch - 0.3 - tg - 0.2) / 0.18)), ease: "sine.inOut", ...IR }, tg + 0.2);
    // shuffle left/right + lean (ends back on 0 at the walk-in)
    const sh = 0.36, nS = Math.max(2, Math.floor((c.walkF - tg - 0.1) / sh / 2) * 2);
    tl.fromTo(`#${f}`, { x: 0 }, { x: i ? -26 : 26, duration: sh, yoyo: true, repeat: nS - 1, ease: "sine.inOut", ...IR }, c.walkF - nS * sh);
    tl.fromTo(`#${f}p`, { rotation: 0 }, { rotation: i ? -4 : 4, transformOrigin: "80px 432px", duration: sh, yoyo: true, repeat: nS - 1, ease: "sine.inOut", ...IR }, c.walkF - nS * sh);
    eyesIn($(`#${f}p`), i ? -7 : 7, 0, c.whipR + 0.1);
  });
  // the announcer: the lower-third, each name on his name, the question on "i on"
  tl.fromTo("#ltS", { autoAlpha: 0, x: -420 }, { autoAlpha: 1, x: 0, duration: 0.3, ease: "power3.out", ...IR }, c.ltS);
  tl.fromTo("#ltA", { autoAlpha: 0, x: 420 }, { autoAlpha: 1, x: 0, duration: 0.3, ease: "power3.out", ...IR }, c.ltA);
  tl.fromTo("#ltV", { autoAlpha: 0, scale: 2.4, rotation: -20 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2.2)", ...IR }, c.ltA + 0.12);
  tl.fromTo("#ltQ", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: "power3.out", ...IR }, c.ltQ);
  // the face-off: guard up, both step in, foreheads together in the middle, glaring; the push lands on their faces
  ["fS", "fA"].forEach((f, i) => {
    const x0 = i ? 830 : 250, x1 = i ? 540 + 150 : 540 - 150;
    tl.fromTo(`#${f}`, { x: 0 }, { x: x1 - x0, duration: c.touch - c.walkF, ease: "power2.inOut", ...IR }, c.walkF);
    tl.fromTo(`#${f}`, { y: 0 }, { y: -10, duration: 0.12, yoyo: true, repeat: Math.max(1, Math.floor((c.touch - c.walkF) / 0.12)), ease: "sine.inOut", ...IR }, c.walkF);
    tl.to(fq(f, "head"), { rotation: i ? -8 : 8, svgOrigin: "80 170", duration: 0.22, ease: "power2.out" }, c.touch - 0.18);
    tl.to(`#${f}p`, { rotation: i ? -3 : 3, transformOrigin: "80px 432px", duration: 0.22, ease: "power2.out" }, c.touch - 0.18);
    // pressing in: a tiny push back and forth, the flush rising
    const nP = Math.max(1, Math.floor((c.punch - 0.3 - c.touch) / 0.14 / 2) * 2 - 1);
    tl.fromTo(`#${f}`, { x: x1 - x0 }, { x: x1 - x0 + (i ? -6 : 6), duration: 0.14, yoyo: true, repeat: nP, ease: "sine.inOut", ...IR }, c.touch + 0.05);
    tl.fromTo(fq(f, "flush"), { opacity: 0 }, { opacity: 0.85, duration: 0.5, ease: "power1.out", ...IR }, c.touch);
    tl.fromTo(`#${f}`, { y: 0 }, { y: -8, duration: 0.16, yoyo: true, repeat: Math.max(1, Math.floor((c.punch - 0.3 - c.touch) / 0.16 / 2) * 2 - 1), ease: "sine.inOut", ...IR }, c.touch + 0.02);
  });
  tl.fromTo("#ringIn", { x: 0 }, { x: -10, duration: 0.03, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, c.touch);

  // r3 THE HOOK (owner: "one guy to hit the other, send a hook to the head, so we have dynamic"): Senad leans back and
  // winds up, his right glove swings up into Adnan's jaw; a white flash + a yellow burst on the jaw; Adnan's head snaps,
  // he spins back toward his corner, eyes shut; the ring shakes, the crowd roars, the bell; Senad's guard back up
  {
    const P = c.punch, xS = 390 - 250, xA = 690 - 830;
    const aP = document.querySelector("#fSp .gl1 > path"), aG = document.querySelector("#fSp .gl1 > g");
    const ARM0 = "M132 200 L146 262 L116 232", GL0 = "translate(114 218) rotate(12) scale(-1 1)";
    const ARMW = "M132 200 L152 266 L136 252", GLW = "translate(132 240) rotate(40) scale(-1 1)";
    const ARMH = "M132 200 L176 190 L196 168", GLH = "translate(214 150) rotate(80) scale(-1 1)";
    tl.to("#fSp", { rotation: -6, transformOrigin: "80px 432px", duration: 0.14, ease: "power2.out" }, P - 0.24);
    tl.fromTo(aP, { attr: { d: ARM0 } }, { attr: { d: ARMW }, duration: 0.14, ease: "power2.out", ...IR }, P - 0.24);
    tl.fromTo(aG, { attr: { transform: GL0 } }, { attr: { transform: GLW }, duration: 0.14, ease: "power2.out", ...IR }, P - 0.24);
    tl.to("#fSp", { rotation: 10, transformOrigin: "80px 432px", duration: 0.1, ease: "power3.in" }, P - 0.1);
    tl.to("#fS", { x: xS + 34, duration: 0.1, ease: "power3.in" }, P - 0.1);
    tl.to(aP, { attr: { d: ARMH }, duration: 0.1, ease: "power3.in" }, P - 0.1);
    tl.to(aG, { attr: { transform: GLH }, duration: 0.1, ease: "power3.in" }, P - 0.1);
    tl.to(aP, { attr: { d: ARM0 }, duration: 0.3, ease: "power2.inOut" }, P + 0.22);
    tl.to(aG, { attr: { transform: GL0 }, duration: 0.3, ease: "power2.inOut" }, P + 0.22);
    tl.to("#fSp", { rotation: 0, transformOrigin: "80px 432px", duration: 0.3, ease: "power2.inOut" }, P + 0.2);
    tl.to("#fS", { x: xS, duration: 0.3, ease: "power2.inOut" }, P + 0.2);
    // Adnan takes it
    tl.to(fq("fA", "head"), { rotation: 34, svgOrigin: "80 170", duration: 0.07, ease: "power3.out" }, P);
    tl.to(fq("fA", "head"), { rotation: 14, svgOrigin: "80 170", duration: 0.4, ease: "elastic.out(1, 0.4)" }, P + 0.08);
    tl.to("#fAp", { rotation: 16, transformOrigin: "80px 432px", duration: 0.12, ease: "power3.out" }, P);
    tl.to("#fAp", { rotation: 9, transformOrigin: "80px 432px", duration: 0.35, ease: "sine.inOut" }, P + 0.14);
    tl.to("#fA", { x: xA + 120, y: -26, duration: 0.18, ease: "power3.out" }, P);
    tl.to("#fA", { y: 0, duration: 0.16, ease: "bounce.out" }, P + 0.18);
    tl.to("#fA", { x: xA + 150, duration: 0.3, ease: "sine.out" }, P + 0.18);
    fmood("fA", ["eyesB", "browS", "mO"], P);
    tl.set(fq("fA", "glUp"), { opacity: 0 }, P + 0.03);
    tl.set(fq("fA", "armsDown"), { opacity: 1 }, P + 0.03);
    tl.set(document.querySelectorAll("#fAp .glDown"), { opacity: 1 }, P + 0.03);
    tl.fromTo(fq("fA", "armL"), { rotation: 0 }, { rotation: 55, svgOrigin: "28 198", duration: 0.14, ease: "power3.out", ...IR }, P + 0.03);
    tl.to(fq("fA", "armL"), { rotation: 25, svgOrigin: "28 198", duration: 0.4, ease: "elastic.out(1, 0.4)" }, P + 0.17);
    tl.fromTo(fq("fA", "armR"), { rotation: 0 }, { rotation: -70, svgOrigin: "132 198", duration: 0.14, ease: "power3.out", ...IR }, P + 0.03);
    tl.to(fq("fA", "armR"), { rotation: -35, svgOrigin: "132 198", duration: 0.4, ease: "elastic.out(1, 0.4)" }, P + 0.17);
    fmood("fS", ["eyesO", "browA", "mG"], P);
    // impact: flash, burst on the jaw, shake
    tl.fromTo("#rgWhite", { opacity: 0.55 }, { opacity: 0, duration: 0.14, ease: "power1.out", ...IR }, P);
    tl.set("#rgPow", { opacity: 1 }, P);
    tl.fromTo("#rgPowG", { x: 640, y: 760, scale: 0.2, rotation: -20 }, { scale: 1.15, rotation: 6, duration: 0.12, ease: "back.out(3)", ...IR }, P);
    tl.to("#rgPowG", { scale: 1.5, opacity: 0, duration: 0.18, ease: "power1.in" }, P + 0.16);
    tl.set("#rgPow", { opacity: 0 }, P + 0.36);
    tl.fromTo("#ringIn", { x: 0, y: 0 }, { x: 16, y: -8, duration: 0.03, yoyo: true, repeat: 7, ease: "sine.inOut", ...IR }, P);
    tl.fromTo("#rgCrowdW", { y: 0 }, { y: -30, duration: 0.12, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, P + 0.04);
    for (let k = 0; k < 6; k++) {
      const el = `#fl${(k * 5) % 14}`, t = P + 0.04 + k * 0.05;
      tl.fromTo(el, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.3, duration: 0.05, ease: "power2.out", ...IR }, t);
      tl.to(el, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + 0.06);
    }
  }
  // the whip back: the arena slides off left, the shop slides in from the right (the same direction as the whip in)
  tl.fromTo(ring, { x: 0 }, { x: -1080, duration: WD, ease: "power2.inOut", ...IR }, c.whipB);
  tl.fromTo(ring, { filter: "blur(0px)" }, { filter: "blur(9px)", duration: WD / 2, ease: "power1.in", ...IR }, c.whipB);
  tl.set(ring, { visibility: "hidden", filter: "none" }, c.whipB + WD + 0.01);
  tl.set(["#ltS", "#ltA", "#ltV", "#ltQ"], { autoAlpha: 0 }, c.whipB + WD + 0.01);
  K.cam(off(S.P3, -900), c.whipB - 0.01, 0.01);
  K.cam(S.P3, c.whipB, WD, "power2.inOut", 7);
  // the shop behind: the hands are down again, Senad and Adnan glaring at each other
  tl.set(["#senad", "#adnan"], { autoAlpha: 1 }, c.ringFull);
  BENCH.forEach((id, k) => {
    const t = c.ringFull;
    up(id, "R", t, false);
    K.mood(id, "bored", t);
    tl.set(`#${id}`, { x: BX[k] - 80 }, t);
    head(id, 0, t, 0.01);
    eyes(id, 0, 0, t, 0.01);
  });
  { const R0 = c.ringFull;
  ["senad", "adnan"].forEach((id) => { K.sit(id, R0, 0.01, "couch"); tl.set(q(id, "flush"), { opacity: 0 }, R0 + 0.05); tl.set(q(id, "armR"), { rotation: 0 }, R0); tl.set(q(id, "armL"), { rotation: 0 }, R0); });
  K.mood("senad", "angry", R0 + 0.1); K.mood("adnan", "angry", R0 + 0.1);
  head("senad", 8, R0, 0.01); head("adnan", -8, R0, 0.01);
  eyes("senad", 8, 0, R0, 0.01); eyes("adnan", -8, 0, R0, 0.01);
  K.mood("kenan", "bored", R0);
  K.cutting(R0, c.point4 - 0.1); }

  // v03 "Pa si imena pisao na papir. Papir se izgubio, svađa ispočetka." — the paper pops on over the price board, the
  // five names write in; the paper flutters away; whip to the bench: everyone up again, arms up, the bell
  tl.set("#plist", { autoAlpha: 1 }, c.list3);
  tl.fromTo("#plist", { scale: 0.3, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.28, ease: "back.out(2)", transformOrigin: "50% 0%", ...IR }, c.list3);
  const wEnd = c.lost3 - 0.1, wStep = (wEnd - c.write3) / Z.list.length;
  Z.list.forEach((_, i) => tl.fromTo(`#pln${i}`, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: wStep * 0.85, ease: "none", ...IR }, c.write3 + i * wStep));
  {
    const a = c.lost3, d = c.whip3b - a + 0.2;
    tl.fromTo("#plist", { x: 0, y: 0, rotation: 0 }, { x: 760, y: -420, rotation: 58, duration: d, ease: "power1.in", ...IR }, a);
    tl.fromTo("#plist", { scaleX: 1 }, { scaleX: 0.55, duration: 0.14, yoyo: true, repeat: Math.floor(d / 0.14), ease: "sine.inOut", ...IR }, a);
    tl.set("#plist", { autoAlpha: 0 }, a + d);
    BENCH.forEach((id, k) => { eyes(id, 6, -8, a + k * 0.04); K.mood(id, "confused", a + 0.05); });
  }
  K.whip(S.H0, c.whip3b);
  BENCH.forEach((id, k) => {
    const t = c.fight3 + k * 0.04;
    K.stand(id, t, 0.18, "couch");
    up(id, k % 2 ? "L" : "R", t + 0.05, true);
    face(id, SHOUT, t);
    hop(id, t + 0.2, 16);
  });
  head("senad", 8, c.fight3, 0.1); head("adnan", -8, c.fight3, 0.1);
  eyes("senad", 8, 0, c.fight3); eyes("adnan", -8, 0, c.fight3);
  tl.fromTo("#cam", { x: 0 }, { x: 7, duration: 0.035, ease: "sine.inOut", yoyo: true, repeat: 5, ...IR }, c.fight3);
  tl.set("#cam", { x: 0 }, c.fight3 + 0.22);

  // v04 "Pa si jednom rekao: „Ti si poslije njega.“ On ustao, izašao, i ostavio ti jednu zvjezdicu." — they sit back
  // down; Kenan points at Edin; Edin boils, gets up, walks out; a one-star review slams in
  K.cam(S.E4, c.cam4, 0.45);
  K.cam(S.E4b, c.cam4 + 0.45, c.wide5 - c.cam4 - 0.45, "sine.inOut");
  BENCH.forEach((id, k) => {
    const t = c.cam4 + 0.1 + k * 0.03;
    up(id, k % 2 ? "L" : "R", t, false);
    K.sit(id, t, 0.2, "couch");
    K.mood(id, "bored", t);
    head(id, 0, t, 0.15); eyes(id, 0, 0, t);
  });
  arm("kenan", "L", 78, c.point4, 0.2);
  // r3 "Ti si drugi, poslije njega": Kenan points at Edin, then on "njega" nods over at Haris (the first)
  head("kenan", -8, c.boil4 - 0.25, 0.15); eyes("kenan", -10, 0, c.boil4 - 0.25);
  K.mood("kenan", "smile", c.point4);
  eyes("kenan", -8, 0, c.point4);
  eyes("edin", 8, 0, c.point4 + 0.1);
  K.mood("edin", "confused", c.point4 + 0.15);
  eyes("red", 8, 0, c.point4 + 0.2); K.mood("red", "smile", c.point4 + 0.2);
  K.boil("edin", c.boil4, c.out4);
  arm("kenan", "L", 0, c.up4, 0.2);
  K.mood("kenan", "confused", c.up4);
  K.stand("edin", c.up4, 0.2, "couch");
  tl.set("#edin", { zIndex: 30 }, c.out4);
  tl.set(q("edin", "flush"), { opacity: 0 }, c.star4);
  K.walk("edin", BX[4], 1600, c.out4, c.star4 - c.out4 + 0.2, "power1.in");
  K.show("edin", c.star4 + 0.25, false);
  // the review card (generic): one star of five, slams in under the caption band
  $("#fx").innerHTML = `<div id="rev"><div class="who"><span class="av">E</span>Edin</div><div class="st"><b>★</b>★★★★</div></div>`;
  tl.fromTo("#rev", { opacity: 0, scale: 2.2, rotation: -6 }, { opacity: 1, scale: 1, rotation: -3, duration: 0.22, ease: "power3.in", ...IR }, c.star4);
  tl.fromTo("#rev", { y: 0 }, { y: 8, duration: 0.04, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.star4 + 0.22);
  tl.fromTo("#cam", { y: 0 }, { y: 9, duration: 0.04, ease: "sine.inOut", yoyo: true, repeat: 3, ...IR }, c.star4 + 0.22);
  hop("kenan", c.star4 + 0.22, 22);
  tl.to("#rev", { opacity: 0, y: -60, duration: 0.2, ease: "power2.in" }, c.wide5);

  // v05 "A najgore? Novi ljudi vide punu klupu, i odu kod drugog." — the street: the bench full again (a new one in
  // Edin's seat); two passers-by walk up to the shop, look at the bench, and walk off; −15 KM rises off each
  K.cam(S.W5, c.wide5, 0.5, "power2.inOut", 5);
  K.posX("p3", BX[4], c.wide5 + 0.2);
  K.show("p3", c.wide5 + 0.2, true);
  K.mood("kenan", "bored", c.wide5 + 0.2);
  K.cutting(c.wide5 + 0.2, c.whip6);
  const PW = [["p1", 2300, 1540], ["p2", 2480, 1720]];
  PW.forEach(([id, x0, x1], i) => {
    tl.set(`#${id}`, { y: K.TOP + 46, scale: 1.04, transformOrigin: "80px 432px" }, 0);
    K.show(id, c.walk5, true);
    K.mood(id, "smile", c.walk5);
    K.walk(id, x0, x1, c.walk5 + i * 0.12, c.look5 - c.walk5 - i * 0.12, "power1.out");
    eyes(id, -9, 2, c.look5 + i * 0.08);
    head(id, -6, c.look5 + i * 0.08);
    K.mood(id, "confused", c.look5 + 0.15 + i * 0.08);
    tl.to(q(id, "head"), { rotation: 6, svgOrigin: "80 170", duration: 0.12, yoyo: true, repeat: 3, ease: "sine.inOut" }, c.leave5 - 0.35 + i * 0.05);
    K.mood(id, "bored", c.leave5);
    eyes(id, 8, 0, c.leave5);
    K.walk(id, x1, x1 + 900, c.leave5 + i * 0.08, c.whip6 - c.leave5 + 0.1, "power1.in");
    say(`km${i}`, [1470, 1650][i], [720, 860][i], "−15 KM", c.km5[i], c.whip6 + 0.05, 100, "km"); // stacked, both inside the frame
  });
  ["sage", "senad", "adnan", "p3", "red"].forEach((id, k) => { K.mood(id, "bored", c.wide5 + 0.2); head(id, 0, c.wide5 + 0.2, 0.01); eyes(id, 0, 0, c.wide5 + 0.2, 0.01); });

  // v06 THE TURN "Zato sad svako sam izabere slobodno vrijeme u Chairu i zakaže." — whip home: Senad on his sofa, the
  // phone up with Kenan's real booking flow: 1/3 Kenan → Nastavi → 2/3 Fade → Nastavi → 3/3 danas, the free times
  // (17:00 at the top), the stripe passes them → "Zakaži · 15 KM" → Zakazano
  const PS = 0.92, PY = 295, OFF = 1450;
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: Z.booking.statusTime, battery: 64 });
  ph.home.style.display = "none";
  const B = Z.booking;
  ph.content.innerHTML = `${Screens.flow()}${Screens.done()}`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
  gsap.set("#done", { autoAlpha: 0 });
  const rise = (t) => tl.fromTo(ph.root, { y: OFF, scale: PS }, { y: PY, scale: PS, duration: 0.45, ease: "power3.out", ...IR }, t);
  const drop = (t) => tl.fromTo(ph.root, { y: PY, scale: PS }, { y: OFF, scale: PS, duration: 0.35, ease: "power2.in", ...IR }, t);
  function touchTap(t, x, y, btn) {
    tl.set(touch, { x, y }, t - 0.24);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", ...IR }, t - 0.24);
    tl.to(touch, { scale: 0.82, duration: 0.08, ease: "power2.out" }, t - 0.06);
    if (btn) tl.to(btn, { scale: 0.965, duration: 0.08, ease: "power2.out" }, t - 0.06);
    tl.to(touch, { scale: 1.1, opacity: 0, duration: 0.24, ease: "power2.out" }, t + 0.06);
    tl.set(ripple, { x, y }, t + 0.04);
    tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", ...IR }, t + 0.04);
    if (btn) tl.to(btn, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.06);
  }
  function drag(t, dur, x0, y0, x1, y1) {
    tl.set(touchD, { x: x0, y: y0 }, t - 0.16);
    tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", ...IR }, t - 0.16);
    tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
    tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out", ...IR }, t + dur);
  }
  K.whip(K.SH.H2, c.whip6);
  K.cam(S.H2b, c.whip6 + 0.34, c.whip7 - c.whip6 - 0.34, "sine.inOut");
  rise(c.phone6);
  eyes("senadH", 0, 6, c.phone6);
  const G = Screens.GEO;
  const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
  const title1 = line("#tl0", ["Kod koga ćeš?"]);
  const cardPose = (i, pos) => { const o = pos - i, away = Math.min(1, Math.abs(o)); const s = 1 - (1 - 140 / 196) * away; return { x: -o * G.card.step, rotationY: clamp(o, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, { opacity: 1 }); gsap.set(`#bd${i}`, { width: 18, opacity: 1 }); });
  tl.fromTo("#bc0", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.6)", ...IR }, c.phone6 + 0.12);
  const OUT = 0.14, IN = 0.26;
  function stepChange(t, fromSel, toSel, n) {
    const S2 = t + OUT;
    tl.fromTo("#stepview", { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
    flip(fromSel, "visibility", "inherit", "hidden", S2);
    flip(toSel, "visibility", "hidden", "inherit", S2);
    flip(`#cnt${n - 1}`, "opacity", 0.55, 0, S2);
    flip(`#cnt${n}`, "opacity", 0, 0.55, S2);
    tl.to(`#bar${n}`, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out" }, S2);
    tl.fromTo("#stepview", { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
    return S2;
  }
  touchTap(c.tapB6, 195, 785, "#cta");
  const S2 = stepChange(c.tapB6 + 0.06, "#b-barber", "#b-service", 2);
  flip(title1, "visibility", "inherit", "hidden", S2);
  const mk = (sel, parts) => { const d = document.createElement("div"); d.innerHTML = Screens.titleHTML(parts, 28); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(d); return d; };
  const t2a = mk("#tl0", [{ mark: B.title[0] }, B.title[1]]);
  const t2b = mk("#tl1", [{ mark: B.title[2] }, B.title[3]]);
  const t3 = mk("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }]);
  flip(t2a, "visibility", "hidden", "inherit", S2);
  const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
  const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
  function rowPose(row, pos, h) {
    const o = pos - row, away = Math.abs(o), side = o > 0 ? 1 : -1;
    const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
    return { row: { y: -o * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
  }
  function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
  function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
  const sv = { at: c.svc6, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
  touchTap(c.tapS6, 195, 785, "#cta");
  const S3 = stepChange(c.tapS6 + 0.06, "#b-service", "#b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  flip(t3, "visibility", "hidden", "inherit", S3 + 0.1);
  poseDrum("dw", B.days.length, 0, G.day.row);
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  gsap.set("#ta", { autoAlpha: 0 });
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  $("#fn0").textContent = `${B.days[0].long} · ${B.timesPick[0]} – ${plus(B.timesPick[0], B.durationMin)}`;
  gsap.set("#fn0", { opacity: 1 });
  {
    const band = document.createElement("div");
    band.style.cssText = `position:absolute;left:14px;right:14px;top:${G.time.top + (G.time.h - G.timeBand) / 2}px;height:${G.timeBand}px;border-radius:30px;overflow:hidden;pointer-events:none`;
    band.innerHTML = `<span class="stripe" id="stripeT"></span>`;
    $("#b-time").appendChild(band);
    tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.55, ease: "power2.inOut", ...IR }, c.free6);
    tl.set("#stripeT", { opacity: 0 }, c.free6 + 0.57);
  }
  touchTap(c.tapZ6, 195, 785, "#cta");
  const tb = c.done6 - 0.02;
  tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
  [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, tb + d));
  {
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut" }, tb + 0.24);
  }
  K.mood("senadH", "happy", tb + 0.1);
  tl.to(q("senadH", "upper"), { y: 14, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 1 }, tb + 0.1);

  // v07 "Senad dođe u pet. Adnan u pola šest. Niko ne čeka." — whip to the shop at 17:00, the bench empty: Senad walks in
  // and sits on "pet"; 17:30: Senad up, Adnan walks in, a fist bump (the ring, made up), Adnan sits; "Niko": the bench
  drop(c.whip7 - 0.05);
  K.whip(S.S7, c.whip7);
  const W7 = c.whip7 + 0.17;
  ["sage", "adnan", "p3", "red", "mirza", "senadH", "p1", "p2"].forEach((id) => K.show(id, W7, false));
  tl.set("#capeM", { autoAlpha: 0 }, W7);
  tl.set("#cam", { x: 0, y: 0 }, W7);
  clockSet("h", HM(16, 58), W7);
  K.mood("kenan", "smile", W7);
  tl.set(q("kenan", "armR"), { rotation: 0 }, W7);
  // Senad (the bench version) becomes the walk-in: standing, fresh face
  K.stand("senad", W7, 0.01, "couch");
  tl.set("#senad", { zIndex: 22 }, W7);
  K.mood("senad", "smile", W7); head("senad", 0, W7, 0.01); eyes("senad", -6, 0, W7, 0.01);
  // in from the right, straight into the chair (K.toChair comes from the left, through Kenan's spot)
  K.show("senad", c.senIn7, true);
  K.walk("senad", 1560, K.CHAIRX, c.senIn7, c.sit7 - c.senIn7 - 0.1, "power1.out");
  tl.set("#senad", { zIndex: 16 }, c.sit7 - 0.12);
  K.sit("senad", c.sit7 - 0.1, 0.22, "chair");
  tl.fromTo("#capeS", { autoAlpha: 0, y: K.TOP - 18 }, { autoAlpha: 1, y: K.TOP + 6, duration: 0.18, ease: "power2.out", ...IR }, c.sit7 + 0.05);
  const satS = c.sit7;
  clock("h", HM(16, 58), HM(17, 0), c.sit7 - 0.1, 0.25, "back.out(2)");
  K.mood("senad", "happy", satS);
  K.cutting(satS + 0.1, c.adn7);
  // 17:30
  clock("h", HM(17, 0), HM(17, 30), c.adn7, 0.35, "power2.inOut");
  tl.fromTo("#flash", { opacity: 0.6 }, { opacity: 0, duration: 0.25, ease: "power2.out", ...IR }, c.adn7);
  tl.set("#capeS", { autoAlpha: 0 }, c.adn7);
  K.stand("senad", c.adn7, 0.16, "chair");
  tl.set("#senad", { zIndex: 24 }, c.adn7);
  K.mood("adnan", "smile", c.adn7);
  head("adnan", 0, c.adn7, 0.01); eyes("adnan", -6, 0, c.adn7, 0.01);
  K.stand("adnan", c.adn7, 0.01, "couch");
  tl.set("#adnan", { zIndex: 23 }, c.adn7);
  K.show("adnan", c.adn7, true);
  K.walk("adnan", 1560, 1150, c.adn7, c.bump7 - c.adn7 - 0.05, "power1.out");
  // the fist bump: Senad's right fist out, Adnan's left fist out, they meet
  arm("senad", "R", -62, c.bump7 - 0.12, 0.12);
  arm("adnan", "L", 62, c.bump7 - 0.12, 0.12);
  K.mood("senad", "laugh", c.bump7); K.mood("adnan", "laugh", c.bump7);
  eyes("senad", 8, 0, c.bump7 - 0.2); eyes("adnan", -8, 0, c.bump7 - 0.2);
  arm("senad", "R", 0, c.bump7 + 0.18, 0.15);
  arm("adnan", "L", 0, c.bump7 + 0.18, 0.15);
  // Senad walks left (past Kenan, in front) to the bench; Adnan into the chair
  K.walk("senad", K.CHAIRX, 150, c.bump7 + 0.2, c.grab8 - c.bump7 - 0.25, "power1.inOut");
  tl.set("#adnan", { zIndex: 16 }, c.sit7b - 0.12);
  tl.fromTo("#adnan", { x: 1150 - 80 }, { x: K.CHAIRX - 80, duration: 0.22, ease: "power2.out", ...IR }, c.sit7b - 0.12);
  K.sit("adnan", c.sit7b - 0.1, 0.22, "chair");
  tl.fromTo("#capeA", { autoAlpha: 0, y: K.TOP - 18 }, { autoAlpha: 1, y: K.TOP + 6, duration: 0.18, ease: "power2.out", ...IR }, c.sit7b + 0.05);
  K.mood("adnan", "happy", c.sit7b + 0.1);
  K.cutting(c.sit7b + 0.15, c.grab8);
  K.cam(S.N7, c.niko7, 0.5, "power2.inOut");
  K.cam(S.N7b, c.niko7 + 0.5, c.grab8 - c.niko7 - 0.5, "sine.inOut");

  // v08 "A klupa? Iznesi je. Ne treba ti više." — Kenan to the bench's right end, Senad at the left; they lift it and carry
  // it out of the shop to the left; Kenan walks back in, happy, and cuts
  K.cam(S.C8, c.grab8, 0.45, "power2.inOut");
  K.cam(S.C8b, c.grab8 + 0.45, TOTAL - c.grab8 - 0.45, "sine.inOut");
  tl.set("#kenan", { zIndex: 30 }, c.grab8);
  K.walk("kenan", 780, 690, c.grab8, c.carry8 - c.grab8 - 0.05, "power1.out");
  K.mood("kenan", "happy", c.grab8);
  K.mood("senad", "happy", c.grab8);
  tl.set("#senad", { zIndex: 30 }, c.grab8);
  const lift = 46, carryD = c.gone8 - c.carry8 + 0.6;
  tl.to("#klupa", { y: -lift, duration: 0.16, ease: "power2.out" }, c.carry8 - 0.15);
  tl.set("#klupa", { zIndex: 29 }, c.carry8 - 0.15);
  [["kenan", 690], ["senad", 150]].forEach(([id, x0]) => {
    arm(id, "L", 22, c.carry8 - 0.15, 0.12); arm(id, "R", -22, c.carry8 - 0.15, 0.12);
    K.walk(id, x0, x0 - 1300, c.carry8, carryD, "power1.inOut");
  });
  tl.fromTo("#klupa", { x: 0 }, { x: -1300, duration: carryD, ease: "power1.inOut", ...IR }, c.carry8);
  [0, 1, 2, 3].forEach((k) => tl.fromTo("#klupa", { rotation: 0 }, { rotation: k % 2 ? -1.5 : 1.5, duration: carryD / 8, yoyo: true, repeat: 1, ease: "sine.inOut", transformOrigin: "50% 100%", ...IR }, c.carry8 + k * carryD / 4));
  K.show("senad", c.carry8 + carryD + 0.02, false);
  tl.set("#klupa", { autoAlpha: 0 }, c.carry8 + carryD + 0.02);
  // Kenan back in, dusting his hands, to the chair
  arm("kenan", "L", 0, c.carry8 + carryD + 0.05, 0.1); arm("kenan", "R", 0, c.carry8 + carryD + 0.05, 0.1);
  const back = c.carry8 + carryD + 0.1;
  K.walk("kenan", -560, 780, back, 1.0, "power1.out");
  tl.set("#kenan", { zIndex: 19 }, back + 1.0);
  K.cutting(back + 1.05, TOTAL);
  K.mood("adnan", "laugh", c.carry8);

  /* ====================================== END BEATS ====================================== */

  K.captions();
  { const cw = document.querySelectorAll("#caps .cw"), last = cw[cw.length - 1]; last.classList.remove("brand"); tl.to(last, { autoAlpha: 0, duration: 0.1, ease: "power1.in" }, c.card - 0.1); }
  // "−15 KM" in red: the say() bubble text colour
  document.querySelectorAll(".sb.km").forEach((el) => { el.style.color = "#D9363E"; });
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main");
})();
