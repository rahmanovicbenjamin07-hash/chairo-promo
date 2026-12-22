/* The whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues + the voice's word
   times), so a new voice take re-times the picture by itself. Camera framings (SH) are world positions measured from
   the reference frames (source/reference.mp4, 720 px → ×1.5); they are places, not times.

   Seek-safe: no Math.random / Date.now / setTimeout; everything that moves is a tl.* tween. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const TOTAL = T.total;
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  const IR = { immediateRender: false };

  World.build($("#world"));

  /* ================= camera ================= */
  // s = scale, (wx, wy) = the world point at the frame centre (540, 960)
  const SH = {
    wide0: { s: 0.43, wx: 650, wy: 760 },   // 0.0 s: street, the shop building itself
    A: { s: 1.05, wx: 853, wy: 987 },        // line 2: barber + chair
    B: { s: 0.73, wx: 640, wy: 860 },        // line 3: the crowd pours in
    C: { s: 1.0, wx: 560, wy: 975 },         // line 4: couch
    D: { s: 0.88, wx: 575, wy: 1000 },       // line 5: waiting
    E: { s: 1.0, wx: 540, wy: 851 },         // lines 6–7: notebook (its top sits below the caption; notebook raised 24 in v3)
    F: { s: 1.38, wx: 520, wy: 769 },        // line 8: lines fly to the phones (notebook below the caption)
    H: { s: 1.0, wx: -890, wy: 960 },        // line 9: home
    Hd: { s: 1.07, wx: -890, wy: 990 },      // line 9: the slow push-in on Mirza that ends it (v6)
    // with the phone up (v4: smaller and higher, top edge at screen y ≈ 857) the figures sit just above it, under the caption:
    G: { s: 1.0, wx: 917, wy: 1153 },        // line 10: shop, the barber cutting, client's head at screen y ≈ 715
    H2: { s: 1.0, wx: -890, wy: 1151 },      // lines 11–12: home, Mirza on the sofa (hair ≈ 40 px under the caption), his hands + phone just behind the big one
    M: { s: 0.62, wx: 60, wy: 880 },         // line 13: following him down the street
    I: { s: 0.94, wx: 835, wy: 951 },        // lines 13–14: he sits in the chair
    wide: { s: 0.418, wx: 395, wy: 675 },    // line 14 → end: the street again
  };
  let cur = SH.wide0;
  gsap.set("#zoom", { scale: cur.s });
  gsap.set("#world", { x: -cur.wx, y: -cur.wy });
  function cam(to, t, d, ease, blur) {
    const from = cur;
    tl.fromTo("#zoom", { scale: from.s }, { scale: to.s, duration: d, ease: ease || "power2.inOut", ...IR }, t);
    tl.fromTo("#world", { x: -from.wx, y: -from.wy }, { x: -to.wx, y: -to.wy, duration: d, ease: ease || "power2.inOut", ...IR }, t);
    if (blur) {
      tl.fromTo("#cam", { filter: "blur(0px)" }, { filter: `blur(${blur}px)`, duration: d * 0.5, ease: "power1.in", ...IR }, t);
      tl.fromTo("#cam", { filter: `blur(${blur}px)` }, { filter: "blur(0px)", duration: d * 0.5, ease: "power1.out", ...IR }, t + d * 0.5);
      tl.set("#cam", { filter: "none" }, t + d + 0.01);
    }
    cur = to;
  }

  /* ================= people ================= */
  const S = World.SKIN;
  const LOOK = {
    kenan: { shirt: "#F4F4F0", hair: "short", hairC: "#1f1612", beard: "#1f1612", apron: "#1E6B47", skin: S.b, clipper: true, browC: "#1f1612" },
    c1: { shirt: "#3FB08E", hair: "side", hairC: "#5A3A22", skin: S.a },
    sage: { shirt: "#9DB384", hair: "fade", hairC: "#2a1d15", skin: S.b },
    mirza: { shirt: "#F08A3C", hair: "curly", hairC: "#151515", skin: S.c, browC: "#151515" },
    senad: { shirt: "#8E5BD0", hair: "short", hairC: "#3b2a1d", skin: S.a },
    adnan: { shirt: "#4A8BD6", hair: "side", hairC: "#6b4a2c", skin: S.a },
    edin: { shirt: "#F2C230", hair: "bald", hairC: "#3b2a1d", skin: S.d },
    red: { shirt: "#E04848", hair: "buzz", hairC: "#1f1612", skin: S.b },
  };
  const TOP = World.FEET - 432; // person box top when standing on the floor
  function addP(id, look, z, x, vis) {
    const w = document.createElement("div");
    w.className = "wo"; w.id = id; w.style.zIndex = z;
    w.innerHTML = World.person(id + "_p", look);
    $("#world").appendChild(w);
    gsap.set(w, { x: x - 80, y: TOP, autoAlpha: vis ? 1 : 0 });
    return w;
  }
  function addCape(id, z, x) {
    const w = document.createElement("div");
    w.className = "wo"; w.id = id; w.style.zIndex = z;
    w.innerHTML = World.cape(id + "_c");
    $("#world").appendChild(w);
    gsap.set(w, { x: x - 80, y: TOP + 6, autoAlpha: 0 }); // the chair's seated offset (SIT.chair.up)
  }
  const q = (id, cls) => document.querySelector("#" + id + " ." + cls);
  const CHAIRX = 977;
  addP("kenan", LOOK.kenan, 13, 862, true);
  addP("c1", LOOK.c1, 22, -260, false);
  addP("sage", LOOK.sage, 16, -260, false);
  addCape("cape1", 17, CHAIRX); addCape("capeS", 17, CHAIRX); addCape("capeM", 17, CHAIRX);
  const CROWD = ["mirza", "senad", "adnan", "edin", "red"];
  const STAND = [300, 400, 500, 600, 700], SEAT = [338, 446, 554, 662];
  CROWD.forEach((id, i) => addP(id, LOOK[id], 22 - i * 0, -300, false));
  addP("mirzaH", LOOK.mirza, 11, -890, true);

  // moods: which face groups show
  const FACE = ["eyesO", "eyesH", "eyesB", "browN", "browA", "browS", "mS", "mG", "mF", "mD", "mO"];
  const MOOD = {
    smile: ["eyesO", "browN", "mS"], happy: ["eyesH", "browN", "mG"], bored: ["eyesB", "browS", "mF"],
    angry: ["eyesO", "browA", "mD"], confused: ["eyesO", "browS", "mO"], laugh: ["eyesH", "browN", "mG"],
  };
  function mood(id, m, t) { FACE.forEach((g) => tl.set(q(id, g), { opacity: MOOD[m].includes(g) ? 1 : 0 }, t)); }
  // seated: the body drops only until the belt meets the seat (v3: sitting tall, torso clearly above the seat);
  // chair seat top = world 1090 (belt at 1108, hidden by the seat front), couch/sofa cushion top ≈ 1070–1086 (belt 1126)
  const SIT = { chair: { up: 6, legs: 0.9 }, couch: { up: 24, legs: 0.76 } };
  function sit(id, t, d, k) {
    const S = SIT[k || "couch"];
    tl.fromTo(q(id, "upper"), { y: 0 }, { y: S.up, duration: d || 0.3, ease: "power2.inOut", ...IR }, t);
    tl.fromTo(q(id, "legs"), { scaleY: 1 }, { scaleY: S.legs, svgOrigin: "80 432", duration: d || 0.3, ease: "power2.inOut", ...IR }, t);
  }
  function stand(id, t, d, k) {
    const S = SIT[k || "couch"];
    tl.fromTo(q(id, "upper"), { y: S.up }, { y: 0, duration: d || 0.25, ease: "power2.out", ...IR }, t);
    tl.fromTo(q(id, "legs"), { scaleY: S.legs }, { scaleY: 1, svgOrigin: "80 432", duration: d || 0.25, ease: "power2.out", ...IR }, t);
  }
  // walk: the box slides, the legs swing, the body bobs (front-facing, like the reference)
  function walk(id, x0, x1, t, d, ease) {
    tl.fromTo(`#${id}`, { x: x0 - 80 }, { x: x1 - 80, duration: d, ease: ease || "none", ...IR }, t);
    const n = Math.max(2, Math.round(d / 0.16));
    const st = d / n;
    tl.fromTo(q(id, "legL"), { rotation: -16, svgOrigin: "63 300" }, { rotation: 16, svgOrigin: "63 300", duration: st, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, t);
    tl.fromTo(q(id, "legR"), { rotation: 16, svgOrigin: "97 300" }, { rotation: -16, svgOrigin: "97 300", duration: st, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, t);
    tl.fromTo(q(id, "upper"), { y: 0 }, { y: -7, duration: st / 2, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, t);
    tl.set([q(id, "legL"), q(id, "legR")], { rotation: 0 }, t + d);
    tl.set(q(id, "upper"), { y: 0 }, t + d);
  }
  // stride: a stepping walk to the right, seen in profile. Per step the swing leg goes back → front with its foot
  // lifted, the stance leg front → back on the ground; the body rises mid-step and leans a little into the walk.
  function stride(id, a, b) {
    const n = Math.max(2, Math.round((b - a) / 0.17)), st = (b - a) / n, A = 20;
    const L = q(id, "legL"), R = q(id, "legR"), U = q(id, "upper");
    for (let i = 0; i < n; i++) {
      const t = a + i * st, sw = i % 2 ? R : L, sn = i % 2 ? L : R, so = (e) => (e === L ? "63 300" : "97 300");
      const from = i === 0 ? 0 : A;
      tl.fromTo(sw, { rotation: from, svgOrigin: so(sw) }, { rotation: -A, svgOrigin: so(sw), duration: st, ease: "sine.inOut", ...IR }, t);
      tl.fromTo(sw, { y: 0 }, { y: -16, duration: st / 2, ease: "sine.out", yoyo: true, repeat: 1, ...IR }, t);
      tl.fromTo(sn, { rotation: i === 0 ? 0 : -A, svgOrigin: so(sn) }, { rotation: A, svgOrigin: so(sn), duration: st, ease: "sine.inOut", ...IR }, t);
      tl.fromTo(U, { y: 0 }, { y: -9, duration: st / 2, ease: "sine.out", yoyo: true, repeat: 1, ...IR }, t);
    }
    tl.fromTo(U, { rotation: 0, svgOrigin: "80 300" }, { rotation: 4, svgOrigin: "80 300", duration: 0.2, ease: "power2.out", ...IR }, a);
    const last = (n - 1) % 2 ? R : L; // its swing leg ends in front (−A), the other behind (+A)
    [L, R].forEach((e) => tl.fromTo(e, { rotation: e === last ? -A : A, svgOrigin: e === L ? "63 300" : "97 300" }, { rotation: 0, svgOrigin: e === L ? "63 300" : "97 300", duration: 0.12, ease: "power2.out", ...IR }, b));
    tl.fromTo(U, { rotation: 4 }, { rotation: 0, svgOrigin: "80 300", duration: 0.12, ease: "power2.out", ...IR }, b);
  }
  const show = (id, t, on) => tl.set(`#${id}`, { autoAlpha: on ? 1 : 0 }, t);
  const posX = (id, x, t) => tl.set(`#${id}`, { x: x - 80 }, t);
  // the barber's clipper strokes (cordless; up the side, flick out) while a client is in the chair
  function cutting(a, b) {
    const n = Math.max(2, Math.round((b - a) / 0.22));
    tl.fromTo(q("kenan", "armR"), { rotation: -10, svgOrigin: "132 198" }, { rotation: -48, svgOrigin: "132 198", duration: (b - a) / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set(q("kenan", "armR"), { rotation: 0 }, b);
  }
  const phonePose = (id, t, on) => { tl.set(q(id, "armsDown"), { opacity: on ? 0 : 1 }, t); tl.set(q(id, "armsPhone"), { opacity: on ? 1 : 0 }, t); };

  /* ================= 1. the shop builds itself; push in =================
     v5 (owner: "see how the elements appear with bounce, elastic easing… copy those first few seconds"): every curve below is
     MEASURED from source/reference.mp4, frame by frame at 30 fps (frames shop-stabilised against the facade's floor corners, then
     each element fitted for y, scale x / y; table in REVIEW.md round 5). Values are per reference frame from the element's cue,
     played back frame-exact (one linear segment per 1/30 s, so every rendered frame lands on the measured value).
     K = world px per reference px (shop-stabilised, 720-wide reference at its built framing). */
  {
    const K = 2.8, FR = 1 / 30;
    // kf: per-frame keyframes. track = { prop: [v0, v1, …] } (one value per frame from t0); all props tween together
    const kf = (sel, t0, track, extra) => {
      const props = Object.keys(track), n = track[props[0]].length;
      const at = (k) => Object.fromEntries(props.map((p) => [p, track[p][k]]));
      gsap.set(sel, { ...at(0), ...(extra || {}) });
      for (let k = 0; k + 1 < n; k++) tl.fromTo(sel, at(k), { ...at(k + 1), duration: FR, ease: "none", ...IR }, t0 + k * FR);
    };
    const px = (a) => a.map((v) => v * K);
    // facade grows up out of the ground, from its floor line: scaleY 0 → .36 → .77 → 1.0 → 1.11 → 1.11 → 1.07 → 1.02 → .99 → 1
    kf("#facade", c.bFacade, { scaleY: [0, 0.36, 0.77, 1.0, 1.11, 1.11, 1.07, 1.02, 0.99, 1] }, { transformOrigin: "50% 100%" });
    // cornice: hangs high from frame 0, drops (f6 → f8), catches at ≈ −40 for two frames, lands (f11), one small bounce, settles
    kf("#cornice", c.bCornice, { y: px([-210, -155, -46, -38, -49, -2, -10, 2, 2, 2, 1, 0]) });
    gsap.set("#cornice", { y: -210 * K });
    // sign: shows mid-air at f11 and falls with a bounce.out shape (lands f14, bounces 71 px, lands f17, bounces 18 px, settles f20)
    gsap.set("#sign", { autoAlpha: 0 });
    tl.set("#sign", { autoAlpha: 1 }, c.bSign);
    kf("#sign", c.bSign, { y: px([-294, -230, -110, -22, -71, -66, -6, -18, -1, 1, 0]) });
    // pendant lamps unroll from the cornice on their cords, stretching past full length and springing back (scale from the top);
    // their light cones fade in as they reach full length
    gsap.set(".pend", { autoAlpha: 0 });
    document.querySelectorAll(".pend").forEach((el, i) => {
      if (i % 2 === 0) {
        tl.set(el, { autoAlpha: 1 }, c.bLamps + FR);
        kf(el, c.bLamps, { scaleY: [0, 0.5, 0.82, 1.04, 1.17, 1.1, 1.02, 0.95, 0.94, 1], scaleX: [0, 0.6, 0.9, 1.02, 1.06, 1.03, 1.02, 0.97, 0.95, 1] }, { transformOrigin: "50% 0%" });
      } else tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 * FR, ease: "none", ...IR }, c.bLamps + 2 * FR);
    });
    // props pop one after another with an elastic overshoot (0 → ~.8 → ~1.1 → back to 1 within ~6 frames).
    // Wall pieces scale from their centre; the mirror (with its shelf) and the chair, plant from their feet.
    // [selector, first frame after c.bProps, scale per frame, transform origin]
    const props = [
      ["#prices", -1, [0, 0.3, 0.845, 1.065, 1.115, 1.06, 1.005, 0.99, 1], "50% 50%"],
      ["#clock", 0, [0, 0.15, 0.81, 1.055, 1.11, 1.065, 1.005, 1], "50% 50%"],
      ["#mirror", 1, [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1], "50% 100%"],
      ["#counter", 1, [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1], "-133px 40px"], // its shelf: same pivot as the mirror (world 977, 1000)
      ["#pole", 3, [0, 0.65, 1.0, 1.04, 1], "50% 50%"],
      ["#chairBack", 2, [0, 0.05, 0.66, 0.93, 1.02, 1], "90px 490px"], // both chair halves scale about the chair's foot (world 977, 1230)
      ["#chairFront", 2, [0, 0.05, 0.66, 0.93, 1.02, 1], "110px 290px"],
      ["#plant", 4, [0, 0.67, 0.97, 0.99, 1], "50% 100%"],
    ];
    props.forEach(([p, f, v, o]) => kf(p, c.bProps + f * FR, { scale: v }, { transformOrigin: o }));
    // the barber: shows mid-air at f20 and drops with the same bounce shape as the sign (lands f23, bounces 60 px, lands f26)
    gsap.set("#kenan", { y: TOP, autoAlpha: 0 });
    tl.set("#kenan", { autoAlpha: 1 }, c.bKenan);
    kf("#kenan", c.bKenan, { y: px([-244, -198, -100, -21, -60, -46, -8, -9, -1, 0]).map((v) => TOP + v) });
    gsap.set("#couch", { autoAlpha: 0 });
    gsap.set("#notebook", { autoAlpha: 0 });
    // camera: during the build it slowly zooms in on the shop (×1.222 about the shop's floor line, f5 → f25, measured per frame),
    // then holds until the push (f31 → f45; measured progress of the sign's top edge, used as the ease)
    {
      const Zm = [1, 1.0027, 1.0053, 1.0106, 1.0159, 1.024, 1.0344, 1.0476, 1.0635, 1.082, 1.1032, 1.1244, 1.1429, 1.1587, 1.1746, 1.1852, 1.1958, 1.2063, 1.2116, 1.2169, 1.2222];
      const F = { x: 546, y: 1152 }; // the zoom's fixed point on screen (reference 364, 768 × 1.5)
      const st = Zm.map((z) => { const s = cur.s * z, wfx = cur.wx + (F.x - 540) / cur.s, wfy = cur.wy + (F.y - 960) / cur.s; return { s, wx: wfx - (F.x - 540) / s, wy: wfy - (F.y - 960) / s }; });
      for (let k = 0; k + 1 < st.length; k++) {
        tl.fromTo("#zoom", { scale: st[k].s }, { scale: st[k + 1].s, duration: FR, ease: "none", ...IR }, c.zoomB + k * FR);
        tl.fromTo("#world", { x: -st[k].wx, y: -st[k].wy }, { x: -st[k + 1].wx, y: -st[k + 1].wy, duration: FR, ease: "none", ...IR }, c.zoomB + k * FR);
      }
      cur = st[st.length - 1];
      const P = [0, 0.01, 0.035, 0.083, 0.167, 0.313, 0.521, 0.667, 0.764, 0.844, 0.903, 0.948, 0.976, 0.993, 1];
      const pushEase = (t) => { const x = t * (P.length - 1), i = Math.min(P.length - 2, Math.floor(x)); return P[i] + (P[i + 1] - P[i]) * (x - i); };
      cam(SH.A, c.push1, (P.length - 1) * FR, pushEase, 4);
    }
    // the sign's bulbs: a marquee chase (one of every three dark, stepping along) for the whole film, on the timeline
    const n = Math.ceil(TOTAL / c.chase);
    for (let k = 0; k <= n; k++) {
      tl.set(".bl.b" + (k % 3), { opacity: 0 }, k * c.chase);
      tl.set(".bl.b" + ((k + 2) % 3), { opacity: 1 }, k * c.chase);
    }
  }

  /* ================= 2. one client ================= */
  {
    show("c1", c.c1walk, true);
    walk("c1", 140, 780, c.c1walk, c.c1sit - 0.12 - c.c1walk, "power1.out");
    tl.fromTo("#c1", { x: 780 - 80 }, { x: CHAIRX - 80, duration: 0.22, ease: "power2.out", ...IR }, c.c1sit - 0.12);
    tl.set("#c1", { zIndex: 16 }, c.c1sit - 0.12);
    sit("c1", c.c1sit - 0.1, 0.22, "chair");
    tl.fromTo("#cape1", { autoAlpha: 0, y: TOP - 18 }, { autoAlpha: 1, y: TOP + 6, duration: 0.18, ease: "power2.out", ...IR }, c.c1sit + 0.05);
    cutting(c.c1cut - 0.05, c.c1leave - 0.05);
    mood("kenan", "smile", 0);
    mood("c1", "happy", c.c1cut + 0.2);
    tl.set("#cape1", { autoAlpha: 0 }, c.c1leave - 0.05);
    stand("c1", c.c1leave - 0.05, 0.18, "chair");
    tl.set("#c1", { zIndex: 22 }, c.c1leave);
    walk("c1", CHAIRX, 120, c.c1leave + 0.1, 0.95, "power1.in");
    show("c1", c.c1leave + 1.06, false);
  }

  /* ================= 3. the crowd ================= */
  {
    cam(SH.B, c.pull3, 0.5, "power2.inOut");
    // a client takes the chair as it "blows up"
    show("sage", c.boom - 0.45, true);
    walk("sage", -120, CHAIRX, c.boom - 0.45, 0.5, "power1.out");
    sit("sage", c.boom + 0.02, 0.2, "chair");
    tl.fromTo("#capeS", { autoAlpha: 0, y: TOP - 18 }, { autoAlpha: 1, y: TOP + 6, duration: 0.18, ...IR }, c.boom + 0.12);
    cutting(c.boom + 0.3, c.whip9);
    // everyone else, one per word
    CROWD.forEach((id, i) => {
      // v7: the first one sets off as the chair client's cape lands at the latest (the take's long "eksplodirao" left a gap)
      const arrive = c.crowd[i], t0 = i ? arrive - 0.6 : Math.min(arrive - 0.6, c.boom + 0.3);
      show(id, t0, true);
      walk(id, -160, STAND[i], t0, arrive - t0, "power1.out");
    });
  }

  /* ================= 4. the couch drops, fills up ================= */
  {
    cam(SH.C, c.push4, Math.max(0.45, c.couch - 0.1 - c.push4), "power2.inOut"); // v7: lands just before the couch drops
    tl.fromTo("#couch", { autoAlpha: 1, y: -1300 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "bounce.out", ...IR }, c.couch - 0.2);
    CROWD.slice(0, 4).forEach((id, i) => {
      tl.fromTo(`#${id}`, { x: STAND[i] - 80 }, { x: SEAT[i] - 80, duration: 0.25, ...IR }, c.fill + i * c.fillStep);
      tl.set(`#${id}`, { zIndex: 20 }, c.fill + i * c.fillStep);
      sit(id, c.fill + i * c.fillStep, 0.28);
    });
    CROWD.forEach((id) => mood(id, "smile", 0));
  }

  /* ================= 5. two hours: the clock spins, they get bored, one boils over, everyone leaves fast ================= */
  {
    cam(SH.D, c.pull5, 0.5, "power2.inOut");
    tl.fromTo("#hMin", { rotation: 0, svgOrigin: "0 0" }, { rotation: 720, svgOrigin: "0 0", duration: c.waitEnd - c.wait, ease: "power1.inOut", ...IR }, c.wait);
    tl.fromTo("#hHour", { rotation: 300, svgOrigin: "0 0" }, { rotation: 360, svgOrigin: "0 0", duration: c.waitEnd - c.wait, ease: "power1.inOut", ...IR }, c.wait);
    gsap.set("#hHour", { rotation: 300, svgOrigin: "0 0" });
    gsap.set("#hSec", { rotation: 40, svgOrigin: "0 0" });
    CROWD.slice(0, 4).forEach((id, i) => mood(id, "bored", c.bored + i * 0.05));
    // heads droop a little while they wait
    CROWD.slice(0, 4).forEach((id, i) => tl.fromTo(q(id, "head"), { rotation: 0, svgOrigin: "80 170" }, { rotation: i % 2 ? 5 : -5, svgOrigin: "80 170", duration: 0.5, ease: "sine.inOut", ...IR }, c.bored + 0.05 * i));
    // the standing one boils over: face flushes red from the chin up, steam puffs rise off his head, he hops with stress
    mood("red", "angry", c.angry);
    tl.fromTo(q("red", "flush"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out", ...IR }, c.angry);
    const steamEnd = c.leave5 + 0.35, cyc = 0.5;
    [0, 1, 2].forEach((k) => {
      const pf = q("red", "p" + k), t0 = c.angry + 0.12 + k * 0.17, reps = Math.max(1, Math.floor((steamEnd - t0) / cyc));
      const dx = k === 0 ? -14 : k === 1 ? 14 : 0;
      tl.fromTo(pf, { opacity: 0, scale: 0.35, x: 0, y: 0 }, { keyframes: [{ opacity: 0.95, scale: 0.8, x: dx * 0.5, y: -26, duration: cyc * 0.35, ease: "power1.out" }, { opacity: 0, scale: 1.25, x: dx, y: -70, duration: cyc * 0.65, ease: "sine.in" }], repeat: reps - 1, ...IR }, t0);
      tl.set(pf, { opacity: 0 }, t0 + reps * cyc);
    });
    tl.fromTo("#red", { y: TOP }, { y: TOP - 26, duration: 0.1, ease: "power2.out", repeat: 5, yoyo: true, ...IR }, c.angry + 0.15);
    // everyone leaves, quickly: he storms off first (in front), the four on the couch jump up and hurry out after him
    tl.set("#red", { zIndex: 24 }, c.leave5);
    walk("red", STAND[4], -300, c.leave5, 0.36, "power2.in");
    show("red", c.leave5 + 0.4, false);
    CROWD.slice(0, 4).forEach((id, i) => {
      const t = c.leave5 + 0.1 + i * 0.05;
      mood(id, "angry", t - 0.04);
      tl.set(`#${id}`, { zIndex: 22 }, t);
      tl.to(q(id, "head"), { rotation: 0, svgOrigin: "80 170", duration: 0.1 }, t);
      stand(id, t, 0.12);
      walk(id, SEAT[i], -300, t + 0.1, 0.42, "power2.in");
    });
  }

  /* ================= 6. the notebook; the next four come in and sit ================= */
  {
    cam(SH.E, c.push6, 0.45, "power2.inOut");
    tl.fromTo("#notebook", { autoAlpha: 0, scale: 0.4, rotation: -8, transformOrigin: "50% 50%" }, { autoAlpha: 1, scale: 1, rotation: -2, duration: 0.4, ease: "back.out(1.8)", ...IR }, c.book);
    const n = Z.notebook.length, span = (c.iconBook + 0.35 - c.write) / n;
    for (let i = 0; i < n; i++) tl.fromTo(`#nbr${i}`, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: span * 0.95, ease: "none", ...IR }, c.write + i * span);
    for (let i = 0; i < n; i++) gsap.set(`#nbr${i}`, { clipPath: "inset(0 100% 0 0)" });
    for (let i = 0; i < n; i++) tl.set(`#nbr${i}`, { clipPath: "none" }, c.write + (i + 1) * span); // written: no clip (the times pulse past it)
    // the couch was empty; as each name is written, that client walks in and sits ("opet su svi tu")
    CROWD.slice(0, 4).forEach((id, i) => {
      const t = c.back + i * span, d = 0.45;
      mood(id, "smile", t);
      walk(id, -220, SEAT[i], t, d, "power2.out");
      tl.set(`#${id}`, { zIndex: 20 }, t + d);
      sit(id, t + d - 0.04, 0.2);
    });
  }

  /* ================= 7. still sitting there: he wrote all four on the same 17:00 ================= */
  {
    // the notebook steps back a little (smaller, up into the gap under the caption) to make room for the "?" over their heads
    // v6: from the line's first word ("Ali") until the "?" pops (v5: 0.3 s at c.q − 0.2, after a 0.4 s hold)
    tl.to("#notebook", { scale: 0.86, y: -16, duration: c.q - c.nbBack, ease: "power2.inOut" }, c.nbBack);
    const B = TOP + SIT.couch.up + 44 - 48; // the "?" sits on top of a seated head
    const bub = (i) => `<div class="wo qb" id="qb${i}" style="left:${SEAT[i] - 29}px;top:${B}px;width:58px;height:58px;z-index:31">
      <svg width="58" height="58" viewBox="0 0 68 68"><circle cx="34" cy="34" r="30" fill="#fff" stroke="#1d1d1d" stroke-width="4"/><text x="34" y="47" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="38" fill="#1d1d1d">?</text></svg></div>`;
    $("#world").insertAdjacentHTML("beforeend", [0, 1, 2, 3].map(bub).join(""));
    [0, 1, 2, 3].forEach((i) => {
      gsap.set(`#qb${i}`, { autoAlpha: 0 });
      tl.fromTo(`#qb${i}`, { autoAlpha: 0, scale: 0.2, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2.2)", ...IR }, c.q + i * 0.1);
      tl.to(`#qb${i}`, { autoAlpha: 0, scale: 0.4, duration: 0.2 }, c.phones + i * 0.04);
      mood(CROWD[i], "confused", c.q + i * 0.1);
    });
    // "isto vrijeme": the four 17:00s pulse together, twice (ink warms while they pulse)
    tl.fromTo(".nbt .o", { scale: 1, color: "#1F3F95" }, { scale: 1.22, color: "#B0302F", duration: 0.16, ease: "power2.out", yoyo: true, repeat: 3, transformOrigin: "50% 60%", ...IR }, c.same);
    // "četvoricu": they look at each other, annoyed, and shrug (no pointing: the arms would cross the next man)
    const eyes = (id, dx, t) => tl.fromTo(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: 0 }, { x: dx, duration: 0.12, ease: "power2.out", ...IR }, t);
    const look = [[5, -6, "angry"], [-5, 6, "confused"], [5, -6, "angry"], [-5, 6, "confused"]]; // pupils dx, head tilt, mood
    CROWD.slice(0, 4).forEach((id, i) => {
      const t = c.point + i * 0.06;
      eyes(id, look[i][0], t);
      tl.to(q(id, "head"), { rotation: look[i][1], svgOrigin: "80 170", duration: 0.18, ease: "power2.out" }, t);
      mood(id, look[i][2], t);
      tl.fromTo(q(id, "armsDown"), { y: 0 }, { y: -10, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t + 0.1);
      eyes(id, 0, c.phones - 0.15);
      tl.to(q(id, "head"), { rotation: 0, svgOrigin: "80 170", duration: 0.15 }, c.phones - 0.15);
    });
  }

  /* ================= 8. each line flies off the page to his phone, and gets its own time on the way ================= */
  {
    cam(SH.F, c.push8, 0.5, "power2.inOut");
    CROWD.slice(0, 4).forEach((id, i) => phonePose(id, c.phones + i * 0.05, true));
    const NB = World.NB;
    gsap.set(".nbt .n", { opacity: 0 });
    // first the app sorts them out: one row after another the written 17:00 rolls up and out and his own time rolls in (green)
    tl.to("#notebook", { scale: 1, y: 0, duration: 0.3, ease: "power2.inOut" }, c.phones - 0.2);
    CROWD.slice(0, 4).forEach((id, i) => {
      const t = c.phones + i * 0.1;
      tl.fromTo(`#nbt${i} .o`, { y: 0, opacity: 1 }, { y: -26, opacity: 0, duration: 0.14, ease: "power2.in", ...IR }, t);
      tl.fromTo(`#nbt${i} .n`, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.18, ease: "back.out(2)", ...IR }, t + 0.08);
    });
    // then each row flies off the page into his phone: row i (notebook coords: left NB.x+92, top NB.y+24+54i) → person i's phone
    CROWD.slice(0, 4).forEach((id, i) => {
      const t = c.fly + i * 0.13;
      const dx = SEAT[i] - (NB.x + 92 + 165), dy = TOP + SIT.couch.up + 257 - (NB.y + 24 + i * 54 + 27);
      tl.fromTo(`#nbr${i}`, { x: 0, y: 0, scale: 1, opacity: 1 }, { x: dx, y: dy, scale: 0.2, duration: 0.42, ease: "power2.in", ...IR }, t);
      tl.to(`#nbr${i}`, { opacity: 0, duration: 0.06 }, t + 0.4);
      tl.fromTo(q(id, "pglow"), { opacity: 0 }, { opacity: 1, duration: 0.15, ...IR }, t + 0.4);
      mood(id, "happy", t + 0.42);
    });
    tl.to("#notebook", { autoAlpha: 0, scale: 0.85, duration: 0.3 }, c.fly + 0.82);
  }

  /* ================= 9–12. home ↔ shop, the phone ================= */
  {
    cam(SH.H, c.whip9, 0.34, "power2.inOut", 7);
    cam(SH.Hd, c.drift9, c.whip10 - c.drift9, "sine.inOut"); // v6: slow push-in on Mirza while "Sad čekaju kod kuće" plays
    // the shop empties while the camera is at home (never two Mirzas in frame)
    CROWD.slice(0, 4).forEach((id) => show(id, c.whip9 + 0.3, false));
    sit("mirzaH", 0, 0.01);
    phonePose("mirzaH", 0, true);
    tl.set(q("mirzaH", "pglow"), { opacity: 1 }, 0);
    mood("mirzaH", "smile", 0);
    cam(SH.G, c.whip10, 0.34, "power2.inOut", 7);
    cam(SH.H2, c.whip11, 0.34, "power2.inOut", 7);
    // the client in the chair finishes while the camera is at home; the chair is free when Mirza comes
    tl.set(["#sage", "#capeS"], { autoAlpha: 0 }, c.whip11 + 0.4);
    mood("mirzaH", "happy", c.ban + 0.15);
    // the scene keeps living under the phone: Kenan keeps cutting in the shop shot, Mirza sways a little on the sofa
    cutting(c.whip10, c.whip11 + 0.35);
    const sw = 0.7, nsw = Math.max(2, Math.floor((c.go - 0.1 - c.whip9) / sw));
    tl.fromTo(q("mirzaH", "head"), { rotation: -3, svgOrigin: "80 170" }, { rotation: 3, svgOrigin: "80 170", duration: sw, repeat: nsw - 1, yoyo: true, ease: "sine.inOut", ...IR }, c.whip9);
    tl.to(q("mirzaH", "head"), { rotation: 0, svgOrigin: "80 170", duration: 0.12 }, c.whip9 + nsw * sw);
  }

  /* the phone (screen space), Chairo client home: his booking, the countdown, then the lock screen + reminder.
     v4 (owner: "make the phone smaller, move it up more… you made everything inside insanely big"): ≈ 379 px wide incl. the rim,
     top ≈ 857, bottom ≈ 1653 (≈ 270 px of clear ground under it, the figures above it); the screen is the real Chairo client home at its real
     proportions (v2's layout: Kenan card, 17:00, Pomjeri / Upute / Otkaži, the "još N min" pill), and the reminder is the shared
     notification card (lib/notif.js, true scale) on the lock screen. */
  {
    const A = Z.app, Pu = Z.push;
    const ph = IPhone.create($("#phoneHost"), { id: "pp", time: A.status[0], battery: 72 });
    ph.home.style.display = "none";
    ChairoNotif.inject();
    const sb = ph.root.querySelector(".tm");
    if (sb) sb.innerHTML = `<span class="stk" id="sbStk">${A.status.map((x) => `<span>${x}</span>`).join("")}</span>`;
    const left = `<span class="stk" id="leftStk">${A.left.map((m) => `<span>još ${m} min</span>`).join("")}</span>`;
    const bell = `<svg width="20" height="20" viewBox="0 0 40 40" fill="none" stroke="#F2EFE6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 27 V18 Q11 10 20 10 Q29 10 29 18 V27 L31 29 H9Z"/><path d="M17 32 Q20 35 23 32"/></svg>`;
    ph.content.innerHTML = `<div class="ap">
      <div class="top" id="apTop"><span class="shop">${ChairoCTA.chairSvg(22, "#F2EFE6", 50)}${A.shop}</span><span class="bellb">${bell}</span></div>
      <div class="hi" id="apHi">${A.hi}</div>
      <div class="card" id="apCard">${Screens.portrait("kenan", 354, 330)}
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,#0b0b0b 100%)"></div>
        <span class="pill" id="apDay" style="left:14px;background:rgba(0,0,0,.4)">${A.day}</span>
        <span class="pill" id="apLeft" style="right:14px;background:#515151;color:#fff;font-weight:700">${left}</span>
        <div id="apTime" style="position:absolute;left:18px;right:18px;bottom:16px"><div class="tm" style="position:relative;display:inline-block;overflow:hidden">${A.time}<span class="stripe" id="stripeA"></span></div>
          <div style="font-size:15px;opacity:.85;margin:4px 0 12px">${A.line}</div><div class="acts"><span>Pomjeri</span><span>Upute</span><span>Otkaži</span></div></div>
      </div>
      <div class="dur" id="durRow"><div><div class="k">Vrijeme</div><div class="v">${A.dur.split(" · ")[0]}</div></div><span class="c">${A.dur.split(" · ")[1]}</span><span class="stripe" id="stripeB"></span></div>
      <div class="lk" id="lock"><div class="ldate" id="lkDate">Petak, 9. oktobar</div><div class="ltime" id="lkTime">${A.status[A.status.length - 1]}</div>
        ${ChairoNotif.html({ id: "notif", title: Pu.title, body: Pu.body, time: Pu.when, top: 268 })}
      </div></div>`;
    // PS = scale (390 pt screen + rim → ≈ 379 px wide); PY = offset of its centre from the frame centre (centre y ≈ 1255); OFF = out of frame
    const PS = 0.92, PY = 295, OFF = 1450;
    gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
    tl.fromTo(ph.root, { y: OFF }, { y: PY, duration: 0.45, ease: "power3.out", ...IR }, c.phoneUp);
    ["#apTop", "#apHi", "#apCard", "#apDay", "#apLeft", "#apTime"].forEach((x, i) => {
      gsap.set(x, { opacity: 0 });
      tl.fromTo(x, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, c.phoneUp + 0.08 + i * 0.07);
    });
    tl.fromTo("#stripeA", { opacity: 1, x: -100 }, { x: 260, duration: 0.6, ease: "power2.inOut", ...IR }, c.stripe10);
    tl.set("#stripeA", { opacity: 0 }, c.stripe10 + 0.62);
    // "zna koliko traje": the time + length row slides in, the stripe passes over it
    tl.fromTo("#durRow", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", ...IR }, c.dur);
    tl.fromTo("#stripeB", { opacity: 1, x: -100 }, { x: 420, duration: 0.6, ease: "power2.inOut", ...IR }, c.dur + 0.3);
    tl.set("#stripeB", { opacity: 0 }, c.dur + 0.92);
    // the countdown pill + the status-bar clock step together (app.left / app.status), one step per tick cue
    const stacks = ["#leftStk", "#sbStk"].map((x) => document.querySelectorAll(x + " > span"));
    c.ticks.forEach((t, i) => {
      stacks.forEach((L) => { if (L[i + 1]) { tl.set(L[i], { opacity: 0 }, t); tl.fromTo(L[i + 1], { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.15, ...IR }, t); } });
    });
    // he locks the phone; the reminder lands on the lock screen (no banner inside the open app: app truth)
    gsap.set(["#lkDate", "#lkTime"], { opacity: 0 });
    tl.fromTo("#lock", { opacity: 0 }, { opacity: 1, duration: 0.25, ...IR }, c.lock);
    ["#lkDate", "#lkTime"].forEach((x, i) => tl.fromTo(x, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, c.lock + 0.12 + i * 0.08));
    tl.set(sb, { opacity: 0 }, c.lock + 0.1);
    // the shared arrive: slides down with a soft overshoot; at c.bell the phone buzzes sideways (haptic = config sfx "bell")
    ChairoNotif.arrive(tl, "#notif", c.ban, { shake: "#phoneHost", buzz: c.bell - c.ban });
    tl.fromTo(ph.root, { y: PY }, { y: OFF, duration: 0.35, ease: "power2.in", ...IR }, c.go - 0.05);
  }

  /* ================= 13. he walks over and sits straight in the chair ================= */
  {
    stand("mirzaH", c.go, 0.22);
    phonePose("mirzaH", c.go + 0.1, false);
    tl.set("#mirzaH", { zIndex: 22 }, c.go);
    const arrive = c.arrive13, w0 = c.go + 0.15;
    // a real walk to the right: he speeds up from the sofa, the camera tracks him in one eased whip (blur at its fastest,
    // like the reference), he slows into the chair. Legs step in profile (swing leg lifts forward, stance leg pushes back).
    tl.fromTo("#mirzaH", { x: -890 - 80 }, { x: CHAIRX - 80, duration: arrive - w0, ease: "power2.inOut", ...IR }, w0);
    stride("mirzaH", w0, arrive);
    cam(SH.I, w0, arrive - w0, "power2.inOut", 6);
    tl.set("#mirzaH", { zIndex: 16 }, arrive);
    sit("mirzaH", arrive, 0.22, "chair");
    tl.fromTo("#capeM", { autoAlpha: 0, y: TOP - 18 }, { autoAlpha: 1, y: TOP + 6, duration: 0.18, ...IR }, arrive + 0.15);
    mood("mirzaH", "happy", arrive + 0.1);
    mood("kenan", "laugh", arrive + 0.1);
    cutting(arrive + 0.45, TOTAL);
  }

  /* ================= 14. pull back to the street; the sign turns into Chairo ================= */
  {
    cam(SH.wide, c.out14, c.sign - c.out14, "power2.inOut"); // v6: one pull from the end of line 13 until the sign turns (v5: 0.6 s, then a 0.46 s hold)
    tl.fromTo("#signFace", { rotationX: 0, transformOrigin: "50% 50%" }, { rotationX: 90, duration: 0.16, ease: "power2.in", ...IR }, c.sign);
    tl.fromTo("#signLogo", { opacity: 1, rotationX: -90, transformOrigin: "50% 50%" }, { opacity: 1, rotationX: 0, duration: 0.2, ease: "back.out(2)", ...IR }, c.sign + 0.16);
    gsap.set("#signLogo", { opacity: 0 });
    tl.set("#signLogo", { opacity: 1 }, c.sign + 0.16);
    tl.set("#signFace", { opacity: 0 }, c.sign + 0.16);
  }

  /* ================= the feature bar ================= */
  {
    // left → right: bell, timer, time (calendar ✓), phone, notebook, couch, shop
    const IC = {
      bell: '<path d="M11 27 V18 Q11 10 20 10 Q29 10 29 18 V27 L31 29 H9Z"/><path d="M17 32 Q20 35 23 32 M20 7 V10"/>',
      timer: '<circle cx="20" cy="22" r="11"/><path d="M17 7 H23 M20 7 V11 M20 22 L25 17 M30 12 l2 -2"/>',
      time: '<rect x="7" y="10" width="26" height="23" rx="3"/><path d="M7 16 H33 M13 7 V12 M27 7 V12"/><path d="M14 24 l4 4 l8 -8"/>',
      phone: '<rect x="13" y="6" width="14" height="28" rx="3"/><path d="M18 30 H22"/><path d="M16.5 17 l2.5 2.5 l4.5 -5"/>',
      book: '<rect x="10" y="8" width="20" height="26" rx="2"/><path d="M14 5 V11 M20 5 V11 M26 5 V11 M14 17 H26 M14 22 H26 M14 27 H22"/>',
      couch: '<path d="M9 20 V14 Q9 11 12 11 H28 Q31 11 31 14 V20"/><path d="M6 20 Q6 17 9 17 Q12 17 12 20 V23 H28 V20 Q28 17 31 17 Q34 17 34 20 V28 H6Z"/><path d="M9 28 V31 M31 28 V31"/>',
      shop: '<path d="M6 16 L9 7 H31 L34 16"/><path d="M6 16 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0"/><path d="M8 19 V33 H32 V19"/><path d="M16 33 V25 H24 V33"/>',
    };
    const ORDER = ["bell", "timer", "time", "phone", "book", "couch", "shop"];
    const ico = (k, col) => `<svg width="46" height="46" viewBox="0 0 40 40" fill="none" stroke="${col}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
    $("#bar").innerHTML = ORDER.map((k, i) => `<div class="slot" id="sl_${k}" style="left:${34 + i * 120}px">
      <div class="st dim">${ico(k, "#F2EFE6")}</div><div class="st gold">${ico(k, "#F6E7BE")}</div><div class="st red">${ico(k, "#F6D9DB")}</div><div class="st grn">${ico(k, "#D8F7E6")}</div>
      <div class="ck"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#123d2c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 l3 3 l6 -7"/></svg></div></div>`).join("");
    const state = (k, s, t) => {
      ["gold", "red", "grn"].forEach((L) => tl.set(`#sl_${k} .${L}`, { opacity: L === s ? 1 : 0 }, t));
      tl.set(`#sl_${k} .ck`, { opacity: s === "grn" ? 1 : 0 }, t);
      tl.fromTo(`#sl_${k}`, { scale: 1.3 }, { scale: 1, duration: 0.32, ease: "back.out(2.2)", ...IR }, t);
    };
    // v5: measured from the reference (bar top per frame from f16, ×1.5): fades in over 4 frames while it rises, overshoots
    // 12 px up at f24–f26 and settles at f30
    {
      const by = [60, 55, 47, 37, 25, 13, 10, 0, -7, -8, -8, -4, -3, -1, 0].map((v) => v * 1.5), bo = [0, 0.3, 0.6, 0.85, 1];
      gsap.set("#bar", { opacity: 0, y: by[0] });
      for (let k = 0; k + 1 < by.length; k++) tl.fromTo("#bar", { y: by[k], opacity: bo[Math.min(k, 4)] }, { y: by[k + 1], opacity: bo[Math.min(k + 1, 4)], duration: 1 / 30, ease: "none", ...IR }, c.barIn + k / 30);
    }
    state("shop", "gold", c.iconShop);
    state("couch", "gold", c.couch + 0.1);
    state("couch", "red", c.bored);
    state("book", "gold", c.iconBook);
    state("book", "red", c.bookRed);
    state("phone", "grn", c.iconPhone);
    state("time", "grn", c.iconTime);
    state("timer", "grn", c.dur);
    state("bell", "grn", c.bell);
    // the bar moves to the top while the phone is up, back down when he walks, gone at the end
    // (it reaches the top before the phone rises; it is layered under the phone in index.html, so it can never cover it)
    // v6: it never crosses the caption band (screen y 447–587): it drops out at the bottom and comes down from above the
    // frame to the top slot, and the reverse on the way back (v5 slid straight up/down behind "Svako")
    const BY = -1592 + 110 - 0, ABOVE = -1702 - 160, BELOW = 260;
    tl.fromTo("#bar", { y: 0 }, { y: BELOW, duration: 0.16, ease: "power2.in", ...IR }, c.barUp);
    tl.fromTo("#bar", { y: ABOVE }, { y: BY, duration: 0.26, ease: "power3.out", immediateRender: false }, c.barUp + 0.17);
    tl.fromTo("#bar", { y: BY }, { y: ABOVE, duration: 0.16, ease: "power2.in", ...IR }, c.barDown);
    tl.fromTo("#bar", { y: BELOW }, { y: 0, duration: 0.26, ease: "power3.out", immediateRender: false }, c.barDown + 0.17);
    tl.to("#bar", { opacity: 0, duration: 0.35 }, c.barOut);
  }

  /* ================= one-word captions (each word from its first spoken letter to the next word) ================= */
  {
    const words = [];
    Z.vo.forEach((line) => {
      const ln = T.lines[line.id]; if (!ln) return;
      const txt = ln.text;
      const re = /[^\s]+/g; let m;
      while ((m = re.exec(txt))) {
        const w = m[0].replace(/[.,:;!?"„“…]/g, "");
        if (!w) continue;
        const k = m.index + m[0].search(/[^"„“]/);
        words.push({ w, t: ln.times[Math.max(0, k)] });
      }
    });
    const host = $("#caps");
    words.forEach((o, i) => {
      const el = document.createElement("div");
      el.className = "cw" + (i === words.length - 1 ? " brand" : "");
      el.innerHTML = `<span>${o.w}</span>`;
      host.appendChild(el);
      const a = Math.max(0, o.t - 0.03), b = i + 1 < words.length ? Math.max(a + 0.1, words[i + 1].t - 0.03) : c.card + 0.2;
      tl.set(el, { autoAlpha: 1 }, a);
      tl.fromTo(el, { scale: 0.55 }, { scale: 1, duration: 0.2, ease: "back.out(2.6)", ...IR }, a);
      if (i + 1 < words.length) tl.set(el, { autoAlpha: 0 }, b);
      else tl.to(el, { autoAlpha: 0, duration: 0.25 }, b);
    });
    gsap.set(host.children[0], { autoAlpha: 1 }); // word 1 is up on frame 0 (the thumbnail)
  }

  /* ================= the end card: logo draws, Chairo, chairo.app, then the FRIZER CTA ================= */
  {
    const K = Z.card;
    $("#card").innerHTML = `<div class="ic">${ChairoCTA.chairSvg(104, "#F2EFE6", 46, "cardLogo")}</div><div class="nm">${K.name}</div><div class="url">${K.url}</div>
      <div class="cta" id="cardCta"><span>${K.l1}</span><b>${K.word}</b><span>${K.l2}</span></div><div class="chip" id="cardChip">${K.chip}</div>`;
    tl.fromTo("#card", { opacity: 1, y: 900 }, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.3)", ...IR }, c.card);
    const strokes = [...document.querySelectorAll("#cardLogo path")];
    const lens = strokes.map((p) => p.getTotalLength());
    strokes.forEach((p, i) => {
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.set(p, { opacity: 1 }, c.card + 0.3 + i * 0.09 + 0.02);
      tl.fromTo(p, { strokeDashoffset: lens[i] }, { strokeDashoffset: 0, duration: 0.5, ease: "power3.inOut", ...IR }, c.card + 0.3 + i * 0.09);
    });
    tl.fromTo("#cardCta", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", ...IR }, c.cardCta);
    tl.fromTo("#cardChip", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)", ...IR }, c.cardCta + 0.25);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
