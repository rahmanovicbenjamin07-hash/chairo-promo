/* lib/film.js — "Telefon zvoni": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*). THIS file is the story: the barber's real booking chain
   (calls → messages → story → Chairo). Every time is a cue from config.js (c.<name>), never a typed second.
   Seek-safe: no random, no timers. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);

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
  // pupils look somewhere (dx, dy in face px) — the eyesO pupils + highlights
  const eyes = (id, dx, dy, t, d) => tl.to(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out" }, t);
  // phone at the ear (left hand), the other arm stays as it is (Kenan keeps the clipper in the right)
  const ear = (id, t, on) => { tl.set(q(id, "earP"), { opacity: on ? 1 : 0 }, t); tl.set(q(id, "armL"), { opacity: on ? 0 : 1 }, t); };
  const arm = (id, side, rot, t, d, ease) => tl.to(q(id, side === "L" ? "armL" : "armR"), { rotation: rot, svgOrigin: side === "L" ? "28 198" : "132 198", duration: d ?? 0.18, ease: ease || "power2.out" }, t);
  const head = (id, rot, t, d) => tl.to(q(id, "head"), { rotation: rot, svgOrigin: "80 170", duration: d ?? 0.2, ease: "power2.out" }, t);
  // foot tapping (impatient), seated legs keep their scale
  function tap(id, a, b) {
    const n = Math.max(2, Math.floor((b - a) / 0.16));
    tl.fromTo(q(id, "legR"), { rotation: 0, svgOrigin: "97 300" }, { rotation: -7, svgOrigin: "97 300", duration: 0.08, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set(q(id, "legR"), { rotation: 0 }, a + n * 0.16);
  }

  /* ---------- extra camera places (next to the kit's SH) ---------- */
  const S = {
    A2: { s: 1.1, wx: 880, wy: 990 },      // v02: slow drift in on the cut + the counter phone
    T3: { s: 0.82, wx: 760, wy: 975 },     // v03: the shop: couch, clock, chair, counter phone
    T3b: { s: 0.87, wx: 770, wy: 975 },    // r3: v03's slow push-in end (the real take is slower: no 0.3 s holds)
    R4: { s: 1.15, wx: 1020, wy: 1010 },   // v04: Kenan cutting, the phone ringing on the counter
    S5: { s: 0.95, wx: 1160, wy: 1102 },    // v05 (r2): the caller on the street, right of the (bigger) phone, below the caption
    T7: { s: 0.95, wx: 830, wy: 905 },     // v06–07: Kenan texting, bubbles over him, the clock, the waiting client
    B9: { s: 0.9, wx: 660, wy: 948 },      // v09 (r2): closer on the bump, the "17:00!" bubbles under the caption, sign above it
    G8: { s: 1.0, wx: 977, wy: 1153 },     // v08 + v12 (r2): over the phone, the chair + mirror arch exactly on the phone's axis
    A13: { s: 1.05, wx: 900, wy: 990 },    // v13: calm cutting
    A13b: { s: 1.12, wx: 905, wy: 985 },   // v13: its slow push-in end
  };

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Otvorio si frizerski salon." — the shop builds itself (measured), the marquee chases, the bar rises, push in to the chair.
  K.opening(SH.A);
  // the counter phone pops with the counter; the couch + Senad pop right after the chair (same elastic curve, kit §5 values)
  const FR = 1 / 30;
  const pop = (sel, t0, v, origin) => {
    gsap.set(sel, { scale: v[0], transformOrigin: origin });
    for (let k = 0; k + 1 < v.length; k++) tl.fromTo(sel, { scale: v[k] }, { scale: v[k + 1], duration: FR, ease: "none", ...IR }, t0 + k * FR);
  };
  pop("#cphone", c.bProps + FR, [0, 0.25, 0.73, 1.02, 1.1, 1.05, 1], "50% 100%");
  tl.set("#couch", { autoAlpha: 1 }, c.bProps + 4 * FR);
  tl.set("#senad", { autoAlpha: 1 }, c.bProps + 4 * FR);
  pop("#couch", c.bProps + 4 * FR, [0, 0.05, 0.66, 0.93, 1.02, 1], "50% 100%");
  pop("#senad", c.bProps + 4 * FR, [0, 0.05, 0.66, 0.93, 1.02, 1], "80px 432px");
  K.sit("senad", 0, 0.01);
  K.mood("senad", "smile", 0);
  // the first client walks in during the push and sits tall; the cape drops
  K.toChair("c1", "cape1", 250, c.c1walk, c.c1sit - c.c1walk);
  K.mood("c1", "smile", 0);

  // v02 "Klijenti te zovu da zakažu." — he cuts; the phone on the counter rings (screen lights, waves, buzz)
  K.cam(S.A2, c.push1 + 15 * FR, c.answer - (c.push1 + 15 * FR), "sine.inOut");
  K.cutting(c.cut2, c.answer);
  function ring(a, b) {
    tl.set("#cpGlow", { opacity: 1 }, a);
    tl.set("#cpWaves", { opacity: 1 }, a);
    const n = Math.max(1, Math.floor((b - a) / 0.5));
    tl.fromTo("#cpWaves .w1", { opacity: 0 }, { opacity: 1, duration: 0.25, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.fromTo("#cpWaves .w2", { opacity: 0 }, { opacity: 1, duration: 0.25, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, a + 0.12);
    tl.fromTo("#cpBody", { x: 0 }, { x: 3, duration: 0.04, repeat: Math.floor((b - a) / 0.04) - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set("#cpBody", { x: 0 }, b);
    tl.set("#cpWaves", { opacity: 0 }, b);
  }
  ring(c.ring2, c.answer);
  K.mood("kenan", "smile", 0);

  // v03 "Javljaš se usred šišanja, a mušterija čeka." — he answers mid-cut (trimmer in the right hand, phone at the ear);
  // the client turns his head, waits, taps his foot, looks at the clock; Senad on the couch sighs
  K.cam(S.T3, c.answer - 0.02, 0.45);
  K.cam(S.T3b, c.answer + 0.45, c.hangup4 - 0.08 - (c.answer + 0.45), "sine.inOut");
  tl.set("#cphone", { autoAlpha: 0 }, c.answer);
  tl.set("#cpGlow", { opacity: 0 }, c.answer);
  ear("kenan", c.answer, true);
  K.mood("kenan", "happy", c.answer);
  K.sway("kenan", c.answer + 0.1, c.hangup4 - 0.05, 4);
  K.mood("c1", "confused", c.turn3);
  head("c1", -9, c.turn3);
  eyes("c1", -6, 0, c.turn3);
  K.mood("c1", "bored", c.clock3);
  eyes("c1", -6, -5, c.clock3);
  head("c1", -4, c.clock3);
  tap("c1", c.turn3 + 0.2, c.hangup4);
  K.mood("senad", "bored", c.sigh3);
  tl.fromTo(q("senad", "upper"), { y: 24 }, { y: 32, duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.sigh3);
  head("senad", 7, c.sigh3, 0.3);

  // v04 "Pa više nisi javljao." — phone back on the counter, he cuts on; it rings again and he doesn't look; phone red
  K.cam(S.R4, c.hangup4 - 0.04, 0.45);
  ear("kenan", c.hangup4, false);
  tl.set("#cphone", { autoAlpha: 1 }, c.hangup4);
  K.mood("kenan", "smile", c.hangup4);
  K.mood("c1", "smile", c.hangup4 + 0.1);
  head("c1", 0, c.hangup4 + 0.05);
  eyes("c1", 0, 0, c.hangup4 + 0.05);
  K.cutting(c.hangup4 + 0.12, c.text6);
  ring(c.ring4, c.hangup5);
  K.mood("kenan", "bored", c.ring4 + 0.1);   // eyes half shut: he won't look at it
  head("kenan", 5, c.ring4 + 0.1);

  // v05 "Propušteni pozivi. Izgubljene mušterije." — the phone rises: missed calls stack up (plain iOS rows, not a Chairo push);
  // outside, a man calling the shop hangs up and walks away
  K.cam(S.S5, c.cam5, 0.45);
  K.show("caller", c.cam5, true);
  ear("caller", c.cam5, true);
  K.mood("caller", "bored", c.cam5);
  tap("caller", c.cam5 + 0.3, c.hangup5);
  // r2: he takes the phone off his ear (arm swings down), a red "call ended" badge pops over him, he shakes his head,
  // turns and walks out of the frame to the right
  ear("caller", c.hangup5, false);
  tl.fromTo(q("caller", "armL"), { rotation: -50 }, { rotation: 0, svgOrigin: "28 198", duration: 0.22, ease: "power2.in", ...IR }, c.hangup5);
  K.mood("caller", "angry", c.hangup5);
  tl.fromTo(q("caller", "head"), { rotation: 0 }, { rotation: 7, svgOrigin: "80 170", duration: 0.09, repeat: 3, yoyo: true, ease: "sine.inOut", ...IR }, c.hangup5 + 0.08);
  tl.set(q("caller", "head"), { rotation: 0 }, c.hangup5 + 0.45);
  $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="endBadge" data-layout-allow-overlap style="left:${1500 - 60}px;top:650px;width:120px;height:120px;z-index:34"><div style="width:120px;height:120px;border-radius:50%;background:#E5484D;box-shadow:0 6px 0 rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center"><svg width="72" height="72" viewBox="0 0 24 24" fill="#fff"><path transform="rotate(135 12 12)" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg></div></div>`);
  gsap.set("#endBadge", { autoAlpha: 0 });
  tl.fromTo("#endBadge", { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.24, ease: "back.out(2.4)", transformOrigin: "50% 100%", ...IR }, c.hangup5 + 0.04);
  tl.to("#endBadge", { autoAlpha: 0, duration: 0.15 }, c.walk5 + 0.15);
  head("caller", 10, c.walk5 - 0.05, 0.15);   // he looks off to the right, where he goes
  K.walk("caller", 1560, 2250, c.walk5, 0.9, "power1.in");
  K.show("caller", c.walk5 + 0.95, false);
  K.barToTop(c.barUp5);

  /* ---------- the phone (screen space, kit size/place: lib/iphone.js at 0.92, top ≈ y 867) with this film's screens ---------- */
  const PS = 0.92, PY = 295, OFF = 1450;
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: Z.app.status, battery: 72 });
  ph.home.style.display = "none";
  const B = Z.booking;
  const phIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>`;
  const M = Z.missed;
  const missRows = M.who.map((w, i) => `<div class="cn" id="mc${i}" style="top:268px"><span class="cn-ic ph">${phIcon}</span><div class="cn-tx"><div class="cn-h"><span class="cn-tt">${M.title}</span><span class="cn-tm">sada</span></div><div class="cn-bd">${w}</div></div></div>`).join("");
  const St = Z.story;
  const eye = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
  ph.content.innerHTML = `
    <div class="scr" id="scMiss"><div class="wpk"></div><div class="ld">${Z.app.lockDate}</div><div class="lt">${Z.app.status}</div>${missRows}</div>
    <div class="scr" id="scStory"><div class="sty"><div class="pb"><i id="stPb"></i></div>
      <div class="us"><span class="av">${ChairoCTA.chairSvg(18, "#F2EFE6", 50)}</span>${St.user} <span class="ag">${St.ago}</span></div>
      <div class="tt" id="stTt">${St.title}:</div>
      <div class="tms">${St.times.map((x, i) => `<span id="stT${i}">${x}</span>`).join("")}</div>
      <div class="vw" id="stVw">${eye} 34</div>
      <div class="rp">${St.reply}</div></div></div>
    ${Screens.flow()}${Screens.done()}
    <div class="scr" id="scLock"><div class="wpk"></div><div class="ld">${Z.app.lockDate}</div><div class="lt">${Z.app.status}</div>
      ${ChairoNotif.html({ id: "notif", title: Z.push.title, body: Z.push.body, time: Z.push.when, top: 268 })}</div>`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD"; // drags (r2: taps and drags overlap)
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  gsap.set(ph.root, { x: 0, y: OFF, scale: PS });
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  const screens = ["#scMiss", "#scStory", "#flow", "#done", "#scLock"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  gsap.set(sbTime, { opacity: 0 });
  const showScreen = (sel, t, clock) => { screens.forEach((x) => tl.set(x, { autoAlpha: x === sel ? 1 : 0 }, t)); tl.set(sbTime, { opacity: clock ? 1 : 0 }, t); };
  const rise = (t) => tl.fromTo(ph.root, { y: OFF }, { y: PY, duration: 0.45, ease: "power3.out", ...IR }, t);
  const drop = (t) => tl.fromTo(ph.root, { y: PY }, { y: OFF, duration: 0.35, ease: "power2.in", ...IR }, t);

  // v05 screens: newest missed call on top, the older ones step down one row (92 pt) each time.
  // r2: the rows stay iOS true scale ON the phone; the whole phone comes up bigger for this beat (1.4, ~550 px wide) so
  // they read at 720p, and drops back to the kit size before the next rise
  const P5 = 1.4, PY5 = 311;
  tl.fromTo(ph.root, { y: OFF, scale: P5 }, { y: PY5, scale: P5, duration: 0.45, ease: "power3.out", ...IR }, c.phone5);
  const ROW = 92;
  M.who.forEach((_, i) => gsap.set(`#mc${i}`, { opacity: 0 }));
  c.miss.forEach((t, k) => {
    tl.fromTo(`#mc${k}`, { opacity: 0, y: -60, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.4)", ...IR }, t);
    for (let j = 0; j < k; j++) tl.fromTo(`#mc${j}`, { y: (k - 1 - j) * ROW }, { y: (k - j) * ROW, duration: 0.3, ease: "power2.out", ...IR }, t);
  });
  tl.fromTo("#phoneHost", { x: 0 }, { x: 4, duration: 0.045, repeat: 5, yoyo: true, ease: "sine.inOut", ...IR }, c.miss[0] + 0.05);
  tl.set("#phoneHost", { x: 0 }, c.miss[0] + 0.33);

  // v06 "Pa si prešao na poruke." — phone down; between cuts he texts; the first message floats up
  tl.fromTo(ph.root, { y: PY5, scale: P5 }, { y: OFF, scale: P5, duration: 0.35, ease: "power2.in", ...IR }, c.drop6);
  tl.set(ph.root, { scale: PS }, c.drop6 + 0.37);
  K.barToBottom(c.barDown6);
  K.cam(S.T7, c.drop6 + 0.02, 0.45);
  K.mood("kenan", "smile", c.text6);
  head("kenan", 0, c.text6);
  K.phonePose("kenan", c.text6, true);
  // message bubbles above him (world space), newest at the bottom, older ones float up; three visible at most
  $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="chatHost" style="left:735px;top:0">${Z.chat.map(([w, txt], i) => `<div class="mb ${w}" id="mb${i}">${txt}</div>`).join("")}</div>`);
  const BOT = 690, PITCH = 84;
  c.msg.forEach((t, k) => {
    tl.fromTo(`#mb${k}`, { opacity: 0, y: BOT + 40, scale: 0.7 }, { opacity: 1, y: BOT, scale: 1, duration: 0.3, ease: "back.out(1.8)", transformOrigin: Z.chat[k][0] === "in" ? "0% 100%" : "100% 100%", ...IR }, t);
    for (let j = 0; j < k; j++) {
      const s = k - j;
      if (s >= 3) { if (s === 3) tl.to(`#mb${j}`, { opacity: 0, duration: 0.1 }, t - 0.04); continue; } // the oldest goes before it would reach the caption
      tl.fromTo(`#mb${j}`, { y: BOT - (s - 1) * PITCH }, { y: BOT - s * PITCH, duration: 0.25, ease: "power2.out", ...IR }, t);
    }
  });
  Z.chat.forEach((_, i) => gsap.set(`#mb${i}`, { opacity: 0 }));
  tl.to("#chatHost .mb", { opacity: 0, duration: 0.2 }, c.cam8);
  K.sway("kenan", c.text6 + 0.2, c.drop9, 3);

  // v07 "Za jedan termin dopisuješ se deset minuta." — the wall clock runs ten minutes (second hand ×10, minute hand 60°);
  // the client waits half-cut, taps his foot, gets angry on "deset"
  gsap.set("#hHour", { rotation: 152, svgOrigin: "0 0" });
  gsap.set("#hMin", { rotation: 0, svgOrigin: "0 0" });
  gsap.set("#hSec", { rotation: 40, svgOrigin: "0 0" });
  tl.fromTo("#hSec", { rotation: 40 }, { rotation: 40 + 3600, svgOrigin: "0 0", duration: c.clock7e - c.clock7, ease: "power1.inOut", ...IR }, c.clock7);
  tl.fromTo("#hMin", { rotation: 0 }, { rotation: 60, svgOrigin: "0 0", duration: c.clock7e - c.clock7, ease: "power1.inOut", ...IR }, c.clock7);
  tl.fromTo("#hHour", { rotation: 152 }, { rotation: 157, svgOrigin: "0 0", duration: c.clock7e - c.clock7, ease: "power1.inOut", ...IR }, c.clock7);
  K.mood("c1", "bored", c.text6 + 0.3);
  eyes("c1", -6, -5, c.clock7 + 0.2);
  tap("c1", c.clock7, c.red7);
  K.boil("c1", c.red7, c.drop9 - 0.1);
  eyes("c1", 0, 0, c.red7);
  K.mood("senad", "bored", c.clock7);

  // v08 "Pa si slobodne termine stavio na story." — up comes his story: "Slobodno danas" + three free times
  K.cam(S.G8, c.cam8, 0.45);
  K.barToTop(c.barUp8);
  showScreen("#scStory", c.drop6 + 0.4, true);
  rise(c.phone8);
  gsap.set(["#stTt", "#stT0", "#stT1", "#stT2"], { opacity: 0 });
  tl.fromTo("#stPb", { scaleX: 0 }, { scaleX: 1, duration: c.drop9 - c.phone8, ease: "none", ...IR }, c.phone8);
  tl.fromTo("#stTt", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, c.story8);
  c.times8.forEach((t, i) => tl.fromTo(`#stT${i}`, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2)", ...IR }, t));
  tl.fromTo("#stVw", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.25, ...IR }, c.icon8);

  // v09 "Dvojica uzmu isti termin." — two clients come in at the same moment from both sides, bump, both point at
  // themselves: "17:00!"; Kenan steps between them and shrugs; story red
  drop(c.drop9);
  K.barToBottom(c.barDown9);
  K.cam(S.B9, c.drop9 - 0.02, 0.45);
  K.phonePose("kenan", c.drop9, false);
  K.show("adnan", c.come9, true);
  K.show("edin", c.come9, true);
  K.mood("adnan", "smile", 0);
  K.mood("edin", "smile", 0);
  // r2: they rush in from both frame edges and hit shoulder to shoulder; both are knocked back with a small hop (+ thud,
  // an impact burst and a short camera shake), then both point at themselves: big "17:00!" bubbles, held to the whip
  const TOPY = World.FEET - 432, HIT = [606, 714], BACK = [490, 830];
  K.walk("adnan", 20, HIT[0], c.come9, c.bump9 - c.come9, "power1.in");
  K.walk("edin", 1300, HIT[1], c.come9, c.bump9 - c.come9, "power1.in");
  [["adnan", 0, -1], ["edin", 1, 1]].forEach(([id, k, dir]) => {
    tl.fromTo(`#${id}`, { x: HIT[k] - 80 }, { x: BACK[k] - 80, duration: 0.34, ease: "power2.out", ...IR }, c.bump9);
    tl.fromTo(`#${id}`, { y: TOPY }, { y: TOPY - 38, duration: 0.15, ease: "power2.out", ...IR }, c.bump9);
    tl.fromTo(`#${id}`, { y: TOPY - 38 }, { y: TOPY, duration: 0.17, ease: "power2.in", ...IR }, c.bump9 + 0.15);
    tl.fromTo(q(id, "upper"), { rotation: 0 }, { rotation: dir * 10, svgOrigin: "80 300", duration: 0.1, ease: "power2.out", ...IR }, c.bump9);
    tl.fromTo(q(id, "upper"), { rotation: dir * 10 }, { rotation: 0, svgOrigin: "80 300", duration: 0.28, ease: "back.out(2)", ...IR }, c.bump9 + 0.18);
  });
  const ray = (a) => { const r = (a * Math.PI) / 180; return `<line x1="${60 + Math.cos(r) * 26}" y1="${60 + Math.sin(r) * 26}" x2="${60 + Math.cos(r) * 54}" y2="${60 + Math.sin(r) * 54}"/>`; };
  $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="hit9" data-layout-allow-overlap style="left:${(HIT[0] + HIT[1]) / 2 - 60}px;top:930px;width:120px;height:120px;z-index:35"><svg width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="#FFD23F" stroke-width="9" stroke-linecap="round">${[-90, -30, 30, 90, 150, 210].map(ray).join("")}</svg></div>`);
  gsap.set("#hit9", { autoAlpha: 0 });
  tl.fromTo("#hit9", { autoAlpha: 1, scale: 0.4 }, { autoAlpha: 1, scale: 1.25, duration: 0.16, ease: "power2.out", ...IR }, c.bump9);
  tl.to("#hit9", { autoAlpha: 0, duration: 0.12 }, c.bump9 + 0.16);
  tl.fromTo("#cam", { x: 0 }, { x: 9, duration: 0.035, repeat: 5, yoyo: true, ease: "sine.inOut", ...IR }, c.bump9);
  tl.set("#cam", { x: 0 }, c.bump9 + 0.22);
  K.mood("adnan", "confused", c.bump9);
  K.mood("edin", "confused", c.bump9);
  // the bubbles: each above his own head, pushed outwards so both read (72 px type, world space)
  [["adnan", BACK[0], "R", 38, BACK[0] - 30], ["edin", BACK[1], "L", -38, BACK[1] + 30]].forEach(([id, x, side, rot, bx], i) => {
    K.mood(id, "angry", c.say9 + i * 0.06);
    arm(id, side, rot, c.say9 + i * 0.06, 0.16);
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="sb${i}" data-layout-allow-overlap style="left:${bx - 130}px;top:652px;width:260px;height:0;z-index:33"><div class="sb" style="left:50%;transform:translateX(-50%);font-size:72px;padding:12px 30px 16px;border-radius:34px">${Z.say9}</div></div>`);
    gsap.set(`#sb${i}`, { autoAlpha: 0 });
    tl.fromTo(`#sb${i}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, c.say9 + i * 0.06);
    tl.set(`#sb${i}`, { autoAlpha: 0 }, c.whip10 + 0.2);
  });
  head("adnan", 6, c.say9);
  head("edin", -6, c.say9 + 0.06);
  // Kenan leaves the chair and steps in between them (in front), arms out, shrugs
  tl.set("#kenan", { zIndex: 25 }, c.step9);
  K.walk("kenan", 862, 660, c.step9, c.shrug9 - 0.06 - c.step9, "power2.out");
  K.mood("kenan", "confused", c.shrug9);
  arm("kenan", "L", 40, c.shrug9, 0.16);
  arm("kenan", "R", -40, c.shrug9, 0.16);
  tl.fromTo(q("kenan", "upper"), { y: 0 }, { y: -8, duration: 0.16, ease: "power2.out", ...IR }, c.shrug9);
  head("kenan", 8, c.shrug9);
  K.mood("c1", "confused", c.bump9);
  K.mood("senad", "confused", c.bump9);
  head("senad", 0, c.bump9);
  // reset the shop while the camera is at home
  const R = c.whip10 + 0.3;
  ["adnan", "edin"].forEach((id) => K.show(id, R, false));
  tl.set("#kenan", { zIndex: 13 }, R);
  K.posX("kenan", 862, R);
  tl.set(q("kenan", "upper"), { y: 0 }, R);
  tl.set([q("kenan", "armL"), q("kenan", "armR"), q("kenan", "head")], { rotation: 0 }, R);
  K.mood("kenan", "smile", R);
  K.mood("c1", "smile", R);
  tl.set(q("c1", "flush"), { opacity: 0 }, R);
  K.mood("senad", "smile", R);

  // v10 "Pa si napravio da klijent sam vidi slobodne termine." — whip home: Mirza on the sofa opens the real booking flow
  K.sit("mirzaH", 0, 0.01);
  K.phonePose("mirzaH", 0, true);
  K.mood("mirzaH", "smile", 0);
  K.whip(SH.H2, c.whip10);
  K.sway("mirzaH", c.whip10, c.whip12, 3);
  K.barToTop(c.barUp10);
  showScreen("#flow", c.drop9 + 0.4, true);
  rise(c.phone10);
  const G = Screens.GEO;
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
  // title lines as the app draws them
  const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
  const title1 = line("#tl0", ["Kod koga ćeš?"]);
  // step 1: the barber carousel swipes from Amar to Kenan
  const sw = { at: c.swipe10, duration: 0.25, settle: 0.25 }, swEnd = sw.at + sw.duration;
  const cdir = Math.sign(B.barberStart - B.barberPick);
  const cpos = driver([[sw.at, B.barberStart], [swEnd, B.barberStart - cdir * 0.62, "power1.in"], [swEnd + sw.settle, B.barberPick, "power3.out"]]);
  drag(sw.at, sw.duration, 280, 400, 130, 404);
  const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  const infoPose = (i, pos) => ({ opacity: Math.max(0, 1 - Math.abs(i - pos) * 2.2) });
  const dotPose = (i, pos) => { const k = Math.max(0, 1 - Math.abs(i - pos)); return { width: 6 + 12 * k, opacity: 0.22 + 0.78 * k }; };
  B.barbers.forEach((_, i) => {
    gsap.set(`#bc${i}`, cardPose(i, B.barberStart)); gsap.set(`#bi${i}`, infoPose(i, B.barberStart)); gsap.set(`#bd${i}`, dotPose(i, B.barberStart));
    bake(`#bc${i}`, c.phone10, swEnd + sw.settle, (t) => cardPose(i, cpos(t)), 30);
    bake(`#bi${i}`, c.phone10, swEnd + sw.settle, (t) => infoPose(i, cpos(t)), 30);
    bake(`#bd${i}`, c.phone10, swEnd + sw.settle, (t) => dotPose(i, cpos(t)), 30);
  });
  // r2: the real three steps, quick: 1/3 barber → Nastavi → 2/3 service (the drum rolls to Fade) → Nastavi → 3/3 day + time
  const OUT = 0.14, IN = 0.26;
  function stepChange(t, fromSel, toSel, n) {
    const S = t + OUT;
    tl.fromTo("#stepview", { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
    flip(fromSel, "visibility", "inherit", "hidden", S);
    flip(toSel, "visibility", "hidden", "inherit", S);
    flip(`#cnt${n - 1}`, "opacity", 0.55, 0, S);
    flip(`#cnt${n}`, "opacity", 0, 0.55, S);
    tl.to(`#bar${n}`, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out" }, S);
    tl.fromTo("#stepview", { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S);
    return S;
  }
  touchTap(c.tap10, 195, 785, "#cta");
  const S2 = stepChange(c.tap10 + 0.06, "#b-barber", "#b-service", 2);
  flip(title1, "visibility", "inherit", "hidden", S2);
  const t2a = document.createElement("div"); t2a.innerHTML = Screens.titleHTML([{ mark: B.title[0] }, B.title[1]], 28); $("#tl0").appendChild(t2a);
  const t2b = document.createElement("div"); t2b.innerHTML = Screens.titleHTML([{ mark: B.title[2] }, B.title[3]], 28); $("#tl1").appendChild(t2b);
  const when = (hm) => [B.days[0].phrase[1], " u ", { mark: hm }];
  const t3a = document.createElement("div"); t3a.innerHTML = Screens.titleHTML(when(B.timesPick[0]), 28); $("#tl2").appendChild(t3a);
  const t3b = document.createElement("div"); t3b.innerHTML = Screens.titleHTML(when(B.timesPick[B.timePick]), 28); $("#tl2").appendChild(t3b);
  [t2a, t2b, t3a, t3b].forEach((e) => { e.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; });
  flip(t2a, "visibility", "hidden", "inherit", S2);
  // 2/3: the service drum rolls from Makaze to Fade
  const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
  const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
  function rowPose(row, pos, h) {
    const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
    const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
    return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
  }
  function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
  function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
  const sv = { at: c.svc10, duration: 0.18, settle: 0.22 }, svEnd = sv.at + sv.duration;
  const sdir = Math.sign(B.servicePick - B.serviceStart);
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + sdir * 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
  // Nastavi → 3/3: the title gains "fade," and "danas u 14:00"; the button becomes Zakaži
  touchTap(c.tapS10, 195, 785, "#cta");
  const S3 = stepChange(c.tapS10 + 0.06, "#b-service", "#b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle); // r3: "fade," lands as the drum settles, before the tap
  flip(t3a, "visibility", "hidden", "inherit", S3);
  // the drums: today, and the time wheel flicked to 17:00 (only free times are listed)
  poseDrum("dw", B.days.length, 0, G.day.row);
  rollDrum("dw", B.days.length, () => 0, S3, S3 + 0.05, G.day.row);
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
  const tf = { at: c.flick10, duration: 0.25, settle: Math.max(0.2, c.timeAt10 - 0.02 - (c.flick10 + 0.25)) }, tfEnd = tf.at + tf.duration;
  const tpos = driver([[tf.at, 0], [tfEnd, B.timePick + 0.55, "power1.in"], [tfEnd + tf.settle, B.timePick, "power2.out"]]);
  drag(tf.at, tf.duration, 285, 560, 285, 400);
  rollDrum("tb", B.timesPick.length, tpos, S3, tfEnd + tf.settle, G.time.row);
  const timeAt = tfEnd + tf.settle + 0.02;
  flip(t3a, "visibility", "inherit", "hidden", timeAt);
  flip(t3b, "visibility", "hidden", "inherit", timeAt);
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  const d0 = B.days[0];
  $("#fn0").textContent = `${d0.long} · ${B.timesPick[0]} – ${plus(B.timesPick[0], B.durationMin)}`;
  $("#fn1").textContent = `${d0.long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
  gsap.set("#fn0", { opacity: 1 });
  flip("#fn0", "opacity", 1, 0, timeAt);
  flip("#fn1", "opacity", 0, 1, timeAt);

  // v11 "I sam zakaže." — he taps "Zakaži · 15 KM" → Zakazano (the real confirmed screen)
  touchTap(c.tap11, 195, 785, "#cta");
  const tb = c.done11 - 0.02;
  tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
  [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, tb + d));
  const tick = $("#dn-tick"), len = tick.getTotalLength();
  gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
  tl.to(tick, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut" }, tb + 0.24);
  K.mood("mirzaH", "happy", tb + 0.1);

  // v12 "Tebi samo stigne: Novi termin." — whip to the shop (the phone stays put): Kenan's lock screen, the push lands
  // (lib/notif.js), the buzz; his counter phone lights with it; every earlier icon turns green
  K.whip(S.G8, c.whip12);
  showScreen("#scLock", c.whip12 + 0.17, false);
  tl.fromTo("#scLock .ld, #scLock .lt", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", stagger: 0.08, ...IR }, c.lock12);
  ChairoNotif.arrive(tl, "#notif", c.ban, { shake: "#phoneHost", buzz: c.bell - c.ban });
  tl.set("#cpPush", { opacity: 1 }, c.ban);
  tl.set("#cpPush", { opacity: 0 }, c.go + 1.2);
  K.cutting(c.whip12, TOTAL);
  K.mood("kenan", "smile", c.whip12);
  K.mood("kenan", "happy", c.bell + 0.1);
  ["phone", "chat", "story", "shop"].forEach((k, i) => K.barState(k, "grn", c.green12[i]));

  // v13 "A ti mirno šišaš dalje." — the phone drops; calm cutting, the client relaxed, the phone quiet
  drop(c.go);
  K.barToBottom(c.barDown);
  K.cam(S.A13, c.cam13, 0.45);
  K.cam(S.A13b, c.cam13 + 0.47, c.out - (c.cam13 + 0.47), "sine.inOut");
  K.mood("c1", "happy", c.cam13 + 0.1);
  K.mood("senad", "happy", c.cam13 + 0.1);

  // v14 "Čestitam, upravo si napravio Chairo." — one pull back to the street, the sign turns into Chairo on "Chairo"
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  K.signFlip(c.sign);
  K.barOut(c.barOut);

  /* ====================================== END BEATS ====================================== */

  K.captions();
  K.endCard();

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
