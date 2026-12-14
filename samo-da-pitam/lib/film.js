/* lib/film.js — "Samo da pitam": the film on ONE paused root timeline ("main"). Read STYLE.md + SPEC.md first.

   An epic nature-documentary narrator tries to tell Kenan's legend and keeps getting cut off by Kenan's real day (a call, a DM,
   a walk-in at the door, a 4-minute voice message). Two genres take turns:
     EPIC  = the doc: letterbox bars, warm grade + wash, grain, vignette, light shafts, dust + hair drifting, background soft,
             serif lower third (KENAN / Brko Barber · Sarajevo) + serif italic subtitles, a slow heroic push that never stops;
     REAL  = the ulica world as it is: no bars, no grade, one-word caption pops, whips.
   Each interruption: the sound lands on the narrator's last syllable (his audio is cut, build line.cut), the bars snap out,
   the grade drains, the bed tape-stops, the camera whips to the source. Each restart re-dresses the doc, shorter every time.
   The re-hook: the narrator loses it, the top bar swings loose and falls (thud), the bottom bar slides off, KENAN's letters
   drop. The turn: Mirza books himself in Chairo (the real client flow). The payoff: the doc again, uninterrupted.
   Every time is a cue from config.js (c.<name>), never a typed second. Seek-safe: no random (seeded), no timers. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z, T } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- small helpers (preko-puta / recepcija) ---------- */
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let seed = 4242;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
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
  const eyes = (id, dx, dy, t, d) => tl.to(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out" }, t);
  const head = (id, rot, t, d) => tl.to(q(id, "head"), { rotation: rot, svgOrigin: "80 170", duration: d ?? 0.2, ease: "power2.out" }, t);
  function addG(id, cls, html, where, op) {
    const g = document.createElementNS(SVGNS, "g");
    g.setAttribute("class", cls);
    if (op != null) g.setAttribute("opacity", op);
    g.innerHTML = html;
    if (where === "head") q(id, "head").appendChild(g);
    else q(id, "upper").appendChild(g);
    return g;
  }
  function wo(id, x, y, w, h, z, html, extra) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" ${extra || ""} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z}">${html}</div>`);
    return $("#" + id);
  }
  // talking: the mouth opens and closes on his own line only (memory: mouths move only on their own voice line)
  const MOUTHS = ["mS", "mG", "mF", "mD", "mO"];
  function talk(id, a, b, after) {
    const n = Math.max(2, Math.floor((b - a) / 0.11));
    for (let k = 0; k < n; k++) MOUTHS.forEach((m) => tl.set(q(id, m), { opacity: m === (k % 2 ? "mF" : "mO") ? 1 : 0 }, a + k * 0.11));
    K.mood(id, after || "smile", b);
  }
  // cutting strokes (any speed): the right arm swings between two angles
  function cutBy(id, a, b, r0, r1, st) {
    const n = Math.max(2, Math.round((b - a) / st));
    tl.fromTo(q(id, "armR"), { rotation: r0, svgOrigin: "132 198" }, { rotation: r1, svgOrigin: "132 198", duration: (b - a) / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set(q(id, "armR"), { rotation: 0, svgOrigin: "132 198" }, b);
  }
  const HM = (h, m) => h * 60 + m;
  function clockSet(T0, t) { [["#hMin", T0 * 6], ["#hHour", T0 * 0.5]].forEach(([h, r]) => (t == null ? gsap.set(h, { rotation: r, svgOrigin: "0 0" }) : tl.set(h, { rotation: r, svgOrigin: "0 0" }, t))); }

  /* ---------- camera places ---------- */
  const S = {
    E1a: { s: 1.9, wx: 862, wy: 978 },      // frame 0: the heroic push on Kenan (client in the chair to the right)
    E1b: { s: 2.12, wx: 836, wy: 962 },
    SPK: { s: 1.05, wx: 878, wy: 642 },     // the split: the shop in the lower half (Kenan's head at screen y ≈ 1240)
    E2a: { s: 2.3, wx: 815, wy: 935 },     // restart 1: closer, on his face
    E2b: { s: 2.45, wx: 808, wy: 930 },
    SD: { s: 1.25, wx: 975, wy: 905 },       // the DM: Kenan + the counter phone + the bubble
    E3a: { s: 1.85, wx: 905, wy: 975 },     // restart 2: Kenan + the client
    E3b: { s: 2.0, wx: 895, wy: 965 },
    SDR: { s: 1.12, wx: 1005, wy: 915 },     // the door + the chair + Kenan
    E4a: { s: 2.7, wx: 800, wy: 920 },     // restart 3: barely (a face close-up)
    E4b: { s: 2.8, wx: 798, wy: 918 },
    VM: { s: 1.25, wx: 990, wy: 905 },      // the voice message on the counter, Kenan beside it
    VMb: { s: 1.34, wx: 975, wy: 910 },
    K13: { s: 1.14, wx: 840, wy: 900 },     // v13: Kenan with his phone
    K13b: { s: 1.2, wx: 836, wy: 896 },
    H2b: { s: 1.04, wx: -890, wy: 1146 },   // the turn: home over the phone, a slow push
    P15a: { s: 1.45, wx: 800, wy: 900 },    // the payoff: clock 17:00, Mirza in the chair, Kenan cutting in peace
    P15b: { s: 1.7, wx: 830, wy: 925 },
  };
  Object.assign(SH.wide0, S.E1a);
  gsap.set("#zoom", { scale: S.E1a.s });
  gsap.set("#world", { x: -S.E1a.wx, y: -S.E1a.wy });
  K.marquee();
  gsap.set("#couch", { autoAlpha: 0 });
  gsap.set("#bar", { autoAlpha: 0 });

  /* ---------- the shop: the door (recepcija), the counter phone, the clock ---------- */
  const DR = { x: 1195, y: 760, w: 116, h: 436 };
  wo("doorway", DR.x, DR.y, DR.w, DR.h, 9, `<svg width="${DR.w}" height="${DR.h}" viewBox="0 0 ${DR.w} ${DR.h}"><rect width="${DR.w}" height="${DR.h}" fill="#CFE6EE"/><rect y="${DR.h - 120}" width="${DR.w}" height="120" fill="#B9C2C6"/><rect y="${DR.h - 60}" width="${DR.w}" height="60" fill="#3F4549"/><rect x="70" y="40" width="40" height="${DR.h - 160}" fill="#E8EEF0"/></svg>`);
  wo("doorLeaf", DR.x, DR.y, DR.w, DR.h, 11, `<svg width="${DR.w}" height="${DR.h}" viewBox="0 0 ${DR.w} ${DR.h}"><rect width="${DR.w}" height="${DR.h}" fill="#1E5A3C"/><rect x="12" y="12" width="${DR.w - 24}" height="${DR.h - 70}" fill="#BFE0E8"/><path d="M24 40 L60 20 M24 90 L90 40" stroke="#fff" stroke-opacity=".6" stroke-width="8"/>
    <rect x="22" y="120" width="${DR.w - 44}" height="30" rx="5" fill="#fff"/><text x="${DR.w / 2}" y="141" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="15" fill="#1E5A3C">OTVORENO</text>
    <rect x="14" y="220" width="10" height="56" rx="5" fill="#D9B45E"/></svg>`);
  wo("doorFrame", DR.x - 12, DR.y - 14, DR.w + 24, DR.h + 14, 12, `<svg width="${DR.w + 24}" height="${DR.h + 14}" viewBox="0 0 ${DR.w + 24} ${DR.h + 14}"><rect width="12" height="${DR.h + 14}" fill="#135E3E"/><rect x="${DR.w + 12}" width="12" height="${DR.h + 14}" fill="#135E3E"/><rect width="${DR.w + 24}" height="14" fill="#135E3E"/></svg>`);
  ["doorway", "doorLeaf", "doorFrame"].forEach((id) => $("#" + id).setAttribute("data-layout-allow-overlap", ""));
  gsap.set("#doorLeaf", { transformOrigin: "100% 50%" });
  const doorOpen = (t) => tl.fromTo("#doorLeaf", { scaleX: 1 }, { scaleX: 0.16, duration: 0.2, ease: "power2.out", ...IR }, t);
  const doorShut = (t) => tl.fromTo("#doorLeaf", { scaleX: 0.16 }, { scaleX: 1, duration: 0.16, ease: "power2.in", ...IR }, t);
  gsap.set(["#pole", "#plant"], { autoAlpha: 0 });
  gsap.set("#counter", { x: -45 });
  // Kenan's phone lying on the counter (flat, front view: a thin slab; its screen edge lights when something comes in)
  wo("cph", 1128, 946, 64, 16, 14, `<svg width="64" height="16" viewBox="0 0 64 16"><rect x="0" y="4" width="64" height="12" rx="5" fill="#1d1d1f"/><rect id="cphL" x="4" y="4" width="56" height="3" rx="1.5" fill="#F2EFE6" opacity="0"/></svg>`, "data-layout-allow-overlap");
  clockSet(HM(16, 41));
  $("#prices").setAttribute("data-layout-allow-overlap", "");

  /* ---------- the cast ---------- */
  K.sit("c1", 0, 0.01, "chair");
  gsap.set("#cape1", { autoAlpha: 1, y: K.TOP + 6 });
  K.mood("c1", "smile", 0);
  eyes("c1", -4, 2, 0, 0.01);
  K.mood("kenan", "smile", 0);
  // Mirza's own cape for the payoff (a pale blue tint: a different cape reads as a different client)
  document.querySelectorAll("#capeM path").forEach((p, i) => p.setAttribute("fill", ["#E6F0F8", "#D7E5F1", "#D7E5F1", "#CFDFEC"][i] || "#E6F0F8"));
  // the phone wedged between Kenan's ear and shoulder (no hand: the clipper keeps going)
  const shPh = addG("kenan", "shPh", `<g transform="rotate(-14 0 140)"><rect x="-17" y="98" width="32" height="84" rx="9" fill="#1d1d1f"/><rect x="-13" y="103" width="24" height="74" rx="6" fill="#2e2e33"/></g>`, "head", 0);
  // Mirza at home (the turn): on his sofa, headphones + controller beside him, the TV game on
  K.sit("mirzaH", 0, 0.01);
  K.mood("mirzaH", "smile", 0);
  wo("mzProps", -1430 + 240, 905, 600, 325, 12, `<svg width="600" height="325" viewBox="0 0 600 325"><g transform="translate(450 140)"><path d="M0 24 Q0 -10 34 -10 Q68 -10 68 24" stroke="#2B2E35" stroke-width="9" fill="none"/><rect x="-8" y="16" width="20" height="30" rx="8" fill="#2B2E35"/><rect x="56" y="16" width="20" height="30" rx="8" fill="#2B2E35"/></g>
    <g transform="translate(18 82)"><path d="M6 14 Q6 0 22 0 H52 Q68 0 68 14 L72 34 Q74 46 62 44 L52 34 H22 L12 44 Q0 46 2 34Z" fill="#2B2E35"/><circle cx="24" cy="16" r="5" fill="#4a4e57"/><circle cx="50" cy="12" r="3.5" fill="#E86870"/><circle cx="57" cy="20" r="3.5" fill="#74E3A8"/></g></svg>`);
  // the TV game moves all film (players drift, slow and long: no visible loop reset)
  document.querySelectorAll("#roomTv .rpl").forEach((g, i) => tl.fromTo(g, { x: 0, y: 0 }, { x: [26, -22, 18, -30][i % 4], y: [8, -10, 12, -6][i % 4], duration: 2.6 + i * 0.4, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / (2.6 + i * 0.4)), ...IR }, 0));

  /* ---------- the split frame (the call): Mirza's room on top (its own little camera), the shop below ---------- */
  {
    const html = World.house().replace(/id="/g, 'id="sp_').replace(/url\(#/g, "url(#sp_");
    $("#spWorld").innerHTML = html + `<div class="wo" id="spM" style="z-index:11"></div>`;
    $("#spM").innerHTML = World.person("spM_p", K.LOOK.mirza);
    gsap.set("#spM", { x: -890 - 80, y: K.TOP });
    const SPS = { s: 1.3, wx: -880, wy: 726 };
    gsap.set("#spZoom", { scale: SPS.s });
    gsap.set("#spWorld", { x: -SPS.wx, y: -SPS.wy });
    $("#split").insertAdjacentHTML("beforeend", `<div class="callchip" id="callchip"><span class="gi"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="#fff"/></svg></span>Brko Barber · zvučnik</div>`);
    gsap.set("#split", { yPercent: -100, autoAlpha: 0 });
  }
  const spSit = () => { gsap.set(q("spM", "upper"), { y: 24 }); gsap.set(q("spM", "legs"), { scaleY: 0.76, svgOrigin: "80 432" }); };
  spSit();
  // he calls on speaker: the phone held up in both hands in front of him (the kit's held-phone pose), screen lit
  gsap.set(q("spM", "armsDown"), { opacity: 0 }); gsap.set(q("spM", "armsPhone"), { opacity: 1 }); gsap.set(q("spM", "pglow"), { opacity: 0.85 });
  ["eyesO", "browN", "mS"].forEach((g) => gsap.set(q("spM", g), { opacity: 1 }));

  /* ---------- the messenger bubbles over the counter phone (world space) ---------- */
  wo("dmB", 905, 770, 360, 140, 40, `<div class="msgb"><div class="who"><span class="av" style="background:#4A8BD6">A</span>${Z.dm.who}<span class="tm">${Z.dm.time}</span></div><div class="tx">${Z.dm.text}</div></div>`, "data-layout-allow-overlap");
  {
    const bars = [16, 30, 22, 44, 36, 52, 28, 40, 18, 46, 34, 24, 50, 30, 20, 38, 26, 44, 16, 30, 22];
    wo("vmB", 870, 748, 520, 150, 40, `<div class="msgb vmb"><div class="who"><span class="av" style="background:#E0A21C">E</span>${Z.vm.who}<span class="tm">16:43</span></div>
      <div class="row"><span class="play"><svg width="22" height="24" viewBox="0 0 22 24"><path d="M3 2 L20 12 L3 22Z" fill="#fff"/></svg></span><span class="wf" id="vmWf">${bars.map((h, i) => `<i style="height:${h}px" id="vw${i}"></i>`).join("")}</span><span class="len">${Z.vm.len}</span></div></div>`, "data-layout-allow-overlap");
  }
  gsap.set(["#dmB", "#vmB"], { autoAlpha: 0 });

  /* ======================================================================================================
     THE EPIC LAYER
     ====================================================================================================== */
  const NEUTRAL = "sepia(0) saturate(1) contrast(1) brightness(1)";
  const GRADED = "sepia(0.38) saturate(1.45) contrast(1.16) brightness(0.9)";
  const BG = ["#facade", "#mirror", "#prices", ".pend", "#doorway", "#doorLeaf", "#doorFrame", "#counter", "#cph", "#sign", "#clock"];
  const BG_NOCLOCK = BG.filter((x) => x !== "#clock");
  gsap.set("#world", { filter: GRADED });
  gsap.set(BG, { filter: "blur(4px)" });
  gsap.set("#epicFx", { opacity: 1 });
  gsap.set("#barT", { y: 0 }); gsap.set("#barB", { y: 0 });
  let barAmt = 1; // how far the bars are in (1 = 300 px)
  // re-dress the doc: bars slide in, grade warms, fx up, background softens (amt < 1: the bars only part-way)
  function epicIn(t, d, amt = 1, bg = BG) {
    tl.fromTo("#epicFx", { opacity: 0 }, { opacity: amt, duration: d, ease: "power2.out", ...IR }, t);
    tl.fromTo("#world", { filter: NEUTRAL }, { filter: GRADED, duration: d, ease: "power2.out", ...IR }, t);
    tl.fromTo(bg, { filter: "blur(0px)" }, { filter: "blur(4px)", duration: d, ease: "power2.out", ...IR }, t);
    tl.fromTo("#barT", { y: -300 }, { y: -300 * (1 - amt), duration: d, ease: "power3.out", ...IR }, t);
    tl.fromTo("#barB", { y: 300 }, { y: 300 * (1 - amt), duration: d, ease: "power3.out", ...IR }, t);
    barAmt = amt;
  }
  // the collapse: bars snap out (power3.in), the grade drains, grain/dust gone, the background sharp again
  function epicOut(t, d = 0.26, keepBars = false) {
    tl.fromTo("#epicFx", { opacity: barAmt }, { opacity: 0, duration: d * 0.8, ease: "power2.in", ...IR }, t);
    tl.fromTo("#world", { filter: GRADED }, { filter: NEUTRAL, duration: d, ease: "power2.in", ...IR }, t);
    tl.fromTo(BG, { filter: "blur(4px)" }, { filter: "blur(0px)", duration: d, ease: "power2.in", ...IR }, t);
    if (!keepBars) {
      tl.fromTo("#barT", { y: -300 * (1 - barAmt) }, { y: -300, duration: d, ease: "power3.in", ...IR }, t);
      tl.fromTo("#barB", { y: 300 * (1 - barAmt) }, { y: 300, duration: d, ease: "power3.in", ...IR }, t);
    }
  }
  // light shafts from the window (top left), breathing slowly
  [[60, 0.9], [330, 0.65], [600, 0.45]].forEach(([x, o], i) => {
    $("#shafts").insertAdjacentHTML("beforeend", `<div class="shaft" id="sh${i}" style="left:${x}px;width:${170 + i * 50}px"></div>`);
    gsap.set(`#sh${i}`, { rotation: -26, opacity: o });
    tl.fromTo(`#sh${i}`, { opacity: o, x: 0 }, { opacity: o * 0.55, x: 40, duration: 2.4 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / (2.4 + i * 0.7)), ...IR }, 0);
  });
  // dust motes + a few hair clippings drifting in slow motion (seeded, one long tween each)
  for (let i = 0; i < 30; i++) {
    const x = rnd() * 1080, y = 300 + rnd() * 1320, r = 2 + rnd() * 4, o = 0.35 + rnd() * 0.5;
    $("#dust").insertAdjacentHTML("beforeend", `<div class="mote" id="mt${i}" style="left:${x}px;top:${y}px;width:${r * 2}px;height:${r * 2}px;opacity:${o}"></div>`);
    tl.fromTo(`#mt${i}`, { x: 0, y: 0 }, { x: 60 + rnd() * 90, y: -(40 + rnd() * 120), duration: TOTAL, ease: "none", ...IR }, 0);
  }
  for (let i = 0; i < 6; i++) {
    const x = 380 + rnd() * 520, y = 300 + rnd() * 600, h = 7 + rnd() * 6;
    $("#dust").insertAdjacentHTML("beforeend", `<div class="hairc" id="hc${i}" style="left:${x}px;top:${y}px;height:${h}px;opacity:.75"></div>`);
    tl.fromTo(`#hc${i}`, { y: 0, rotation: rnd() * 180 }, { y: 260 + rnd() * 260, x: -30 + rnd() * 60, rotation: 300 + rnd() * 300, duration: TOTAL, ease: "none", ...IR }, 0);
  }
  // film grain: a noise tile, jumping every 2 frames
  {
    const svgN = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.4 -0.2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>`;
    $("#grain").style.backgroundImage = `url("data:image/svg+xml;utf8,${svgN.replace(/"/g, "'").replace(/#/g, "%23").replace(/%23n\)/, "%23n)")}")`;
    for (let k = 0, t = 0; t < TOTAL; k++, t += 2 / 30) tl.set("#grain", { x: -Math.floor(rnd() * 180), y: -Math.floor(rnd() * 180) }, t);
  }
  // the lower third: KENAN (spaced serif caps) + a rule + "Brko Barber · Sarajevo"
  $("#lt").innerHTML = `<div class="nm">${Z.doc.name.split("").map((ch, i) => `<span id="ltc${i}">${ch}</span>`).join("")}</div><div class="rule" id="ltRule"></div><div class="sb" id="ltSub">${Z.doc.sub}</div>`;
  function ltIn(t) {
    tl.fromTo("#lt", { opacity: 0 }, { opacity: 1, duration: 0.01, ...IR }, t);
    tl.fromTo("#lt .nm span", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.06, ...IR }, t);
    tl.fromTo("#ltRule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power2.inOut", ...IR }, t + 0.15);
    tl.fromTo("#ltSub", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out", ...IR }, t + 0.3);
  }
  const ltOut = (t, d = 0.3) => tl.fromTo("#lt", { opacity: 1 }, { opacity: 0, duration: d, ease: "power1.in", ...IR }, t);
  const ltSnap = (t) => tl.fromTo("#lt", { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "power2.in", ...IR }, t);

  /* ---------- subtitles: serif italic phrases for EPIC lines, the ulica one-word pops for REAL lines ---------- */
  const lineCfg = (id) => Z.vo.find((l) => l.id === id);
  function phrases(id) {
    const cfg = lineCfg(id), ln = T.lines[id], parts = cfg.say.split("|").map((s) => s.trim());
    let off = 0;
    return parts.map((p) => { const i = off; off += p.length + 1; let k = i; while (k < ln.text.length && /[\s…„“"—]/.test(ln.text[k])) k++; return { text: p, t: ln.times[Math.min(k, ln.times.length - 1)] }; });
  }
  let subN = 0;
  function serif(id, endAt, snap) {
    const ps = phrases(id);
    ps.forEach((p, k) => {
      const el = document.createElement("div");
      el.className = "sub"; el.id = "sub" + subN++; el.textContent = p.text;
      $("#subs").appendChild(el);
      const a = k ? p.t - 0.08 : Math.max(0, p.t - 0.12), b = k + 1 < ps.length ? ps[k + 1].t - 0.08 : endAt;
      if (a <= 0.01) gsap.set(el, { autoAlpha: 1 }); // frame 0: "Ovo je Kenan." is already up (the thumbnail)
      else tl.fromTo(el, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out", ...IR }, a);
      if (k + 1 < ps.length) tl.set(el, { autoAlpha: 0 }, b);
      else if (snap) tl.to(el, { autoAlpha: 0, duration: 0.1, ease: "power2.in" }, b);
      else tl.to(el, { autoAlpha: 0, duration: 0.3 }, b);
    });
  }
  function pops(words, brandLast) {
    const host = $("#caps");
    words.forEach((o, i) => {
      const el = document.createElement("div");
      el.className = "cw" + (o.brand ? " brand" : "");
      el.innerHTML = `<span>${o.w}</span>`;
      host.appendChild(el);
      const a = Math.max(0, o.t - 0.03), b = Math.max(a + 0.1, o.next - 0.03);
      tl.set(el, { autoAlpha: 1 }, a);
      tl.fromTo(el, { scale: 0.55 }, { scale: 1, duration: 0.2, ease: "back.out(2.6)", ...IR }, a);
      tl.set(el, { autoAlpha: 0 }, b);
    });
  }
  function wordsOf(id, until) {
    const ln = T.lines[id], out = [], re = /[^\s]+/g; let m;
    while ((m = re.exec(ln.text))) {
      const w = m[0].replace(/[.,:;!?"„“”…—]/g, ""); if (!w) continue;
      const k = m.index + m[0].search(/[^"„“”]/), t = ln.times[Math.max(0, k)];
      if (until != null && t >= until) break;
      out.push({ w, t, id });
    }
    return out;
  }

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Ovo je Kenan. Najbolji fade u gradu. Kenan ima jedan san—" — EPIC. Frame 0 is already pushing in on Kenan (clipper
  // in hand, his client in the chair, slow strokes), the subtitle is up, the lower third writes itself on "Kenan".
  K.cam(S.E1b, 0, c.x1, "sine.out");
  cutBy("kenan", 0.05, c.x1, -12, -40, 0.55);
  eyes("kenan", 6, 2, 0, 0.01);
  serif("v01", c.x1 + 0.12, true);
  ltIn(c.lt1);
  ltOut(c.ltOut1, 0.5);

  // BREAK 1 (the ring lands ON "san"): the doc collapses; whip to the split call. Top: Mirza on his sofa, on speaker. Below:
  // Kenan still cutting, the phone wedged between ear and shoulder.
  epicOut(c.x1);
  K.whip(S.SPK, c.x1 + 0.04);
  tl.set("#split", { autoAlpha: 1 }, c.split1);
  tl.fromTo("#split", { yPercent: -100 }, { yPercent: 0, duration: 0.34, ease: "power3.out", ...IR }, c.split1);
  tl.set(shPh, { opacity: 1 }, c.x1 + 0.2);
  head("kenan", -9, c.x1 + 0.2, 0.2);
  K.mood("kenan", "bored", c.x1 + 0.2);
  eyes("kenan", 8, 3, c.x1 + 0.2);
  cutBy("kenan", c.x1 + 0.1, c.r1, -10, -48, 0.2);
  talk("spM", L0("v02"), T.lines.v02.end, "smile");
  tl.fromTo("#spM .head", { rotation: -3, svgOrigin: "80 170" }, { rotation: 3, svgOrigin: "80 170", duration: 0.5, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, L0("v02"));
  talk("kenan", c.k3, T.lines.v03.end, "bored");
  function L0(id) { return T.lines[id].start; }

  // RESTART 1 → v04 "Kenan ima jedan s—": the split slides away, the bars slide back in, the push re-finds his face.
  tl.to("#split", { yPercent: -100, duration: 0.3, ease: "power3.in" }, c.r1);
  tl.set("#split", { autoAlpha: 0 }, c.r1 + 0.31);
  tl.set(shPh, { opacity: 0 }, c.r1 + 0.15);
  head("kenan", 0, c.r1 + 0.15, 0.2);
  K.mood("kenan", "smile", c.r1 + 0.15);
  eyes("kenan", 6, 2, c.r1 + 0.15);
  epicIn(c.r1, 0.35);
  K.cam(S.E2a, c.r1, 0.4, "power2.out");
  K.cam(S.E2b, c.r1 + 0.4, c.x2 - c.r1 - 0.4, "sine.inOut");
  cutBy("kenan", c.r1 + 0.2, c.x2, -12, -40, 0.55);
  serif("v04", c.x2 + 0.12, true);

  // BREAK 2: the DM ping on "s—": collapse, whip to the counter: the phone's screen edge lights, it buzzes, the bubble floats
  // up "Koliko je fade?" (Adnan); Kenan glances, keeps cutting: "Petnaest."
  epicOut(c.x2);
  K.whip(S.SD, c.x2 + 0.04);
  tl.fromTo("#cphL", { opacity: 0 }, { opacity: 1, duration: 0.05, ...IR }, c.x2 + 0.1);
  tl.fromTo("#cph", { x: 0 }, { x: 4, duration: 0.04, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, c.x2 + 0.1);
  tl.fromTo("#dmB", { autoAlpha: 0, scale: 0.3, y: 60 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.34, ease: "back.out(1.9)", transformOrigin: "20% 100%", ...IR }, c.bub2);
  tl.fromTo("#dmB", { y: 0 }, { y: -14, duration: 1.0, ease: "sine.inOut", yoyo: true, repeat: 1, ...IR }, c.bub2 + 0.34);
  cutBy("kenan", c.x2 + 0.1, c.r2, -10, -48, 0.2);
  eyes("kenan", 9, 0, c.k6 - 0.2);
  head("kenan", 5, c.k6 - 0.2, 0.15);
  talk("kenan", c.k6, T.lines.v06.end, "bored");

  // RESTART 2 → v07 "Kenan im—" (shorter): the bubble pops off, bars in, a new heroic angle.
  tl.to("#dmB", { autoAlpha: 0, scale: 0.6, duration: 0.12 }, c.r2);
  tl.set("#cphL", { opacity: 0 }, c.r2 + 0.1);
  head("kenan", 0, c.r2 + 0.1, 0.15);
  eyes("kenan", 6, 2, c.r2 + 0.1);
  K.mood("kenan", "smile", c.r2 + 0.1);
  epicIn(c.r2, 0.33);
  K.cam(S.E3a, c.r2, 0.38, "power2.out");
  K.cam(S.E3b, c.r2 + 0.38, c.x3 - c.r2 - 0.38, "sine.inOut");
  cutBy("kenan", c.r2 + 0.2, c.x3, -12, -40, 0.55);
  serif("v07", c.x3 + 0.12, true);

  // BREAK 3: the door bell on "im—": collapse, whip to the door: it opens, Senad leans in through it: "Može za deset minuta?"
  // Kenan, not stopping: "Ne može." (head shake); Senad leans back out, the door shuts.
  epicOut(c.x3);
  K.whip(S.SDR, c.x3 + 0.04);
  doorOpen(c.door3);
  K.show("senad", c.lean3 - 0.02, true);
  K.mood("senad", "smile", c.lean3);
  tl.fromTo("#senad", { x: 1253 - 80 + 40, rotation: 0, transformOrigin: "50% 100%" }, { x: 1253 - 80 - 10, rotation: -11, duration: 0.3, ease: "back.out(1.6)", ...IR }, c.lean3);
  eyes("senad", -9, 0, c.lean3);
  talk("senad", L0("v08"), T.lines.v08.end, "smile");
  eyes("kenan", 9, -2, c.lean3 + 0.1);
  head("kenan", 4, c.lean3 + 0.1, 0.15);
  cutBy("kenan", c.x3 + 0.1, c.r3, -10, -48, 0.2);
  talk("kenan", c.no9, T.lines.v09.end, "bored");
  tl.fromTo(q("kenan", "head"), { rotation: 4 }, { rotation: -8, svgOrigin: "80 170", duration: 0.1, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.no9 + 0.05);
  K.mood("senad", "bored", c.no9 + 0.2);
  tl.to("#senad", { x: 1253 - 80 + 40, rotation: 0, duration: 0.22, ease: "power2.in" }, c.bye9);
  K.show("senad", c.bye9 + 0.22, false);
  doorShut(c.bye9 + 0.18);

  // RESTART 3 → v10 "Ken—": the bars only make it part-way in, the face close-up; the voice message cuts him at once.
  head("kenan", 0, c.r3 + 0.05, 0.12);
  eyes("kenan", 6, 2, c.r3 + 0.05);
  K.mood("kenan", "smile", c.r3 + 0.05);
  epicIn(c.r3, 0.3, 0.5);
  ltIn(c.r3 + 0.02);
  K.cam(S.E4a, c.r3, 0.32, "power2.out");
  K.cam(S.E4b, c.r3 + 0.32, Math.max(0.1, c.x4 - c.r3 - 0.32), "sine.inOut");
  serif("v10", c.x4 + 0.1, true);

  // BREAK 4: the voice message pops on the counter phone and auto-plays: "4:12", the waveform crawls; Edin rambles on. The
  // grade drains but the half-in bars and the title STAY (stuck): the doc is broken now.
  epicOut(c.x4);
  ltSnap(c.x4);
  K.whip(S.VM, c.x4 + 0.02);
  K.cam(S.VMb, c.x4 + 0.36, c.k13 - 0.16 - c.x4 - 0.36, "sine.inOut");
  tl.fromTo("#cphL", { opacity: 0 }, { opacity: 1, duration: 0.05, ...IR }, c.x4 + 0.08);
  tl.fromTo("#vmB", { autoAlpha: 0, scale: 0.3, y: 60 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.34, ease: "back.out(1.9)", transformOrigin: "20% 100%", ...IR }, c.vm4);
  // it plays: the first bars of the waveform fill, slowly (4 seconds of 4:12)
  [0, 1, 2].forEach((i) => tl.set(`#vw${i}`, { backgroundColor: "#141414" }, c.vm4 + 0.35 + i * 1.3));
  cutBy("kenan", c.x4 + 0.1, c.loose, -10, -48, 0.2);
  eyes("kenan", 9, 2, c.vm4 + 0.3);
  K.mood("kenan", "bored", c.vm4 + 0.3);

  // RE-HOOK v12 "Četiri minute?! Ja ovo više ne mogu snimati." — the narrator loses it: on "Četiri" the top bar's right end
  // comes loose and swings down; on "Ja ovo" it falls through the frame and lands (thud, the frame shakes), the bottom bar
  // slides off, KENAN's letters drop one by one; the voice message is cut on "snimati".
  // (owner r2: the falling letterbox bar gag removed; the doc already collapsed at break 4 like every other break)
  K.mood("kenan", "confused", c.loose + 0.1);
  eyes("kenan", -4, -8, c.loose + 0.1);
  head("kenan", -6, c.fall + 0.1, 0.2);
  tl.to("#vmB", { autoAlpha: 0, scale: 0.7, duration: 0.14, ease: "power2.in" }, c.vmOff);
  tl.set("#cphL", { opacity: 0 }, c.vmOff);

  // v13 "Onda je Kenan stavio termine u Chairo." — REAL, calm: the fallen bar is swept off with the whip; Kenan, phone in
  // both hands, a deep breath, puts his free times in; on "u Chairo" whip home to Mirza.
  K.whip(S.K13, c.k13 - 0.16);
  tl.set("#lt", { opacity: 0 }, c.k13);
  tl.set(q("kenan", "armR"), { rotation: 0, svgOrigin: "132 198" }, c.k13 - 0.1);
  head("kenan", 0, c.k13 - 0.05, 0.15);
  K.phonePose("kenan", c.k13, true);
  eyes("kenan", 0, 7, c.k13);
  K.mood("kenan", "bored", c.k13);
  tl.fromTo(q("kenan", "upper"), { y: 0 }, { y: -10, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 1, ...IR }, c.k13 + 0.1);
  tl.fromTo(q("kenan", "pglow"), { opacity: 0.6 }, { opacity: 1, duration: 0.12, yoyo: true, repeat: 5, ...IR }, c.k13 + 0.6);
  K.mood("kenan", "smile", c.k13 + 1.0);
  K.cam(S.K13b, c.k13 + 0.18, c.whip14 - c.k13 - 0.18, "sine.inOut");

  /* ---------- the phone (screen space; the kit size) with the real client booking flow (preko-puta v09) ---------- */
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

  // v14 "Sad raja sama vidi kad je slobodan, i zakaže." — THE TURN at Mirza's (his normal day: sofa, TV game, headphones):
  // his phone up: 1/3 Kenan → Nastavi → 2/3 the drum rolls to Fade → Nastavi → 3/3 danas, the free times (17:00 first), the
  // stripe passes them → "Zakaži · 15 KM" → Zakazano. One person, one app sequence, every counted step shown.
  K.phonePose("mirzaH", c.whip14, true);
  K.whip(SH.H2, c.whip14);
  K.cam(S.H2b, c.whip14 + 0.34, c.w15 - c.whip14 - 0.34, "sine.inOut");
  K.phonePose("kenan", c.whip14 + 0.17, false);
  rise(c.phone14);
  K.mood("mirzaH", "smile", c.phone14 + 0.2);
  eyes("mirzaH", 0, 6, c.phone14);
  K.sway("mirzaH", c.phone14 + 0.3, c.w15 - 0.1, 2);
  const G = Screens.GEO;
  const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
  const title1 = line("#tl0", ["Kod koga ćeš?"]);
  const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, { opacity: 1 }); gsap.set(`#bd${i}`, { width: 18, opacity: 1 }); });
  tl.fromTo("#bc0", { scale: 0.9, opacity: 0 }, { scale: 0.9, opacity: 0, duration: 0.001, ...IR }, c.phone14 - 0.05); // hidden until its pop (same bug)
  tl.fromTo("#bc0", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.6)", ...IR }, c.phone14 + 0.12);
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
  touchTap(c.tapB, 195, 785, "#cta");
  const S2 = stepChange(c.tapB + 0.06, "#b-barber", "#b-service", 2);
  flip(title1, "visibility", "inherit", "hidden", S2);
  const mk = (sel, parts) => { const d = document.createElement("div"); d.innerHTML = Screens.titleHTML(parts, 28); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(d); return d; };
  const t2a = mk("#tl0", [{ mark: B.title[0] }, B.title[1]]);
  const t2b = mk("#tl1", [{ mark: B.title[2] }, B.title[3]]);
  const t3 = mk("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }]);
  flip(t2a, "visibility", "hidden", "inherit", S2);
  const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
  const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
  function rowPose(row, pos, h) {
    const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
    const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
    return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
  }
  function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
  function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
  const sv = { at: c.svc, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
  touchTap(c.tapS, 195, 785, "#cta");
  const S3 = stepChange(c.tapS + 0.06, "#b-service", "#b-time", 3);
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
    tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.55, ease: "power2.inOut", ...IR }, c.free);
    tl.set("#stripeT", { opacity: 0 }, c.free + 0.57);
  }
  touchTap(c.tapZ, 195, 785, "#cta");
  const tb = c.done - 0.02;
  tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
  // (owner r3: "fully renders, then staggers") the items are hidden the moment the screen shows: with immediateRender:false
  // a stagger's from-state only applies when each tween starts, so before that every item showed at full opacity.
  tl.fromTo("#done .rise, #done .rise2, #done .rise3, #done .rise4", { opacity: 0, y: -25 }, { opacity: 0, y: -25, duration: 0.001, ...IR }, tb - 0.002);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
  [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, tb + d));
  {
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut" }, tb + 0.24);
  }
  K.mood("mirzaH", "happy", tb + 0.1);
  tl.to(q("mirzaH", "upper"), { y: 14, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 1 }, tb + 0.1);

  // v15 "Ovo je Kenan. Kenan ima jedan san: da završi rečenicu." — PAYOFF, the doc again (bars glide in, the bed huge): the
  // clock at 17:00, Mirza in Kenan's chair in his own cape, Kenan cutting in peace, his phone lies silent on the counter.
  // The narrator finishes, uninterrupted; Kenan smiles on "miru". The glass CTA comes down over the still-playing scene.
  drop(c.w15 - 0.12);
  K.whip(S.P15a, c.w15);
  const W15 = c.w15 + 0.17;
  K.show("c1", W15, false); tl.set("#cape1", { autoAlpha: 0 }, W15);
  K.show("mirzaC", W15, true);
  K.sit("mirzaC", W15, 0.01, "chair");
  tl.set("#capeM", { autoAlpha: 1, y: K.TOP + 6 }, W15);
  K.mood("mirzaC", "smile", W15);
  eyes("mirzaC", -4, 2, W15);
  K.phonePose("mirzaH", W15, false);
  K.phonePose("kenan", W15, false);
  K.mood("kenan", "smile", W15);
  eyes("kenan", 6, 3, W15);
  clockSet(HM(17, 0), W15);
  tl.set(BG_NOCLOCK, { filter: "blur(0px)" }, W15);
  tl.set("#clock", { filter: "blur(0px)" }, W15);
  // the doc look comes back (the clock stays sharp: 17:00 must read)
  tl.set("#barT", { rotation: 0 }, W15);
  epicIn(c.w15 + 0.12, 0.6, 1, BG_NOCLOCK);
  tl.set("#lt .nm span, #ltRule, #ltSub", { y: 0, x: 0, rotation: 0 }, W15);
  ltIn(c.lt15);
  K.cam(S.P15b, c.w15 + 0.34, TOTAL - c.w15 - 0.34, "sine.inOut");
  cutBy("kenan", W15 + 0.1, TOTAL, -12, -40, 0.55);
  K.mood("kenan", "happy", c.smile);
  K.mood("mirzaC", "happy", c.smile + 0.1);
  serif("v15", c.card - 0.05, false);
  ltOut(c.card - 0.2, 0.25);

  /* ---------- REAL captions: the ulica one-word pops (client + Kenan lines, the broken narrator, the turn) ---------- */
  {
    const ids = Z.vo.filter((l) => l.mode === "pop").map((l) => l.id);
    let words = [];
    ids.forEach((id) => { words = words.concat(wordsOf(id, id === "v11" ? T.lines.v12.start - 0.05 : null)); });
    words.sort((a, b) => a.t - b.t);
    words.forEach((w, i) => {
      const ln = T.lines[w.id], nextSame = words[i + 1];
      // a word shows until the next word, but never past its own line's end + 0.35 s (the epic subtitles take over)
      w.next = Math.min(nextSame ? nextSame.t : ln.end + 0.35, ln.end + 0.35);
      if (w.id === "v11") w.next = Math.min(w.next, T.lines.v12.start);
      w.brand = w.w === "Chairo";
    });
    pops(words);
  }

  /* ====================================== END BEATS ====================================== */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
