/* lib/film.js — "Preko puta": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*). THIS file is the story: Kenan opens a shop, Dino opens one across the street → a price
   war that escalates gag by gag (5 KM / 4 KM → free coffee / free ćevapi → an accordion player / a lamb on the spit → 30 bad
   reviews / the tax inspector) → both shops full of freeloaders, nobody gets a haircut → Mirza can't get a cut or an answer
   anywhere → Kenan makes himself bookable (Mirza books 09:00 from bed at 23:40) → next morning three "Novi termin", each
   sits on his time, no grill, no accordion, the old price → Dino at 1 a.m. at 3 KM, still answering DMs → "…Chairo."
   Every time is a cue from config.js (c.<name>), never a typed second. Seek-safe: no random, no timers.
   Helpers copied from od-kupatila / ne-dodje / telefon-zvoni (eyes/head/arm/hop, bubbles, popIn/dropIn/growIn, the phone,
   taps, drums, lock screen + lib/notif.js pushes). */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const FR = 1 / 30, KX = 2.8, DX = World.DX;

  /* ---------- small helpers ---------- */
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
  const eyes = (id, dx, dy, t, d) => tl.to(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out" }, t);
  const head = (id, rot, t, d) => tl.to(q(id, "head"), { rotation: rot, svgOrigin: "80 170", duration: d ?? 0.2, ease: "power2.out" }, t);
  const arm = (id, side, rot, t, d, ease) => tl.to(q(id, side === "L" ? "armL" : "armR"), { rotation: rot, svgOrigin: side === "L" ? "28 198" : "132 198", duration: d ?? 0.18, ease: ease || "power2.out" }, t);
  const hop = (id, t, h, base) => { const y0 = base ?? K.TOP; tl.fromTo(`#${id}`, { y: y0 }, { y: y0 - (h || 30), duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t); };
  const up = (id, side, t, on) => {
    const g = q(id, "armUp" + side);
    tl.set(q(id, "arm" + side), { opacity: on ? 0 : 1 }, t);
    if (on) { tl.set(g, { opacity: 1 }, t); tl.fromTo(g, { y: 60 }, { y: 0, duration: 0.16, ease: "back.out(1.8)", ...IR }, t); }
    else tl.set(g, { opacity: 0 }, t);
  };
  // v3: fed-up / frustrated (half-lidded eyes, angry brows, frown) and the hand on the hair (elbow out, the hand ON the mop)
  const FACEG = ["eyesO", "eyesH", "eyesB", "browN", "browA", "browS", "mS", "mG", "mF", "mD", "mO"], FED = ["eyesB", "browA", "mD"];
  const fedUp = (id, t) => FACEG.forEach((g) => tl.set(q(id, g), { opacity: FED.includes(g) ? 1 : 0 }, t));
  function hairHand(id, t, on, t1) {
    tl.set(q(id, "armR"), { opacity: on ? 0 : 1 }, t);
    tl.set(q(id, "armHairR"), { opacity: on ? 1 : 0 }, t);
    if (on) {
      tl.fromTo(q(id, "armHairR"), { y: 50, rotation: 0, svgOrigin: "132 206" }, { y: 0, duration: 0.16, ease: "power2.out", ...IR }, t);
      // a frustrated scratch in the mop until t1
      const n = Math.max(2, Math.floor((t1 - t - 0.18) / 0.12));
      tl.fromTo(q(id, "armHairR"), { rotation: 0 }, { rotation: -5, svgOrigin: "132 206", duration: 0.12, yoyo: true, repeat: n - 1, ease: "sine.inOut", ...IR }, t + 0.18);
    }
  }
  // a speech bubble over a head (world space, white, tail down; big world type so it reads at 720p)
  function say(id, x, bottom, text, t, tOut, size, cls) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 400}px;top:${bottom}px;width:800px;height:0;z-index:44"><div class="sb ${cls || ""}" style="left:50%;bottom:16px;transform:translateX(-50%);font-size:${size || 72}px;padding:12px 30px 16px;border-radius:34px">${text}</div></div>`);
    gsap.set(`#${id}`, { autoAlpha: 0 });
    tl.fromTo(`#${id}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, t);
    if (tOut != null) tl.to(`#${id}`, { autoAlpha: 0, duration: 0.12 }, tOut);
  }
  // a figure pops in where it stands (the reference's crowd arrivals): scale from the feet, back.out
  function popIn(id, t) {
    K.show(id, t, true);
    tl.fromTo(`#${id}`, { scale: 0.3, transformOrigin: "80px 432px" }, { scale: 1, duration: 0.26, ease: "back.out(2.2)", ...IR }, t);
  }
  // per-frame keyframes (one linear segment per 1/30 s: the measured curves of the opening, reused for Dino's shop)
  const kf = (sel, t0, prop, vals, extra) => {
    gsap.set(sel, { [prop]: vals[0], ...(extra || {}) });
    for (let k = 0; k + 1 < vals.length; k++) tl.fromTo(sel, { [prop]: vals[k] }, { [prop]: vals[k + 1], duration: FR, ease: "none", ...IR }, t0 + k * FR);
  };
  const DROP = [-294, -230, -110, -22, -71, -66, -6, -18, -1, 1, 0];
  function dropIn(sel, t, k) {
    gsap.set(sel, { autoAlpha: 0 });
    tl.set(sel, { autoAlpha: 1 }, t);
    kf(sel, t, "y", DROP.map((y) => y * (k || 1.6)));
  }
  function growIn(sel, t, origin, curve) {
    const v = curve || [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1];
    gsap.set(sel, { autoAlpha: 0, scale: v[0], transformOrigin: origin });
    tl.set(sel, { autoAlpha: 1 }, t);
    for (let i = 0; i + 1 < v.length; i++) tl.fromTo(sel, { scale: v[i] }, { scale: v[i + 1], duration: FR, ease: "none", ...IR }, t + i * FR);
  }
  // a prop held in the right hand (inside the arm group, so it swings with the arm)
  const PLATE = `<g class="hp"><ellipse cx="135" cy="296" rx="36" ry="9" fill="#fff"/><ellipse cx="135" cy="294" rx="28" ry="5" fill="#EDEDE6"/><rect x="113" y="280" width="44" height="11" rx="5.5" fill="#8A4A24"/><rect x="117" y="272" width="36" height="10" rx="5" fill="#9A5530"/></g>`;
  const CUP = `<g class="hp"><rect x="122" y="270" width="26" height="26" rx="5" fill="#fff"/><path d="M148 276 q10 0 10 8 q0 8 -10 8" stroke="#fff" stroke-width="4" fill="none"/><rect x="125" y="273" width="20" height="6" rx="2" fill="#6B4527"/><ellipse cx="135" cy="298" rx="20" ry="5" fill="#E8EAEC"/></g>`;
  // v7 (owner: "the plates … go behind their body"): whoever holds a prop gets his right arm (prop inside it) moved in FRONT
  // of his torso (a wrapper after the shirt/apron/belt, before the phone pose); the wrapper follows the armsDown visibility
  // (K.phonePose below), so the motion is unchanged, only the layer order
  function frontArm(id) {
    if (q(id, "armsDownF")) return;
    const f = document.createElementNS("http://www.w3.org/2000/svg", "g");
    f.setAttribute("class", "armsDownF");
    q(id, "armsPhone").before(f);
    f.appendChild(q(id, "armR"));
  }
  { const pp = K.phonePose; K.phonePose = (id, t, on, glow) => { pp(id, t, on, glow); const f = q(id, "armsDownF"); if (f) tl.set(f, { opacity: on ? 0 : 1 }, t); }; }
  function hold(id, html, t, on = true) {
    frontArm(id);
    const g = q(id, "armR"), w = document.createElementNS("http://www.w3.org/2000/svg", "g");
    w.innerHTML = html; w.setAttribute("opacity", "0"); g.appendChild(w);
    tl.set(w, { opacity: on ? 1 : 0 }, t);
    return w;
  }
  // eating / drinking: the arm bobs (plate up to the mouth, back), the mouth goes happy
  function eat(id, a, b, amp) {
    const st = 0.34, n = Math.max(2, Math.floor((b - a) / st));
    tl.fromTo(q(id, "armR"), { rotation: 0, svgOrigin: "132 198" }, { rotation: -(amp || 22), svgOrigin: "132 198", duration: st, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set(q(id, "armR"), { rotation: 0 }, a + n * st);
  }
  // cutting strokes for any barber (K.cutting is Kenan's): arm swings between two angles
  function cutBy(id, a, b, r0, r1, st) {
    const n = Math.max(2, Math.round((b - a) / (st || 0.22)));
    tl.fromTo(q(id, "armR"), { rotation: r0, svgOrigin: "132 198" }, { rotation: r1, svgOrigin: "132 198", duration: (b - a) / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set(q(id, "armR"), { rotation: 0 }, b);
  }
  // a white "poof" cloud where a prop disappears
  function poof(i, x, y, t, s) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="poof${i}" data-layout-allow-overlap style="left:${x - 160}px;top:${y - 120}px;width:320px;height:240px;z-index:45">
      <svg width="320" height="240" viewBox="0 0 320 240"><g fill="#fff"><circle cx="160" cy="120" r="80"/><circle cx="80" cy="140" r="58"/><circle cx="240" cy="140" r="58"/><circle cx="120" cy="70" r="50"/><circle cx="210" cy="74" r="46"/></g></svg></div>`);
    gsap.set(`#poof${i}`, { autoAlpha: 0 });
    tl.fromTo(`#poof${i}`, { autoAlpha: 1, scale: 0.3 }, { scale: s || 1.2, duration: 0.3, ease: "power2.out", ...IR }, t);
    tl.to(`#poof${i}`, { autoAlpha: 0, scale: (s || 1.2) * 1.15, duration: 0.25, ease: "power1.in" }, t + 0.25);
  }
  // music notes rising over the party (SVG notes, white with a dark edge), a loop from a to b
  const NOTE = '<path d="M16 29 V10 L30 7 V26" stroke="#1a1a1a" stroke-width="9" fill="none" stroke-linejoin="round"/><circle cx="12.5" cy="29" r="6.5" fill="#1a1a1a"/><circle cx="26.5" cy="26" r="6.5" fill="#1a1a1a"/><path d="M16 29 V10 L30 7 V26" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="12.5" cy="29" r="4.5" fill="#fff"/><circle cx="26.5" cy="26" r="4.5" fill="#fff"/>';
  let noteN = 0;
  function notes(x, y, a, b) {
    [0, 1, 2].forEach((k) => {
      const id = `note${noteN++}`;
      $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 45 + k * 60}px;top:${y}px;width:90px;height:90px;z-index:43"><svg width="90" height="90" viewBox="0 0 40 40">${NOTE}</svg></div>`);
      gsap.set(`#${id}`, { autoAlpha: 0 });
      const cyc = 0.9, s0 = a + k * 0.28, reps = Math.max(1, Math.floor((b - s0) / cyc));
      tl.fromTo(`#${id}`, { autoAlpha: 0, y: 0, x: 0, rotation: -10 }, { keyframes: [{ autoAlpha: 1, y: -50, x: (k - 1) * 14, rotation: 8, duration: cyc * 0.4, ease: "power1.out" }, { autoAlpha: 0, y: -130, x: (k - 1) * 30, rotation: -6, duration: cyc * 0.6, ease: "sine.in" }], repeat: reps - 1, ...IR }, s0);
      tl.set(`#${id}`, { autoAlpha: 0 }, s0 + reps * cyc);
    });
  }
  // the accordion: the bellows breathe while he plays (a → b)
  function play(a, b) {
    const st = 0.3, n = Math.max(2, Math.floor((b - a) / st));
    tl.fromTo("#accord .accB", { scaleX: 1.08 }, { scaleX: 0.72, duration: st, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.fromTo(q("harm", "upper"), { y: 0 }, { y: 6, duration: st, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
  }
  // the wall clocks, in minutes of the day (continuous, so the hands only go forward)
  const HM = (h, m) => h * 60 + m;
  const handsOf = (pre) => (T) => [[`#${pre}Min`, T * 6], [`#${pre}Hour`, T * 0.5]];
  function clockSet(pre, T, t) { handsOf(pre)(T).forEach(([h, r]) => (t == null ? gsap.set(h, { rotation: r, svgOrigin: "0 0" }) : tl.set(h, { rotation: r, svgOrigin: "0 0" }, t))); }
  function clock(pre, T0, T1, t, d, ease) { const H = handsOf(pre); H(T0).forEach(([h, r], i) => tl.fromTo(h, { rotation: r }, { rotation: H(T1)[i][1], svgOrigin: "0 0", duration: d, ease: ease || "power1.inOut", ...IR }, t)); }
  // night: the dusk tint, with a soft "light hole" round a phone-lit face (screen x, y) so the face still reads
  const duskBg = (x, y) => `radial-gradient(circle 260px at ${x}px ${y}px, rgba(20,32,90,0) 0%, rgba(20,32,90,0) 38%, rgba(20,32,90,1) 100%)`;
  function night(t, on, x, y, op) {
    if (on) { tl.set("#dusk", { background: duskBg(x, y) }, t); tl.set("#dusk", { opacity: op ?? 0.55 }, t); }
    else tl.set("#dusk", { opacity: 0 }, t);
  }
  // a client sitting in the chair at once (the morning time-lapse): seated, cape on
  function seat(id, cape, t) {
    K.posX(id, K.CHAIRX, t);
    tl.set(`#${id}`, { zIndex: 16, scale: 1, y: K.TOP }, t);
    K.sit(id, t, 0.01, "chair");
    K.show(id, t, true);
    tl.set(`#${cape}`, { autoAlpha: 1, y: K.TOP + 6 }, t);
  }

  // v7 (owner: nobody behind a barber chair): the barbers' standing x at their stations, clear of the chair (Kenan's chair
  // front starts at x 861, Dino's at 2170); both stand in front of the chair layer (z 19, config cast) so a gesturing / cutting hand is never under the chair
  const KENX = 780;

  /* ---------- camera places (next to the kit's SH) ---------- */
  const S = {
    DA: { s: 0.85, wx: DX + 520, wy: 1040 },     // v01: Dino's shop builds (Dino + his red chair)
    DB: { s: 0.73, wx: DX + 700, wy: 1100 },   // v02/v05: Dino, his chair, the banner (top right, above the caption band)
    KB: { s: 0.73, wx: 700, wy: 1100 },        // v02: Kenan, his chair, his banner
    DC: { s: 0.85, wx: DX + 600, wy: 1080 },   // v03: Dino + the coffee table + guests
    KC: { s: 0.85, wx: 1320, wy: 1080 },       // v03: the ćevapi grill between the shops
    DH: { s: 0.85, wx: DX + 800, wy: 1080 },   // v04: the accordion player, the coffee guests
    KS: { s: 0.85, wx: 1250, wy: 1080 },       // v04/v05: the lamb on the spit, Kenan behind it
    KSb: { s: 0.9, wx: 1240, wy: 1060 },       // v05: its push-in end (Kenan typing)
    KI: { s: 0.85, wx: 1000, wy: 1080 },       // v05: the tax inspector walks into Kenan's shop
    WIDE6: { s: 0.32, wx: 1640, wy: 860 },     // v06: both shops, both full
    KJ: { s: 0.9, wx: 560, wy: 1000 },         // v06 "Raja jede": the eaters on Kenan's couch, the inspector with a plate
    DJ: { s: 0.9, wx: DX + 900, wy: 1000 },    // v06 "pjeva": the singers on Dino's bench, the accordion
    KE: { s: 1.15, wx: 977, wy: 990 },         // v06 "niko": Kenan's chair, empty
    DE: { s: 1.15, wx: DX + 380, wy: 990 },    // v06 "šiša": Dino's chair, empty
    MS: { s: 0.7, wx: 1640, wy: 1080 },        // v07: Mirza on the street between the two shops
    // v3 (owner-approved: the phone covered Mirza's face): Mirza on the left third (screen x ≈ 290, his face ≈ y 770), the chat
    // phone beside him on the right
    M8: { s: 1.0, wx: 2155, wy: 1100 },  // v7: +25 with Mirza (1905)        // v08: Mirza beside the phone
    M8b: { s: 1.03, wx: 2147, wy: 1096 },      // its slow push-in end
    GR: { s: 0.95, wx: 1450, wy: 1000 },       // v08 "Obojica ste kod roštilja": both barbers at the grill
    H2b: { s: 1.05, wx: -890, wy: 1146 },      // v09: home over the phone, slow push-in end
    G8: { s: 1.0, wx: 977, wy: 1153 },         // v10: the shop over the phone (chair + mirror on the phone's axis)
    K11: { s: 0.85, wx: 1150, wy: 1080 },      // v11: the calm shop, the grill + spit + accordion leaving, the banner
    K11b: { s: 0.88, wx: 1120, wy: 1070 },     // its slow push-in end
    D12: { s: 0.73, wx: DX + 700, wy: 1100 },  // v12: Dino at 1 a.m.
    D12b: { s: 0.77, wx: DX + 700, wy: 1080 }, // v2: its slow push-in end (the whole ćevabdžinica, the sign above the captions)
    W13b: { s: 0.44, wx: 425, wy: 660 },       // v13: the end street, slow push toward the new Chairo sign
  };

  /* ---------- the setup: what is hidden until its beat ---------- */
  const DINO = ["#dFacade", "#dCornice", "#dSign", "#dMirror", "#dChairBack", "#dChairFront", "#dClock", "#dBench"];
  gsap.set([...DINO, "#banD", "#banK", "#grill", "#spit", "#coffee", "#accord", "#dTable", "#dGrill"], { autoAlpha: 0 });
  gsap.set("#sofa", { autoAlpha: 0 });              // Mirza's home is only seen at night: the bed
  gsap.set("#accord", { scale: 0.65, transformOrigin: "50% 0%", y: 35 });
  gsap.set(q("harm", "armsDown"), { opacity: 0 });    // his hands are on the accordion
  // the price board sits behind the caption band in a couple of shop shots: the caption wins (as in od-kupatila)
  $("#prices").setAttribute("data-layout-allow-overlap", "");
  // the morning capes: one tint per client (memory: swaps in the chair read as new clients only with different capes)
  [["capeS", "#DCE9F7", "#CBDDF0"], ["capeA", "#E1F3E3", "#CFE8D2"]].forEach(([id, a, b]) => {
    const ps = document.querySelectorAll("#" + id + " path");
    ps.forEach((p, i) => p.setAttribute("fill", i === 0 ? a : b));
  });
  clockSet("h", HM(13, 5));
  clockSet("dh", HM(13, 5)); // v3: the same daytime as Kenan's clock across the street (was 00:56, left from the old 1 a.m. beat)
  // the barbers' other moods
  K.mood("dino", "smile", 0);

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Otvorio si frizerski salon. A preko puta otvorio Dino." — Kenan's shop builds (measured), push to him; on "A preko"
  // whip across the street: Dino's shop builds with the same curves; Dino drops in on his name
  K.opening(SH.A);
  K.whip(S.DA, c.whip1);
  tl.set(DINO.slice(0, 1), { autoAlpha: 1 }, c.dBuild);
  kf("#dFacade", c.dBuild, "scaleY", [0, 0.36, 0.77, 1.0, 1.11, 1.11, 1.07, 1.02, 0.99, 1], { transformOrigin: "50% 100%" });
  tl.set("#dCornice", { autoAlpha: 1 }, c.dBuild + 6 * FR);
  kf("#dCornice", c.dBuild + 6 * FR, "y", [-210, -155, -46, -38, -49, -2, -10, 2, 2, 2, 1, 0].map((v) => v * KX));
  gsap.set("#dCornice", { y: -210 * KX });
  dropIn("#dSign", c.dSign, KX);
  [["#dMirror", 1, "50% 100%"], ["#dClock", 0, "50% 50%"], ["#dChairBack", 2, "90px 490px"], ["#dChairFront", 2, "110px 290px"], ["#dBench", 3, "50% 100%"]]
    .forEach(([sel, f, o]) => growIn(sel, c.dSign + 0.1 + f * FR, o));
  gsap.set("#dino", { y: K.TOP, autoAlpha: 0 });
  tl.set("#dino", { autoAlpha: 1 }, c.dDrop);
  kf("#dino", c.dDrop, "y", [-244, -198, -100, -21, -60, -46, -8, -9, -1, 0].map((v) => K.TOP + v * KX));
  K.mood("dino", "happy", c.dDrop + 0.3);
  K.cam(S.DB, c.cam2, 0.5);
  // Kenan at his chair, clipper ready, while Dino's shop goes up
  K.sway("kenan", 1.5, c.whip2, 2);

  // v02 "Dino spustio fade na pet maraka. Pa si ti spustio na četiri." — Dino's banner slams up (5 KM, the 15 struck);
  // Dino points at it, smug; whip: Kenan's banner slams up (4 KM); Kenan points, determined
  dropIn("#banD", c.banD2, 1.4);
  tl.fromTo("#cam", { y: 0 }, { y: 10, duration: 0.04, ease: "sine.inOut", yoyo: true, repeat: 3, ...IR }, c.banD2 + 9 * FR);
  up("dino", "L", c.banD2 - 0.15, true);
  K.mood("dino", "laugh", c.banD2 + 0.1);
  eyes("dino", 8, -4, c.banD2);
  head("dino", 6, c.banD2, 0.25);
  up("dino", "L", c.whip2, false);
  K.whip(S.KB, c.whip2);
  K.mood("kenan", "angry", c.whip2 + 0.2);
  eyes("kenan", 8, 0, c.whip2 + 0.2);
  dropIn("#banK", c.banK2, 1.4);
  tl.fromTo("#cam", { y: 0 }, { y: 10, duration: 0.04, ease: "sine.inOut", yoyo: true, repeat: 3, ...IR }, c.banK2 + 9 * FR);
  up("kenan", "L", c.banK2 - 0.15, true);
  K.mood("kenan", "laugh", c.banK2 + 0.12);
  eyes("kenan", 8, -4, c.banK2);
  up("kenan", "L", c.whip3, false);

  // v03 "Pa je on dao kafu gratis. Pa si ti dao ćevape." — whip: Dino's KAFA GRATIS table pops in, two guests with cups;
  // whip: Kenan behind his ĆEVAPI GRATIS grill, a plate up, eaters pop in
  K.whip(S.DC, c.whip3);
  K.mood("dino", "smile", c.whip3);
  growIn("#coffee", c.kafa3, "50% 100%", [0, 0.3, 0.845, 1.065, 1.115, 1.06, 1.005, 0.99, 1]);
  arm("dino", "R", -40, c.kafa3 + 0.1, 0.2);
  arm("dino", "R", 0, c.guests3 + 0.3, 0.2);
  K.posX("p4", DX + 570, 0); K.posX("p3", DX + 1090, 0);
  ["p4", "p3"].forEach((id, i) => { popIn(id, c.guests3 + i * 0.08); hold(id, CUP, 0); K.mood(id, "happy", c.guests3); eat(id, c.guests3 + 0.3, c.whip4b, 18); });
  K.whip(S.KC, c.whip3b);
  // v7 (owner: nobody overlaps the GRATIS boards): Kenan BESIDE his grill (was behind it at 1530, the board over his legs),
  // in front of it (z 37) so the raised plate reads over the grill
  K.posX("kenan", 1300, c.whip3b + 0.17);
  tl.set("#kenan", { zIndex: 37 }, c.whip3b + 0.17);
  tl.set("#kenan", { zIndex: 19 }, c.whip4b + 0.17);
  K.mood("kenan", "smile", c.whip3b + 0.17);
  growIn("#grill", c.cev3, "50% 100%", [0, 0.3, 0.845, 1.065, 1.115, 1.06, 1.005, 0.99, 1]);
  const kPlate = hold("kenan", PLATE, c.cev3 + 0.1);
  tl.set(q("kenan", "armR"), { rotation: -70, svgOrigin: "132 198" }, c.cev3 + 0.1);
  tl.fromTo(q("kenan", "armR"), { rotation: -70 }, { rotation: -55, svgOrigin: "132 198", duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.cev3 + 0.12);
  tl.set(q("kenan", "armR"), { rotation: 0 }, c.whip4);
  tl.set(kPlate, { opacity: 0 }, c.whip4);
  K.mood("kenan", "laugh", c.cev3 + 0.1);
  K.posX("c1", 1720, 0);
  popIn("c1", c.eat3);
  hold("c1", PLATE, 0);
  K.mood("c1", "happy", c.eat3);
  eat("c1", c.eat3 + 0.3, c.wide6, 22);
  // the grill smokes from here until it is gone (v11)
  [0, 1, 2].forEach((k) => {
    const cyc = 1.1, s0 = c.cev3 + 0.2 + k * 0.37, reps = Math.max(1, Math.floor((c.cev11 - s0) / cyc));
    tl.fromTo(`#smk${k}`, { opacity: 0, y: 0, scale: 0.6 }, { keyframes: [{ opacity: 0.9, y: -40, scale: 0.9, duration: cyc * 0.4, ease: "power1.out" }, { opacity: 0, y: -110, scale: 1.3, duration: cyc * 0.6, ease: "sine.in" }], repeat: reps - 1, ...IR }, s0);
  });

  // v04 "Pa je on doveo harmonikaša. Pa si ti okrenuo janje ispred salona." — whip: the accordion player drops in and plays,
  // Dino dances; whip: the lamb on the spit drops in front of Kenan's shop, the crank turns, the fire flickers
  K.whip(S.DH, c.whip4);
  // he drops in mid-air with the sign's bounce shape (his accordion with him)
  tl.set(["#harm", "#accord"], { autoAlpha: 1 }, c.harm4);
  kf("#harm", c.harm4, "y", DROP.map((v) => K.TOP + v * 1.2));
  kf("#accord", c.harm4, "y", DROP.map((v) => 35 + v * 1.2));
  gsap.set("#harm", { y: K.TOP }); gsap.set("#accord", { y: 35 });
  K.mood("harm", "laugh", c.harm4);
  play(c.harm4 + 0.3, c.whip12);
  notes(DX + 1180, 760, c.harm4 + 0.35, c.whip7);
  K.mood("dino", "laugh", c.harm4 + 0.2);
  [0, 1, 2].forEach((k) => hop("dino", c.harm4 + 0.3 + k * 0.28, 22));
  K.sway("dino", c.harm4 + 0.2, c.whip4b, 5);
  K.whip(S.KS, c.whip4b);
  K.posX("kenan", 1230, c.whip4b + 0.17);
  dropIn("#spit", c.spit4, 1.3);
  K.mood("kenan", "happy", c.spit4 + 0.3);
  {
    const a = c.spit4 + 0.35, b = c.go11, n = Math.max(2, Math.floor((b - a) / 0.45));
    tl.fromTo("#crank", { rotation: 0 }, { rotation: 360, duration: 0.9, repeat: Math.floor((b - a) / 0.9) - 1, ease: "none", ...IR }, a);
    tl.fromTo("#lamb", { scaleY: 1 }, { scaleY: 0.84, duration: 0.45, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.fromTo("#lambHi", { y: -6 }, { y: 26, duration: 0.45, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.fromTo("#spit .fl", { scaleY: 1 }, { scaleY: 0.78, duration: 0.18, repeat: Math.floor((b - a) / 0.18) - 1, yoyo: true, stagger: 0.05, ease: "sine.inOut", ...IR }, a);
  }
  arm("kenan", "R", -40, c.turn4 - 0.2, 0.2);

  // v05 "Pa si mu ostavio trideset loših recenzija. Pa ti je on poslao poreznu." — Kenan types on his phone, "30 × ★";
  // whip: one-star cards rain onto Dino's shop, Dino boils; whip back: the tax inspector walks in, clipboard up
  arm("kenan", "R", 0, c.type5 - 0.1, 0.15);
  K.phonePose("kenan", c.type5, true);
  K.mood("kenan", "laugh", c.type5);
  head("kenan", 5, c.type5, 0.2);
  eyes("kenan", 2, 6, c.type5);
  tl.fromTo(q("kenan", "pglow"), { opacity: 1 }, { opacity: 0.55, duration: 0.07, yoyo: true, repeat: 7, ...IR }, c.type5 + 0.05);
  K.cam(S.KSb, c.type5, c.whip5 - c.type5, "sine.inOut");
  say("n5", 1330, 770, "30 × ★", c.n5, c.whip5 + 0.2, 64, "tm");
  K.whip(S.DB, c.whip5);
  {
    const SP = [[DX + 80, 470, -8], [DX + 1010, 450, 7], [DX + 560, 470, -4], [DX + 120, 640, 6], [DX + 880, 420, -10],
      [DX + 40, 790, -6], [DX + 1100, 500, 9], [DX + 600, 560, 5], [DX + 1060, 640, -5], [DX + 730, 440, 4]];
    SP.forEach(([x, y, r], i) => {
      $("#world").insertAdjacentHTML("beforeend", `<div class="wo rv" id="rv${i}" data-layout-allow-overlap style="left:${x}px;top:${y}px;z-index:${40 + i}"><div class="st"><b>★</b>★★★★</div><div class="ln"></div><div class="ln"></div></div>`);
      gsap.set(`#rv${i}`, { autoAlpha: 0 });
      const t = c.rain5 + i * 0.07;
      tl.set(`#rv${i}`, { autoAlpha: 1 }, t);
      tl.fromTo(`#rv${i}`, { y: -760 - (i % 3) * 120, rotation: r * 3 }, { y: 0, rotation: r, duration: 0.36, ease: "power2.in", ...IR }, t);
      tl.fromTo(`#rv${i}`, { scale: 1.08 }, { scale: 1, duration: 0.16, ease: "back.out(3)", ...IR }, t + 0.36);
      tl.set(`#rv${i}`, { zIndex: 11 }, t + 0.4); // stuck on the wall: behind the people from now on
      // v3 (owner: the cards stayed stuck on Dino's facade v06–v12): they fall off in the whip back to Kenan's
      tl.fromTo(`#rv${i}`, { y: 0, rotation: r }, { y: 520, rotation: r + (i % 2 ? 40 : -40), duration: 0.3, ease: "power2.in", ...IR }, c.whip5b + (i % 3) * 0.03);
      tl.set(`#rv${i}`, { autoAlpha: 0 }, c.whip5b + 0.4);
    });
  }
  K.phonePose("kenan", c.whip5 + 0.2, false);
  K.boil("dino", c.boil5, c.whip5b);
  eyes("dino", 0, -6, c.rain5);
  K.mood("p4", "confused", c.rain5 + 0.1); K.mood("p3", "confused", c.rain5 + 0.1);
  K.whip(S.KI, c.whip5b);
  K.posX("kenan", KENX, c.whip5b + 0.17);
  tl.set(q("dino", "flush"), { opacity: 0 }, c.whip5b + 0.17);
  K.mood("dino", "angry", c.whip5b + 0.17);
  K.mood("kenan", "smile", c.whip5b + 0.17);
  K.show("insp", c.insp5, true);
  K.mood("insp", "angry", 0);
  K.walk("insp", 1760, 1040, c.insp5, c.por5 - 0.05 - c.insp5, "power1.out");
  arm("insp", "L", 50, c.por5 - 0.1, 0.14);
  head("insp", -4, c.por5, 0.15);
  eyes("kenan", 8, 0, c.insp5 + 0.2);
  K.mood("kenan", "confused", c.por5);
  hop("kenan", c.por5, 26);
  say("bang5", KENX - 40, 820, "!", c.por5, c.wide6 + 0.1, 84);
  tl.fromTo("#cam", { x: 0 }, { x: 9, duration: 0.035, ease: "sine.inOut", yoyo: true, repeat: 5, ...IR }, c.por5);
  tl.set("#cam", { x: 0 }, c.por5 + 0.22);

  // v06 "Sad su oba salona puna. Raja jede, pjeva, a niko se ne šiša." — pull to both shops; both fill up (pop); push to
  // the eaters (the inspector on the couch with a plate); whip to the singers; both chairs empty; three icons red
  K.cam(S.WIDE6, c.wide6, 0.5, "power2.inOut", 5);
  const tp = c.wide6 + 0.2; // teleports in the blur
  K.posX("kenan", 1230, tp);
  K.posX("insp", K.SEAT[1], tp);
  arm("insp", "L", 0, tp, 0.01);
  K.mood("insp", "happy", tp);
  K.sit("insp", tp, 0.01);
  tl.set("#insp", { zIndex: 22 }, tp);
  // v7 (owner: plates/cups going behind the body): on the couch and the bench each eater stands in front of his right-hand
  // neighbour (z falls left → right), so every plate/cup (right hand) is drawn over the next one, never behind him
  [["sage", 23], ["edin", 21], ["red", 20], ["k1", 19], ["p1", 17], ["p2", 16]].forEach(([id, z]) => tl.set(`#${id}`, { zIndex: z }, tp));
  // v7 (owner: nobody overlaps the GRATIS boards): the KAFA GRATIS table stood in front of the bench singers (board over their
  // legs) → for v06 it stands left of Dino's chair (x DX…DX+260, clear of everyone); back in its place in the v07 whip
  tl.set("#coffee", { x: -700 }, tp);
  // v07–v11 it waits off to the right (x DX+1500, outside every shot): in its old place the bench singers p1/p2 sat behind it
  // again (seen at the right edge of the v08 phone shot); back in its v03 place for v12's poof
  tl.set("#coffee", { x: 800 }, c.whip7 + 0.17);
  tl.set("#coffee", { x: 0 }, c.whip12 + 0.17);
  hold("insp", PLATE, tp);
  K.mood("kenan", "happy", tp);
  arm("kenan", "R", -40, tp, 0.01);
  // v3 (owner: "people appear behind the barber chair"): Dino stood at DX+500, half behind his chair front (z 18) from v06 to
  // v08; now clear of it on the right, p4 + the bench singers one step right (p1/p2 cast x +40 in config.js)
  K.posX("dino", DX + 560, tp);
  K.posX("p4", DX + 660, tp);
  K.posX("p3", DX + 1000, tp);
  K.sit("p3", tp, 0.01);
  tl.set("#p3", { zIndex: 15 }, tp);
  growIn("#couch", c.pop6 - 0.05, "50% 100%", [0, 0.67, 0.97, 0.99, 1]);
  const EAT = ["sage", "edin", "red"], EATX = [K.SEAT[0], K.SEAT[2], K.SEAT[3]];
  EAT.forEach((id, i) => { K.posX(id, EATX[i], 0); K.sit(id, 0, 0.01); popIn(id, c.pop6 + i * 0.05); hold(id, PLATE, 0); K.mood(id, "happy", 0); });
  popIn("k1", c.pop6 + 0.15); hold("k1", PLATE, 0); K.mood("k1", "laugh", 0);
  ["p1", "p2"].forEach((id, i) => { K.sit(id, 0, 0.01); popIn(id, c.pop6 + 0.1 + i * 0.05); hold(id, CUP, 0); K.mood(id, "laugh", 0); });
  popIn("p5", c.pop6 + 0.22); K.mood("p5", "laugh", 0);
  K.mood("p4", "laugh", tp); K.mood("p3", "laugh", tp);
  [...EAT, "insp", "k1"].forEach((id, i) => eat(id, c.pun6 + i * 0.06, c.whip7, 18 + (i % 3) * 4));
  ["p1", "p2", "p3", "p4", "p5", "dino"].forEach((id, i) => K.sway(id, c.pop6 + 0.3 + i * 0.05, c.whip7, 5));
  notes(DX + 760, 770, c.pop6, c.whip7);
  K.cam(S.KJ, c.jede6, 0.4, K.pushEase);
  K.whip(S.DJ, c.pjeva6);
  K.whip(S.KE, c.niko6);
  K.whip(S.DE, c.sisa6);
  K.cam({ ...S.DE, s: 1.22 }, c.sisa6 + 0.34, c.whip7 - c.sisa6 - 0.34, "sine.inOut");

  // v07 "A Mirza, koji bi samo da se ošiša, ne može na red ni kod jednog." — on the street between the shops: Mirza walks in,
  // hand on his hair ("ošiša"); to Kenan's door: a wall of eaters, bounced back; to Dino's: the same; "?"
  K.whip(S.MS, c.whip7);
  // v7 (owner: "this random guy is on top of the sign"): k2 stood behind the ĆEVAPI GRATIS grill (x 1500) → right of it
  // (1690, clear of the grill's 1616 edge); c1 (the same teal eater at 1720) steps out; p6 one step right; Mirza's bumps
  // move with them (same moves, shorter)
  K.posX("k2", 1690, 0); K.posX("p6", DX + 160, 0);
  K.show("c1", c.whip7 + 0.17, false);
  [["k2", c.whip7 + 0.17], ["p6", c.whip7 + 0.17]].forEach(([id, t]) => { K.show(id, t, true); K.mood(id, "laugh", t); });
  hold("k2", PLATE, 0); hold("p6", CUP, 0);
  eat("k2", c.whip7 + 0.2, c.cam8b, 20); eat("p6", c.whip7 + 0.25, c.cam8b, 16);
  K.mood("mirza", "smile", 0);
  fedUp("mirza", c.koji7); // v3 (owner): fed-up / frustrated from "koji" (v2 was happy, a cheery hand up)
  K.show("mirza", c.mWalk7, true);
  // v2: his hair is the joke ("haos čupav"): he stands in front of c1 (z 34, same x) so his face + mop read; the eaters k2/p6 (z 38) still block him
  tl.set("#mirza", { zIndex: 36 }, c.mWalk7);
  tl.set("#mirza", { zIndex: 26 }, c.whip9);
  K.walk("mirza", 2420, 1875, c.mWalk7, c.osisa7 - 0.1 - c.mWalk7, "power1.out");
  hairHand("mirza", c.osisa7, true, c.k7);
  hairHand("mirza", c.k7, false);
  K.walk("mirza", 1875, 1840, c.k7, 0.2, "power1.in");
  hop("mirza", c.k7 + 0.2, 20);
  tl.to("#mirza", { x: 1870 - 80, duration: 0.22, ease: "power2.out" }, c.k7 + 0.2);
  hop("k2", c.k7 + 0.2, 14);
  K.walk("mirza", 1870, 1915, c.d7, 0.28, "power1.in");
  hop("mirza", c.d7 + 0.28, 20);
  tl.to("#mirza", { x: 1905 - 80, duration: 0.18, ease: "power2.out" }, c.d7 + 0.28);
  hop("p6", c.d7 + 0.28, 14);
  K.mood("mirza", "angry", c.q7);
  say("q7", 1905, 770, "?", c.q7, c.cam8, 96);

  // v08 "Piše Dini: ništa. Piše tebi: ništa. Obojica ste kod roštilja." — his phone: a chat to Dino, then to Kenan, the
  // same question, one grey tick each, no answer; the phone drops: both barbers at the grill, eating, laughing
  /* ---------- the phone (screen space; lib/iphone.js at the kit size) with this film's screens ---------- */
  const PS = 0.92, PY = 295, OFF = 1450;
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "", battery: 64 });
  ph.home.style.display = "none";
  const B = Z.booking, CH = Z.chat;
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  sbTime.innerHTML = `<span class="stk"><span id="sb0">${CH.time}</span><span id="sb1">${B.statusTime}</span></span>`;
  // v3: the bubble sits low like a real chat (just above the input), bigger; the ONE grey tick clear, and the "no answer"
  // stripe passes over the time + tick only (clipped to its small rounded box), not the whole bubble
  const tick1 = `<svg width="21" height="18" viewBox="0 0 16 14" fill="none" stroke="#d4d4d8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7 L6 11 L14 3"/></svg>`;
  const chat = (id, who) => `<div class="scr chat" id="${id}"><div class="hd"><span class="av" style="background:${who.c}">${who.name[0]}</span><div class="nm">${who.name}</div></div>
    <div class="msg" id="${id}m">${CH.text}<div class="mt"><span class="mtk">${CH.time} ${tick1}<span class="stripe" id="${id}s"></span></span></div></div><div class="inp">Poruka</div></div>`;
  ph.content.innerHTML = `${chat("scD", CH.dino)}${chat("scK", CH.kenan)}
    ${Screens.flow()}${Screens.done()}
    <div class="scr" id="scLockK"><div class="wpk"></div><div class="ld">${Z.lockK.date}</div><div class="lt">${Z.lockK.time}</div>
      ${Z.pushes.map((p, i) => ChairoNotif.html({ id: `nt${i}`, title: p.title, body: p.body, time: p.time, top: 268 })).join("")}</div>`;
  $("#scDm").style.overflow = "hidden"; $("#scKm").style.overflow = "hidden";
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
  const screens = ["#scD", "#scK", "#flow", "#done", "#scLockK"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  const showScreen = (sel, t, clockOn) => { screens.forEach((x) => tl.set(x, { autoAlpha: x === sel ? 1 : 0 }, t)); tl.set(sbTime, { opacity: clockOn ? 1 : 0 }, t); };
  const offY = (sc) => Math.max(OFF, 1010 + 434 * sc); // fully below the frame at any scale
  const rise = (t, sc = PS, y = PY) => tl.fromTo(ph.root, { y: offY(sc), scale: sc }, { y, scale: sc, duration: 0.45, ease: "power3.out", ...IR }, t);
  const drop = (t, sc = PS, y = PY) => tl.fromTo(ph.root, { y, scale: sc }, { y: offY(sc), scale: sc, duration: 0.35, ease: "power2.in", ...IR }, t);
  // v08 (v3): the chat phone beside Mirza (centre x 735, top y ≈ 640), at true size: his face stays clear on the left
  const P8 = 1.0, PY8 = 102, X8 = 195;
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

  K.cam(S.M8, c.cam8, 0.45);
  K.cam(S.M8b, c.cam8 + 0.45, c.go8 - c.cam8 - 0.45, "sine.inOut");
  K.barToTop(c.barUp8);
  K.phonePose("mirza", c.cam8, true);
  eyes("mirza", 0, 6, c.cam8 + 0.1);
  head("mirza", 4, c.cam8 + 0.1, 0.3);
  showScreen("#scD", 0, true);
  gsap.set("#sb1", { opacity: 0 });
  tl.set(ph.root, { x: X8 }, c.phone8 - 0.02);
  rise(c.phone8, P8, PY8);
  gsap.set(["#scDm", "#scKm"], { opacity: 0 });
  tl.fromTo("#scDm", { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "back.out(1.8)", transformOrigin: "100% 100%", ...IR }, c.msgD8);
  tl.fromTo("#scDs", { opacity: 1, x: -40 }, { x: 120, duration: 0.45, ease: "power2.inOut", ...IR }, c.nil8);
  tl.set("#scDs", { opacity: 0 }, c.nil8 + 0.52);
  K.mood("mirza", "bored", c.nil8);
  tl.to("#scD", { x: -40, autoAlpha: 0, duration: 0.16, ease: "power3.in" }, c.chatK8);
  tl.fromTo("#scK", { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.22, ease: "power3.out", ...IR }, c.chatK8 + 0.14);
  tl.fromTo("#scKm", { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "back.out(1.8)", transformOrigin: "100% 100%", ...IR }, c.msgK8);
  tl.fromTo("#scKs", { opacity: 1, x: -40 }, { x: 120, duration: 0.45, ease: "power2.inOut", ...IR }, c.nil8b);
  tl.set("#scKs", { opacity: 0 }, c.nil8b + 0.52);
  K.mood("mirza", "angry", c.nil8b);
  tl.to(q("mirza", "head"), { rotation: -6, svgOrigin: "80 170", duration: 0.12, yoyo: true, repeat: 3, ease: "sine.inOut" }, c.nil8b + 0.05);
  drop(c.go8, P8, PY8);
  tl.set(ph.root, { x: 0 }, c.go8 + 0.37); // back on the centre for v09
  K.barToBottom(c.barDown8);
  K.phonePose("mirza", c.go8, false);
  K.cam(S.GR, c.cam8b, 0.45, "power2.inOut", 4);
  ["k2", "p6"].forEach((id) => K.show(id, c.cam8b + 0.2, false));
  K.posX("dino", 1700, c.cam8b + 0.2); // v7: beside the grill (was 1540, behind its GRATIS board)
  K.show("dino", c.cam8b + 0.2, true);
  hold("dino", PLATE, c.cam8b + 0.2);
  K.mood("dino", "laugh", c.cam8b + 0.2);
  eat("dino", c.cam8b + 0.25, c.whip9, 20);
  K.mood("kenan", "laugh", c.cam8b + 0.2);
  eyes("kenan", 8, 0, c.cam8b + 0.2); eyes("dino", -8, 0, c.cam8b + 0.2);
  hop("kenan", c.grill8, 16); hop("dino", c.grill8 + 0.08, 16);
  eyes("mirza", -8, 0, c.cam8b + 0.2);

  // v09 "Pa si napravio da raja sama vidi kad si slobodan i zakaže." — THE TURN. Whip home: night (23:40), Mirza in bed, his
  // face lit by the phone; the phone up with Kenan's real booking flow: 1/3 Kenan → Nastavi → 2/3 the drum rolls to Fade →
  // Nastavi → 3/3 sutra, only the free times (09:00 at the top), the stripe passes them → "Zakaži · 15 KM" → Zakazano
  K.sit("mirzaH", 0, 0.01);
  K.phonePose("mirzaH", 0, true);
  K.mood("mirzaH", "bored", 0);
  K.whip(SH.H2, c.whip9);
  night(c.whip9 + 0.17, true, 540, 735, 0.6);
  K.cam(S.H2b, c.whip9 + 0.34, c.whip10 - c.whip9 - 0.34, "sine.inOut");
  K.barToTop(c.barUp9);
  showScreen("#flow", c.go8 + 0.4, true);
  flip("#sb0", "opacity", 1, 0, c.go8 + 0.4);
  flip("#sb1", "opacity", 0, 1, c.go8 + 0.4);
  rise(c.phone9);
  K.mood("mirzaH", "smile", c.phone9 + 0.2);
  eyes("mirzaH", 0, 6, c.phone9);
  const G = Screens.GEO;
  const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
  const title1 = line("#tl0", ["Kod koga ćeš?"]);
  // 1/3: the barber card (Kenan) sits centred, its info and dot on
  const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, { opacity: 1 }); gsap.set(`#bd${i}`, { width: 18, opacity: 1 }); });
  tl.fromTo("#bc0", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.6)", ...IR }, c.phone9 + 0.12);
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
  touchTap(c.tapB9, 195, 785, "#cta");
  const S2 = stepChange(c.tapB9 + 0.06, "#b-barber", "#b-service", 2);
  flip(title1, "visibility", "inherit", "hidden", S2);
  const mk = (sel, parts) => { const d = document.createElement("div"); d.innerHTML = Screens.titleHTML(parts, 28); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(d); return d; };
  const t2a = mk("#tl0", [{ mark: B.title[0] }, B.title[1]]);
  const t2b = mk("#tl1", [{ mark: B.title[2] }, B.title[3]]);
  const t3 = mk("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }]);
  flip(t2a, "visibility", "hidden", "inherit", S2);
  // 2/3: the service drum rolls from Klasično to Fade
  const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
  const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
  function rowPose(row, pos, h) {
    const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
    const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
    return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
  }
  function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
  function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
  const sv = { at: c.svc9, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
  // 3/3: sutra, the time wheel shows only the free times (09:00 first); the stripe passes over them; Zakaži
  touchTap(c.tapS9, 195, 785, "#cta");
  const S3 = stepChange(c.tapS9 + 0.06, "#b-service", "#b-time", 3);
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
    tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.55, ease: "power2.inOut", ...IR }, c.free9);
    tl.set("#stripeT", { opacity: 0 }, c.free9 + 0.57);
  }
  // Zakaži → Zakazano (the real confirmed screen); Mirza happy; the phone icon turns green
  touchTap(c.tapZ9, 195, 785, "#cta");
  const tb = c.done9 - 0.02;
  tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
  [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, tb + d));
  {
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut" }, tb + 0.24);
  }
  K.mood("mirzaH", "happy", tb + 0.1);
  tl.to(q("mirzaH", "upper"), { y: 14, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 1 }, tb + 0.1);

  // v10 "Ujutro: Mirza u devet, Senad u pola deset, Adnan u deset." — whip to the shop in the morning (the phone stays put):
  // Kenan's lock screen, the three "Novi termin" that came in overnight stack in on the names; above the phone each client
  // sits in the chair on his time (flash, the wall clock snaps 09:00 / 09:30 / 10:00), Kenan cutting
  K.whip(S.G8, c.whip10);
  const W10 = c.whip10 + 0.17;
  night(W10, false);
  showScreen("#scLockK", W10, false);
  tl.fromTo("#scLockK .ld, #scLockK .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", stagger: 0.08, ...IR }, c.lock10);
  // the shop in the morning: the party is over (everyone gone), Kenan back at his chair
  ["sage", "edin", "red", "insp", "k1", "c1", "dino", "mirza", "p1", "p2", "p3", "p4", "p5"].forEach((id) => K.show(id, W10, false));
  K.show("mirzaH", W10, false); // v3 (owner): no messy-hair Mirza in bed after his cut (the v13 wide showed him there)
  tl.set("#couch", { autoAlpha: 0 }, W10);
  tl.set("#spit .fl", { opacity: 0 }, W10);
  K.posX("kenan", KENX, W10);
  tl.set(q("kenan", "armR"), { rotation: 0 }, W10);
  K.mood("kenan", "smile", W10);
  clockSet("h", HM(8, 52), W10);
  Z.pushes.forEach((p, i) => {
    ChairoNotif.arrive(tl, `#nt${i}`, c.ban10[i], i === 0 ? { shake: "#phoneHost", buzz: c.bell10 - c.ban10[0] } : {});
    for (let j = 0; j < i; j++) tl.fromTo(`#nt${j}`, { y: (i - 1 - j) * 92 }, { y: (i - j) * 92, duration: 0.3, ease: "power2.out", ...IR }, c.ban10[i]);
  });
  const CL = [HM(9, 0), HM(9, 30), HM(10, 0)];
  Z.pushes.forEach((p, i) => {
    const t = c.sit10[i];
    tl.fromTo("#flash", { opacity: 0.75 }, { opacity: 0, duration: 0.28, ease: "power2.out", ...IR }, t);
    if (i) { K.show(Z.pushes[i - 1].who, t, false); tl.set(`#${Z.pushes[i - 1].cape}`, { autoAlpha: 0 }, t); }
    seat(p.who, p.cape, t);
    K.mood(p.who, "happy", t);
    clock("h", i ? CL[i - 1] : HM(8, 52), CL[i], t - 0.02, 0.22, "back.out(2)");
  });
  K.cutting(c.sit10[0] + 0.1, c.whip12);
  K.mood("kenan", "happy", c.sit10[0]);
  // v2: Mirza sits down with his wild mop; a beat later (Kenan cutting) it is his fresh cut (the payoff of "haos čupav")
  {
    const tc = c.sit10[0] + Math.min(0.45, (c.sit10[1] - c.sit10[0]) / 2);
    tl.fromTo(q("mirza", "hMessy"), { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.85, svgOrigin: "80 60", duration: 0.12, ease: "power2.in", ...IR }, tc);
    tl.fromTo(q("mirza", "hFresh"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", ...IR }, tc + 0.06);
  }

  // v11 "Bez ćevapa. Bez harmonike. Po staroj cijeni." — the phone drops; the calm shop: the grill and the spit go (poof),
  // the accordion player walks off; on "staroj" the banner flips back to the real price (Fade 15 KM); price green
  drop(c.go11);
  K.barToBottom(c.barDown11);
  K.cam(S.K11, c.cam11, 0.45, "power2.inOut", 4);
  K.cam(S.K11b, c.cam11 + 0.45, c.whip12 - c.cam11 - 0.45, "sine.inOut");
  // the accordion player wandered over last night: he stands by the grill, still playing
  const HX = 1690, dH = HX - Z.harmX;
  tl.set("#harm", { x: HX - 80 }, c.cam11 + 0.1);
  tl.set("#accord", { x: dH }, c.cam11 + 0.1);
  K.mood("harm", "bored", c.cam11 + 0.1);
  poof(1, 1530, 1130, c.cev11, 1.1);
  poof(2, 1230, 1120, c.cev11 + 0.06, 1.3);
  tl.to(["#grill", "#spit"], { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 100%", duration: 0.2, ease: "power2.in" }, c.cev11 + 0.04);
  K.walk("harm", HX, HX + 700, c.harm11, 0.75, "power1.in");
  tl.fromTo("#accord", { x: dH }, { x: dH + 700, duration: 0.75, ease: "power1.in", ...IR }, c.harm11);
  K.show("harm", c.harm11 + 0.8, false);
  tl.set("#accord", { autoAlpha: 0 }, c.harm11 + 0.8);
  // the banner flips back to the old price
  tl.fromTo("#banKA", { rotationX: 0, transformOrigin: "50% 50%" }, { rotationX: 90, duration: 0.16, ease: "power2.in", ...IR }, c.flip11);
  tl.set("#banKA", { opacity: 0 }, c.flip11 + 0.16);
  tl.set("#banKB", { opacity: 1 }, c.flip11 + 0.16);
  tl.fromTo("#banKB", { rotationX: -90, transformOrigin: "50% 50%" }, { rotationX: 0, duration: 0.22, ease: "back.out(2)", ...IR }, c.flip11 + 0.16);
  K.mood("adnan", "smile", c.cam11);
  eyes("kenan", 6, 3, c.cam11);

  // v12 (v2) "A Dino? Njemu je bolje da otvori ćevabdžinicu." — whip to Dino's shop in daylight: Dino by his empty red chair,
  // bored; on "otvori" the chair slides aside, a table with plates where it stood, a grill drops in front of him, two
  // customers eat, Dino laughs and turns the ćevapi; on "ćevabdžinicu" his sign flips DINO BARBER → ĆEVABDŽINICA DINO
  K.whip(S.D12, c.whip12);
  const W12 = c.whip12 + 0.17;
  K.cam(S.D12b, c.whip12 + 0.34, c.whip13 - c.whip12 - 0.34, "sine.inOut");
  const DGX = DX + 960;
  K.posX("dino", DGX, W12);
  K.show("dino", W12, true);
  ["p1", "p2", "p3", "p4", "p5", "p6"].forEach((id) => K.show(id, W12, false));
  tl.set(".hp", { opacity: 0 }, W12);
  tl.set(q("dino", "armR"), { rotation: 0 }, W12);
  K.mood("dino", "bored", W12);
  clockSet("dh", HM(10, 5), W12); // v3: the same morning as Kenan's 10:00 (v10–v11), a few minutes on
  eyes("dino", -8, 2, W12);
  // "otvori": the chair is pushed aside, the table + the grill grow in, customers pop in
  tl.to(["#dChairBack", "#dChairFront"], { x: -250, rotation: -4, duration: 0.25, ease: "power2.out" }, c.set12);
  // the free-coffee table (still out since v03) goes in a poof: the grill takes its place
  poof(3, DX + 830, 1150, c.set12 - 0.04, 1.1);
  tl.to("#coffee", { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 100%", duration: 0.18, ease: "power2.in" }, c.set12);
  // v7 (owner: held plates hidden): the table stands 55 px further forward (lower), so the customers' held plates show
  // above its top all through the eating swing (it hid them at y ≈ 1116); their legs stay behind it
  gsap.set("#dTable", { y: 55 });
  growIn("#dTable", c.set12 + 0.08, "50% 100%", [0, 0.3, 0.845, 1.065, 1.115, 1.06, 1.005, 0.99, 1]);
  growIn("#dGrill", c.set12, "50% 100%", [0, 0.3, 0.845, 1.065, 1.115, 1.06, 1.005, 0.99, 1]);
  K.mood("dino", "laugh", c.set12 + 0.1);
  // v3 (owner): grill tongs, not the clipper, once he is at the grill
  tl.set(q("dino", "clipr"), { opacity: 0 }, c.set12 + 0.1);
  tl.set(q("dino", "tongs"), { opacity: 1 }, c.set12 + 0.1);
  eyes("dino", 0, 4, c.set12 + 0.1);
  cutBy("dino", c.set12 + 0.2, c.whip13 + 0.2, -10, -36, 0.2);
  [["p2", DX + 300], ["p3", DX + 470]].forEach(([id, x], i) => {
    K.posX(id, x, W12);
    popIn(id, c.set12 + 0.14 + i * 0.07);
    hold(id, PLATE, c.set12 + 0.14 + i * 0.07);
    K.mood(id, "happy", c.set12 + 0.14);
    eat(id, c.set12 + 0.4 + i * 0.1, c.whip13 + 0.2, 20);
  });
  [0, 1, 2].forEach((k) => {
    const cyc = 1.1, s0 = c.set12 + 0.25 + k * 0.37, reps = Math.max(1, Math.ceil((c.whip13 + 0.3 - s0) / cyc));
    tl.fromTo(`#dGrillsmk${k}`, { opacity: 0, y: 0, scale: 0.6 }, { keyframes: [{ opacity: 0.9, y: -40, scale: 0.9, duration: cyc * 0.4, ease: "power1.out" }, { opacity: 0, y: -110, scale: 1.3, duration: cyc * 0.6, ease: "sine.in" }], repeat: reps - 1, ...IR }, s0);
  });
  // "ćevabdžinicu": the sign flips (like the Chairo sign: the old face turns away, the new one turns in)
  tl.fromTo("#dSignA", { rotationX: 0, transformOrigin: "50% 50%" }, { rotationX: 90, duration: 0.16, ease: "power2.in", ...IR }, c.sign12);
  tl.set("#dSignA", { opacity: 0 }, c.sign12 + 0.16);
  tl.set("#dSignB", { opacity: 1 }, c.sign12 + 0.16);
  tl.fromTo("#dSignB", { rotationX: -90, transformOrigin: "50% 50%" }, { rotationX: 0, duration: 0.2, ease: "back.out(2)", ...IR }, c.sign12 + 0.16);
  tl.fromTo("#cam", { y: 0 }, { y: 8, duration: 0.04, ease: "sine.inOut", yoyo: true, repeat: 3, ...IR }, c.sign12 + 0.2);
  // v3 (owner): the price banner flips with the sign (FADE 15 KM → 5 KM → ĆEVAPI 10 kom 8 KM)
  tl.fromTo("#banDA", { rotationX: 0, transformOrigin: "50% 50%" }, { rotationX: 90, duration: 0.16, ease: "power2.in", ...IR }, c.sign12 + 0.06);
  tl.set("#banDA", { opacity: 0 }, c.sign12 + 0.22);
  tl.set("#banDB", { opacity: 1 }, c.sign12 + 0.22);
  tl.fromTo("#banDB", { rotationX: -90, transformOrigin: "50% 50%" }, { rotationX: 0, duration: 0.22, ease: "back.out(2)", ...IR }, c.sign12 + 0.22);

  // v13 "Čestitam, upravo si napravio Chairo." — whip back to Kenan's, daylight, cutting; one pull back to the street; the
  // sign turns into Chairo on "Chairo"
  K.whip(SH.A, c.whip13);
  night(c.whip13 + 0.17, false);
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  K.signFlip(c.sign);
  K.cam(S.W13b, c.rest13, c.card + 0.6 - c.rest13, "sine.inOut");
  K.barOut(c.barOut);
  K.cutting(c.whip12, TOTAL);
  K.mood("kenan", "happy", c.whip13);

  /* ====================================== END BEATS ====================================== */

  K.captions();
  // v3 (owner: a ~0.3 s faint double "Chairo" at the glass): the last caption fades out before the glass starts
  { const cw = document.querySelectorAll("#caps .cw"), last = cw[cw.length - 1]; tl.to(last, { autoAlpha: 0, duration: 0.1, ease: "power1.in" }, c.card - 0.1); }
  // v2 end: the CTA over the continuing scene (lib/cta.js quick + glass), replaces the white card (K.endCard)
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
