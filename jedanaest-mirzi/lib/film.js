/* lib/film.js — "Jedanaest Mirzi": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*). THIS file is the story: eleven Mirzas → "u pet" three of them stand up → nicknames
   in the sveska (one reads his own: "Ćelavi") → phone numbers too (then an unknown number: "Šest godina se šišam kod
   tebe!") → every Mirza books himself and sees only free times → at five exactly ONE stands up → "…napravio Chairo".
   Every time is a cue from config.js (c.<name>), never a typed second. Seek-safe: no random, no timers, fromTo + sets. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const FR = 1 / 30;
  const TOP = K.TOP;

  /* ---------- small helpers (kit gaps, kept local; same as cekam-tebe) ---------- */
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
    prices: [0, 0.3, 0.845, 1.065, 1.115, 1.06, 1.005, 0.99, 1],
  };
  const kf = (sel, t0, track, extra) => {
    const props = Object.keys(track), n = track[props[0]].length;
    const at = (k) => Object.fromEntries(props.map((p) => [p, track[p][k]]));
    gsap.set(sel, { ...at(0), ...(extra || {}) });
    for (let k = 0; k + 1 < n; k++) tl.fromTo(sel, at(k), { ...at(k + 1), duration: FR, ease: "none", ...IR }, t0 + k * FR);
  };
  const pop = (sel, t0, v, origin) => { gsap.set(sel, { autoAlpha: 0 }); tl.set(sel, { autoAlpha: 1 }, t0); kf(sel, t0, { scale: v }, { transformOrigin: origin }); };

  const ORG = { armL: "28 198", armR: "132 198", head: "80 170", upper: "80 300" };
  const rs = {};
  function R(id, part, to, t, d, ease) {
    const k = id + "." + part, from = rs[k] ?? 0;
    tl.fromTo(q(id, part), { rotation: from, svgOrigin: ORG[part] }, { rotation: to, svgOrigin: ORG[part], duration: d ?? 0.18, ease: ease || "power2.out", ...IR }, t);
    rs[k] = to;
  }
  const ps = {};
  function eyes(id, dx, dy, t, d) {
    const f = ps[id] || [0, 0];
    tl.fromTo(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: f[0], y: f[1] }, { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out", ...IR }, t);
    ps[id] = [dx, dy || 0];
  }
  const bs = {};
  function brows(id, dy, t, d) { const f = bs[id] ?? 0; tl.fromTo(q(id, "browN"), { y: f }, { y: dy, duration: d ?? 0.14, ease: "power2.out", ...IR }, t); bs[id] = dy; }
  const FACE = ["eyesO", "eyesH", "eyesB", "browN", "browA", "browS", "mS", "mG", "mF", "mD", "mO"];
  const face = (id, on, t) => FACE.forEach((g) => tl.set(q(id, g), { opacity: on.includes(g) ? 1 : 0 }, t));
  const shock = (id, t) => face(id, ["eyesO", "browN", "mO"], t);
  const smug = (id, t) => face(id, ["eyesB", "browN", "mS"], t);
  const W = (html) => $("#world").insertAdjacentHTML("beforeend", html);

  /* r5 (owner: "bring back the sign on top of the barber"): the sign (world y 108–372) is back, and the bar stays at the
     top (screen 220–356). Every shop shot is framed so the whole sign sits below the bar (sign top ≥ screen 380:
     wy ≤ 108 + 580 / s), or, over the phone, wholly above it; the opening push lands lower and a touch wider for it. */
  Object.assign(SH.A, { s: 0.95, wy: 718 });
  /* ---------- camera places (next to the kit's SH) ---------- */
  const S = {
    B2: { s: 0.77, wx: 600, wy: 858 },    // v02: the shop wide, slow push-in end
    E3: { s: 1.0, wx: 380, wy: 685 },     // v03: the sveska over the couch (top at screen ≈ 630, clear of the captions)
    E3b: { s: 1.05, wx: 382, wy: 660 },
    W4: { s: 0.84, wx: 520, wy: 795 },    // v04: couch + clock + Kenan (clock top at screen ≈ 607)
    W4b: { s: 0.88, wx: 515, wy: 765 },
    F5: { s: 1.3, wx: 380, wy: 552 },     // v05 / v07: the sveska close
    F5b: { s: 1.36, wx: 382, wy: 532 },
    W6: { s: 0.85, wx: 470, wy: 788 },    // v06: couch + sveska: Ćelavi reads, boils, storms out
    W6b: { s: 0.9, wx: 475, wy: 750 },
    K8: { s: 1.0, wx: 840, wy: 686 },     // v08–v10: Kenan with his phone, the chat over him; c1 in the chair
    K8b: { s: 1.08, wx: 845, wy: 645 },
    S13: { s: 1.0, wx: 680, wy: 1120 },   // v13: over the phone: the couch, Kenan, the chair
    S13b: { s: 0.95, wx: 760, wy: 716 },  // phone gone: Kovrdža sits, Kenan cuts
  };

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */
  const SEATX = { mMali: 278, mPlavi: 386, mKov: 494, mCel: 602 };
  const MZ = ["mMali", "mPlavi", "mKov", "mCel"];
  MZ.forEach((id) => { K.sit(id, 0, 0.01); K.mood(id, "smile", 0); });
  K.mood("c1", "smile", 0);
  K.sit("mH", 0, 0.01);
  K.phonePose("mH", 0, true);
  K.mood("mH", "smile", 0);
  // the wall clock reads half past four until "u pet" (v04)
  gsap.set("#hHour", { rotation: 135, svgOrigin: "0 0" });
  gsap.set("#hMin", { rotation: 180, svgOrigin: "0 0" });
  gsap.set("#hSec", { rotation: 40, svgOrigin: "0 0" });

  /* the sveska (this film's notebook): spiral top, ruled page, red margin; four rows "time · Mirza" in pen; the pencil
     later adds a nickname after every name and a phone number under it (config.sveska) */
  const SV = { x: 140, y: 500, w: 480, h: 340, row: 78, top: 12 };
  {
    let rings = "", rules = "";
    for (let k = 0; k < 11; k++) rings += `<rect x="${30 + k * 42}" y="-14" width="10" height="34" rx="5" fill="#8E979D"/><circle cx="${35 + k * 42}" cy="18" r="6" fill="#2a2a2a"/>`;
    for (let k = 0; k < 4; k++) rules += `<rect x="0" y="${SV.top + 78 + k * SV.row}" width="${SV.w}" height="3" fill="#A9C6E8"/>`;
    const rows = Z.sveska.map(([t, nick, num], i) => `<div class="svr" id="svr${i}" style="top:${SV.top + i * SV.row}px">
        <div class="l1"><span class="tm">${t}</span><span class="nm">Mirza</span><span class="nk" id="nk${i}">${nick}${i === 2 ? '<i class="hl" id="hl2"></i><i class="stk" id="stk2"></i>' : ""}</span></div>
        <div class="ph" id="ph${i}">${num}</div></div>`).join("");
    W(`<div class="wo" id="svk" data-layout-allow-overlap style="left:${SV.x}px;top:${SV.y}px;width:${SV.w}px;height:${SV.h}px;z-index:30">
      <svg width="${SV.w}" height="${SV.h + 20}" viewBox="0 -20 ${SV.w} ${SV.h + 20}" style="position:absolute;left:0;top:-20px;overflow:visible"><rect x="8" y="8" width="${SV.w}" height="${SV.h}" rx="10" fill="rgba(0,0,0,.18)"/><rect width="${SV.w}" height="${SV.h}" rx="10" fill="#FFFDF4"/>${rules}<rect x="74" y="0" width="3" height="${SV.h}" fill="#E58B8B"/>${rings}</svg>
      ${rows}
      <svg id="svRing" width="${SV.w}" height="${SV.h}" style="position:absolute;left:0;top:0;overflow:visible"><path id="ringP" d="M ${SV.w - 40} ${SV.top + SV.row + 30} C ${SV.w - 30} ${SV.top + SV.row - 14}, 120 ${SV.top + SV.row - 18}, 40 ${SV.top + SV.row + 12} C -6 ${SV.top + SV.row + 46}, 160 ${SV.top + SV.row + 70}, ${SV.w - 20} ${SV.top + SV.row + 58} C ${SV.w + 6} ${SV.top + SV.row + 50}, ${SV.w - 10} ${SV.top + SV.row + 8}, ${SV.w - 70} ${SV.top + SV.row + 2}" fill="none" stroke="#D9363E" stroke-width="5" stroke-linecap="round"/></svg>
    </div>`);
  }
  gsap.set("#svk", { autoAlpha: 0 });
  gsap.set(".svr", { autoAlpha: 0 });
  gsap.set([".svr .nk", ".svr .ph"], { clipPath: "inset(-20% 100% -20% 0%)" });
  gsap.set("#hl2", { scaleX: 0, transformOrigin: "0% 50%" });
  gsap.set("#stk2", { scaleX: 0, transformOrigin: "0% 50%" });
  const ringLen = $("#ringP").getTotalLength();
  gsap.set("#ringP", { strokeDasharray: ringLen, strokeDashoffset: ringLen });
  const write = (sel, t, d) => tl.fromTo(sel, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% 0% -20% 0%)", duration: d || 0.28, ease: "none", ...IR }, t);
  // the sveska pops (the price board's measured curve) / goes (0.2 s)
  const svIn = (t) => { tl.set("#svk", { autoAlpha: 1 }, t); kf("#svk", t, { scale: CURVE.prices }, { transformOrigin: "50% 100%" }); tl.set("#prices", { autoAlpha: 0 }, t + 0.12); };
  const svOut = (t) => { tl.fromTo("#svk", { scale: 1 }, { scale: 0.6, duration: 0.18, ease: "power2.in", transformOrigin: "50% 100%", ...IR }, t); tl.set("#svk", { autoAlpha: 0 }, t + 0.19); tl.set("#prices", { autoAlpha: 1 }, t + 0.02); };

  // v01 "Otvorio si frizerski salon." — the shop builds itself (measured), the bar rises, push in; c1 walks in and sits
  K.opening(SH.A);
  K.toChair("c1", "cape1", 300, c.c1walk, c.c1sit - c.c1walk);
  K.cutting(c.cut1, c.cam8 + 0.1);

  // v02 "I imaš četiri Mirze." — pull to the shop wide: the couch thuds in, four Mirzas pop onto it, one per beat
  K.cam(SH.B, c.pull2, 0.5);
  K.cam(S.B2, c.pull2 + 0.5, c.cam3 - (c.pull2 + 0.5), "sine.inOut");
  pop("#couch", c.couch2, CURVE.chair, "50% 100%");
  MZ.forEach((id, k) => pop(`#${id}`, c.crowd[k], CURVE.chair, "80px 432px"));
  MZ.forEach((id, k) => K.mood(id, "happy", c.crowd[k] + 0.1));
  K.mood("kenan", "happy", c.crowd[3]);
  eyes("kenan", -6, 0, c.crowd[0]);
  K.mood("c1", "happy", c.crowd[3]);

  // v03 "U pet ti je zakazan Mirza." — the sveska pops over the couch; four rows, every name "Mirza"; the white… no: on
  // paper the eye is steered by the pen: the 17:00 row is ringed in red on "Mirza"
  K.cam(S.E3, c.cam3, 0.45);
  K.cam(S.E3b, c.cam3 + 0.45, c.cam4 - (c.cam3 + 0.45), "sine.inOut");
  svIn(c.nb3);
  [0, 1, 2, 3].forEach((i) => tl.fromTo(`#svr${i}`, { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.2, ease: "power2.out", ...IR }, c.rows3[i]));
  tl.fromTo("#svr1", { scale: 1 }, { scale: 1.06, duration: 0.14, yoyo: true, repeat: 1, ease: "sine.inOut", transformOrigin: "0% 50%", ...IR }, c.stripe3);
  tl.fromTo("#ringP", { strokeDashoffset: ringLen }, { strokeDashoffset: 0, duration: 0.42, ease: "power1.inOut", ...IR }, c.ring3);
  MZ.forEach((id, k) => { eyes(id, 0, -6, c.nb3 + 0.1 + k * 0.04); K.mood(id, "smile", c.nb3 + 0.1); });

  // v04 "U pet ustanu trojica." — the sveska goes; the clock spins to five; three Mirzas stand up at once; "?" over each,
  // they look at each other; Mali stays on the couch; Kenan stops, confused
  K.cam(S.W4, c.cam4, 0.45);
  K.cam(S.W4b, c.cam4 + 0.45, c.cam5 - (c.cam4 + 0.45), "sine.inOut");
  svOut(c.nbOut4);
  tl.fromTo("#hMin", { rotation: 180, svgOrigin: "0 0" }, { rotation: 360, svgOrigin: "0 0", duration: 0.38, ease: "power2.inOut", ...IR }, c.clock4);
  tl.fromTo("#hHour", { rotation: 135, svgOrigin: "0 0" }, { rotation: 150, svgOrigin: "0 0", duration: 0.38, ease: "power2.inOut", ...IR }, c.clock4);
  tl.fromTo("#clock", { rotation: 0 }, { rotation: 4, duration: 0.06, yoyo: true, repeat: 3, ease: "sine.inOut", transformOrigin: "50% 50%", ...IR }, c.clock4 + 0.38);
  const UP3 = ["mPlavi", "mKov", "mCel"];
  UP3.forEach((id, k) => { K.stand(id, c.up4 + k * 0.03, 0.2); K.mood(id, "happy", c.up4); eyes(id, 0, 0, c.up4); });
  UP3.forEach((id, k) => K.qBubble("4" + k, SEATX[id], 742, c.q4 + k * 0.06, c.cam5 + 0.05));
  // they look at each other: Plavi → right, Kovrdža → both ways, Ćelavi → left
  [["mPlavi", 7], ["mKov", -7], ["mCel", -7]].forEach(([id, dx], k) => { eyes(id, dx, 0, c.q4 + 0.05 + k * 0.04); K.mood(id, "confused", c.q4 + 0.05 + k * 0.04); });
  eyes("mKov", 7, 0, c.q4 + 0.42);
  R("mPlavi", "head", 5, c.q4 + 0.1, 0.18);
  R("mCel", "head", -5, c.q4 + 0.1, 0.18);
  eyes("mMali", 6, -4, c.up4 + 0.05);
  K.mood("mMali", "bored", c.up4 + 0.05);
  K.mood("kenan", "confused", c.q4);
  eyes("kenan", -7, 0, c.q4);
  brows("kenan", -8, c.q4);

  // v05 "Pa si počeo pisati nadimke." — they sit back down; the sveska again, close: the pencil adds a nickname to every row
  K.cam(S.F5, c.cam5, 0.45);
  K.cam(S.F5b, c.cam5 + 0.45, c.cam6 - (c.cam5 + 0.45), "sine.inOut");
  UP3.forEach((id, k) => { K.sit(id, c.sit5 + k * 0.03, 0.22); eyes(id, 0, -6, c.sit5 + 0.1); K.mood(id, "smile", c.sit5 + 0.1); });
  R("mPlavi", "head", 0, c.sit5, 0.15);
  R("mCel", "head", 0, c.sit5, 0.15);
  eyes("mMali", 0, -6, c.sit5);
  K.mood("mMali", "smile", c.sit5);
  K.mood("kenan", "smile", c.sit5);
  eyes("kenan", 0, 0, c.sit5);
  brows("kenan", 0, c.sit5);
  svIn(c.nb5);
  tl.set("#ringP", { autoAlpha: 0 }, c.nb5);
  c.nick.forEach((t, i) => write(`#nk${i}`, t, 0.22));

  // v06 "Dok jedan nije pročitao svoj nadimak." — wide over couch + sveska: Ćelavi stands and reads up at the sveska; the
  // marker finds "Ćelavi"; on "nadimak" he boils (face red, steam, hops) and storms out to the left
  K.cam(S.W6, c.cam6, 0.45);
  K.cam(S.W6b, c.cam6 + 0.45, c.cam7 - (c.cam6 + 0.45), "sine.inOut");
  K.stand("mCel", c.read6, 0.2);
  tl.set("#mCel", { zIndex: 26 }, c.read6);
  R("mCel", "head", -8, c.read6 + 0.1, 0.2);
  eyes("mCel", -6, -7, c.read6 + 0.1);
  K.mood("mCel", "smile", c.read6 + 0.1);
  tl.fromTo("#hl2", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out", ...IR }, c.find6);
  K.mood("mCel", "confused", c.find6 + 0.2);
  brows("mCel", 0, c.find6);
  K.boil("mCel", c.boil6, c.out6 + 0.3);
  R("mCel", "head", 0, c.boil6, 0.12);
  eyes("mCel", 0, 0, c.boil6);
  ["mMali", "mPlavi", "mKov"].forEach((id, k) => { eyes(id, 7, 0, c.boil6 + 0.05 + k * 0.04); shock(id, c.boil6 + 0.05 + k * 0.04); });
  K.walk("mCel", 602, -260, c.out6, 0.95, "power1.in");
  K.show("mCel", c.out6 + 0.96, false);
  ["mMali", "mPlavi", "mKov"].forEach((id, k) => eyes(id, -7, 0, c.out6 + 0.15 + k * 0.04));

  // v07 "Pa si pisao i brojeve telefona." — the sveska close: the pencil strikes "Ćelavi" out; a phone number under every name
  K.cam(S.F5, c.cam7, 0.45);
  K.cam(S.F5b, c.cam7 + 0.45, c.cam8 - (c.cam7 + 0.45), "sine.inOut");
  ["mMali", "mPlavi", "mKov"].forEach((id) => { eyes(id, 0, -6, c.cam7 + 0.1); K.mood(id, "smile", c.cam7 + 0.1); });
  tl.fromTo("#hl2", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.12, ...IR }, c.strike7 - 0.05);
  tl.fromTo("#stk2", { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: "power1.out", ...IR }, c.strike7);
  c.nums.forEach((t, i) => write(`#ph${i}`, t, 0.26));

  // v08 "Onda stigne poruka: „Može sutra u pet?“" — the sveska goes; Kenan's phone buzzes in his pocket, he takes it out;
  // an unknown number's message pops over him
  K.cam(S.K8, c.cam8, 0.45);
  K.cam(S.K8b, c.cam8 + 0.45, c.whip11 - (c.cam8 + 0.45), "sine.inOut");
  svOut(c.nbOut8);
  tl.fromTo("#kenan", { x: 820 - 80 }, { x: 820 - 77, duration: 0.04, repeat: 5, yoyo: true, ease: "sine.inOut", ...IR }, c.buzz8);
  tl.set("#kenan", { x: 820 - 80 }, c.buzz8 + 0.25);
  K.phonePose("kenan", c.ph8, true);
  eyes("kenan", 0, 5, c.ph8);
  K.mood("kenan", "smile", c.ph8);
  // the chat over Kenan (world): incoming (white) left, his reply (brand light blue) right
  const CH = { l: 600, r: 1160 };
  const C = Z.chat;
  W(`<div class="wo chb" id="cb1" data-layout-allow-overlap style="left:${CH.l}px;top:560px;z-index:36"><div class="fr">${C.from}</div><div class="tx">${C.a}</div></div>`);
  W(`<div class="wo chb out" id="cb2" data-layout-allow-overlap style="left:${CH.r}px;top:690px;z-index:36"><div class="tx">${C.b}</div></div>`);
  W(`<div class="wo chb big" id="cb3" data-layout-allow-overlap style="left:${CH.l}px;top:640px;z-index:37"><div class="fr">${C.from}</div><div class="tx">${C.c}</div></div>`);
  gsap.set(["#cb1", "#cb2", "#cb3"], { autoAlpha: 0 });
  gsap.set("#cb2", { xPercent: -100 });
  tl.fromTo("#cb1", { autoAlpha: 0, scale: 0.4, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2)", transformOrigin: "0% 100%", ...IR }, c.msg8);
  eyes("kenan", -4, -5, c.msg8 + 0.1);
  brows("kenan", -6, c.msg8 + 0.1);
  K.mood("kenan", "confused", c.msg8 + 0.25);

  // v09 "A ti pitaš: „Ko je ovo?“" — he types (eyes down), his reply pops under it
  eyes("kenan", 0, 6, c.look9);
  brows("kenan", 0, c.look9);
  K.mood("kenan", "smile", c.look9);
  tl.fromTo("#cb2", { autoAlpha: 0, scale: 0.4, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2)", transformOrigin: "100% 100%", ...IR }, c.msg9);

  // v10 "„Šest godina se šišam kod tebe!“" — the first message goes, his reply moves up, the big angry reply lands and shakes;
  // Kenan freezes (eyebrows up, mouth round); c1 in the chair turns to look at him
  tl.to("#cb1", { autoAlpha: 0, y: -40, duration: 0.18, ease: "power2.in" }, c.msg10 - 0.06);
  tl.fromTo("#cb2", { y: 0 }, { y: -140, duration: 0.24, ease: "power2.inOut", ...IR }, c.msg10 - 0.06);
  tl.fromTo("#cb3", { autoAlpha: 0, scale: 0.3, y: 40 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.32, ease: "back.out(2.2)", transformOrigin: "0% 100%", ...IR }, c.msg10 + 0.08);
  tl.fromTo("#cb3", { x: 0 }, { x: 7, duration: 0.05, repeat: 7, yoyo: true, ease: "sine.inOut", ...IR }, c.red10);
  tl.set("#cb3", { x: 0 }, c.red10 + 0.4);
  shock("kenan", c.shock10);
  brows("kenan", -11, c.shock10, 0.08);
  eyes("kenan", -3, -5, c.shock10);
  R("c1", "head", -7, c.shock10 + 0.1, 0.2);
  eyes("c1", -7, 0, c.shock10 + 0.1);
  K.mood("c1", "confused", c.shock10 + 0.1);
  tl.fromTo("#kenan", { x: 820 - 80 }, { x: 820 - 77, duration: 0.04, repeat: 5, yoyo: true, ease: "sine.inOut", ...IR }, c.red10);
  tl.set("#kenan", { x: 820 - 80 }, c.red10 + 0.25);

  // v11 "Pa si napravio da svaki Mirza zakaže sam." — whip home: Kovrdža on the blue sofa, his phone (the real flow):
  // 1/3 Kenan "Danas u 17:00" (stripe) → 2/3 the service drum rolls Makaze → Fade
  K.whip(SH.H2, c.whip11);
  K.cam({ s: 1.04, wx: -890, wy: 1140 }, c.whip11 + 0.34, c.whip13 - (c.whip11 + 0.34), "sine.inOut");
  tl.set(["#cb2", "#cb3"], { autoAlpha: 0 }, c.whip11 + 0.2);
  K.sway("mH", c.whip11, c.whip13, 3);
  eyes("mH", 0, 4, c.whip11);
  // the shop while the camera is away: c1 is done and gone, Kenan back to normal, phone still in his hands
  tl.set(["#c1", "#cape1"], { autoAlpha: 0 }, c.whip11 + 0.3);
  face("kenan", ["eyesO", "browN", "mS"], c.whip11 + 0.3);
  brows("kenan", 0, c.whip11 + 0.3, 0.01);
  eyes("kenan", 0, 5, c.whip11 + 0.3, 0.01);
  ["mMali", "mPlavi", "mKov"].forEach((id, k) => { eyes(id, 0, 4, c.whip11 + 0.3, 0.01); K.mood(id, "smile", c.whip11 + 0.3); K.phonePose(id, c.whip11 + 0.3, true); });

  /* ---------- the phone (screen space, kit size/place: lib/iphone.js at 0.92, top ≈ y 857) with this film's screens ---------- */
  const PS = 0.92, PY = 295, OFF = 1450;
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: Z.app.status[0], battery: 72 });
  ph.home.style.display = "none";
  const B = Z.booking;
  let pillN = 0;
  const pills = (html, pre) => { pillN = 0; return html.replace(/<div style="margin-top:10px;height:30px;([^"]*)">([^<]*)<\/div>/g, (m, st, txt) => `<div class="npill" style="margin-top:10px;height:30px;${st}">${txt}<span class="stripe" id="${pre}ps${pillN++}"></span></div>`); };
  ph.content.innerHTML = `${pills(Screens.flow(), "")}${Screens.done()}
    <div class="scr" id="scLock"><div class="wpk"></div><div class="ld">${Z.app.lockDate}</div><div class="lt">${Z.app.lockTime}</div>
      ${ChairoNotif.html({ id: "notif", title: Z.push.title, body: Z.push.body, time: Z.push.when, top: 268 })}</div>`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  sbTime.innerHTML = `<span class="stk" id="sbStk">${Z.app.status.map((x) => `<span>${x}</span>`).join("")}</span>`;
  const screens = ["#flow", "#done", "#scLock"];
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
  B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, infoPose(i, 0)); gsap.set(`#bd${i}`, dotPose(i, 0)); });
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

  // Kovrdža's flow: rise; 1/3 "Kod koga ćeš?": Kenan's card, his next free time "Danas u 17:00" (stripe)
  tl.fromTo(ph.root, { y: OFF }, { y: PY, duration: 0.45, ease: "power3.out", ...IR }, c.phone11);
  const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
  tl.fromTo("#bc0", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", ...IR }, c.phone11 + 0.2);
  stripe("#ps0", c.stripeK);
  // Nastavi → 2/3: the service drum rolls Makaze → Fade; the title gains "Kenan mi radi fade,"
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

  // v12 "Vidi samo slobodne termine i sam bira." — Nastavi → 3/3: Danas; the time wheel only lists free times; he rolls it
  // 15:30 → 17:00 on "termine"; the button becomes "Zakaži · 15 KM"; tap → Zakazano
  touchTap(c.tapS, 195, 785, "#cta");
  const S3 = stepChange("", c.tapS + 0.06, "b-service", "b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  poseDrum("dw", B.days.length, 0, G.day.row);
  rollDrum("dw", B.days.length, () => 0, S3, S3 + 0.05, G.day.row);
  gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  const tv = { at: c.roll12, duration: 0.18, settle: 0.24 }, tvEnd = tv.at + tv.duration;
  const tpos = driver([[S3, 0], [tv.at, 0], [tvEnd, 1.3, "power1.in"], [tvEnd + tv.settle, B.timePick, "power3.out"]]);
  drag(tv.at, tv.duration, 270, 480, 270, 410);
  rollDrum("tb", B.timesPick.length, tpos, S3, tvEnd + tv.settle, G.time.row);
  flip(t3, "visibility", "hidden", "inherit", tvEnd + tv.settle);
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  $("#fn0").textContent = `${B.days[0].long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
  tl.fromTo("#fn0", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, tvEnd + tv.settle);
  // the eye: a white stripe across the "only free times" line under the wheel
  {
    const host = [...document.querySelectorAll("#b-time > div")].find((d) => d.textContent.trim() === B.onlyFree);
    if (host) { host.style.overflow = "hidden"; host.insertAdjacentHTML("beforeend", '<span class="stripe" id="stF" style="top:-6px;bottom:-6px;width:60px"></span>'); stripe("#stF", c.stripeT, 360); }
  }
  touchTap(c.tapZ, 195, 785, "#cta");
  tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, c.done);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.done);
  [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, c.done + d));
  const tick = $("#dn-tick"), len = tick.getTotalLength();
  gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
  tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, c.done + 0.24);
  smug("mH", c.stripeT);
  K.mood("mH", "happy", c.done);

  // v13 "I u pet ustane samo jedan." — whip back to the shop (the phone stays: now it is KENAN's lock screen): "Novi termin"
  // lands (≥ 1.0 s readable). The clock says five: ONE Mirza (Kovrdža) puts his phone away, stands, walks into the chair;
  // Mali and Plavi stay on the couch with their phones (their times are later). Every icon turns light blue ✓.
  K.whip(S.S13, c.whip13);
  showScreen("#scLock", c.lock13, false);
  tl.fromTo("#scLock .ld, #scLock .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", stagger: 0.05, ...IR }, c.lock13);
  ChairoNotif.arrive(tl, "#notif", c.ban, { shake: "#phoneHost", buzz: c.bell - c.ban });
  K.mood("kenan", "happy", c.bell);
  eyes("kenan", -4, 3, c.bell + 0.3);
  tl.fromTo(ph.root, { y: PY }, { y: OFF, duration: 0.35, ease: "power2.in", ...IR }, c.drop13);
  ["book", "num", "shop"].forEach((k, i) => K.barState(k, "grn", c.green[i]));
  K.cam(S.S13b, c.drop13, 0.5, "power2.inOut");
  K.phonePose("mKov", c.up13 - 0.1, false);
  eyes("mKov", 6, 0, c.up13 - 0.1);
  K.mood("mKov", "happy", c.up13 - 0.1);
  K.stand("mKov", c.up13, 0.2);
  tl.set("#mKov", { zIndex: 24 }, c.up13);
  K.walk("mKov", SEATX.mKov, K.CHAIRX - 197, c.walk13, c.sit13 - c.walk13 - 0.12, "power1.out");
  tl.fromTo("#mKov", { x: K.CHAIRX - 197 - 80 }, { x: K.CHAIRX - 80, duration: 0.22, ease: "power2.out", ...IR }, c.sit13 - 0.12);
  tl.set("#mKov", { zIndex: 16 }, c.sit13 - 0.12);
  K.sit("mKov", c.sit13 - 0.1, 0.22, "chair");
  tl.fromTo("#capeK", { autoAlpha: 0, y: TOP - 18 }, { autoAlpha: 1, y: TOP + 6, duration: 0.18, ease: "power2.out", ...IR }, c.sit13 + 0.05);
  eyes("mKov", 0, 0, c.sit13);
  K.mood("mKov", "smile", c.sit13 + 0.1);
  ["mMali", "mPlavi"].forEach((id, k) => { eyes(id, 6, -2, c.up13 + 0.1 + k * 0.05); K.mood(id, "smile", c.up13 + 0.1); eyes(id, 0, 4, c.walk13 + 0.4); });
  K.phonePose("kenan", c.drop13, false);
  eyes("kenan", 6, 0, c.drop13);
  K.mood("kenan", "laugh", c.sit13);

  // v14 "Čestitam, upravo si napravio Chairo." — Kenan cuts the right Mirza; one pull back to the street; the sign turns into Chairo
  eyes("kenan", 0, 0, c.cut14);
  K.cutting(c.cut14, TOTAL);
  K.sway("mPlavi", c.cut14, c.card, 3);
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  K.barFlip(c.sign); // r2: the shop sign is gone; the bar at the top flips into the Chairo logo
  K.cam({ s: 0.445, wx: 415, wy: 670 }, c.sign, TOTAL - c.sign, "sine.inOut");

  /* r2 (owner: "have more CTAs"): two comment CTAs inside the film, a comment-style sticker in the free band above the
     TikTok/Reels caption zone (screen y 1400–1504): "Koliko Mirzi imaš ti?" after the eleven Mirzas, "Imaš i ti svog
     Ćelavog?" after Ćelavi storms out. Pop in (back.out), a small bob while up, out before the next shot. */
  Z.ctaMid.forEach((m, i) => {
    const el = $("#ctaMid" + (i + 1)), a = c.cta1In, b = c.cta1Out;
    el.innerHTML = `<span class="av">${ChairoCTA.chairSvg(40, "#F2EFE6", 48)}</span><div><div class="q">${m.q}</div><div class="s">${m.s} ↓</div></div>`;
    tl.fromTo(el, { opacity: 0, scale: 0.6, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2)", transformOrigin: "50% 100%", ...IR }, a);
    tl.fromTo(el, { y: 0 }, { y: -6, duration: 0.5, repeat: Math.max(1, Math.floor((b - a - 0.3) / 0.5) - 1), yoyo: true, ease: "sine.inOut", ...IR }, a + 0.3);
    tl.to(el, { opacity: 0, scale: 0.8, duration: 0.18, ease: "power2.in" }, b);
    // r5: the sticker stands in the bar's place (the sign now fills the band under the bar): the bar lifts away, comes back
    tl.fromTo("#bar", { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: 0.18, ease: "power2.in", ...IR }, a - 0.12);
    tl.fromTo("#bar", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.3, ease: "back.out(1.6)", ...IR }, b + 0.1);
  });

  /* ====================================== END BEATS ====================================== */

  // r3 (owner: "remove the captions or move them… to the bottom"): no captions — the pictures carry every line, and the
  // free band under the bar takes the comment stickers instead.
  // r3 something alive in the sky for the whole film: the clouds drift right, three birds cross with flapping wings.
  const FE = c.filmEnd;
  document.querySelectorAll(".cloud").forEach((el, k) => tl.fromTo(el, { x: 0 }, { x: 90 + (k % 3) * 40, duration: FE, ease: "none", ...IR }, 0));
  [0, 1, 2].forEach((k) => {
    tl.fromTo("#bird" + k, { x: 0, y: 0 }, { x: 2600 + k * 120, y: -60 + k * 30, duration: FE, ease: "none", ...IR }, 0);
    tl.fromTo("#bird" + k + " svg", { scaleY: 1 }, { scaleY: 0.35, duration: 0.16 + k * 0.02, repeat: Math.floor(FE / (0.16 + k * 0.02)), yoyo: true, ease: "sine.inOut", transformOrigin: "50% 60%", ...IR }, k * 0.05);
  });
  /* r4 END SCREEN: the street blurs (camera filter) under a navy tint, the bar leaves, and one centred column builds:
     the Chairo icon (its chair is drawn on) + name, "Napiši FRIZER u komentar / i dobij aplikaciju", "besplatno" on the
     spoken word, then the seats pill when the voice ends: the count ticks 28 → 27 and its dot keeps pulsing to the end. */
  {
    const E = Z.end, t0 = c.card;
    $("#end").innerHTML = `<div class="eIc" id="eIc">${ChairoCTA.chairSvg(136, "#F2EFE6", 46, "endLogo")}</div><div class="eNm" id="eNm">Chairo</div>
      <div class="eL eL1" id="eL1"><span>${E.l1}</span><b>${E.word}</b><span>${E.l1b}</span></div><div class="eL eL2" id="eL2">${E.l2}</div>
      <div class="eFree" id="eFree">${E.free}</div>
      <div class="eSeats" id="eSeats"><span class="dot" id="eDot"></span><span>${E.seatsA} <span class="n" id="eN">${E.seats + 1}</span> ${E.seatsB}</span></div>`;
    tl.fromTo("#cam", { filter: "blur(0px)" }, { filter: "blur(26px)", duration: 0.55, ease: "power2.out", ...IR }, t0);
    tl.fromTo("#endBlur", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out", ...IR }, t0);
    tl.to("#bar", { autoAlpha: 0, y: -40, duration: 0.3, ease: "power2.in" }, t0);
    tl.to("#sign", { opacity: 0, duration: 0.3 }, t0 + 0.2);
    tl.fromTo("#eIc", { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)", ...IR }, t0 + 0.12);
    const strokes = [...document.querySelectorAll("#endLogo path")], lens = strokes.map((p) => p.getTotalLength());
    strokes.forEach((p, i) => {
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.set(p, { opacity: 1 }, t0 + 0.3 + i * 0.09 + 0.02);
      tl.fromTo(p, { strokeDashoffset: lens[i] }, { strokeDashoffset: 0, duration: 0.5, ease: "power3.inOut", ...IR }, t0 + 0.3 + i * 0.09);
    });
    tl.fromTo("#eNm", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", ...IR }, t0 + 0.32);
    tl.fromTo("#eL1", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", ...IR }, c.cardCta);
    tl.fromTo("#eL2", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", ...IR }, c.cardCta + 0.12);
    tl.fromTo("#eFree", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2.4)", ...IR }, c.cardChip);
    tl.fromTo("#eSeats", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)", ...IR }, c.cardTag);
    tl.set("#eN", { textContent: String(E.seats) }, c.cardTag + 0.75);
    tl.fromTo("#eN", { scale: 1 }, { scale: 1.35, duration: 0.12, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.cardTag + 0.75);
    // the whole column eases in a touch for the rest of the film (never a still hold)
    tl.fromTo("#end", { scale: 1 }, { scale: 1.06, duration: c.filmEnd - t0, ease: "sine.inOut", transformOrigin: "50% 50%", ...IR }, t0);
    tl.fromTo("#eDot", { scale: 1, opacity: 1 }, { scale: 0.6, opacity: 0.45, duration: 0.42, yoyo: true, repeat: Math.max(1, Math.floor((c.filmEnd - c.cardTag) / 0.42)), ease: "sine.inOut", ...IR }, c.cardTag);
  }
  tl.set("#prices", { autoAlpha: 0 }, c.card + 0.4); // covered by the end card: keep the checker off the board

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
