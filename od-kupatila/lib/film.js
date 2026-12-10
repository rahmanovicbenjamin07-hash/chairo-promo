/* lib/film.js — "Od kupatila": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*). THIS file is the story: 14-year-old Kenan cuts his mates in the bathroom → the queue
   runs to the street → the inspection closes it → the real salon builds itself (the measured opening, moved to line 4) →
   they're bored → speakers + a console → nobody gets a haircut → "Ko je sljedeći?" every hand → each client books his own
   free time (Kenan's lock screen: "Novi termin" ×3) → he sits on his time → FIFA stays → "…upravo si napravio Chairo."
   Every time is a cue from config.js (c.<name>), never a typed second. Seek-safe: no random, no timers.
   Helpers copied from ne-dodje/telefon-zvoni: eyes/head/arm/nod, the speech bubble, the wall clock in continuous minutes,
   the phone + lock screen + lib/notif.js pushes. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const FR = 1 / 30;

  /* ---------- small helpers (from ne-dodje) ---------- */
  const eyes = (id, dx, dy, t, d) => tl.to(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out" }, t);
  const head = (id, rot, t, d) => tl.to(q(id, "head"), { rotation: rot, svgOrigin: "80 170", duration: d ?? 0.2, ease: "power2.out" }, t);
  const arm = (id, side, rot, t, d, ease) => tl.to(q(id, side === "L" ? "armL" : "armR"), { rotation: rot, svgOrigin: side === "L" ? "28 198" : "132 198", duration: d ?? 0.18, ease: ease || "power2.out" }, t);
  const hop = (id, t, h, base) => { const y0 = base ?? K.TOP; tl.fromTo(`#${id}`, { y: y0 }, { y: y0 - (h || 30), duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t); };
  // a hand straight up (the armUp groups are drawn OVER the head, so a raised hand reads in a crowd); the down arm hides meanwhile
  const up = (id, side, t, on) => {
    const g = q(id, "armUp" + side);
    tl.set(q(id, "arm" + side), { opacity: on ? 0 : 1 }, t);
    if (on) { tl.set(g, { opacity: 1 }, t); tl.fromTo(g, { y: 60 }, { y: 0, duration: 0.16, ease: "back.out(1.8)", ...IR }, t); }
    else tl.set(g, { opacity: 0 }, t);
  };
  const pad = (id, t, on) => { tl.set(q(id, "armsDown"), { opacity: on ? 0 : 1 }, t); tl.set(q(id, "armsPad"), { opacity: on ? 1 : 0 }, t); };
  // a speech bubble over a head (world space, white, tail down; big world type so it reads at 720p)
  function say(id, x, bottom, text, t, tOut, size, cls) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 400}px;top:${bottom}px;width:800px;height:0;z-index:33"><div class="sb ${cls || ""}" style="left:50%;bottom:16px;transform:translateX(-50%);font-size:${size || 72}px;padding:12px 30px 16px;border-radius:34px">${text}</div></div>`);
    gsap.set(`#${id}`, { autoAlpha: 0 });
    tl.fromTo(`#${id}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, t);
    tl.to(`#${id}`, { autoAlpha: 0, duration: 0.12 }, tOut);
  }
  // a figure pops in where it stands (the reference's crowd arrivals): scale from the feet, back.out
  function popIn(id, t) {
    K.show(id, t, true);
    tl.fromTo(`#${id}`, { scale: 0.3, transformOrigin: "80px 432px" }, { scale: 1, duration: 0.26, ease: "back.out(2.2)", ...IR }, t);
  }
  // the wall clock, in minutes of the day (continuous, so the hands only go forward): minute hand T·6°, hour hand T·0.5°
  const hands = (T) => [["#hMin", T * 6], ["#hHour", T * 0.5]];
  function clockSet(T) { hands(T).forEach(([h, r]) => gsap.set(h, { rotation: r, svgOrigin: "0 0" })); }
  function clock(T0, T1, t, d, ease) { hands(T0).forEach(([h, r], i) => tl.fromTo(h, { rotation: r }, { rotation: hands(T1)[i][1], svgOrigin: "0 0", duration: d, ease: ease || "power1.inOut", ...IR }, t)); }
  const HM = (h, m) => h * 60 + m;
  // the measured drop of the opening's sign (bounce, lands, bounces, settles), for a new prop that drops in from above
  const DROP = [-294, -230, -110, -22, -71, -66, -6, -18, -1, 1, 0];
  function dropIn(sel, t, k) {
    gsap.set(sel, { autoAlpha: 0 });
    tl.set(sel, { autoAlpha: 1 }, t);
    const v = DROP.map((y) => y * (k || 1.6));
    for (let i = 0; i + 1 < v.length; i++) tl.fromTo(sel, { y: v[i] }, { y: v[i + 1], duration: FR, ease: "none", ...IR }, t + i * FR);
  }
  // the measured prop pop of the opening (scale from a foot point), for a new prop that grows in place
  function growIn(sel, t, origin, curve) {
    const v = curve || [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1];
    gsap.set(sel, { autoAlpha: 0, scale: v[0], transformOrigin: origin });
    tl.set(sel, { autoAlpha: 1 }, t);
    for (let i = 0; i + 1 < v.length; i++) tl.fromTo(sel, { scale: v[i] }, { scale: v[i + 1], duration: FR, ease: "none", ...IR }, t + i * FR);
  }
  // cutting strokes for any barber (K.cutting is Kenan's): arm swings between two angles
  function cutBy(id, a, b, r0, r1, st) {
    const n = Math.max(2, Math.round((b - a) / (st || 0.22)));
    tl.fromTo(q(id, "armR"), { rotation: r0, svgOrigin: "132 198" }, { rotation: r1, svgOrigin: "132 198", duration: (b - a) / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
  }

  /* ---------- camera places (next to the kit's SH) ---------- */
  const S = {
    BATH: { s: 1.65, wx: -1190, wy: 1020 },   // v01 hook: the bathroom, kid Kenan cutting his mate on the tub edge
    BATHb: { s: 1.76, wx: -1195, wy: 1022 },  // its slow push-in end
    WIDE2: { s: 0.7, wx: -760, wy: 990 },    // v02: bathroom → door → hallway → the queue out to the street
    RED2: { s: 0.68, wx: -180, wy: 990 },       // v02 "Red ti ide do ulice": eased along the queue to the street end
    INSP: { s: 0.7, wx: -60, wy: 990 },       // v03: mom at the door, the queue, the inspector walking in
    WAIT: { s: 1.0, wx: 560, wy: 950 },       // v05: the couch full of bored clients, the clock, the chair
    WAITb: { s: 1.05, wx: 555, wy: 955 },     // its slow push-in end
    SPK: { s: 0.9, wx: 430, wy: 950 },       // v06: speakers, the TV corner, the couch
    FULL: { s: 0.8, wx: 390, wy: 935 },       // v07: the salon full (the street end on the left)
    KEN: { s: 1.1, wx: 900, wy: 940 },        // v07 "niko se ne šiša": Kenan alone at the empty chair
    FULL2: { s: 0.8, wx: 395, wy: 935 },     // v08: Kenan asks, every hand goes up
    PHN: { s: 0.9, wx: 420, wy: 1180 },       // v09: the couch above the phone (heads under the caption, the bar at the top)
    PHNb: { s: 0.93, wx: 425, wy: 1176 },     // its slow push-in end
    CLK: { s: 0.9, wx: 770, wy: 940 },       // v10: the clock and the chair, Mirza walks over
    FIFA: { s: 1.0, wx: 500, wy: 950 },      // v11: TV, couch, chair
    W12b: { s: 0.44, wx: 425, wy: 660 },      // v12: the end street, slow push toward the new Chairo sign
  };
  // Lines 1–3 happen before the shop exists, so the film does NOT start on the kit's wide0. The kit's camera starts from the
  // SH.wide0 object; it is set to the bathroom shot here and the real wide0 (W0) is whipped to on line 4, where the opening
  // (lib/kit.js opening(), the measured build) runs from c.build.
  const W0 = { ...SH.wide0 };
  Object.assign(SH.wide0, S.BATH);
  gsap.set("#zoom", { scale: S.BATH.s });
  gsap.set("#world", { x: -S.BATH.wx, y: -S.BATH.wy });

  /* ---------- the flat (lines 1–3): scale the kids, the towel, mom, the queue ---------- */
  const KIDS = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8", "k9"];
  [["kidK", 0.84], ["mate", 0.78], ...KIDS.map((k) => [k, 0.78])].forEach(([id, s]) => gsap.set(`#${id}_p`, { scale: s, transformOrigin: "80px 432px" }));
  {
    const w = document.createElement("div");
    w.className = "wo"; w.id = "towel"; w.style.zIndex = 20;
    w.innerHTML = World.towel("towel_c");
    $("#world").appendChild(w);
    gsap.set(w, { x: -1165 - 80, y: K.TOP + 39 });
    gsap.set("#towel_c", { scale: 0.78, transformOrigin: "80px 432px" });
  }
  // the mate sits IN the (dry) bathtub, the towel on: the tub's front (z 21) hides him from the chest down, like the chair front
  gsap.set(q("mate", "upper"), { y: 50 });
  gsap.set(q("mate", "legs"), { scaleY: 0.9, svgOrigin: "80 432" });
  // the shop's game corner is hidden until v06; the couch moves in with the build
  gsap.set(["#spkL", "#spkR", "#tvset"], { autoAlpha: 0 });
  // in the v09 phone shot (PHN) the price board sits behind the caption band, as in ne-dodje's chat shot: the caption wins;
  // framing it away would hide the couch behind the phone or put the top bar over the sign
  $("#prices").setAttribute("data-layout-allow-overlap", "");
  gsap.set("#cornice", { autoAlpha: 0 });

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Imaš četrnaest godina i šišaš raju u kupatilu." — HOOK: frame 0 is full light and already moving: kid Kenan's
  // clipper strokes at his mate's head (towel as the cape), the camera pushing in slowly; scissors gold on "šišaš"
  K.cam(S.BATHb, 0, c.pull2, "sine.inOut");
  K.mood("kidK", "smile", 0);
  K.mood("mate", "smile", 0);
  gsap.set(q("kidK", "armR"), { rotation: -84, svgOrigin: "132 198" });
  cutBy("kidK", c.cut1, c.stamp3, -84, -100, 0.2);
  head("kidK", 6, 0.3, 0.5);
  eyes("kidK", 6, 2, 0.3);
  K.sway("mate", 0.1, c.raju1, 2);
  K.mood("mate", "laugh", c.raju1);
  K.mood("kidK", "happy", c.raju1);
  tl.fromTo(q("mate", "upper"), { y: 50 }, { y: 42, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 3, ...IR }, c.raju1);
  head("kidK", 0, c.kup1, 0.3);
  eyes("kidK", 3, 0, c.kup1);
  K.mood("mate", "smile", c.kup1 + 0.2);

  // v02 "Pročulo se. Red ti ide do ulice." — pull back: the queue pops in from the bathroom door out to the street; mom bangs
  // on the door ("!"); on "Red" the camera eases along the queue to its street end, two more join on "ulice"
  K.cam(S.WIDE2, c.pull2, 0.5);
  K.cam(S.RED2, c.red2, c.cam3 - c.red2, "sine.inOut");
  popIn("mom", c.kids2 - 0.04);
  K.mood("mom", "angry", c.kids2);
  KIDS.slice(0, 7).forEach((k, i) => popIn(k, c.kids2 + i * 0.06));
  KIDS.forEach((k, i) => K.mood(k, ["bored", "smile", "bored", "smile", "bored", "smile", "bored", "smile", "smile"][i], 0));
  KIDS.slice(0, 7).forEach((k, i) => K.sway(k, c.kids2 + 0.3 + i * 0.05, c.dosla3, 2 + (i % 3)));
  popIn("k8", c.ulice2);
  popIn("k9", c.ulice2 + 0.07);
  // mom knocks with her door-side arm (viewer's left), three knocks; the door shakes on each; "!" over her
  arm("mom", "L", 128, c.knock2[0] - 0.14, 0.14);
  c.knock2.forEach((t, i) => {
    tl.fromTo(q("mom", "armL"), { rotation: 128 }, { rotation: 108, svgOrigin: "28 198", duration: 0.06, ease: "power2.in", yoyo: true, repeat: 1, ...IR }, t - 0.06);
    tl.fromTo("#bathDoor", { x: 0 }, { x: -5, duration: 0.035, ease: "sine.inOut", yoyo: true, repeat: 3, ...IR }, t);
  });
  arm("mom", "L", 0, c.knock2[2] + 0.12, 0.2);
  say("bang", -735, 810, "!", c.knock2[0], c.stamp3 + 0.1, 110);
  head("mom", -6, c.kids2 + 0.2, 0.3);
  // the kid barber and his mate hear it: eyes to the door
  eyes("kidK", 8, -2, c.knock2[0] + 0.1);
  eyes("mate", 8, -2, c.knock2[0] + 0.1);

  // v03 "Pa ti je došla inspekcija." — the inspector (cap, tie, clipboard, moustache) walks in from the street; everyone
  // turns; on "inspekcija" the ZATVORENO stamp slams on, the kids scatter both ways; scissors red
  K.cam(S.INSP, c.cam3, 0.45);
  K.mood("insp", "angry", 0);
  K.show("insp", c.insp3, true);
  K.walk("insp", 980, 640, c.insp3, c.dosla3 + 0.3 - c.insp3, "power1.out");
  KIDS.forEach((k, i) => { eyes(k, 7, 0, c.dosla3 + i * 0.02); K.mood(k, "confused", c.dosla3 + 0.05 + i * 0.02); });
  head("mom", 6, c.dosla3, 0.25);
  eyes("mom", 7, 0, c.dosla3);
  K.mood("mom", "confused", c.dosla3 + 0.1);
  arm("insp", "L", 50, c.stamp3 - 0.12, 0.14);          // the clipboard goes up as the stamp lands
  head("insp", -4, c.stamp3, 0.15);
  $("#stamp .in").textContent = Z.stamp;
  gsap.set("#stamp", { autoAlpha: 0 });
  tl.fromTo("#stamp", { autoAlpha: 0, scale: 2.3 }, { autoAlpha: 1, scale: 0.94, duration: 0.12, ease: "power3.in", ...IR }, c.stamp3 - 0.12);
  tl.fromTo("#stamp", { scale: 0.94 }, { scale: 1, duration: 0.16, ease: "back.out(3)", ...IR }, c.stamp3);
  tl.fromTo("#cam", { x: 0 }, { x: 9, duration: 0.035, ease: "sine.inOut", yoyo: true, repeat: 5, ...IR }, c.stamp3);
  tl.set("#cam", { x: 0 }, c.stamp3 + 0.22);
  tl.to("#stamp", { autoAlpha: 0, duration: 0.12 }, c.whip4 + 0.05);
  // the scatter: a hop, then a fast run out of frame (left half to the left, right half to the right behind the inspector)
  KIDS.forEach((k, i) => {
    const x = -590 + i * 140, left = i < 5, t = c.stamp3 + 0.03 + (i % 3) * 0.04;
    K.mood(k, "angry", t);
    hop(k, t, 34);
    K.walk(k, x, left ? x - 1100 : x + 1100, t + 0.1, c.whip4 + 0.1 - (t + 0.1), "power2.in");
  });
  K.mood("kidK", "confused", c.stamp3);
  K.mood("mate", "confused", c.stamp3);
  // reset the flat in the whip's blur (nobody is seen leaving the frame there)
  ["mom", "insp", ...KIDS].forEach((id) => K.show(id, c.whip4 + 0.17, false));

  // v04 "Pa si otvorio pravi salon." — whip to the street; the shop builds itself (the measured opening, block 1 from
  // c.build); grown-up Kenan (beard, apron) drops in; the couch pops in with the props; push in to Kenan + chair; shop gold
  K.whip(W0, c.whip4);
  tl.set("#cornice", { autoAlpha: 1 }, c.build);
  K.opening(SH.A);
  growIn("#couch", c.bProps + 5 * FR, "50% 100%", [0, 0.67, 0.97, 0.99, 1]);
  const T0 = HM(13, 5);
  clockSet(T0);
  gsap.set("#hSec", { rotation: 40, svgOrigin: "0 0" });
  tl.fromTo("#hSec", { rotation: 40 }, { rotation: 40 + TOTAL * 6, svgOrigin: "0 0", duration: TOTAL, ease: "none", ...IR }, 0);

  // v05 "Ali raji dosadno dok čeka." — pull to the waiting room: it fills (pop), c1 in the chair under the cape, Kenan cuts;
  // everyone bored; the clock spins hours; on "čeka" Edin falls asleep (Z z z)
  const COUCH = ["sage", "edin", "adnan", "senad", "mirza"];
  K.cam(S.WAIT, c.cam5, 0.45);
  K.cam(S.WAITb, c.cam5 + 0.45, c.cam6 - (c.cam5 + 0.45), "sine.inOut");
  COUCH.forEach((id, i) => { K.sit(id, c.pop5 - 0.05, 0.01); popIn(id, c.pop5 + i * 0.06); K.mood(id, "smile", 0); });
  K.sit("c1", c.pop5 - 0.05, 0.01, "chair");
  popIn("c1", c.pop5);
  tl.set("#capeC1", { autoAlpha: 1 }, c.pop5);
  K.mood("c1", "smile", 0);
  K.cutting(c.pop5 + 0.1, c.run7);
  COUCH.forEach((id, i) => { K.mood(id, "bored", c.dos5 + i * 0.04); K.sway(id, c.pop5 + 0.3 + i * 0.07, c.pads6, 2 + (i % 2)); });
  K.mood("c1", "bored", c.dos5 + 0.1);
  clock(T0, HM(15, 40), c.pop5, c.cam6 + 0.3 - c.pop5, "power1.inOut");
  // Edin nods off
  tl.to(q("edin", "head"), { rotation: 14, y: 8, svgOrigin: "80 170", duration: 0.35, ease: "sine.inOut" }, c.zzz5);
  $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="zzz" data-layout-allow-overlap style="left:430px;top:800px;width:0;height:0;z-index:33">${["z", "z", "Z"].map((z, i) => `<div class="zz" id="zz${i}" style="left:${i * 26}px;top:0;font-size:${46 + i * 12}px">${z}</div>`).join("")}</div>`);
  [0, 1, 2].forEach((i) => {
    const s0 = c.zzz5 + 0.15 + i * 0.18, cyc = 0.9, reps = Math.max(1, Math.floor((c.pads6 - s0) / cyc));
    tl.fromTo(`#zz${i}`, { opacity: 0, y: 0, x: 0 }, { keyframes: [{ opacity: 1, y: -30, x: 10, duration: cyc * 0.4, ease: "power1.out" }, { opacity: 0, y: -80, x: 24, duration: cyc * 0.6, ease: "sine.in" }], repeat: reps - 1, ...IR }, s0);
    tl.set(`#zz${i}`, { opacity: 0 }, c.pads6);
  });

  // v06 "Pa si dodao zvučnike i PlayStation." — the speakers drop in (thud; the music lifts on this beat and the woofers pump
  // with it); the TV + generic console grow in on the cabinet, the screen comes on (a football game); pads handed out
  K.cam(S.SPK, c.cam6, 0.45);
  dropIn("#spkL", c.spk6, 1.6);
  dropIn("#spkR", c.spk6 + 2 * FR, 1.6);
  {
    const B = 60 / 112, first = 0.05 + Math.ceil((c.spk6 + 0.25 - 0.05) / B) * B, n = Math.max(1, Math.floor((TOTAL - first) / B));
    tl.fromTo("#spkL .woof, #spkR .woof", { scale: 1.13 }, { scale: 1, duration: 0.4, ease: "power2.out", repeat: n - 1, repeatDelay: B - 0.4, ...IR }, first);
  }
  COUCH.forEach((id, i) => { eyes(id, -5, -3, c.spk6 + 0.05 + i * 0.03); head(id, -4, c.spk6 + 0.05, 0.2); });
  growIn("#tvset", c.ps6 - 0.1, "50% 100%");
  tl.to("#tvOff", { opacity: 0, duration: 0.18 }, c.ps6 + 0.1);
  tl.fromTo("#tvset .led", { opacity: 0.3 }, { opacity: 1, duration: 0.2, ...IR }, c.ps6 + 0.1);
  // the game: the ball runs a loop over the pitch (to the goal on v11 "ostaje"), the players drift
  {
    const pts = [[0, 0], [46, -22], [70, 18], [10, 34], [-48, 12], [-62, -26], [-10, -30]], seg = 0.42;
    let t = c.ps6 + 0.2, k = 0;
    gsap.set("#tvBall", { x: 0, y: 0 });
    while (t + seg < c.goal11 - 0.2) { const a = pts[k % pts.length], b = pts[(k + 1) % pts.length]; tl.fromTo("#tvBall", { x: a[0], y: a[1] }, { x: b[0], y: b[1], duration: seg, ease: "sine.inOut", ...IR }, t); t += seg; k++; }
    const a = pts[k % pts.length];
    tl.fromTo("#tvBall", { x: a[0], y: a[1] }, { x: 98, y: 0, duration: c.goal11 - t, ease: "power2.in", ...IR }, t);
    tl.set("#tvGoal", { opacity: 1 }, c.goal11);
    tl.set("#tvGoal", { opacity: 0 }, c.goal11 + 0.9);
    tl.set("#tvBall", { x: 0, y: 0 }, c.goal11 + 0.9);
    let t2 = c.goal11 + 0.9; k = 0;
    while (t2 + seg < TOTAL) { const p = pts[k % pts.length], r = pts[(k + 1) % pts.length]; tl.fromTo("#tvBall", { x: p[0], y: p[1] }, { x: r[0], y: r[1], duration: seg, ease: "sine.inOut", ...IR }, t2); t2 += seg; k++; }
    document.querySelectorAll("#tvPitch .pl").forEach((p, i) => {
      const d = 0.5 + (i % 3) * 0.13, n = Math.max(1, Math.floor((TOTAL - c.ps6) / d));
      tl.fromTo(p, { x: -7 + (i % 2) * 14, y: (i % 3) - 1 }, { x: 7 - (i % 2) * 14, y: 4 - (i % 3), duration: d, ease: "sine.inOut", repeat: n - 1, yoyo: true, ...IR }, c.ps6 + 0.2);
    });
  }
  // the pads: one by one along the couch; Edin wakes up; they all look at the TV (left)
  tl.to(q("edin", "head"), { rotation: 0, y: 0, svgOrigin: "80 170", duration: 0.15, ease: "power2.out" }, c.pads6);
  COUCH.forEach((id, i) => {
    const t = c.pads6 + i * 0.07;
    pad(id, t, true);
    K.mood(id, "happy", t);
    eyes(id, -7, 0, t);
    tl.fromTo(q(id, "upper"), { y: 24 }, { y: 16, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t);
  });
  K.mood("c1", "confused", c.ps6 + 0.1);
  eyes("c1", -8, 0, c.ps6 + 0.1);
  head("c1", -8, c.ps6 + 0.1, 0.25);
  COUCH.forEach((id, i) => K.sway(id, c.pads6 + 0.5 + i * 0.05, c.say8, 3));

  // v07 "Sad je salon pun, a niko se ne šiša." — c1 jumps out of the chair half-cut and runs to the game; Red walks in
  // with his own pad; pull wide (full); on "niko" push to Kenan alone at the empty chair, tapping the clipper
  K.cam(S.FULL, c.cam7, 0.45);
  tl.set("#capeC1", { autoAlpha: 0 }, c.run7);
  K.stand("c1", c.run7, 0.15, "chair");
  tl.set("#c1", { zIndex: 24 }, c.run7);
  hop("c1", c.run7, 24);
  K.walk("c1", 977, -200, c.run7 + 0.1, 0.75, "power1.inOut");
  K.mood("c1", "happy", c.run7 + 0.1);
  head("c1", 0, c.run7 + 0.1);
  pad("c1", c.run7 + 0.85, true);
  eyes("c1", 8, 0, c.run7 + 0.85);
  K.show("red", c.cam7 + 0.2, true);
  pad("red", 0, true);
  K.mood("red", "happy", 0);
  K.walk("red", -620, -60, c.cam7 + 0.2, c.pun7 + 0.2 - (c.cam7 + 0.2), "power1.out");
  eyes("red", 8, 0, c.pun7);
  K.mood("kenan", "confused", c.run7 + 0.1);
  head("kenan", -6, c.run7 + 0.1, 0.3);
  clock(HM(15, 40), HM(16, 20), c.cam7, 0.45);
  K.cam(S.KEN, c.niko7, 0.45);
  K.mood("kenan", "bored", c.niko7 + 0.1);
  head("kenan", 5, c.niko7 + 0.1, 0.4);
  eyes("kenan", 6, 2, c.niko7 + 0.1);
  tl.fromTo(q("kenan", "armR"), { rotation: 0, svgOrigin: "132 198" }, { rotation: -26, svgOrigin: "132 198", duration: 0.11, repeat: Math.max(1, Math.floor((c.cam8 - c.niko7) / 0.11) - 1), yoyo: true, ease: "sine.inOut", ...IR }, c.niko7 + 0.05);
  tl.set(q("kenan", "armR"), { rotation: 0 }, c.cam8);

  // v08 "Pitaš: „Ko je sljedeći?“" — pull back; Kenan turns to the room and asks (bubble); on "sljedeći" EVERY hand goes up at
  // once (Red, who only came to play, with both, jumping); console red
  K.cam(S.FULL2, c.cam8, 0.45);
  K.mood("kenan", "smile", c.cam8);
  head("kenan", -8, c.cam8, 0.25);
  eyes("kenan", -8, 0, c.cam8);
  arm("kenan", "L", 34, c.say8 - 0.05, 0.18);
  arm("kenan", "L", 0, c.hands8 + 0.25, 0.2);
  say("ask8", 770, 800, Z.say8, c.say8, c.cam9 + 0.05, 72);
  const ALL = [...COUCH, "c1", "red"];
  ALL.forEach((id, i) => {
    const t = c.hands8 + (i % 3) * 0.02;
    pad(id, t - 0.02, false);
    up(id, "R", t, true);
    K.mood(id, "happy", t);
    eyes(id, 6, -4, t);
  });
  up("red", "L", c.hands8, true);
  hop("red", c.hands8 + 0.05, 40);
  ALL.forEach((id, i) => tl.fromTo(q(id, "armUpR"), { y: 0 }, { y: -8, duration: 0.15, ease: "sine.inOut", yoyo: true, repeat: 3, ...IR }, c.hands8 + 0.22 + (i % 2) * 0.07));
  K.mood("kenan", "confused", c.hands8 + 0.1);

  /* ---------- the phone (screen space; lib/iphone.js): Kenan's lock screen + the three "Novi termin" pushes ---------- */
  const PS = 0.92, PY = 295, OFF = 1450;
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "", battery: 64 });
  ph.home.style.display = "none";
  ph.content.innerHTML = `<div class="lkK" id="lockK"><div class="ld">${Z.lockK.date}</div><div class="lt">${Z.lockK.time}</div>
    ${Z.pushes.map((p, i) => ChairoNotif.html({ id: `nt${i}`, title: p.title, body: p.body, top: 268 })).join("")}</div>`;
  const sbT = ph.root.querySelector(".iph-stb .tm");
  if (sbT) sbT.style.opacity = 0;
  gsap.set(ph.root, { x: 0, y: OFF, scale: PS });

  // v09 "Pa si napravio da svako sam uzme svoje vrijeme." — hands down, phones out (each books his own free time); the bar to
  // the top; Kenan's phone up: "Novi termin" Mirza 17:00, Senad 17:30, Adnan 18:00 stack (a green ✓ badge pops over that
  // client's head); phone ✓
  K.cam(S.PHN, c.cam9, 0.45);
  K.cam(S.PHNb, c.cam9 + 0.45, c.go10 - (c.cam9 + 0.45), "sine.inOut");
  ALL.forEach((id, i) => { up(id, "R", c.phones9 + (i % 3) * 0.03, false); K.phonePose(id, c.phones9 + 0.18 + (i % 3) * 0.03, true); K.mood(id, "smile", c.phones9 + 0.2); eyes(id, 0, 6, c.phones9 + 0.2); head(id, 0, c.phones9); });
  up("red", "L", c.phones9, false);
  K.mood("kenan", "smile", c.phones9);
  K.phonePose("kenan", c.phones9 + 0.1, true);
  head("kenan", 4, c.phones9 + 0.1, 0.3);
  K.barToTop(c.barUp9);
  tl.fromTo(ph.root, { y: OFF }, { y: PY, duration: 0.45, ease: "power3.out", ...IR }, c.phone9);
  tl.fromTo("#lockK .ld, #lockK .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", stagger: 0.08, ...IR }, c.lock9);
  const XS = { mirza: 660, senad: 570, adnan: 480 };
  Z.pushes.forEach((p, i) => {
    ChairoNotif.arrive(tl, `#nt${i}`, c.ban9[i], i === 0 ? { shake: "#phoneHost", buzz: c.bell9 - c.ban9[0] } : {});
    for (let j = 0; j < i; j++) tl.fromTo(`#nt${j}`, { y: (i - 1 - j) * 92 }, { y: (i - j) * 92, duration: 0.3, ease: "power2.out", ...IR }, c.ban9[i]);
    // a green ✓ badge pops over his head as his booking lands (64 px: three neighbours' badges never touch) and stays up
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="ok${i}" style="left:${XS[p.who] - 32}px;top:776px;width:64px;height:64px;z-index:33"><svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="34" r="29" fill="rgba(0,0,0,.15)"/><circle cx="32" cy="31" r="29" fill="#74E3A8"/><path d="M19 32 L28 41 L45 22" fill="none" stroke="#123d2c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`);
    gsap.set(`#ok${i}`, { autoAlpha: 0 });
    tl.fromTo(`#ok${i}`, { autoAlpha: 0, scale: 0.2, y: 24 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.4)", transformOrigin: "50% 100%", ...IR }, c.ban9[i] - 0.03);
    tl.to(`#ok${i}`, { autoAlpha: 0, scale: 0.5, duration: 0.18 }, c.go10 + 0.1);
    tl.to(q(p.who, "pglow"), { opacity: 0.35, duration: 0.06, yoyo: true, repeat: 1 }, c.ban9[i] - 0.12);
    tl.to(q(p.who, "upper"), { y: 16, duration: 0.09, ease: "power2.out", yoyo: true, repeat: 1 }, c.ban9[i]);
    K.mood(p.who, "happy", c.ban9[i]);
  });
  K.mood("kenan", "happy", c.ban9[2] + 0.1);

  // v10 "I sjedne tačno kad je red." — the phone drops; to the clock + chair; the clock hits 17:00 on "tačno" (clock ✓); Mirza
  // gets up from the couch end and sits in the chair on "red"; the cape drops; the rest back on their pads
  tl.fromTo(ph.root, { y: PY }, { y: OFF, duration: 0.35, ease: "power2.in", ...IR }, c.go10);
  K.barToBottom(c.barDown10);
  K.cam(S.CLK, c.cam10, 0.45);
  clock(HM(16, 20), HM(16, 52), c.cam9, c.go10 - c.cam9, "power1.inOut");
  clock(HM(16, 52), HM(17, 0), c.clock10 - 0.05, 0.3, "back.out(2)");
  K.phonePose("kenan", c.go10, false);
  head("kenan", -6, c.go10, 0.25);
  eyes("kenan", -6, -4, c.go10);
  ALL.filter((id) => id !== "mirza").forEach((id, i) => { K.phonePose(id, c.go10 + 0.05 + (i % 3) * 0.04, false); pad(id, c.go10 + 0.06 + (i % 3) * 0.04, true); eyes(id, -7, 0, c.go10 + 0.1); });
  ["c1", "red"].forEach((id) => eyes(id, 8, 0, c.go10 + 0.1));
  K.phonePose("mirza", c.go10, false);
  eyes("mirza", 6, -5, c.clock10 - 0.1);
  K.stand("mirza", c.walk10 - 0.15, 0.2, "couch");
  tl.set("#mirza", { zIndex: 22 }, c.walk10 - 0.15);
  K.toChair("mirza", "capeM", 660, c.walk10, c.sit10 - c.walk10);
  K.mood("mirza", "happy", c.walk10);
  K.mood("kenan", "happy", c.sit10);
  head("kenan", 0, c.sit10);
  eyes("kenan", 3, 3, c.sit10);
  K.cutting(c.sit10 + 0.15, c.leave12 - 0.05);

  // v11 "A FIFA? FIFA ostaje." — to the TV corner + couch + chair: everyone still playing; on "ostaje" a goal on the screen,
  // the couch jumps, pads up
  K.cam(S.FIFA, c.cam11, 0.45);
  const PLAY = ALL.filter((id) => id !== "mirza");
  PLAY.forEach((id, i) => K.sway(id, c.cam11 + i * 0.05, c.goal11, 2));
  head("kenan", -5, c.fifa11, 0.3);
  eyes("kenan", -7, 0, c.fifa11);
  PLAY.forEach((id, i) => {
    const t = c.goal11 + (i % 3) * 0.03, sitting = COUCH.includes(id);
    K.mood(id, "laugh", t);
    tl.fromTo(q(id, "upper"), { y: sitting ? 24 : 0 }, { y: sitting ? 4 : -20, duration: 0.13, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t);
  });
  K.mood("mirza", "laugh", c.goal11 + 0.05);

  // v12 "Čestitam, upravo si napravio Chairo." — 17:30: Mirza out, Senad gets up and sits on his time (the chair is never
  // empty); one pull back to the street; the sign turns into Chairo on "Chairo"
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  clock(HM(17, 0), HM(17, 30), c.leave12, 0.45, "power2.inOut");
  K.leaveChair("mirza", "capeM", c.leave12, 120, 0.9);
  K.stand("senad", c.walk12 - 0.15, 0.2, "couch");
  pad("senad", c.walk12 - 0.15, false);
  tl.set("#senad", { zIndex: 22 }, c.walk12 - 0.15);
  K.toChair("senad", "capeS", 570, c.walk12, c.sit12 - c.walk12);
  K.mood("senad", "happy", c.walk12);
  K.cutting(c.cut12, TOTAL);
  K.signFlip(c.sign);
  K.cam(S.W12b, c.rest12, c.card + 0.6 - c.rest12, "sine.inOut");
  K.barOut(c.barOut);

  /* ====================================== END BEATS ====================================== */

  K.captions();
  // the last caption fades out before the glass starts (preko-puta v3: no faint double "Chairo" under the glass)
  { const cw = document.querySelectorAll("#caps .cw"), last = cw[cw.length - 1]; tl.to(last, { autoAlpha: 0, duration: 0.1, ease: "power1.in" }, c.card - 0.1); }
  // v2 end: preko-puta's CTA over the continuing scene (lib/cta.js quick + glass), replaces the white card (K.endCard)
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
