/* lib/kit.js — the "ulica" style kit (flat street world, "…upravo si napravio Chairo" format). Read STYLE.md first.

   Everything here is the STYLE: the camera and its shot library, the people verbs (walk, sit tall, cape, moods, cutting),
   the measured opening build, the sign's marquee chase, the whips, the feature-icon bar, the one-word captions, the phone
   (real Chairo client home + lock screen + lib/notif.js), the sign flip and the end card. Seven owner rounds shaped these
   numbers (napravio-si-chairo/REVIEW.md). A new film does NOT edit this file: it writes its story in lib/film.js → BEATS,
   using these verbs, with every time a cue from config.js. Fix a style bug here only if it is a bug in every film.

   Usage (lib/film.js):  const K = Ulica.make(tl);  K.opening(K.SH.A);  K.cam(K.SH.B, c.pull3, 0.5); … K.publish("main");
   Seek-safe: no Math.random / Date.now / timers; every move is a tween on the ONE paused timeline. */
(function () {
  function make(tl) {
    const Z = window.Z, T = Z.T, c = T.cues;
    const $ = (s) => document.querySelector(s);
    const TOTAL = T.total;
    const IR = { immediateRender: false };
    const K = { Z, T, c, TOTAL, IR, $ };

    World.build($("#world"));

    /* ================= camera =================
       screen = (540, 960) + s · (world − focus). A shot = { s: scale, wx, wy: the world point at the frame centre }.
       These are PLACES in the world (measured from the reference, 720 px → ×1.5), not times. Add your own next to them. */
    const SH = {
      wide0: { s: 0.43, wx: 650, wy: 760 },   // frame 0: the street, the shop building itself (the opening starts here)
      A: { s: 1.05, wx: 853, wy: 987 },        // barber + chair (the opening push lands here)
      B: { s: 0.73, wx: 640, wy: 860 },        // the shop wide: crowd, couch and chair together
      C: { s: 1.0, wx: 560, wy: 975 },         // the couch
      D: { s: 0.88, wx: 575, wy: 1000 },       // waiting room: couch + clock
      E: { s: 1.0, wx: 540, wy: 851 },         // the notebook over the seated clients (clears the caption band)
      F: { s: 1.38, wx: 520, wy: 769 },        // notebook close
      H: { s: 1.0, wx: -890, wy: 960 },        // home: Mirza on the blue sofa
      Hd: { s: 1.07, wx: -890, wy: 990 },      // home, slow push-in end (fill a held line: never a still frame)
      // with the phone up (top edge at screen y ≈ 857) the figures sit just above it, under the caption:
      G: { s: 1.0, wx: 917, wy: 1153 },        // shop over the phone: barber cutting, client's head at screen y ≈ 715
      H2: { s: 1.0, wx: -890, wy: 1151 },      // home over the phone: Mirza's hands + his phone go behind the big phone
      M: { s: 0.62, wx: 60, wy: 880 },         // the street between house and shop (following a walk)
      I: { s: 0.94, wx: 835, wy: 951 },        // he sits in the chair
      wide: { s: 0.418, wx: 395, wy: 675 },    // the end: the street again, the sign readable
    };
    let cur = SH.wide0;
    gsap.set("#zoom", { scale: cur.s });
    gsap.set("#world", { x: -cur.wx, y: -cur.wy });
    // one eased move from the current shot; blur (px) peaks at the middle (whips and fast follows only)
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
    // the whip-pan between places (house ↔ shop): 0.34 s, power2.inOut, 7 px blur. Cue it at L.s(line) − 0.16 so it lands on the line.
    const whip = (to, t) => cam(to, t, 0.34, "power2.inOut", 7);
    Object.assign(K, { SH, cam, whip, shot: () => cur });

    /* ================= people =================
       One front-facing figure (World.person, 160 × 440 box, feet at the floor). Looks are the cast; keep recurring people
       identical across films (Kenan is always the bearded barber in the green apron). */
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
      ...(Z.looks || {}),
    };
    const TOP = World.FEET - 432; // person box top when standing on the floor
    const CHAIRX = 977;           // the barber chair's centre (world x)
    const KENANX = 820;           // the barber's place behind the chair
    const STAND = [300, 400, 500, 600, 700], SEAT = [278, 386, 494, 602]; // standing spots in the shop / the four couch seats
    const SOFAX = -890;           // the home sofa (one seat, centred)
    function addP(id, look, z, x, vis) {
      const w = document.createElement("div");
      w.className = "wo"; w.id = id; w.style.zIndex = z;
      w.innerHTML = World.person(id + "_p", typeof look === "string" ? LOOK[look] : look);
      $("#world").appendChild(w);
      gsap.set(w, { x: x - 80, y: TOP, autoAlpha: vis ? 1 : 0 });
      return w;
    }
    // the cape (v5: the v1 drape, no outline, no hair bits). One per client who sits in the chair; z 17 (over the client, under the chair front)
    function addCape(id, z, x) {
      const w = document.createElement("div");
      w.className = "wo"; w.id = id; w.style.zIndex = z || 17;
      w.innerHTML = World.cape(id + "_c");
      $("#world").appendChild(w);
      gsap.set(w, { x: (x ?? CHAIRX) - 80, y: TOP + 6, autoAlpha: 0 });
    }
    const q = (id, cls) => document.querySelector("#" + id + " ." + cls);
    // moods: which face groups show
    const FACE = ["eyesO", "eyesH", "eyesB", "browN", "browA", "browS", "mS", "mG", "mF", "mD", "mO"];
    const MOOD = {
      smile: ["eyesO", "browN", "mS"], happy: ["eyesH", "browN", "mG"], bored: ["eyesB", "browS", "mF"],
      angry: ["eyesO", "browA", "mD"], confused: ["eyesO", "browS", "mO"], laugh: ["eyesH", "browN", "mG"],
    };
    function mood(id, m, t) { FACE.forEach((g) => tl.set(q(id, g), { opacity: MOOD[m].includes(g) ? 1 : 0 }, t)); }
    // SIT TALL (owner v2/v3: "goes too much through the chair, should sit taller"): the body drops only until the belt meets
    // the seat. chair = 6 px (seat top world 1090), couch/sofa = 24 px. Never more.
    const SIT = { chair: { up: 6, legs: 0.9 }, couch: { up: 24, legs: 0.76 } };
    function sit(id, t, d, k) {
      const s = SIT[k || "couch"];
      tl.fromTo(q(id, "upper"), { y: 0 }, { y: s.up, duration: d || 0.3, ease: "power2.inOut", ...IR }, t);
      tl.fromTo(q(id, "legs"), { scaleY: 1 }, { scaleY: s.legs, svgOrigin: "80 432", duration: d || 0.3, ease: "power2.inOut", ...IR }, t);
    }
    function stand(id, t, d, k) {
      const s = SIT[k || "couch"];
      tl.fromTo(q(id, "upper"), { y: s.up }, { y: 0, duration: d || 0.25, ease: "power2.out", ...IR }, t);
      tl.fromTo(q(id, "legs"), { scaleY: s.legs }, { scaleY: 1, svgOrigin: "80 432", duration: d || 0.25, ease: "power2.out", ...IR }, t);
    }
    // walk: the box slides, the legs swing, the body bobs (front-facing, like the reference). x = world centre x.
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
    // stride: the long walk to the right (house → shop), legs stepping in profile, body bobbing + leaning into it.
    // Use with one eased x move (power2.inOut) + cam(…, blur 6) tracking it, never a front-facing slide (owner v1: "slides").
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
      const last = (n - 1) % 2 ? R : L;
      [L, R].forEach((e) => tl.fromTo(e, { rotation: e === last ? -A : A, svgOrigin: e === L ? "63 300" : "97 300" }, { rotation: 0, svgOrigin: e === L ? "63 300" : "97 300", duration: 0.12, ease: "power2.out", ...IR }, b));
      tl.fromTo(U, { rotation: 4 }, { rotation: 0, svgOrigin: "80 300", duration: 0.12, ease: "power2.out", ...IR }, b);
    }
    const show = (id, t, on) => tl.set(`#${id}`, { autoAlpha: on ? 1 : 0 }, t);
    const posX = (id, x, t) => tl.set(`#${id}`, { x: x - 80 }, t);
    // the barber's clipper strokes (cordless; up the side, flick out) while a client is in the chair
    function cutting(a, b) {
      const n = Math.max(2, Math.round((b - a) / 0.22));
      // jedanaest-mirzi r7: Kenan now stands beside the chair (x 820), so the clipper arm swings higher, at the client's head
      tl.fromTo(q("kenan", "armR"), { rotation: -84, svgOrigin: "132 198" }, { rotation: -112, svgOrigin: "132 198", duration: (b - a) / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
      tl.set(q("kenan", "armR"), { rotation: 0 }, b);
    }
    // holds his phone up in both hands; glow = its screen lights (pass false to light it later: tl.set(q(id, "pglow"), …))
    const phonePose = (id, t, on, glow = on) => { tl.set(q(id, "armsDown"), { opacity: on ? 0 : 1 }, t); tl.set(q(id, "armsPhone"), { opacity: on ? 1 : 0 }, t); tl.set(q(id, "pglow"), { opacity: glow ? 1 : 0 }, t); };
    // a client walks into the chair and sits tall; the cape drops onto him. Returns the time he is seated.
    function toChair(id, cape, x0, t, d) {
      show(id, t, true);
      walk(id, x0, CHAIRX - 197, t, d - 0.12, "power1.out");
      tl.fromTo(`#${id}`, { x: CHAIRX - 197 - 80 }, { x: CHAIRX - 80, duration: 0.22, ease: "power2.out", ...IR }, t + d - 0.12);
      tl.set(`#${id}`, { zIndex: 16 }, t + d - 0.12);
      sit(id, t + d - 0.1, 0.22, "chair");
      tl.fromTo(`#${cape}`, { autoAlpha: 0, y: TOP - 18 }, { autoAlpha: 1, y: TOP + 6, duration: 0.18, ease: "power2.out", ...IR }, t + d + 0.05);
      return t + d;
    }
    // …and gets up and walks out to the left
    function leaveChair(id, cape, t, x1, d) {
      tl.set(`#${cape}`, { autoAlpha: 0 }, t);
      stand(id, t, 0.18, "chair");
      tl.set(`#${id}`, { zIndex: 22 }, t + 0.05);
      walk(id, CHAIRX, x1 ?? 120, t + 0.15, d || 0.95, "power1.in");
      show(id, t + 0.15 + (d || 0.95) + 0.06, false);
    }
    // boil over: face flushes red from the chin up, cartoon steam puffs rise off the head in a loop, stress hops (t0 → t1)
    function boil(id, t0, t1) {
      mood(id, "angry", t0);
      tl.fromTo(q(id, "flush"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out", ...IR }, t0);
      const cyc = 0.5;
      [0, 1, 2].forEach((k) => {
        const pf = q(id, "p" + k), s0 = t0 + 0.12 + k * 0.17, reps = Math.max(1, Math.floor((t1 - s0) / cyc));
        const dx = k === 0 ? -14 : k === 1 ? 14 : 0;
        tl.fromTo(pf, { opacity: 0, scale: 0.35, x: 0, y: 0 }, { keyframes: [{ opacity: 0.95, scale: 0.8, x: dx * 0.5, y: -26, duration: cyc * 0.35, ease: "power1.out" }, { opacity: 0, scale: 1.25, x: dx, y: -70, duration: cyc * 0.65, ease: "sine.in" }], repeat: reps - 1, ...IR }, s0);
        tl.set(pf, { opacity: 0 }, s0 + reps * cyc);
      });
      tl.fromTo(`#${id}`, { y: TOP }, { y: TOP - 26, duration: 0.1, ease: "power2.out", repeat: 5, yoyo: true, ...IR }, t0 + 0.15);
    }
    // a slow idle sway of the head (fill a held shot so it never freezes)
    function sway(id, a, b, amp) {
      const sw = 0.7, n = Math.max(2, Math.floor((b - a) / sw));
      tl.fromTo(q(id, "head"), { rotation: -(amp || 3), svgOrigin: "80 170" }, { rotation: amp || 3, svgOrigin: "80 170", duration: sw, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
      tl.to(q(id, "head"), { rotation: 0, svgOrigin: "80 170", duration: 0.12 }, a + n * sw);
    }
    // a "?" bubble over a (seated) head at world x
    function qBubble(i, x, y, t, tOut) {
      $("#world").insertAdjacentHTML("beforeend", `<div class="wo qb" id="qb${i}" style="left:${x - 29}px;top:${y}px;width:58px;height:58px;z-index:31">
        <svg width="58" height="58" viewBox="0 0 68 68"><circle cx="34" cy="34" r="30" fill="#fff" stroke="#1d1d1d" stroke-width="4"/><text x="34" y="47" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="38" fill="#1d1d1d">?</text></svg></div>`);
      gsap.set(`#qb${i}`, { autoAlpha: 0 });
      tl.fromTo(`#qb${i}`, { autoAlpha: 0, scale: 0.2, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2.2)", ...IR }, t);
      if (tOut != null) tl.to(`#qb${i}`, { autoAlpha: 0, scale: 0.4, duration: 0.2 }, tOut);
    }
    // the cast from config.js: [id, look, world x, z, visible at 0]; each chair client gets his own cape (config capes)
    (Z.cast || []).forEach(([id, look, x, z, vis]) => addP(id, look, z, x, vis));
    (Z.capes || []).forEach((id) => addCape(id));
    mood("kenan", "smile", 0);
    Object.assign(K, { LOOK, TOP, CHAIRX, KENANX, STAND, SEAT, SOFAX, SIT, addP, addCape, q, mood, sit, stand, walk, stride, show, posX, cutting, phonePose, toChair, leaveChair, boil, sway, qBubble });

    /* ================= the opening: the shop builds itself, then the push-in =================
       Owner v5: "see how the elements appear with bounce, elastic easing… copy those first few seconds". Every curve below is
       MEASURED from napravio-si-chairo/source/reference.mp4 frame by frame at 30 fps (table in STYLE.md). One linear segment per
       1/30 s, so every rendered frame lands on the measured value. Cues c.bFacade … c.push1 come from config.js (block 1).
       Never replace these with stock eases. */
    function opening(pushTo) {
      const KX = 2.8, FR = 1 / 30;
      const kf = (sel, t0, track, extra) => {
        const props = Object.keys(track), n = track[props[0]].length;
        const at = (k) => Object.fromEntries(props.map((p) => [p, track[p][k]]));
        gsap.set(sel, { ...at(0), ...(extra || {}) });
        for (let k = 0; k + 1 < n; k++) tl.fromTo(sel, at(k), { ...at(k + 1), duration: FR, ease: "none", ...IR }, t0 + k * FR);
      };
      const px = (a) => a.map((v) => v * KX);
      kf("#facade", c.bFacade, { scaleY: [0, 0.36, 0.77, 1.0, 1.11, 1.11, 1.07, 1.02, 0.99, 1] }, { transformOrigin: "50% 100%" });
      kf("#cornice", c.bCornice, { y: px([-210, -155, -46, -38, -49, -2, -10, 2, 2, 2, 1, 0]) });
      gsap.set("#cornice", { y: -210 * KX });
      gsap.set("#sign", { autoAlpha: 0 });
      tl.set("#sign", { autoAlpha: 1 }, c.bSign);
      kf("#sign", c.bSign, { y: px([-294, -230, -110, -22, -71, -66, -6, -18, -1, 1, 0]) });
      gsap.set(".pend", { autoAlpha: 0 });
      document.querySelectorAll(".pend").forEach((el, i) => {
        if (i % 2 === 0) {
          tl.set(el, { autoAlpha: 1 }, c.bLamps + FR);
          kf(el, c.bLamps, { scaleY: [0, 0.5, 0.82, 1.04, 1.17, 1.1, 1.02, 0.95, 0.94, 1], scaleX: [0, 0.6, 0.9, 1.02, 1.06, 1.03, 1.02, 0.97, 0.95, 1] }, { transformOrigin: "50% 0%" });
        } else tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 * FR, ease: "none", ...IR }, c.bLamps + 2 * FR);
      });
      const props = [
        ["#prices", -1, [0, 0.3, 0.845, 1.065, 1.115, 1.06, 1.005, 0.99, 1], "50% 50%"],
        ["#clock", 0, [0, 0.15, 0.81, 1.055, 1.11, 1.065, 1.005, 1], "50% 50%"],
        ["#mirror", 1, [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1], "50% 100%"],
        ["#counter", 1, [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1], "-133px 40px"],
        ["#pole", 3, [0, 0.65, 1.0, 1.04, 1], "50% 50%"],
        ["#chairBack", 2, [0, 0.05, 0.66, 0.93, 1.02, 1], "90px 490px"],
        ["#chairFront", 2, [0, 0.05, 0.66, 0.93, 1.02, 1], "110px 290px"],
        ["#plant", 4, [0, 0.67, 0.97, 0.99, 1], "50% 100%"],
      ];
      props.forEach(([p, f, v, o]) => kf(p, c.bProps + f * FR, { scale: v }, { transformOrigin: o }));
      // the barber drops in mid-air with the sign's bounce shape (lands f23, bounces 60 px, lands f26); no squash
      gsap.set("#kenan", { y: TOP, autoAlpha: 0 });
      tl.set("#kenan", { autoAlpha: 1 }, c.bKenan);
      kf("#kenan", c.bKenan, { y: px([-244, -198, -100, -21, -60, -46, -8, -9, -1, 0]).map((v) => TOP + v) });
      gsap.set("#couch", { autoAlpha: 0 });
      if ($("#notebook")) gsap.set("#notebook", { autoAlpha: 0 });
      // camera: slow zoom ×1.222 about the shop's floor line WHILE it builds (f5 → f25), then the measured push (f31 → f45)
      const Zm = [1, 1.0027, 1.0053, 1.0106, 1.0159, 1.024, 1.0344, 1.0476, 1.0635, 1.082, 1.1032, 1.1244, 1.1429, 1.1587, 1.1746, 1.1852, 1.1958, 1.2063, 1.2116, 1.2169, 1.2222];
      const F = { x: 546, y: 1152 };
      const st = Zm.map((z) => { const s = cur.s * z, wfx = cur.wx + (F.x - 540) / cur.s, wfy = cur.wy + (F.y - 960) / cur.s; return { s, wx: wfx - (F.x - 540) / s, wy: wfy - (F.y - 960) / s }; });
      for (let k = 0; k + 1 < st.length; k++) {
        tl.fromTo("#zoom", { scale: st[k].s }, { scale: st[k + 1].s, duration: FR, ease: "none", ...IR }, c.zoomB + k * FR);
        tl.fromTo("#world", { x: -st[k].wx, y: -st[k].wy }, { x: -st[k + 1].wx, y: -st[k + 1].wy, duration: FR, ease: "none", ...IR }, c.zoomB + k * FR);
      }
      cur = st[st.length - 1];
      cam(pushTo || SH.A, c.push1, (PUSH.length - 1) * FR, pushEase, 4);
      marquee();
      bar();
    }
    // the measured push-in progress (fast in, long decelerating out); reuse it for any punch-in: cam(shot, t, 14 / 30, K.pushEase)
    const PUSH = [0, 0.01, 0.035, 0.083, 0.167, 0.313, 0.521, 0.667, 0.764, 0.844, 0.903, 0.948, 0.976, 0.993, 1];
    const pushEase = (t) => { const x = t * (PUSH.length - 1), i = Math.min(PUSH.length - 2, Math.floor(x)); return PUSH[i] + (PUSH[i + 1] - PUSH[i]) * (x - i); };
    // the sign's bulbs: a 3-phase marquee chase (one of every three dark), one step per c.chase s, the whole film
    function marquee() {
      const n = Math.ceil(TOTAL / c.chase);
      for (let k = 0; k <= n; k++) {
        tl.set(".bl.b" + (k % 3), { opacity: 0 }, k * c.chase);
        tl.set(".bl.b" + ((k + 2) % 3), { opacity: 1 }, k * c.chase);
      }
    }
    Object.assign(K, { opening, pushEase, marquee });

    /* ================= the feature bar =================
       One icon per idea (config.bar.icons, in story order; the FIRST idea sits on the RIGHT, the bar fills right → left like
       the reference). States: gold = tried, red = failed, grn = Chairo (with the ✓). config.bar.states = [icon, state, cue]. */
    const IC = {
      bell: '<path d="M11 27 V18 Q11 10 20 10 Q29 10 29 18 V27 L31 29 H9Z"/><path d="M17 32 Q20 35 23 32 M20 7 V10"/>',
      timer: '<circle cx="20" cy="22" r="11"/><path d="M17 7 H23 M20 7 V11 M20 22 L25 17 M30 12 l2 -2"/>',
      time: '<rect x="7" y="10" width="26" height="23" rx="3"/><path d="M7 16 H33 M13 7 V12 M27 7 V12"/><path d="M14 24 l4 4 l8 -8"/>',
      phone: '<rect x="13" y="6" width="14" height="28" rx="3"/><path d="M18 30 H22"/><path d="M16.5 17 l2.5 2.5 l4.5 -5"/>',
      book: '<rect x="10" y="8" width="20" height="26" rx="2"/><path d="M14 5 V11 M20 5 V11 M26 5 V11 M14 17 H26 M14 22 H26 M14 27 H22"/>',
      couch: '<path d="M9 20 V14 Q9 11 12 11 H28 Q31 11 31 14 V20"/><path d="M6 20 Q6 17 9 17 Q12 17 12 20 V23 H28 V20 Q28 17 31 17 Q34 17 34 20 V28 H6Z"/><path d="M9 28 V31 M31 28 V31"/>',
      shop: '<path d="M6 16 L9 7 H31 L34 16"/><path d="M6 16 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0"/><path d="M8 19 V33 H32 V19"/><path d="M16 33 V25 H24 V33"/>',
      // spares for new stories (same 40-unit grid, 2.8 stroke): chat bubble, money, calendar repeat, scissors, star
      chat: '<path d="M8 10 H32 Q34 10 34 12 V26 Q34 28 32 28 H18 L11 34 V28 H8 Q6 28 6 26 V12 Q6 10 8 10Z"/><path d="M12 17 H28 M12 22 H23"/>',
      money: '<rect x="5" y="11" width="30" height="18" rx="3"/><circle cx="20" cy="20" r="4.5"/><path d="M10 15 V15.1 M30 25 V25.1"/>',
      repeat: '<rect x="7" y="10" width="26" height="23" rx="3"/><path d="M7 16 H33 M13 7 V12 M27 7 V12"/><path d="M25 22 A6 6 0 1 0 25 28 M25 19 V22 H22"/>',
      scissors: '<circle cx="12" cy="28" r="5"/><circle cx="28" cy="28" r="5"/><path d="M15.5 24.5 L29 7 M24.5 24.5 L11 7"/>',
      star: '<path d="M20 6 L24 15 L34 16 L26.5 23 L29 33 L20 27.5 L11 33 L13.5 23 L6 16 L16 15Z"/>',
      ...((Z.bar && Z.bar.extraIcons) || {}),
    };
    // top 1390 (bottom 1526): clear of the TikTok/Reels caption + description UI (the bottom ~20 % of the frame). It was
    // 1702 until ne-dodje r4 (owner: "it is killed down there, never seen bcs its behind the description of videos").
    // jedanaest-mirzi (owner r1: "remove the sign… move the timeline of tasks there, at the top"): the bar lives at the top of the
    // frame for the whole film (screen y 220–356, under the TikTok/Reels top bar, above the captions at 447)
    const BAR = { top: 220, h: 136, slot: (Z.bar && Z.bar.slot) || 120, pad: 34, size: 82 }; // trideset-prvi: config bar.slot (7 icons)
    function bar() {
      const B = Z.bar || { icons: [], states: [] };
      const ORDER = B.icons.slice().reverse();
      const n = ORDER.length, W = BAR.pad * 2 + (n - 1) * BAR.slot + BAR.size;
      Object.assign($("#bar").style, { width: W + "px", left: 540 - W / 2 + "px", top: BAR.top + "px" });
      const ico = (k, col) => `<svg width="46" height="46" viewBox="0 0 40 40" fill="none" stroke="${col}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
      $("#bar").innerHTML = ORDER.map((k, i) => `<div class="slot" id="sl_${k}" style="left:${BAR.pad + i * BAR.slot}px">
        <div class="st dim">${ico(k, "#F2EFE6")}</div><div class="st gold">${ico(k, "#F6E7BE")}</div><div class="st red">${ico(k, "#F6D9DB")}</div><div class="st grn">${ico(k, "#DDF2FF")}</div>
        <div class="ck"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#0E2648" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 l3 3 l6 -7"/></svg></div></div>`).join("");
      // it takes the sign's place in the build: it drops in from above the frame on the sign's measured bounce (f11 → f21)
      const by = [-294, -230, -110, -22, -71, -66, -6, -18, -1, 1, 0].map((v) => v * 1.3);
      gsap.set("#bar", { opacity: 0, y: by[0] });
      tl.set("#bar", { opacity: 1 }, c.barIn);
      for (let k = 0; k + 1 < by.length; k++) tl.fromTo("#bar", { y: by[k] }, { y: by[k + 1], duration: 1 / 30, ease: "none", ...IR }, c.barIn + k / 30);
      $("#bar").insertAdjacentHTML("beforeend", `<div id="barLogo"><span class="ic">${ChairoCTA.chairSvg(56, "#F2EFE6", 48)}</span><span>Chairo</span></div>`);
      B.states.forEach(([k, s, cue]) => barState(k, s, typeof cue === "number" ? cue : c[cue]));
    }
    function barState(k, s, t) {
      if (!Number.isFinite(t)) throw new Error(`bar state ${k}/${s}: unknown cue`);
      ["gold", "red", "grn"].forEach((L) => tl.set(`#sl_${k} .${L}`, { opacity: L === s ? 1 : 0 }, t));
      tl.set(`#sl_${k} .ck`, { opacity: s === "grn" ? 1 : 0 }, t);
      tl.fromTo(`#sl_${k}`, { scale: 1.3 }, { scale: 1, duration: 0.32, ease: "back.out(2.2)", ...IR }, t);
    }
    // while the phone is up the bar sits at the top. It never crosses the caption band (screen y 447–587): it drops out at the
    // bottom and comes down from above the frame (0.16 + 0.26 s), and the reverse on the way back. barUp ≈ phoneUp − 0.45.
    const BY = -BAR.top + 220, ABOVE = -BAR.top - 160, BELOW = 1960 - BAR.top; // BELOW: fully under the frame (1920)
    function barToTop(t) {
      tl.fromTo("#bar", { y: 0 }, { y: BELOW, duration: 0.16, ease: "power2.in", ...IR }, t);
      tl.fromTo("#bar", { y: ABOVE }, { y: BY, duration: 0.26, ease: "power3.out", immediateRender: false }, t + 0.17);
    }
    function barToBottom(t) {
      tl.fromTo("#bar", { y: BY }, { y: ABOVE, duration: 0.16, ease: "power2.in", ...IR }, t);
      tl.fromTo("#bar", { y: BELOW }, { y: 0, duration: 0.26, ease: "power3.out", immediateRender: false }, t + 0.17);
    }
    const barOut = (t) => tl.to("#bar", { opacity: 0, duration: 0.35 }, t);
    // the end: on "Chairo" the bar flips over (like the sign used to) and its back is the Chairo logo
    function barFlip(t) {
      tl.fromTo("#bar", { rotationX: 0, transformPerspective: 900 }, { rotationX: 90, duration: 0.16, ease: "power2.in", ...IR }, t);
      tl.set("#bar .slot", { opacity: 0 }, t + 0.16);
      tl.set("#barLogo", { opacity: 1 }, t + 0.16);
      tl.fromTo("#bar", { rotationX: -90 }, { rotationX: 0, duration: 0.22, ease: "back.out(2)", ...IR }, t + 0.16);
    }
    Object.assign(K, { IC, barState, barToTop, barToBottom, barOut, barFlip });

    /* ================= the phone (screen space) =================
       Owner v3/v4: small and low, the figures stay visible above it; the REAL Chairo client home at real proportions (never
       oversized type); pushes are lib/notif.js on the LOCK screen only. ≈ 379 px wide incl. the rim, top ≈ 857, bottom ≈ 1653.
       K.phone() builds it from config.app / config.push and returns its verbs. Frame the scene with SH.G / SH.H2 while it is up. */
    const PS = 0.92, PY = 295, OFF = 1450;
    function phone() {
      const A = Z.app, Pu = Z.push;
      const ph = IPhone.create($("#phoneHost"), { id: "pp", time: A.status[0], battery: 72 });
      ph.home.style.display = "none";
      ChairoNotif.inject();
      const sb = ph.root.querySelector(".tm");
      if (sb) sb.innerHTML = `<span class="stk" id="sbStk">${A.status.map((x) => `<span>${x}</span>`).join("")}</span>`;
      const left = `<span class="stk" id="leftStk">${A.left.map((m) => `<span>još ${m} min</span>`).join("")}</span>`;
      const bellI = `<svg width="20" height="20" viewBox="0 0 40 40" fill="none" stroke="#F2EFE6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 27 V18 Q11 10 20 10 Q29 10 29 18 V27 L31 29 H9Z"/><path d="M17 32 Q20 35 23 32"/></svg>`;
      ph.content.innerHTML = `<div class="ap">
        <div class="top" id="apTop"><span class="shop">${ChairoCTA.chairSvg(22, "#F2EFE6", 50)}${A.shop}</span><span class="bellb">${bellI}</span></div>
        <div class="hi" id="apHi">${A.hi}</div>
        <div class="card" id="apCard">${Screens.portrait("kenan", 354, 330)}
          <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,#0b0b0b 100%)"></div>
          <span class="pill" id="apDay" style="left:14px;background:rgba(0,0,0,.4)">${A.day}</span>
          <span class="pill" id="apLeft" style="right:14px;background:#515151;color:#fff;font-weight:700">${left}</span>
          <div id="apTime" style="position:absolute;left:18px;right:18px;bottom:16px"><div class="tm" style="position:relative;display:inline-block;overflow:hidden">${A.time}<span class="stripe" id="stripeA"></span></div>
            <div style="font-size:15px;opacity:.85;margin:4px 0 12px">${A.line}</div><div class="acts"><span>Pomjeri</span><span>Upute</span><span>Otkaži</span></div></div>
        </div>
        <div class="dur" id="durRow"><div><div class="k">Vrijeme</div><div class="v">${A.dur.split(" · ")[0]}</div></div><span class="c">${A.dur.split(" · ")[1]}</span><span class="stripe" id="stripeB"></span></div>
        <div class="lk" id="lock"><div class="ldate" id="lkDate">${A.lockDate || "Petak, 9. oktobar"}</div><div class="ltime" id="lkTime">${A.status[A.status.length - 1]}</div>
          ${ChairoNotif.html({ id: "notif", title: Pu.title, body: Pu.body, time: Pu.when, top: 268 })}
        </div></div>`;
      gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
      ["#apTop", "#apHi", "#apCard", "#apDay", "#apLeft", "#apTime"].forEach((x) => gsap.set(x, { opacity: 0 }));
      gsap.set(["#lkDate", "#lkTime"], { opacity: 0 });
      const P = {
        ph,
        // rises from below (0.45 s power3.out) and the screen staggers in: header, hi, card, day pill, countdown pill, time
        rise(t) {
          tl.fromTo(ph.root, { y: OFF }, { y: PY, duration: 0.45, ease: "power3.out", ...IR }, t);
          ["#apTop", "#apHi", "#apCard", "#apDay", "#apLeft", "#apTime"].forEach((x, i) => tl.fromTo(x, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, t + 0.08 + i * 0.07));
        },
        // the white stripe sweeps across the booked time (house rule: the app does the talking, the stripe steers the eye)
        stripeTime(t) {
          tl.fromTo("#stripeA", { opacity: 1, x: -100 }, { x: 260, duration: 0.6, ease: "power2.inOut", ...IR }, t);
          tl.set("#stripeA", { opacity: 0 }, t + 0.62);
        },
        // the "Vrijeme 17:00 – 17:30 · 30 min" row slides in, the stripe passes over it
        duration(t) {
          tl.fromTo("#durRow", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", ...IR }, t);
          tl.fromTo("#stripeB", { opacity: 1, x: -100 }, { x: 420, duration: 0.6, ease: "power2.inOut", ...IR }, t + 0.3);
          tl.set("#stripeB", { opacity: 0 }, t + 0.92);
        },
        // the countdown pill + status clock step together (config app.left / app.status), one step per time in the list
        ticks(times) {
          const stacks = ["#leftStk", "#sbStk"].map((x) => document.querySelectorAll(x + " > span"));
          times.forEach((t, i) => stacks.forEach((L) => { if (L[i + 1]) { tl.set(L[i], { opacity: 0 }, t); tl.fromTo(L[i + 1], { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.15, ...IR }, t); } }));
        },
        // he locks the phone: the lock screen fades up, date + clock settle
        lock(t) {
          tl.fromTo("#lock", { opacity: 0 }, { opacity: 1, duration: 0.25, ...IR }, t);
          ["#lkDate", "#lkTime"].forEach((x, i) => tl.fromTo(x, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, t + 0.12 + i * 0.08));
          if (sb) tl.set(sb, { opacity: 0 }, t + 0.1);
        },
        // the push (lib/notif.js): slides down with a soft overshoot; at `bell` the phone buzzes (put haptic.wav on that cue)
        notify(t, bell) { ChairoNotif.arrive(tl, "#notif", t, { shake: "#phoneHost", buzz: (bell ?? t + 0.1) - t }); },
        // leaves fully out of frame (0.35 s power2.in)
        drop(t) { tl.fromTo(ph.root, { y: PY }, { y: OFF, duration: 0.35, ease: "power2.in", ...IR }, t); },
      };
      return P;
    }
    K.phone = phone;

    /* ================= the sign flips to the Chairo logo (on the word "Chairo") ================= */
    function signFlip(t) {
      tl.fromTo("#signFace", { rotationX: 0, transformOrigin: "50% 50%" }, { rotationX: 90, duration: 0.16, ease: "power2.in", ...IR }, t);
      tl.fromTo("#signLogo", { opacity: 1, rotationX: -90, transformOrigin: "50% 50%" }, { opacity: 1, rotationX: 0, duration: 0.2, ease: "back.out(2)", ...IR }, t + 0.16);
      gsap.set("#signLogo", { opacity: 0 });
      tl.set("#signLogo", { opacity: 1 }, t + 0.16);
      tl.set("#signFace", { opacity: 0 }, t + 0.16);
    }
    K.signFlip = signFlip;

    /* ================= one-word captions =================
       Built from the SPOKEN script text (config vo[].say), one word at a time, from its first spoken letter to the next word.
       Punctuation and quotes off. The LAST word of the film (the brand, "Chairo") is green. Pop 0.55 → 1, back.out(2.6), 0.2 s. */
    function captions() {
      const words = [];
      Z.vo.forEach((line) => {
        const ln = T.lines[line.id]; if (!ln || line.noCap) return;
        const txt = ln.text;
        const re = /[^\s]+/g; let m;
        while ((m = re.exec(txt))) {
          const w = m[0].replace(/[.,:;!?"„“”…]/g, "");
          if (!w) continue;
          const k = m.index + m[0].search(/[^"„“”]/);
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
      if (host.children[0]) gsap.set(host.children[0], { autoAlpha: 1 }); // word 1 is up on frame 0 (the thumbnail)
    }
    K.captions = captions;

    /* ================= the end card: logo draws, Chairo, chairo.app, then the written FRIZER CTA ================= */
    function endCard() {
      const C = Z.card;
      $("#card").innerHTML = `<div class="ic">${ChairoCTA.chairSvg(104, "#F2EFE6", 46, "cardLogo")}</div><div class="nm">${C.name}</div><div class="url">${C.url}</div>
        <div class="cta" id="cardCta"><span>${C.l1}</span><b>${C.word}</b><span>${C.l2}</span></div><div class="chip" id="cardChip">${C.chip}</div>${C.tag ? `<div class="tag" id="cardTag"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#17396A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 V19 M6 13 L12 19 L18 13"/></svg><span>${C.tag}</span></div>` : ""}`;
      tl.fromTo("#card", { opacity: 1, y: 900 }, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.3)", ...IR }, c.card);
      const strokes = [...document.querySelectorAll("#cardLogo path")];
      const lens = strokes.map((p) => p.getTotalLength());
      strokes.forEach((p, i) => {
        gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
        tl.set(p, { opacity: 1 }, c.card + 0.3 + i * 0.09 + 0.02);
        tl.fromTo(p, { strokeDashoffset: lens[i] }, { strokeDashoffset: 0, duration: 0.5, ease: "power3.inOut", ...IR }, c.card + 0.3 + i * 0.09);
      });
      tl.fromTo("#cardCta", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", ...IR }, c.cardCta);
      tl.fromTo("#cardChip", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)", ...IR }, c.cardChip ?? c.cardCta + 0.25);
      // jedanaest-mirzi (owner r1: "have more CTAs"): a third line, tag a barber in the comments
      if (C.tag && c.cardTag != null) tl.fromTo("#cardTag", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", ...IR }, c.cardTag);
    }
    K.endCard = endCard;

    /* SPEED (config.speed): register the film. The story is built on the story clock (the voice at its natural speed);
       here it is nested in the registered timeline at timeScale = speed, so every cue, tween, walk, whip, caption and the
       end card run that much faster together, still frame by frame at 30 fps (no dropped frames). tools/build.mjs
       stretches mix.wav by the same factor and writes the real length into index.html. Call last: K.publish("main"). */
    K.publish = (id) => {
      const sp = Number(T.speed) > 0 ? Number(T.speed) : 1;
      let out = tl;
      if (sp !== 1) {
        out = gsap.timeline({ paused: true });
        tl.paused(false);
        tl.timeScale(sp);
        out.add(tl, 0);
      }
      window.__timelines = window.__timelines || {};
      window.__timelines[id || "main"] = out;
      return out;
    };

    return K;
  }
  window.Ulica = { make };
})();
