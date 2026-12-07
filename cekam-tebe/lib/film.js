/* lib/film.js — "Čekat ću ja tebe": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*). THIS file is the story: Kenan hires Amel → nobody wants Amel → three real fixes fail
   (send the next one to him · an Instagram for him · his number) → each client sees each barber's next free time and books
   himself → whoever won't wait takes Amel → Edin, who always waited for Kenan, now waits for Amel → "…napravio Chairo".
   Every time is a cue from config.js (c.<name>), never a typed second. Seek-safe: no random, no timers, fromTo + sets. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const FR = 1 / 30;
  const TOP = K.TOP;
  const ST = World.ST2; // Amel's chair x 670, Amel stands at 555

  /* ---------- small helpers this story needs (kit gaps, kept local) ---------- */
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
  // the opening's measured per-frame curves (lib/kit.js opening(), STYLE.md §5), reused for every pop in this film
  const CURVE = {
    mirror: [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1],
    chair: [0, 0.05, 0.66, 0.93, 1.02, 1],
    pole: [0, 0.65, 1.0, 1.04, 1],
    lampY: [0, 0.5, 0.82, 1.04, 1.17, 1.1, 1.02, 0.95, 0.94, 1],
    lampX: [0, 0.6, 0.9, 1.02, 1.06, 1.03, 1.02, 0.97, 0.95, 1],
    drop: [-244, -198, -100, -21, -60, -46, -8, -9, -1, 0].map((v) => v * 2.8),
  };
  const kf = (sel, t0, track, extra) => {
    const props = Object.keys(track), n = track[props[0]].length;
    const at = (k) => Object.fromEntries(props.map((p) => [p, track[p][k]]));
    gsap.set(sel, { ...at(0), ...(extra || {}) });
    for (let k = 0; k + 1 < n; k++) tl.fromTo(sel, at(k), { ...at(k + 1), duration: FR, ease: "none", ...IR }, t0 + k * FR);
  };
  const pop = (sel, t0, v, origin) => { gsap.set(sel, { autoAlpha: 0 }); tl.set(sel, { autoAlpha: 1 }, t0); kf(sel, t0, { scale: v }, { transformOrigin: origin }); };

  // rotations with a remembered state per part, so every tween is a seek-safe fromTo (call in time order per part)
  const ORG = { armL: "28 198", armR: "132 198", head: "80 170", upper: "80 300" };
  const rs = {};
  function R(id, part, to, t, d, ease) {
    const k = id + "." + part, from = rs[k] ?? 0;
    tl.fromTo(q(id, part), { rotation: from, svgOrigin: ORG[part] }, { rotation: to, svgOrigin: ORG[part], duration: d ?? 0.18, ease: ease || "power2.out", ...IR }, t);
    rs[k] = to;
  }
  // pupils (+ highlights) look somewhere (dx, dy in face px)
  const ps = {};
  function eyes(id, dx, dy, t, d) {
    const k = id, f = ps[k] || [0, 0];
    tl.fromTo(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: f[0], y: f[1] }, { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out", ...IR }, t);
    ps[k] = [dx, dy || 0];
  }
  const bs = {};
  function brows(id, dy, t, d) { const f = bs[id] ?? 0; tl.fromTo(q(id, "browN"), { y: f }, { y: dy, duration: d ?? 0.14, ease: "power2.out", ...IR }, t); bs[id] = dy; }
  // a face from its groups (kit moods + "smug" = half-lid eyes, plain brows, small smile; "shock" = round eyes, round mouth)
  const FACE = ["eyesO", "eyesH", "eyesB", "browN", "browA", "browS", "mS", "mG", "mF", "mD", "mO"];
  const face = (id, on, t) => FACE.forEach((g) => tl.set(q(id, g), { opacity: on.includes(g) ? 1 : 0 }, t));
  const smug = (id, t) => face(id, ["eyesB", "browN", "mS"], t);
  const shock = (id, t) => face(id, ["eyesO", "browN", "mO"], t);
  // poses (lib/world.js POSES): show one, hide the arm it replaces
  const HIDES = { earP: ["armL"], chinP: ["armL"], cardP: ["armL"], outP: ["armR"], thumbP: ["armR"], crossP: ["armL", "armR"] };
  function pose(id, p, on, t) { tl.set(q(id, p), { opacity: on ? 1 : 0 }, t); HIDES[p].forEach((a) => tl.set(q(id, a), { opacity: on ? 0 : 1 }, t)); }
  // any barber's clipper strokes (the kit's cutting() is Kenan's only)
  function cut(id, a, b) {
    const n = Math.max(2, Math.round((b - a) / 0.22));
    tl.fromTo(q(id, "armR"), { rotation: -10, svgOrigin: "132 198" }, { rotation: -48, svgOrigin: "132 198", duration: (b - a) / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set(q(id, "armR"), { rotation: 0 }, b);
    rs[id + ".armR"] = 0;
  }
  // a head nod (yes): down/up twice
  const nod = (id, t) => tl.fromTo(q(id, "head"), { y: 0 }, { y: 8, duration: 0.11, repeat: 3, yoyo: true, ease: "sine.inOut", ...IR }, t);
  // a client walks into a chair at chairX and sits tall; the cape drops onto him (the kit's toChair, any chair)
  function toChairAt(id, cape, x0, chairX, t, d) {
    K.show(id, t, true);
    K.walk(id, x0, chairX - 110, t, d - 0.12, "power1.out");
    tl.fromTo(`#${id}`, { x: chairX - 110 - 80 }, { x: chairX - 80, duration: 0.22, ease: "power2.out", ...IR }, t + d - 0.12);
    tl.set(`#${id}`, { zIndex: 16 }, t + d - 0.12);
    K.sit(id, t + d - 0.1, 0.22, "chair");
    tl.fromTo(`#${cape}`, { autoAlpha: 0, y: TOP - 18 }, { autoAlpha: 1, y: TOP + 6, duration: 0.18, ease: "power2.out", ...IR }, t + d + 0.05);
  }
  const W = (html) => $("#world").insertAdjacentHTML("beforeend", html);

  /* ---------- extra camera places (next to the kit's SH) ---------- */
  const S = {
    W2b: { s: 0.77, wx: 640, wy: 875 },    // v02: the shop wide, slow push-in end
    A3: { s: 1.05, wx: 815, wy: 985 },     // v03: both stations, Amel left, Kenan right
    A3b: { s: 1.12, wx: 790, wy: 985 },    //      its slow push-in end
    W4: { s: 0.78, wx: 640, wy: 885 },     // v04: the shop wide (couch, both chairs)
    W4b: { s: 0.83, wx: 615, wy: 895 },
    S5: { s: 0.95, wx: 520, wy: 962 },     // v05: couch → Kenan pointing → Amel's chair
    S6: { s: 1.12, wx: 420, wy: 985 },     // v06: Edin + Amel
    S6b: { s: 1.2, wx: 425, wy: 985 },
    S7: { s: 1.0, wx: 720, wy: 930 },      // v07: Amel posing, Kenan's phone, the photo tiles over them
    S7b: { s: 1.05, wx: 720, wy: 925 },
    S8: { s: 0.8, wx: 660, wy: 930 },      // v08: couch phones → hearts → messages to Kenan's counter phone
    S9: { s: 0.95, wx: 500, wy: 962 },     // v09: Kenan deals the cards to the couch
    S10: { s: 0.9, wx: 560, wy: 965 },     // v10: everyone calls Amel
    S10b: { s: 0.96, wx: 565, wy: 965 },
    S11: { s: 1.0, wx: 740, wy: 1120 },    // v11: over the phone: Senad left, Amel bored mid, Kenan cutting right (r1: the price board sat under the captions at wx 330)
    S12: { s: 1.1, wx: 930, wy: 1100 },    // r1: follows Senad right; Amel's chair lands left of the phone (cape + cut in view)    // v12: over the phone: Amel's station (Senad sits down)
    S14: { s: 1.05, wx: 790, wy: 985 },    // v14: back in the shop: Kenan frozen, Amel cutting Senad
  };

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  /* setup: Amel's station + Amel hidden until v02; the couch clients sit; capes */
  const ST2 = ["#mirror2", "#counter2", "#chairBack2", "#chairFront2", "#manq", ".pend2"];
  gsap.set(ST2, { autoAlpha: 0 });
  gsap.set("#capeS", { x: ST.chairX - 80 });
  ["adnan", "senad", "edin"].forEach((id) => { K.sit(id, 0, 0.01); K.mood(id, "smile", 0); });
  K.mood("amel", "smile", 0);
  K.mood("c1", "smile", 0);
  K.sit("edinH", 0, 0.01);
  K.phonePose("edinH", 0, true);
  K.mood("edinH", "smile", 0);

  // v01 "Otvorio si frizerski salon." — the shop builds itself (measured), the marquee chases, the bar rises, push in to the chair;
  // the first client walks in during the push and sits tall, the cape drops, the cut starts
  K.opening(SH.A);
  K.toChair("c1", "cape1", 300, c.c1walk, c.c1sit - c.c1walk);
  K.cutting(c.cut1, c.look3);

  // v02 "Posla preko glave, pa si zaposlio Amela." — pull to the shop wide: the couch pops in and fills, one client per word
  // (the chair curve); on "Amela" his station pops (the opening's curves) and Amel drops in with Kenan's measured drop
  K.cam(SH.B, c.pull2, 0.5);
  K.cam(S.W2b, c.pull2 + 0.5, c.cam3 - (c.pull2 + 0.5), "sine.inOut");
  pop("#couch", c.crowd[0] - 2 * FR, CURVE.chair, "50% 100%");
  [["adnan", 0], ["senad", 1], ["edin", 2]].forEach(([id, k]) => pop(`#${id}`, c.crowd[k], CURVE.chair, "80px 432px"));
  K.mood("kenan", "happy", c.crowd[2]);
  K.mood("c1", "happy", c.crowd[2]);
  tl.set(".pend2L", { autoAlpha: 1 }, c.st2 + FR);
  kf(".pend2L", c.st2, { scaleY: CURVE.lampY, scaleX: CURVE.lampX }, { transformOrigin: "50% 0%" });
  tl.fromTo(".pend2C", { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 * FR, ease: "none", ...IR }, c.st2 + 2 * FR);
  pop("#mirror2", c.st2 + FR, CURVE.mirror, "50% 100%");
  pop("#counter2", c.st2 + FR, CURVE.mirror, "50% 100%");
  pop("#chairBack2", c.st2 + 2 * FR, CURVE.chair, "90px 490px");
  pop("#chairFront2", c.st2 + 2 * FR, CURVE.chair, "110px 290px");
  pop("#manq", c.st2 + 3 * FR, CURVE.pole, "80px 426px"); // r2: the training head is on a tripod now: it grows from its feet
  gsap.set("#amel", { y: TOP, autoAlpha: 0 });
  tl.set("#amel", { autoAlpha: 1 }, c.amelIn);
  kf("#amel", c.amelIn, { y: CURVE.drop.map((v) => TOP + v) });
  K.mood("amel", "happy", c.amelIn + 0.3);

  // v03 "Dobar je. Možda i bolji od tebe." — both stations: Amel flips the clipper, two quick strokes on the training head,
  // the mop turns into a clean fade (+ sparkle); on "bolji" Kenan stops and glances over, eyebrows up
  K.cam(S.A3, c.cam3, 0.45);
  K.cam(S.A3b, c.cam3 + 0.45, c.cam4 - (c.cam3 + 0.45), "sine.inOut");
  K.mood("amel", "smile", c.flip3);
  // r3: the flip lands with the arm raised to the training head, and the strokes run AT the head (up the side, flick out);
  // the shared low cut() swing hid the clipper behind the chair, so Amel looked like he was cutting air
  const UP3 = [-158, -170];
  // he steps in front of the training head for the strokes (z 20 > the stand's 19), then back to his place in the room
  tl.set("#amel", { zIndex: 20 }, c.flip3);
  tl.set("#amel", { zIndex: 13 }, c.fade3 + 0.3);
  tl.fromTo(q("amel", "armR"), { rotation: 0, svgOrigin: "132 198" }, { keyframes: [{ rotation: -150, duration: 0.14, ease: "power2.out" }, { rotation: UP3[0], duration: 0.14, ease: "power2.in" }], svgOrigin: "132 198", ...IR }, c.flip3);
  {
    const a = c.cut3, b = c.fade3 + 0.05, n = Math.max(2, Math.round((b - a) / 0.12));
    tl.fromTo(q("amel", "armR"), { rotation: UP3[0], svgOrigin: "132 198" }, { rotation: UP3[1], svgOrigin: "132 198", duration: (b - a) / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.to(q("amel", "armR"), { rotation: 0, svgOrigin: "132 198", duration: 0.2, ease: "power2.inOut" }, b);
  }
  rs["amel.armR"] = 0;
  tl.fromTo("#manq .mqA", { opacity: 1 }, { opacity: 0, duration: 0.12, ...IR }, c.fade3);
  tl.fromTo("#manq .mqB", { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, c.fade3);
  W(`<div class="wo" id="spark3" data-layout-allow-overlap style="left:${ST.chairX - 90}px;top:820px;width:180px;height:180px;z-index:35"><svg width="180" height="180" viewBox="0 0 180 180">${[[40, 40, 1], [140, 52, 0.8], [150, 130, 0.7], [30, 120, 0.6]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -22 L5 -5 L22 0 L5 5 L0 22 L-5 5 L-22 0 L-5 -5Z" fill="#FFD23F"/>`).join("")}</svg></div>`);
  gsap.set("#spark3", { autoAlpha: 0 });
  tl.fromTo("#spark3", { autoAlpha: 1, scale: 0.4, rotation: -20 }, { autoAlpha: 1, scale: 1.15, rotation: 10, duration: 0.3, ease: "back.out(2)", ...IR }, c.fade3 + 0.02);
  tl.to("#spark3", { autoAlpha: 0, duration: 0.2 }, c.fade3 + 0.45);
  K.mood("amel", "happy", c.fade3 + 0.05);
  K.sway("amel", c.fade3 + 0.2, c.cam4, 3);
  // Kenan: stops, glances left at Amel's work, eyebrows up; then back to his client
  K.mood("kenan", "smile", c.cam3);
  R("kenan", "head", -6, c.look3, 0.16);
  eyes("kenan", -7, 0, c.look3);
  brows("kenan", -10, c.look3 + 0.04);
  face("kenan", ["eyesO", "browN", "mF"], c.look3 + 0.04);
  R("kenan", "head", 0, c.cam4 + 0.1, 0.2);
  eyes("kenan", 0, 0, c.cam4 + 0.1);
  brows("kenan", 0, c.cam4 + 0.1);
  K.mood("kenan", "smile", c.cam4 + 0.1);
  K.cutting(c.cam4 + 0.2, c.point5 - 0.1);

  // v04 "Ali Amela niko neće." — wide: the training head goes, Amel sits in his own empty chair, chin on fist; on "niko" every
  // head on the couch turns to Kenan's chair
  K.cam(S.W4, c.cam4, 0.45);
  K.cam(S.W4b, c.cam4 + 0.45, c.cam5 - (c.cam4 + 0.45), "sine.inOut");
  tl.fromTo("#manq", { scale: 1, autoAlpha: 1 }, { scale: 0, duration: 0.2, ease: "back.in(2)", transformOrigin: "80px 426px", ...IR }, c.mqOut); // r2: head + stand go together
  tl.set("#manq", { autoAlpha: 0 }, c.mqOut + 0.21);
  tl.set("#amel", { zIndex: 16 }, c.amelSit - 0.27);
  K.walk("amel", ST.amelX, ST.chairX, c.amelSit - 0.27, 0.25, "power2.out");
  K.sit("amel", c.amelSit, 0.2, "chair");
  pose("amel", "chinP", true, c.amelSit + 0.18);
  K.mood("amel", "bored", c.amelSit + 0.18);
  K.sway("amel", c.amelSit + 0.25, c.amelUp5 - 0.05, 4);
  [["adnan", 0], ["senad", 0.05], ["edin", 0.1]].forEach(([id, d]) => { R(id, "head", 8, c.turn4 + d, 0.18); eyes(id, 7, 0, c.turn4 + d); });

  // v05 "Pa si rekao: „Sljedeći ide kod Amela.“" — Kenan points to Amel's chair ("Sljedeći!"); Amel jumps up, steps out,
  // big smile, the cape open over his chair
  K.cam(S.S5, c.cam5, 0.45);
  K.cam({ s: 0.99, wx: 515, wy: 962 }, c.cam5 + 0.45, c.cam6 - (c.cam5 + 0.45), "sine.inOut");
  [["adnan", 0], ["senad", 0.04], ["edin", 0.08]].forEach(([id, d]) => { R(id, "head", 0, c.cam5 + 0.1 + d, 0.2); });
  R("kenan", "armL", 82, c.point5, 0.18);
  K.mood("kenan", "happy", c.point5);
  R("kenan", "head", -4, c.point5, 0.16);
  W(`<div class="wo" id="sb5" data-layout-allow-overlap style="left:${862 - 170}px;top:690px;width:340px;height:0;z-index:33"><div class="sb" style="left:50%;transform:translateX(-50%);font-size:68px;padding:12px 30px 16px;border-radius:34px">${Z.say5}</div></div>`);
  gsap.set("#sb5", { autoAlpha: 0 });
  tl.fromTo("#sb5", { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, c.point5);
  tl.to("#sb5", { autoAlpha: 0, scale: 0.6, duration: 0.18 }, c.cam6 + 0.05);
  [["adnan", 0], ["senad", 0.04], ["edin", 0.08]].forEach(([id, d]) => { eyes(id, -6, 0, c.point5 + 0.1 + d); });
  R("kenan", "armL", 0, c.cam6 - 0.05, 0.2);
  R("kenan", "head", 0, c.cam6 - 0.05, 0.2);
  K.cutting(c.cam6 + 0.15, c.photo7 - 0.05);
  // Amel: up, out of the chair, cape ready. r2 (owner: the old cape "reads as a strange white cone" standing on the floor):
  // he holds the cape up in both hands at his chest, the cloth hanging in front of him to his knees (World.capeHold). He
  // stands in front of his chair while he holds it (z 19 over the chair halves, cape 20), so nothing cuts through the chair.
  pose("amel", "chinP", false, c.amelUp5);
  K.mood("amel", "happy", c.amelUp5);
  K.stand("amel", c.amelUp5, 0.16, "chair");
  K.walk("amel", ST.chairX, ST.amelX, c.amelUp5 + 0.08, 0.22, "power2.out");
  tl.set("#amel", { zIndex: 19 }, c.amelUp5 + 0.3);
  const capeUp = Math.max(c.cape5 - 0.06, c.amelUp5 + 0.3); // he has arrived at his place: the hands come up
  const capeOpen = capeUp + 0.08;                            // the cloth drops open from his hands
  W(World.capeHold("capeH", K.LOOK.amel.shirt, K.LOOK.amel.skin));
  gsap.set("#capeH", { x: ST.amelX - 80, autoAlpha: 0 });
  gsap.set("#capeH .chC", { opacity: 0 });
  tl.set("#capeH", { autoAlpha: 1 }, capeUp);
  tl.set([q("amel", "armL"), q("amel", "armR")], { opacity: 0 }, capeUp);
  // cape poses (World.capeShape): hang = his own arms' place (hand at his side), up = held open at the chest, droop = slack
  const CPOSE = { hang: { ...World.CAPE_UP, e: [27, 248], h: [27, 304] }, up: World.CAPE_UP, droop: { e: [20, 250], h: [14, 302], sag: 34, hem: 392, f: 3 } };
  const mixPose = (a, b, u) => ({ e: [lerp(a.e[0], b.e[0], u), lerp(a.e[1], b.e[1], u)], h: [lerp(a.h[0], b.h[0], u), lerp(a.h[1], b.h[1], u)], sag: lerp(a.sag, b.sag, u), hem: lerp(a.hem, b.hem, u), f: lerp(a.f, b.f, u) });
  function capeTo(a, b, t0, d, ease, cloth) {
    const E = gsap.parseEase(ease), at = (t) => World.capeShape(mixPose(a, b, E(clamp((t - t0) / d, 0, 1))));
    [["chSL", "sL"], ["chSR", "sR"], ["chFL", "fL"], ["chFR", "fR"], ["chHL", "hL"], ["chHR", "hR"]].forEach(([cl, k]) => bake(`#capeH .${cl}`, t0, t0 + d, (t) => ({ attr: at(t)[k] })));
    if (cloth) [["chM", "main"], ["chF1", "f1"], ["chF2", "f2"], ["chB", "band"]].forEach(([cl, k]) => bake(`#capeH .${cl}`, t0, t0 + d, (t) => ({ attr: { d: at(t)[k] } })));
  }
  capeTo(CPOSE.hang, CPOSE.up, capeUp, 0.12, "power2.out", false); // his hands come up from his sides, arms out
  tl.set("#capeH .chC", { opacity: 1 }, capeOpen);
  tl.fromTo("#capeH .chC", { scaleY: 0.12, svgOrigin: "80 200" }, { scaleY: 1, svgOrigin: "80 200", duration: 0.3, ease: "back.out(1.8)", ...IR }, capeOpen);
  tl.fromTo("#capeH .chC", { skewX: 0, svgOrigin: "80 200" }, { skewX: 3, svgOrigin: "80 200", duration: 0.35, repeat: 3, yoyo: true, ease: "sine.inOut", ...IR }, capeOpen + 0.3);

  // v06 "A Edin: „Ma čekat ću ja tebe.“" — Edin waves Amel off, crosses his arms, leans back, smug; the couch nods;
  // the cape droops to the floor, Amel's face falls
  K.cam(S.S6, c.cam6, 0.45);
  K.cam(S.S6b, c.cam6 + 0.45, c.cam7 - (c.cam6 + 0.45), "sine.inOut");
  R("edin", "head", 6, c.edin6, 0.16);
  eyes("edin", 7, 0, c.edin6);
  [["adnan", 0], ["senad", 0.04]].forEach(([id, d]) => eyes(id, 7, 0, c.edin6 + 0.05 + d));
  tl.fromTo(q("edin", "armR"), { rotation: 0, svgOrigin: "132 198" }, { keyframes: [{ rotation: -55, duration: 0.1, ease: "power2.out" }, { rotation: -20, duration: 0.09, ease: "sine.inOut" }, { rotation: -55, duration: 0.09, ease: "sine.inOut" }, { rotation: 0, duration: 0.12, ease: "power2.in" }], svgOrigin: "132 198", ...IR }, c.wave6);
  face("edin", ["eyesO", "browN", "mF"], c.wave6);
  pose("edin", "crossP", true, c.cross6);
  smug("edin", c.cross6);
  R("edin", "head", -7, c.cross6, 0.2);
  eyes("edin", 5, -3, c.cross6);
  nod("adnan", c.nod6);
  nod("senad", c.nod6 + 0.06);
  K.mood("adnan", "happy", c.nod6);
  K.mood("senad", "happy", c.nod6 + 0.06);
  K.mood("amel", "smile", c.wave6 + 0.1);
  // r2: the cape droops: his arms sink to his sides and the cloth hangs slack between his hands, sagging (clear of the floor)
  capeTo(CPOSE.up, CPOSE.droop, c.droop6, 0.3, "power2.in", true);
  K.mood("amel", "bored", c.droop6 + 0.05);
  R("amel", "head", -8, c.droop6 + 0.05, 0.25);

  // v07 "Pa si Amelu napravio Instagram." — Kenan takes Amel's photo with a small phone (flash), Amel poses thumbs up; three
  // square photo tiles pop in above them like a profile grid (no app logo)
  K.cam(S.S7, c.cam7, 0.45);
  K.cam(S.S7b, c.cam7 + 0.45, c.cam8 - (c.cam7 + 0.45), "sine.inOut");
  // r2: his own arms come back as the cape goes (as before, 0.15 s); back behind his chair's edge
  tl.set("#capeH .chArm", { opacity: 0 }, c.cam7 + 0.05);
  tl.set([q("amel", "armL"), q("amel", "armR")], { opacity: 1 }, c.cam7 + 0.05);
  tl.set("#amel", { zIndex: 13 }, c.cam7 + 0.05);
  tl.to("#capeH", { autoAlpha: 0, duration: 0.15 }, c.cam7 + 0.05);
  R("amel", "armR", 0, c.cam7 + 0.1, 0.15);
  R("amel", "head", 0, c.cam7 + 0.1, 0.2);
  K.mood("amel", "smile", c.cam7 + 0.1);
  pose("edin", "crossP", false, c.cam7 + 0.2);
  R("edin", "head", 0, c.cam7 + 0.2, 0.2);
  eyes("edin", 0, 0, c.cam7 + 0.2);
  ["adnan", "senad"].forEach((id) => eyes(id, 0, 0, c.cam7 + 0.2));
  K.mood("edin", "smile", c.cam7 + 0.2);
  K.phonePose("kenan", c.photo7, true);
  K.mood("kenan", "smile", c.photo7);
  pose("amel", "thumbP", true, c.photo7 + 0.12);
  K.mood("amel", "happy", c.photo7 + 0.12);
  R("amel", "head", 5, c.photo7 + 0.12, 0.18);
  W(`<div class="wo" id="flash7" data-layout-allow-overlap style="left:${862 - 110}px;top:${TOP + 257 - 110}px;width:220px;height:220px;z-index:35;border-radius:50%;background:radial-gradient(circle,#fff 0%,rgba(255,255,255,.9) 22%,rgba(255,255,255,0) 70%)"></div>`);
  gsap.set("#flash7", { autoAlpha: 0 });
  tl.fromTo("#flash7", { autoAlpha: 1, scale: 0.3 }, { autoAlpha: 1, scale: 1.2, duration: 0.08, ease: "power2.out", ...IR }, c.flash7);
  tl.to("#flash7", { autoAlpha: 0, duration: 0.22, ease: "power1.in" }, c.flash7 + 0.08);
  K.mood("amel", "laugh", c.flash7);
  const TX = [482, 646, 810], TY = 652, TD = 150;
  TX.forEach((x, k) => {
    W(World.tile("tile" + k, k, x, TY, TD));
    gsap.set("#tile" + k, { autoAlpha: 0 });
    tl.fromTo("#tile" + k, { autoAlpha: 1, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2)", transformOrigin: "50% 100%", ...IR }, c.tiles[k]);
  });
  K.phonePose("kenan", c.cam8 - 0.1, false);
  pose("amel", "thumbP", false, c.cam8);
  R("amel", "head", 0, c.cam8, 0.15);
  K.cutting(c.cam8 + 0.1, c.cam9);

  // v08 "Svi lajkaju, a onda pišu tebi." — phones up on the couch, hearts float up to the photos; then a message from every
  // phone flies past Amel to Kenan's counter phone, which lights and buzzes
  K.cam(S.S8, c.cam8, 0.45);
  K.cam({ s: 0.83, wx: 665, wy: 930 }, c.cam8 + 0.45, c.cam9 - (c.cam8 + 0.45), "sine.inOut");
  const SEATX = { adnan: 160, senad: 272, edin: 384 };
  const PHY = TOP + 24 + 257; // a seated client's phone (world y)
  [["adnan", 0], ["senad", 0.06], ["edin", 0.12]].forEach(([id, d]) => { K.phonePose(id, c.phones8 + d, true); K.mood(id, "happy", c.phones8 + d); });
  // r2 (owner: the hearts "read as red lips/tongues" in front of the mouths): each like pops on the phone screen (chest), and
  // its heart floats up out from BEHIND the client's head (one z under him, so it never crosses his face), drifts, and fades
  // clearly above his hair (seated head centre y TOP + 130, hair top ≈ TOP + 66; the heart ends ≈ 90 px above it)
  const HEADY = TOP + 24 + 106, PZ = { adnan: 20, senad: 21, edin: 22 };
  ["adnan", "senad", "edin"].forEach((id, k) => [0, 0.26].forEach((dd, j) => {
    const hid = `ht${k}${j}`, sid = `hs${k}${j}`, x0 = SEATX[id], t = c.hearts[k] + dd, dx = (j ? 22 : -18) + (k - 1) * 30;
    W(World.heart(sid, x0, PHY - 8, 26));
    gsap.set("#" + sid, { autoAlpha: 0 });
    tl.fromTo("#" + sid, { autoAlpha: 1, scale: 0.2 }, { autoAlpha: 1, scale: 1.2, duration: 0.12, ease: "back.out(2.5)", ...IR }, t);
    tl.to("#" + sid, { autoAlpha: 0, scale: 0.7, duration: 0.12, ease: "power1.in" }, t + 0.2);
    W(World.heart(hid, x0, HEADY, j ? 34 : 44, PZ[id] - 1));
    gsap.set("#" + hid, { autoAlpha: 0 });
    tl.fromTo("#" + hid, { autoAlpha: 1, x: 0, y: 0, scale: 0.7 }, { keyframes: [{ scale: 1.1, y: -95, x: dx * 0.4, duration: 0.24, ease: "power2.out" }, { y: -165, x: dx, scale: 0.95, duration: 0.45, ease: "sine.out" }], ...IR }, t + 0.05);
    tl.to("#" + hid, { autoAlpha: 0, duration: 0.18 }, t + 0.56);
  }));
  TX.forEach((_, k) => tl.to("#tile" + k, { autoAlpha: 0, scale: 0.8, duration: 0.2 }, c.msgs[0]));
  // messages: an arc over Amel's head to the counter phone (world 1205, 945)
  const CP = { x: 1205, y: 945 };
  ["adnan", "senad", "edin"].forEach((id, k) => {
    const mid = "ms" + k, x0 = SEATX[id], t = c.msgs[k], d = 0.48;
    W(World.msg(mid, x0, PHY - 40));
    gsap.set("#" + mid, { autoAlpha: 0 });
    tl.fromTo("#" + mid, { autoAlpha: 1, x: 0, y: 0, scale: 0.6 }, { keyframes: [{ x: (CP.x - x0) * 0.5, y: 720 - (PHY - 40), scale: 1, duration: d * 0.5, ease: "sine.out" }, { x: CP.x - x0, y: CP.y - (PHY - 40), scale: 0.45, duration: d * 0.5, ease: "sine.in" }], ...IR }, t);
    tl.set("#" + mid, { autoAlpha: 0 }, t + d);
  });
  R("amel", "head", 7, c.msgs[0] + 0.1, 0.2);
  eyes("amel", 7, -4, c.msgs[0] + 0.1);
  K.mood("amel", "bored", c.msgs[1]);
  tl.set("#cpGlow", { opacity: 1 }, c.buzz8);
  tl.fromTo("#cpBody", { x: 0 }, { x: 3, duration: 0.04, repeat: 9, yoyo: true, ease: "sine.inOut", ...IR }, c.buzz8);
  tl.set("#cpBody", { x: 0 }, c.buzz8 + 0.4);
  tl.set("#cpGlow", { opacity: 0 }, c.cam10);
  eyes("kenan", 7, 0, c.buzz8 + 0.05);
  K.mood("kenan", "happy", c.buzz8 + 0.05);

  // v09 "Pa si svima dao njegov broj." — Kenan deals Amel's business cards across the room, one into each client's hand
  K.cam(S.S9, c.cam9, 0.45);
  K.cam({ s: 0.99, wx: 505, wy: 962 }, c.cam9 + 0.45, c.cam10 - (c.cam9 + 0.45), "sine.inOut");
  ["adnan", "senad", "edin"].forEach((id) => K.phonePose(id, c.cam9 + 0.05, false));
  R("amel", "head", 0, c.cam9 + 0.05, 0.15);
  eyes("amel", 0, 0, c.cam9 + 0.05);
  eyes("kenan", -6, 0, c.cam9 + 0.05);
  K.mood("amel", "smile", c.cam9 + 0.1);
  K.mood("kenan", "smile", c.cam9 + 0.1);
  const HAND = { x: 862 - 80 + 28 - 104, y: TOP + 198 + 18 }; // Kenan's left hand, arm out at 80°
  [["edin", 0], ["senad", 1], ["adnan", 2]].forEach(([id, k]) => {
    const t = c.cards[k], cid = "cd" + k, tx = SEATX[id] - 8, ty = TOP + 24 + 205;
    R("kenan", "armL", 45, t - 0.14, 0.08);
    R("kenan", "armL", 85, t - 0.06, 0.08, "power3.out");
    W(World.card(cid, HAND.x, HAND.y));
    gsap.set("#" + cid, { autoAlpha: 0 });
    tl.fromTo("#" + cid, { autoAlpha: 1, x: 0, y: 0, rotation: 0 }, { keyframes: [{ x: (tx - HAND.x) * 0.5, y: 770 - HAND.y, rotation: -200, duration: 0.17, ease: "sine.out" }, { x: tx - HAND.x, y: ty - HAND.y, rotation: -350, duration: 0.17, ease: "sine.in" }], ...IR }, t);
    tl.set("#" + cid, { autoAlpha: 0 }, t + 0.34);
    pose(id, "cardP", true, t + 0.34);
    K.mood(id, "smile", t + 0.34);
  });
  R("kenan", "armL", 0, c.cards[2] + 0.3, 0.2);
  eyes("kenan", 0, 0, c.cards[2] + 0.3);
  K.cutting(c.cards[2] + 0.4, c.out10 - 0.1);
  ["adnan", "senad", "edin"].forEach((id, k) => { R(id, "head", 5, c.read9 + k * 0.05, 0.16); eyes(id, 0, 5, c.read9 + k * 0.05); });
  K.mood("amel", "happy", c.read9);

  // v10 "Sad zovu Amela da pitaju je li Kenan tu." — everyone on the couch calls; Amel's phone rings, he answers, happy; on
  // "Kenan" his face drops; on "tu" he holds the phone out to Kenan
  K.cam(S.S10, c.cam10, 0.45);
  K.cam(S.S10b, c.cam10 + 0.45, c.cam11 - (c.cam10 + 0.45), "sine.inOut");
  [["adnan", 0], ["senad", 0.07], ["edin", 0.14]].forEach(([id, d]) => {
    pose(id, "cardP", false, c.call10 + d);
    pose(id, "earP", true, c.call10 + d);
    R(id, "head", 0, c.call10 + d, 0.14);
    eyes(id, 6, 0, c.call10 + d);
  });
  K.phonePose("amel", c.ring10, true);
  W(World.rings("rg10", ST.amelX, TOP + 257));
  gsap.set("#rg10", { autoAlpha: 0 });
  tl.set("#rg10", { autoAlpha: 1 }, c.ring10);
  tl.fromTo("#rg10 .w1", { opacity: 0 }, { opacity: 1, duration: 0.1, repeat: 2, yoyo: true, ease: "sine.inOut", ...IR }, c.ring10);
  tl.fromTo("#rg10 .w2", { opacity: 0 }, { opacity: 1, duration: 0.1, repeat: 2, yoyo: true, ease: "sine.inOut", ...IR }, c.ring10 + 0.05);
  tl.set("#rg10", { autoAlpha: 0 }, c.answer10);
  tl.fromTo("#amel", { x: ST.amelX - 80 }, { x: ST.amelX - 77, duration: 0.04, repeat: 5, yoyo: true, ease: "sine.inOut", ...IR }, c.ring10);
  tl.set("#amel", { x: ST.amelX - 80 }, c.ring10 + 0.25);
  K.phonePose("amel", c.answer10, false);
  pose("amel", "earP", true, c.answer10);
  K.mood("amel", "laugh", c.answer10);
  tl.set(q("amel", "earGlow"), { fill: "#9ec9ff" }, c.answer10);
  K.sway("amel", c.answer10 + 0.15, c.drop10 - 0.05, 3);
  ["adnan", "senad", "edin"].forEach((id, k) => K.sway(id, c.answer10 + 0.1 + k * 0.1, c.cam11, 3));
  K.mood("amel", "bored", c.drop10);
  R("amel", "head", -9, c.drop10, 0.22);
  pose("amel", "earP", false, c.out10);
  pose("amel", "outP", true, c.out10);
  tl.set(q("amel", "outGlow"), { fill: "#9ec9ff" }, c.out10);
  eyes("amel", 6, 0, c.out10);
  eyes("kenan", -7, 0, c.out10 + 0.05);
  face("kenan", ["eyesO", "browN", "mO"], c.out10 + 0.05);
  brows("kenan", -9, c.out10 + 0.05);

  // v11 "Pa si napravio da svako vidi kad je koji frizer slobodan." — over the phone: Senad on the couch books on his phone
  // (the real flow): 1/3 Kenan "Sutra u 18:30" (stripe) → swipe → Amel "Danas u 15:00" (stripe) → 2/3 Fade → 3/3 Danas 15:00
  K.cam(S.S11, c.cam11, 0.45);
  K.cam({ s: 1.04, wx: 745, wy: 1112 }, c.cam11 + 0.45, c.pan12 - (c.cam11 + 0.45), "sine.inOut");
  K.barToTop(c.barUp);
  ["adnan", "edin"].forEach((id) => { pose(id, "earP", false, c.cam11 + 0.05); eyes(id, 0, 0, c.cam11 + 0.05); K.mood(id, "smile", c.cam11 + 0.05); });
  pose("senad", "earP", false, c.cam11 + 0.05);
  K.phonePose("senad", c.cam11 + 0.05, true);
  eyes("senad", 0, 4, c.cam11 + 0.05);
  K.mood("senad", "smile", c.cam11 + 0.05);
  pose("amel", "outP", false, c.cam11 + 0.05);
  R("amel", "head", 0, c.cam11 + 0.05, 0.15);
  eyes("amel", 0, 0, c.cam11 + 0.05);
  pose("amel", "chinP", true, c.cam11 + 0.05);
  K.sway("amel", c.cam11 + 0.2, c.pan12, 3);
  eyes("kenan", 0, 0, c.cam11 + 0.05);
  brows("kenan", 0, c.cam11 + 0.05);
  K.mood("kenan", "smile", c.cam11 + 0.05);
  K.cutting(c.cam11 + 0.15, c.whipBack);

  /* ---------- the phone (screen space, kit size/place: lib/iphone.js at 0.92, top ≈ y 857) with this film's screens ---------- */
  const PS = 0.92, PY = 295, OFF = 1450;
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: Z.app.status[0], battery: 72 });
  ph.home.style.display = "none";
  const B = Z.booking;
  // the next-free-time pill of every barber card gets a white stripe (house rule: the stripe steers the eye)
  let pillN = 0;
  const pills = (html, pre) => { pillN = 0; return html.replace(/<div style="margin-top:10px;height:30px;([^"]*)">([^<]*)<\/div>/g, (m, st, txt) => `<div class="npill" style="margin-top:10px;height:30px;${st}">${txt}<span class="stripe" id="${pre}ps${pillN++}"></span></div>`); };
  const flowS = pills(Screens.flow(), "");
  // Edin's phone (v13): the same flow with his carousel, every id prefixed e_ (Screens reads window.CHAIRO.booking)
  const keep = B.barbers;
  B.barbers = B.barbersEdin;
  const flowE = pills(Screens.flow(), "e_").replace(/id="([^"]+)"/g, (m, id) => (id.startsWith("e_") ? m : `id="e_${id}"`));
  B.barbers = keep;
  ph.content.innerHTML = `${flowS}${Screens.done()}
    <div class="scr" id="scLock"><div class="wpk"></div><div class="ld">${Z.app.lockDate}</div><div class="lt">${Z.app.lockTime}</div>
      ${ChairoNotif.html({ id: "notif", title: Z.push.title, body: Z.push.body, time: Z.push.when, top: 268 })}</div>
    ${flowE}`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  sbTime.innerHTML = `<span class="stk" id="sbStk">${Z.app.status.map((x) => `<span>${x}</span>`).join("")}</span>`;
  const screens = ["#flow", "#done", "#scLock", "#e_flow"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  const showScreen = (sel, t, clock) => { screens.forEach((x) => tl.set(x, { autoAlpha: x === sel ? 1 : 0 }, t)); tl.set(sbTime, { opacity: clock ? 1 : 0 }, t); };
  function touchTap(t, x, y, btn) {
    tl.set(touch, { x, y }, t - 0.24);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", ...IR }, t - 0.24);
    tl.fromTo(touch, { scale: 1 }, { scale: 0.82, duration: 0.08, ease: "power2.out", ...IR }, t - 0.06);
    if (btn) tl.fromTo(btn, { scale: 1 }, { scale: 0.965, duration: 0.08, ease: "power2.out", ...IR }, t - 0.06);
    tl.fromTo(touch, { scale: 0.82, opacity: 1 }, { scale: 1.1, opacity: 0, duration: 0.24, ease: "power2.out", ...IR }, t + 0.06);
    tl.set(ripple, { x, y }, t + 0.04);
    tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", ...IR }, t + 0.04);
    if (btn) tl.fromTo(btn, { scale: 0.965 }, { scale: 1, duration: 0.3, ease: "back.out(2)", ...IR }, t + 0.06);
  }
  function drag(t, dur, x0, y0, x1, y1) {
    tl.set(touchD, { x: x0, y: y0 }, t - 0.16);
    tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", ...IR }, t - 0.16);
    tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
    tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out", ...IR }, t + dur);
  }
  const stripe = (sel, t, w) => { tl.fromTo(sel, { opacity: 1, x: -60 }, { x: w || 170, duration: 0.55, ease: "power2.inOut", ...IR }, t); tl.set(sel, { opacity: 0 }, t + 0.57); };
  const G = Screens.GEO;
  const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  const infoPose = (i, pos) => ({ opacity: Math.max(0, 1 - Math.abs(i - pos) * 2.2) });
  const dotPose = (i, pos) => { const k = Math.max(0, 1 - Math.abs(i - pos)); return { width: 6 + 12 * k, opacity: 0.22 + 0.78 * k }; };
  // one carousel swipe (pre = "" Senad's phone, "e_" Edin's), card i from `from` to `to`
  function carousel(pre, n, from, to, t0, at) {
    const sw = { at, duration: 0.25, settle: 0.25 }, swEnd = sw.at + sw.duration, dir = Math.sign(from - to);
    const cpos = driver([[sw.at, from], [swEnd, from - dir * 0.62, "power1.in"], [swEnd + sw.settle, to, "power3.out"]]);
    drag(sw.at, sw.duration, 280, 400, 130, 404);
    for (let i = 0; i < n; i++) {
      gsap.set(`#${pre}bc${i}`, cardPose(i, from)); gsap.set(`#${pre}bi${i}`, infoPose(i, from)); gsap.set(`#${pre}bd${i}`, dotPose(i, from));
      bake(`#${pre}bc${i}`, t0, swEnd + sw.settle, (t) => cardPose(i, cpos(t)), 30);
      bake(`#${pre}bi${i}`, t0, swEnd + sw.settle, (t) => infoPose(i, cpos(t)), 30);
      bake(`#${pre}bd${i}`, t0, swEnd + sw.settle, (t) => dotPose(i, cpos(t)), 30);
    }
  }
  const OUT = 0.14, IN = 0.26;
  function stepChange(pre, t, fromSel, toSel, n) {
    const S2 = t + OUT;
    tl.fromTo(`#${pre}stepview`, { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
    flip(`#${pre}${fromSel}`, "visibility", "inherit", "hidden", S2);
    flip(`#${pre}${toSel}`, "visibility", "hidden", "inherit", S2);
    flip(`#${pre}cnt${n - 1}`, "opacity", 0.55, 0, S2);
    flip(`#${pre}cnt${n}`, "opacity", 0, 0.55, S2);
    tl.fromTo(`#${pre}bar${n}`, { backgroundColor: "rgba(255,255,255,.18)" }, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out", ...IR }, S2);
    tl.fromTo(`#${pre}stepview`, { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
    return S2;
  }
  const titleEl = (sel, parts, hidden) => { const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); if (hidden) el.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(el); return el; };

  // Senad's flow: rise, 1/3 carousel with both barbers' next free times
  tl.fromTo(ph.root, { y: OFF }, { y: PY, duration: 0.45, ease: "power3.out", ...IR }, c.phone11);
  const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
  carousel("", B.barbers.length, B.barberStart, B.barberPick, c.phone11, c.swipe11);
  stripe("#ps0", c.stripeK);
  stripe("#ps1", c.stripeA);
  // Nastavi → 2/3: the service drum rolls Makaze → Fade; the title gains "Amel mi radi fade,"
  touchTap(c.tap11, 195, 785, "#cta");
  const S2 = stepChange("", c.tap11 + 0.06, "b-barber", "b-service", 2);
  flip(t1, "visibility", "inherit", "hidden", S2);
  const t2a = titleEl("#tl0", [{ mark: B.title[0] }, B.title[1]], true), t2b = titleEl("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
  const t3 = titleEl("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }], true);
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
  const sv = { at: c.svc11, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
  // Nastavi → 3/3: Danas · 15:00 (Amel's first free time: the wheel opens on it), the button becomes "Zakaži · 15 KM"
  touchTap(c.tapS, 195, 785, "#cta");
  const S3 = stepChange("", c.tapS + 0.06, "b-service", "b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  flip(t3, "visibility", "hidden", "inherit", S3);
  poseDrum("dw", B.days.length, 0, G.day.row);
  rollDrum("dw", B.days.length, () => 0, S3, S3 + 0.05, G.day.row);
  gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  rollDrum("tb", B.timesPick.length, () => 0, S3, S3 + 0.05, G.time.row);
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  $("#fn0").textContent = `${B.days[0].long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
  gsap.set("#fn0", { opacity: 1 });
  // Zakaži → Zakazano (the real confirmed screen)
  touchTap(c.tapZ, 195, 785, "#cta");
  tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, c.done);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.done);
  [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, c.done + d));
  const tick = $("#dn-tick"), len = tick.getTotalLength();
  gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
  tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, c.done + 0.24);
  K.mood("senad", "happy", c.done);

  // v12 "Ko neće da čeka, uzme Amela." — Senad gets up and walks into Amel's chair; the camera follows him (the phone stays
  // put: now it is AMEL's lock screen); "Novi termin" lands (lib/notif.js); Senad sits on "uzme", the cape, Amel cuts.
  // Every icon the barber tried turns green.
  K.phonePose("senad", c.done + 0.05, false);
  eyes("senad", 0, 0, c.done);
  // r2: no hop. He stands on "Ko" (phone still in his hands, he taps Zakaži on the way), then the style's walk: profile
  // strides (K.stride) + one power2.inOut x move from his couch seat into Amel's chair; once he is past Edin he goes
  // between the chair halves (z 16); he sits tall at the same moment as before (sit12 − 0.1) and the cape drops on him
  K.stand("senad", c.stand12, 0.14);
  tl.set("#senad", { zIndex: 23 }, c.stand12);
  const w0 = c.stand12 + 0.14, w1 = c.sit12 - 0.1, wx0 = SEATX.senad, wx1 = ST.chairX;
  tl.fromTo("#senad", { x: wx0 - 80 }, { x: wx1 - 80, duration: w1 - w0, ease: "power2.inOut", ...IR }, w0);
  K.stride("senad", w0, w1);
  const wEase = gsap.parseEase("power2.inOut"), pastEdin = (SEATX.edin + 80 + 80 - wx0) / (wx1 - wx0); // his left edge clears Edin's box
  let wu = 0; while (wu < 1 && wEase(wu) < pastEdin) wu += 0.005;
  tl.set("#senad", { zIndex: 16 }, w0 + wu * (w1 - w0));
  K.sit("senad", w1, 0.22, "chair");
  // the stride re-applies svgOrigin while his torso is tilted, so GSAP's smooth-origin compensation leaves a sub-pixel
  // offset (~0.4 px, measured on the v3 frame-diff) after the tilt is back at 0: zero it once the stride has settled, so
  // the seated Senad is pixel-identical to v2 from here on
  [["upper", "80 300"], ["legL", "63 300"], ["legR", "97 300"]].forEach(([part, o]) => tl.set(q("senad", part), { svgOrigin: o, smoothOrigin: false }, w1 + 0.13));
  tl.fromTo("#capeS", { autoAlpha: 0, y: TOP - 18 }, { autoAlpha: 1, y: TOP + 6, duration: 0.18, ease: "power2.out", ...IR }, c.sit12 + 0.05);
  K.cam(S.S12, c.pan12, 0.45, "power2.inOut"); // r1: a push-in onto Amel's station (no blur: it is a short move now)
  K.cam({ s: 1.13, wx: 950, wy: 1095 }, c.pan12 + 0.45, c.whip13 - (c.pan12 + 0.45), "sine.inOut");
  showScreen("#scLock", c.lock12, false);
  tl.fromTo("#scLock .ld, #scLock .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", stagger: 0.05, ...IR }, c.lock12);
  ChairoNotif.arrive(tl, "#notif", c.ban, { shake: "#phoneHost", buzz: c.bell - c.ban });
  pose("amel", "chinP", false, c.ban - 0.12);
  K.phonePose("amel", c.ban - 0.12, true);
  eyes("amel", 0, 5, c.ban - 0.12);
  K.mood("amel", "happy", c.bell);
  K.phonePose("amel", c.cut12 - 0.15, false);
  eyes("amel", 0, 0, c.cut12 - 0.15);
  K.mood("amel", "smile", c.cut12);
  cut("amel", c.cut12, TOTAL);
  K.mood("senad", "smile", c.sit12 + 0.1);
  ["next", "insta", "num", "amel", "shop"].forEach((k, i) => K.barState(k, "grn", c.green[i]));

  // v13 "A Edin? „Čekat ću ja Amela.“" — whip home (the phone stays put; the push was up ≥ 1.0 s): Edin on the blue sofa,
  // the same carousel on his phone (Kenan "Danas u 16:00", Amel "Sutra u 11:00"); he swipes to Amel, stripe, picks him
  K.whip(SH.H2, c.whip13);
  K.cam({ s: 1.04, wx: -890, wy: 1140 }, c.whip13 + 0.34, c.whipBack - (c.whip13 + 0.34), "sine.inOut");
  showScreen("#e_flow", c.whip13 + 0.17, true);
  flip("#sbStk > span:nth-child(1)", "opacity", 1, 0, c.whip13 + 0.17);
  flip("#sbStk > span:nth-child(2)", "opacity", 0, 1, c.whip13 + 0.17);
  titleEl("#e_tl0", ["Kod koga ćeš?"]);
  carousel("e_", B.barbersEdin.length, 0, 1, c.whip13 + 0.17, c.swipeE);
  stripe("#e_ps1", c.stripeE);
  touchTap(c.tapE, 195, 785, "#e_cta");
  const E2 = stepChange("e_", c.tapE + 0.06, "b-barber", "b-service", 2);
  const e2a = titleEl("#e_tl0", [{ mark: "Amel" }, B.title[1]], true);
  tl.set("#e_tl0 > div:first-child", { visibility: "hidden" }, E2);
  flip(e2a, "visibility", "hidden", "inherit", E2);
  poseDrum("e_sv", B.services.length, B.servicePick, G.service.row);
  K.sway("edinH", c.whip13, c.whipBack, 3);
  eyes("edinH", 0, 4, c.whip13);
  smug("edinH", c.swipeE + 0.3);
  K.mood("edinH", "happy", c.tapE);
  // the shop while the camera is away: Adnan and Edin have booked their own times; the couch is empty
  ["adnan", "edin"].forEach((id) => K.show(id, c.whip13 + 0.3, false));

  // v14 "Čestitam, upravo si napravio Chairo." — whip back to the shop: Kenan frozen by his chair, eyebrows up, staring at
  // Amel's busy chair; the phone drops; one pull back to the street (both chairs busy, nobody waiting), the sign turns into Chairo
  K.whip(S.S14, c.whipBack);
  tl.fromTo(ph.root, { y: PY }, { y: OFF, duration: 0.3, ease: "power2.in", ...IR }, c.go); // r1: out under the whip, not over the shop
  K.barOut(c.barOut);
  shock("kenan", c.whipBack + 0.1);
  brows("kenan", -11, c.whipBack + 0.1, 0.01);
  R("kenan", "head", -6, c.whipBack + 0.1, 0.01);
  eyes("kenan", -7, 0, c.whipBack + 0.1, 0.01);
  R("kenan", "head", 0, c.unfreeze, 0.2);
  eyes("kenan", 0, 0, c.unfreeze);
  brows("kenan", 0, c.unfreeze);
  K.mood("kenan", "laugh", c.unfreeze);
  K.cutting(c.unfreeze + 0.15, TOTAL);
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  K.signFlip(c.sign);
  // r1: v1 froze 0.47 s on the wide before the card and the card held still: one slow push runs under the card to the end
  K.cam({ s: 0.445, wx: 415, wy: 670 }, c.sign, TOTAL - c.sign, "sine.inOut");

  /* ====================================== END BEATS ====================================== */

  K.captions();
  K.endCard();

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
