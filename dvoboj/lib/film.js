/* lib/film.js — "Dvoboj u 17h": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   Hook: frame 0, Mirza and Senad jammed in the shop doorway at the same time, both booked for 17:00 → push into the shop
   clock as it clicks onto 17:00 → THE STYLE BREAK: the clock face becomes the town clock of a spaghetti-western main street
   (sepia, letterbox, the toll, tumbleweed, "DVOBOJ U 17h"), then the two men's eyes (stacked strips) and their hands
   twitching over the phones in their holsters → the draw → slide back to the shop ("Rekao si u pet!" / "I meni!") → the fixes:
   sveska (coffee floods it), notes in the phone (it dies), free times in a story (two take the same time) → RE-HOOK: both
   sit in the one chair → the turn: Chairo, Senad books over his shoulder, 17:00 vanishes while he looks, he takes 17:30 →
   payoff: at 17:00 only Mirza walks in; at 17:30 Senad strolls in (his cowboy hat), the whistle's last note → glass CTA.
   Every time is a cue from config.js (c.<name>). Seek-safe: no random, no timers. Helpers from recepcija / preko-puta. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- small helpers (recepcija / preko-puta) ---------- */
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
  function say(id, x, bottom, text, t, tOut, size, cls) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 400}px;top:${bottom}px;width:800px;height:0;z-index:44"><div class="sb ${cls || ""}" style="left:50%;bottom:16px;transform:translateX(-50%);font-size:${size || 60}px;padding:12px 30px 16px;border-radius:34px">${text}</div></div>`);
    if (t <= 0) { gsap.set(`#${id}`, { autoAlpha: 1 }); }
    else {
      gsap.set(`#${id}`, { autoAlpha: 0 });
      tl.fromTo(`#${id}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, t);
    }
    if (tOut != null) tl.to(`#${id}`, { autoAlpha: 0, duration: 0.12 }, tOut);
  }
  function addG(id, cls, html, where, op) {
    const g = document.createElementNS(SVGNS, "g");
    g.setAttribute("class", cls);
    if (op != null) g.setAttribute("opacity", op);
    g.innerHTML = html;
    if (where === "head") q(id, "head").appendChild(g);
    else if (where === "beforePhone") q(id, "armsPhone").before(g);
    else q(id, "upper").appendChild(g);
    return g;
  }
  function wo(id, x, y, w, h, z, html, extra) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" ${extra || ""} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z}">${html}</div>`);
    return $("#" + id);
  }
  const HM = (h, m) => h * 60 + m;
  function clockSet(T, t) { [["#hMin", T * 6], ["#hHour", T * 0.5]].forEach(([h, r]) => (t == null ? gsap.set(h, { rotation: r, svgOrigin: "0 0" }) : tl.set(h, { rotation: r, svgOrigin: "0 0" }, t))); }
  function clockSpin(a, d, from, to, ease) {
    tl.fromTo("#hMin", { rotation: from * 6 }, { rotation: to * 6, svgOrigin: "0 0", duration: d, ease: ease || "power2.out", ...IR }, a);
    tl.fromTo("#hHour", { rotation: from * 0.5 }, { rotation: to * 0.5, svgOrigin: "0 0", duration: d, ease: ease || "power2.out", ...IR }, a);
    tl.fromTo("#hSec", { rotation: 0 }, { rotation: 360 * 3, svgOrigin: "0 0", duration: d, ease: ease || "power2.out", ...IR }, a);
  }

  /* ---------- cowboy hats (person coords; the head circle is (80, 106) r 60) ---------- */
  const hat = (c1, c2, band) => `<path d="M-26 66 Q80 34 186 66 Q190 78 176 80 Q80 56 -16 80 Q-30 78 -26 66Z" fill="${c1}"/>
    <path d="M30 62 Q26 20 46 8 Q62 0 80 12 Q98 0 114 8 Q134 20 130 62 Q80 50 30 62Z" fill="${c1}"/>
    <path d="M32 54 Q80 42 128 54 L130 62 Q80 50 30 62Z" fill="${band}"/>
    <path d="M114 8 Q134 20 130 62 Q122 58 116 57 Q122 30 108 10Z" fill="${c2}"/><path d="M-26 66 Q80 34 186 66 Q180 70 172 70 Q80 44 -16 70Z" fill="${c2}" opacity=".5"/>`;
  const HAT_M = hat("#8B5A2B", "#6E4420", "#3B2615"), HAT_S = hat("#2E2622", "#1D1815", "#B0835A");

  /* ---------- camera places ---------- */
  const S = {
    H0: { s: 1.2, wx: 1060, wy: 880 },        // hook: the door, the chair, Kenan, the clock over the door
    H0b: { s: 1.26, wx: 1090, wy: 885 },      // its slow push while they burst in
    CL: { s: 3.1, wx: 1253, wy: 640 },        // the push into the clock
    CLb: { s: 3.6, wx: 1253, wy: 640 },       // creeping in while it clicks onto 17:00
    R2: { s: 1.2, wx: 1060, wy: 880 },        // back from the western: both, phones up, Kenan between
    R2pre: { s: 1.2, wx: 1060 + 1080 / 1.2, wy: 880 },
    S3: { s: 1.35, wx: 500, wy: 935 },        // v03: the sveska + the cup on the side table, Kenan behind
    P4: { s: 1.45, wx: 780, wy: 985 },        // v04: Kenan, his phone up big
    P5: { s: 1.1, wx: 970, wy: 900 },        // v05/v06: Kenan + the story card + the DMs
    C7: { s: 1.2, wx: 950, wy: 880 },        // v07: both in the one chair
    C7b: { s: 1.28, wx: 955, wy: 885 },
    SL8: { s: 1.2, wx: 955 - 1080 / 1.2, wy: 885 },  // v08: the room slides in from the left (one screen)
    S11pre: { s: 1.2, wx: 1060 - 1080 / 1.2, wy: 880 },
    S11: { s: 1.2, wx: 1060, wy: 880 },       // v11/v12: the clock, the door, the chair
    S11b: { s: 1.26, wx: 1070, wy: 880 },
    W12: { s: 0.5, wx: 980, wy: 800 },        // the end: pull back to the street
    W12b: { s: 0.44, wx: 980, wy: 790 },
  };
  Object.assign(SH.wide0, S.H0);
  gsap.set("#zoom", { scale: S.H0.s });
  gsap.set("#world", { x: -S.H0.wx, y: -S.H0.wy });
  K.marquee();
  gsap.set(["#couch", "#pole", "#plant"], { autoAlpha: 0 });
  $("#world").insertAdjacentHTML("beforeend", `<div class="wo" style="left:-3000px;top:2660px;width:7200px;height:1600px;z-index:4;background:#2F3437"></div>`);
  $("#prices").setAttribute("data-layout-allow-overlap", "");
  // the clock hangs over the door (it is the town clock in the break)
  const CK = { x: 1253, y: 640 };
  gsap.set("#clock", { x: CK.x - 587, y: CK.y - 640 });
  clockSet(HM(16, 59) + 0.6);

  /* ---------- the door (recepcija v3): doorway z 9 < a man inside it z 10 < glass leaf z 11 < frame z 12 ---------- */
  const DR = { x: 1195, y: 760, w: 116, h: 436 }, DX = DR.x + DR.w / 2;
  wo("doorway", DR.x, DR.y, DR.w, DR.h, 9, `<svg width="${DR.w}" height="${DR.h}" viewBox="0 0 ${DR.w} ${DR.h}"><rect width="${DR.w}" height="${DR.h}" fill="#CFE6EE"/><rect y="${DR.h - 120}" width="${DR.w}" height="120" fill="#B9C2C6"/><rect y="${DR.h - 60}" width="${DR.w}" height="60" fill="#3F4549"/><rect x="70" y="40" width="40" height="${DR.h - 160}" fill="#E8EEF0"/></svg>`);
  wo("doorLeaf", DR.x, DR.y, DR.w, DR.h, 11, `<svg width="${DR.w}" height="${DR.h}" viewBox="0 0 ${DR.w} ${DR.h}"><rect width="${DR.w}" height="${DR.h}" fill="#1E5A3C"/><rect x="12" y="12" width="${DR.w - 24}" height="${DR.h - 70}" fill="#BFE0E8"/><path d="M24 40 L60 20 M24 90 L90 40" stroke="#fff" stroke-opacity=".6" stroke-width="8"/>
    <rect x="22" y="120" width="${DR.w - 44}" height="30" rx="5" fill="#fff"/><text x="${DR.w / 2}" y="141" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="15" fill="#1E5A3C">OTVORENO</text>
    <rect x="14" y="220" width="10" height="56" rx="5" fill="#D9B45E"/></svg>`);
  wo("doorFrame", DR.x - 12, DR.y - 14, DR.w + 24, DR.h + 14, 12, `<svg width="${DR.w + 24}" height="${DR.h + 14}" viewBox="0 0 ${DR.w + 24} ${DR.h + 14}"><rect width="12" height="${DR.h + 14}" fill="#135E3E"/><rect x="${DR.w + 12}" width="12" height="${DR.h + 14}" fill="#135E3E"/><rect width="${DR.w + 24}" height="14" fill="#135E3E"/></svg>`);
  ["doorway", "doorLeaf", "doorFrame"].forEach((id) => $("#" + id).setAttribute("data-layout-allow-overlap", ""));
  gsap.set("#doorLeaf", { transformOrigin: "100% 50%", scaleX: 0.16 });
  const doorOpen = (t) => tl.fromTo("#doorLeaf", { scaleX: 1 }, { scaleX: 0.16, duration: 0.2, ease: "power2.out", ...IR }, t);
  const doorShut = (t) => tl.fromTo("#doorLeaf", { scaleX: 0.16 }, { scaleX: 1, duration: 0.16, ease: "power2.in", ...IR }, t);
  gsap.set("#counter", { x: -45 });

  /* ---------- the side table (v03): the sveska, the coffee cup ---------- */
  wo("stable", 400, 1020, 300, 210, 20, `<svg width="300" height="210" viewBox="0 0 300 210"><rect x="0" y="0" width="300" height="22" rx="6" fill="#8B5A33"/><rect x="0" y="16" width="300" height="8" fill="#6E4527"/><rect x="24" y="22" width="16" height="186" fill="#6E4527"/><rect x="260" y="22" width="16" height="186" fill="#6E4527"/></svg>`);
  const SV = Z.sveska;
  wo("sveska", 404, 830, 296, 190, 21, `<svg width="296" height="190" viewBox="0 0 296 190" style="position:absolute;left:0;top:0"><rect x="6" y="8" width="296" height="190" rx="8" fill="rgba(0,0,0,.18)"/><rect width="296" height="190" rx="8" fill="#FFFDF4"/>
    ${[0, 1, 2].map((k) => `<rect x="0" y="${56 + k * 50}" width="296" height="2.5" fill="#A9C6E8"/>`).join("")}<rect x="42" y="0" width="2.5" height="190" fill="#E58B8B"/>
    ${Array.from({ length: 7 }, (_, k) => `<rect x="${24 + k * 40}" y="-10" width="8" height="24" rx="4" fill="#8E979D"/>`).join("")}</svg>
    <svg id="svBlob" width="296" height="190" viewBox="0 0 296 190" style="position:absolute;left:0;top:0;overflow:visible"><path d="M190 -6 Q236 4 250 30 Q286 44 262 78 Q250 104 200 98 Q170 120 120 104 Q84 116 60 92 Q30 96 40 66 Q20 40 60 30 Q90 4 130 16 Q160 -10 190 -6Z" fill="#7A4A26" opacity=".88"/><path d="M200 12 Q232 24 236 44" stroke="#A06A3E" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/></svg>
    ${SV.map(([n, t], i) => `<div class="sv" id="svR${i}" style="left:54px;top:${12 + i * 50}px;font-size:42px;font-weight:700;color:#1d2a55;line-height:44px;white-space:nowrap">${n}&nbsp;&nbsp;${t}</div>`).join("")}`);
  gsap.set("#svBlob", { scale: 0, transformOrigin: "230px 10px" });
  gsap.set(["#svR0", "#svR1"], { clipPath: "inset(0 100% 0 0)" });
  wo("cup", 640, 952, 70, 70, 22, `<svg width="70" height="70" viewBox="0 0 70 70" overflow="visible"><g id="cupG" style="transform-origin:40px 66px"><path d="M14 20 L60 20 L56 66 L18 66Z" fill="#F4F1EA"/><rect x="14" y="20" width="46" height="8" fill="#7A4A26"/><path d="M60 30 q14 0 14 12 q0 12 -14 12" stroke="#F4F1EA" stroke-width="7" fill="none"/><path d="M26 34 V58" stroke="#E2DCCF" stroke-width="4"/></g></svg>`, "data-layout-allow-overlap");
  wo("pen", 0, 0, 120, 120, 23, `<svg width="120" height="120" viewBox="0 0 120 120" overflow="visible"><path d="M28 70 L70 20" stroke="#F2B84B" stroke-width="10" stroke-linecap="round"/><path d="M28 70 L22 80" stroke="#2a2a2a" stroke-width="6" stroke-linecap="round"/><circle cx="44" cy="56" r="15" fill="#E4AE84"/><rect x="50" y="56" width="22" height="50" rx="11" fill="#E4AE84" transform="rotate(-30 50 56)"/></svg>`, "data-layout-allow-overlap");
  gsap.set(["#pen"], { autoAlpha: 0 });
  gsap.set(["#stable", "#sveska", "#cup"], { autoAlpha: 0 });

  /* ---------- Kenan's phone (v04/v05): a big phone held at his chest in both hands, a generic notes list ---------- */
  const KS = World.SKIN.b, KSH = "#F4F4F0";
  const NT = Z.notes;
  // box at world (630, 980): his shoulders at (97, 6) / (203, 6); the phone x 90–210, y 20–250; his own arms are hidden meanwhile
  wo("kphone", 630, 980, 300, 300, 30, `<svg width="300" height="300" viewBox="0 0 300 300" overflow="visible" style="position:absolute;left:0;top:0">
      <path d="M97 14 L70 120" stroke="${KSH}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M203 14 L230 120" stroke="${KSH}" stroke-width="26" stroke-linecap="round" fill="none"/>
      <path d="M70 120 L82 196" stroke="${KS}" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M230 120 L218 196" stroke="${KS}" stroke-width="22" stroke-linecap="round" fill="none"/>
      <rect x="78" y="20" width="144" height="230" rx="18" fill="#141414"/><rect x="84" y="26" width="132" height="218" rx="14" fill="#F7F5EF"/></svg>
    <div id="kpScr" style="position:absolute;left:84px;top:26px;width:132px;height:218px;border-radius:14px;overflow:hidden;font-family:'Plus Jakarta Sans';color:#141414">
      <div style="position:absolute;right:8px;top:7px;display:flex;align-items:center;gap:3px;font-size:11px;font-weight:800;color:#D9363E">${NT.battery}<span style="display:inline-block;width:20px;height:10px;border:2px solid #D9363E;border-radius:3px;position:relative"><span id="kpBat" style="position:absolute;left:1px;top:1px;width:2px;height:4px;background:#D9363E"></span></span></div>
      <div style="position:absolute;left:10px;top:28px;font-size:20px;font-weight:800;letter-spacing:-.5px">${NT.title}</div>
      <div style="position:absolute;left:10px;right:10px;top:60px;height:2px;background:#E4DFD2"></div>
      <div id="kpRow" style="position:absolute;left:10px;top:72px;font-size:17px;font-weight:700;white-space:nowrap">${NT.rows[0][0]} ${NT.rows[0][1]}</div>
      <div id="kpCaret" style="position:absolute;left:11px;top:73px;width:3px;height:21px;background:#E2A532"></div>
      <div id="kpDead" style="position:absolute;inset:0;background:#050505;opacity:0"><svg style="position:absolute;left:36px;top:92px" width="60" height="34" viewBox="0 0 60 34"><rect x="2" y="2" width="50" height="30" rx="6" fill="none" stroke="#D9363E" stroke-width="4"/><rect x="54" y="11" width="5" height="12" rx="2" fill="#D9363E"/><rect x="7" y="7" width="5" height="20" rx="2" fill="#D9363E"/></svg></div>
    </div>
    <svg width="300" height="300" viewBox="0 0 300 300" overflow="visible" style="position:absolute;left:0;top:0"><circle cx="80" cy="200" r="15" fill="${KS}"/><circle cx="220" cy="200" r="15" fill="${KS}"/><rect x="70" y="160" width="14" height="34" rx="7" fill="${KS}"/><rect x="216" y="160" width="14" height="34" rx="7" fill="${KS}"/></svg>`, "data-layout-allow-overlap");
  gsap.set("#kphone", { autoAlpha: 0 });
  gsap.set("#kpRow", { clipPath: "inset(0 100% 0 0)" });

  /* ---------- the story card (v05) + the two DMs (v06): generic, no platform look ---------- */
  const ST = Z.story;
  wo("story", 960, 640, 280, 470, 44, `<div style="position:absolute;inset:0;border-radius:26px;overflow:hidden;background:linear-gradient(160deg,#1E7A52 0%,#135E3E 55%,#0B4A30 100%);box-shadow:0 10px 0 rgba(0,0,0,.16);font-family:'Plus Jakarta Sans';color:#F2EFE6">
      <div style="position:absolute;left:14px;right:14px;top:14px;display:flex;gap:6px"><span style="flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.95)"></span><span style="flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.35)"></span></div>
      <div style="position:absolute;left:16px;top:32px;display:flex;align-items:center;gap:10px"><span style="width:44px;height:44px;border-radius:50%;background:#D9B45E;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;color:#135E3E">B</span><span style="font-weight:800;font-size:20px">${ST.shop}</span></div>
      <div style="position:absolute;left:0;right:0;top:118px;text-align:center;font-weight:800;font-size:40px;letter-spacing:1px;color:#F3D98E;line-height:1.05">${ST.l1}<br>${ST.l2}</div>
      <div id="stSlot" style="position:absolute;left:34px;right:34px;top:250px;height:116px;border-radius:24px;background:#F2EFE6;color:#135E3E;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:68px;letter-spacing:-2px">${ST.time}</div>
    </div>`, "data-layout-allow-overlap");
  gsap.set("#story", { autoAlpha: 0 });
  Z.dms.forEach((m, i) => {
    wo(`dm${i}`, i ? 1010 : 880, i ? 1225 : 1120, 340, 90, 45, `<div class="dm" style="left:0;top:0"><span class="av" style="background:${m.c}">${m.who[0]}</span><div><div class="nm">${m.who}</div><div class="tx">${m.text}</div></div></div>`, "data-layout-allow-overlap");
    gsap.set(`#dm${i}`, { autoAlpha: 0 });
  });

  /* ---------- the cast: hats for the western + the payoff; Kenan ---------- */
  const hatS = addG("senad", "hatS", HAT_S, "head", 0);
  K.mood("kenan", "confused", 0);
  K.mood("mirza", "angry", 0);
  K.mood("senad", "angry", 0);

  /* ======================================================================================================
     THE WESTERN (#west, screen space, over the world): built here, played in BEATS
     ====================================================================================================== */
  const BT = 540, BB = 1380;   // the letterbox band (top bar 0–620, bottom bar 1300–1920)
  const TC = { x: 540, y: 712, r: 60 };   // the town clock in the wide
  {
    const host = document.createElement("div");
    host.id = "west";
    host.setAttribute("data-layout-allow-overlap", "");
    host.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:46;overflow:hidden;visibility:hidden;background:#000";
    // buildings: [x, w, top, body, trim, sign text, sign colour]
    const L1 = [[-10, 280, 660, "#B9834E", "#8A5A2E", Z.west.town[0], "#F3E2B8"], [265, 125, 820, "#A8743F", "#7E5128", Z.west.town[1], "#F3E2B8"], [380, 90, 900, "#C08A52", "#8A5A2E", "", ""]];
    const R1 = [[800, 280, 640, "#A8743F", "#7E5128", Z.west.town[2], "#F3E2B8"], [695, 130, 830, "#B9834E", "#8A5A2E", Z.west.town[3], "#F3E2B8"], [610, 90, 905, "#A8743F", "#7E5128", "", ""]];
    const HZ = 1020;   // horizon
    const fac = ([x, w, top, body, trim, sign, sc], i, side) => {
      const h = HZ + 60 - top, signW = w * 0.78, fs = Math.min(34, (signW - 24) / Math.max(4, sign.length) * 1.2);
      let planks = ""; for (let k = 0; k < w; k += 26) planks += `<rect x="${x + k}" y="${top + 40}" width="2" height="${h - 40}" fill="rgba(0,0,0,.12)"/>`;
      return `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${body}"/>${planks}
        <rect x="${x - 6}" y="${top}" width="${w + 12}" height="16" fill="${trim}"/>
        ${sign ? `<rect x="${x + (w - signW) / 2}" y="${top + 34}" width="${signW}" height="${fs + 26}" rx="4" fill="${trim}"/><text x="${x + w / 2}" y="${top + 34 + fs + 6}" text-anchor="middle" font-family="Rye" font-size="${fs}" fill="${sc}">${sign}</text>` : ""}
        <rect x="${x + w * 0.18}" y="${top + h * 0.52}" width="${w * 0.24}" height="${h * 0.48 - 60}" fill="#3B2615" opacity=".85"/><rect x="${x + w * 0.58}" y="${top + h * 0.52}" width="${w * 0.24}" height="${h * 0.2}" fill="#E8C98E" opacity=".6"/>
        <rect x="${x}" y="${top + h * 0.42}" width="${w}" height="10" fill="${trim}"/>
        ${[0.08, 0.92].map((f) => `<rect x="${x + w * f - 5}" y="${top + h * 0.42}" width="10" height="${h * 0.58}" fill="${trim}"/>`).join("")}`;
    };
    let ground = "";
    [[-600, 1300], [140, 1300], [940, 1300], [1680, 1300]].forEach(([x2, y2]) => { ground += `<path d="M540 ${HZ} L${x2} ${y2 + 40}" stroke="#B9844A" stroke-width="5" opacity=".55"/>`; });
    let rocks = "";
    [[120, 1180, 22], [960, 1150, 16], [300, 1240, 12], [820, 1250, 20], [470, 1110, 8], [640, 1120, 9]].forEach(([x, y, r]) => { rocks += `<ellipse cx="${x}" cy="${y}" rx="${r * 1.6}" ry="${r * 0.7}" fill="#B07A43"/>`; });
    const ticks = Array.from({ length: 12 }, (_, k) => `<rect x="-2.5" y="${-TC.r + 8}" width="5" height="${k % 3 ? 7 : 12}" fill="#3B2615" transform="rotate(${k * 30})"/>`).join("");
    host.innerHTML = `
      <div id="wWide" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:${TC.x}px ${TC.y}px">
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0">
          <defs><linearGradient id="wSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F6DDA8"/><stop offset=".7" stop-color="#F0C885"/><stop offset="1" stop-color="#E7B06A"/></linearGradient>
            <linearGradient id="wGr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D7A564"/><stop offset="1" stop-color="#C58D4D"/></linearGradient>
            <radialGradient id="wSun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF6DA"/><stop offset=".55" stop-color="#FFF0C6" stop-opacity=".9"/><stop offset="1" stop-color="#FFF0C6" stop-opacity="0"/></radialGradient></defs>
          <rect width="1080" height="${HZ + 4}" fill="url(#wSky)"/>
          <circle cx="840" cy="560" r="190" fill="url(#wSun)"/><circle cx="840" cy="560" r="74" fill="#FFF8E4"/>
          <path d="M-20 ${HZ} L60 ${HZ - 70} L180 ${HZ - 74} L230 ${HZ - 30} L330 ${HZ - 40} L380 ${HZ} Z" fill="#D49A5E"/><path d="M700 ${HZ} L760 ${HZ - 52} L880 ${HZ - 58} L930 ${HZ - 20} L1100 ${HZ - 26} L1100 ${HZ}Z" fill="#D49A5E"/>
          <rect y="${HZ}" width="1080" height="${1920 - HZ}" fill="url(#wGr)"/>${ground}${rocks}
          <!-- the clock tower (the shop's clock is its face) -->
          <rect x="${TC.x - 60}" y="${TC.y - 40}" width="120" height="${HZ - TC.y + 40}" fill="#9A6838"/>
          ${[0, 1, 2, 3].map((k) => `<rect x="${TC.x - 60 + k * 30}" y="${TC.y + 70}" width="2" height="${HZ - TC.y - 70}" fill="rgba(0,0,0,.15)"/>`).join("")}
          <path d="M${TC.x - 78} ${TC.y - 40} L${TC.x} ${TC.y - 130} L${TC.x + 78} ${TC.y - 40}Z" fill="#7E5128"/><rect x="${TC.x - 78}" y="${TC.y - 46}" width="156" height="12" fill="#6B4527"/>
          <rect x="${TC.x - 20}" y="${HZ - 70}" width="40" height="70" fill="#3B2615"/>
          ${L1.map((b, i) => fac(b, i, 0)).join("")}${R1.map((b, i) => fac(b, i, 1)).join("")}
          <g transform="translate(${TC.x} ${TC.y})"><circle r="${TC.r + 9}" fill="#D9B45E"/><circle r="${TC.r}" fill="#FBF6EA"/>${ticks}
            <g id="wHour" transform="rotate(150)"><rect x="-4" y="-30" width="8" height="34" rx="4" fill="#1d1d1d"/></g><g id="wMin"><rect x="-3" y="-46" width="6" height="50" rx="3" fill="#1d1d1d"/></g><circle r="5" fill="#1d1d1d"/></g>
        </svg>
        <div id="wM" style="position:absolute;left:20px;top:${BB - 30 - 440 * 1.05}px;width:160px;height:440px;transform:scale(1.05);transform-origin:0 0"></div>
        <div id="wS" style="position:absolute;left:${1080 - 20 - 168}px;top:${BB - 30 - 440 * 1.05}px;width:160px;height:440px;transform:scale(1.05);transform-origin:0 0"></div>
        <div id="wWeed" style="position:absolute;left:0;top:0;width:150px;height:150px"><svg width="150" height="150" viewBox="-75 -75 150 150"><g fill="none" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round">
          <circle r="58" stroke-width="4" opacity=".6"/><path d="M-50 -20 Q0 -70 50 -10 Q20 50 -40 30 Q-60 0 -20 -40 Q30 -40 40 20 Q0 60 -30 10"/><path d="M-30 -50 Q40 -30 20 40 Q-20 60 -50 0"/><path d="M10 -58 Q-40 -10 -10 50"/><path d="M-58 10 Q0 0 56 20"/></g></svg></div>
        <div id="wDust" style="position:absolute;left:0;top:${BB - 180}px;width:1600px;height:160px;background:radial-gradient(40% 50% at 20% 60%,rgba(255,236,200,.55),transparent 70%),radial-gradient(30% 40% at 65% 50%,rgba(255,236,200,.45),transparent 70%)"></div>
      </div>
      <div id="wEyes" style="position:absolute;left:0;top:${BT}px;width:1080px;height:${BB - BT}px;visibility:hidden"></div>
      <div id="wHands" style="position:absolute;left:0;top:${BT}px;width:1080px;height:${BB - BT}px;visibility:hidden"></div>
      <div id="wAim" style="position:absolute;left:0;top:${BT}px;width:1080px;height:${BB - BT}px;overflow:hidden;visibility:hidden"></div>
      <div id="wVig" style="position:absolute;left:0;top:${BT}px;width:1080px;height:${BB - BT}px;background:radial-gradient(75% 70% at 50% 50%,transparent 55%,rgba(60,32,10,.5) 100%)"></div>
      <div id="wScr" style="position:absolute;left:0;top:${BT}px;width:1080px;height:${BB - BT}px">${[0, 1, 2].map((k) => `<div class="wsc" style="position:absolute;top:0;width:${k === 1 ? 2 : 3}px;height:100%;background:rgba(60,35,15,.35);left:${[210, 655, 905][k]}px"></div>`).join("")}</div>
      <div id="wBarT" style="position:absolute;left:0;top:0;width:1080px;height:${BT}px;background:#050505"></div>
      <div id="wBarB" style="position:absolute;left:0;top:${BB}px;width:1080px;height:${1920 - BB}px;background:#050505"></div>
      <div id="wTitle" style="position:absolute;left:0;right:0;top:${BB + 52}px;text-align:center;font-family:Rye;font-size:96px;line-height:1;color:#E9C27A;letter-spacing:3px;text-shadow:0 5px 0 #7A2A1A">${Z.west.title}</div>`;
    $("#dusk").before(host);
    // the two men in the wide: the cast figures with hats + holstered phones, eyes on each other
    $("#wM").innerHTML = World.person("wMp", K.LOOK.mirza);
    $("#wS").innerHTML = World.person("wSp", K.LOOK.senad);
    const holster = (x, flip) => `<g transform="translate(${x} 0) ${flip ? "scale(-1 1)" : ""}"><path d="M-4 296 L24 296 L26 360 Q12 372 -2 360Z" fill="#7A4A26"/><path d="M3 300 Q-2 276 6 266 Q15 259 22 268 Q25 286 21 300Z" fill="#EDE3CC" stroke="#9C8763" stroke-width="2.5"/><rect x="1" y="292" width="24" height="9" rx="3" fill="#4a4e55"/><path d="M-6 300 L28 300" stroke="#5A3418" stroke-width="5"/></g>`;
    [["wM", HAT_M, 128, 0, 8], ["wS", HAT_S, 32, 1, -8]].forEach(([id, h, hx, fl, ex]) => {
      const root = $("#" + id);
      const g = document.createElementNS(SVGNS, "g"); g.innerHTML = h; root.querySelector(".head").appendChild(g);
      const gh = document.createElementNS(SVGNS, "g"); gh.innerHTML = holster(hx, fl); root.querySelector(".upper").appendChild(gh);
      ["eyesH", "eyesB", "browN", "browS", "mS", "mG", "mO", "mD"].forEach((k) => root.querySelector("." + k).setAttribute("opacity", 0));
      ["eyesO", "browA", "mF"].forEach((k) => root.querySelector("." + k).setAttribute("opacity", 1));
      root.querySelectorAll(".eyesO circle:nth-child(n+3)").forEach((e) => e.setAttribute("transform", `translate(${ex} 0)`));
    });
  }

  // the eye strips (W2): two stacked ECUs, each 340 tall; skin, hat-brim shadow, brows, the eyes, the lids that squint
  const EH = (BB - BT) / 2;
  function eyeStrip(id, skin, skinD, brim, hair, lookX, sweat) {
    const eye = (cx) => `<g><ellipse cx="${cx}" cy="190" rx="92" ry="58" fill="#FBF6EA"/><g class="pup"><circle cx="${cx + lookX}" cy="196" r="38" fill="#3B2615"/><circle cx="${cx + lookX}" cy="196" r="22" fill="#120c08"/><circle cx="${cx + lookX + 12}" cy="182" r="9" fill="#fff"/></g>
      <rect class="lid" x="${cx - 100}" y="110" width="200" height="80" fill="${skin}" transform="translate(0 -60)"/><path class="lidL" d="M${cx - 96} 190 Q${cx} 110 ${cx + 96} 190" stroke="${skinD}" stroke-width="7" fill="none" opacity=".0"/>
      <path d="M${cx - 92} 190 Q${cx} 252 ${cx + 92} 190" stroke="${skinD}" stroke-width="6" fill="none" opacity=".6"/></g>`;
    return `<div id="${id}" style="position:absolute;left:0;top:0;width:1080px;height:${EH}px;overflow:hidden"><svg width="1080" height="${EH}" viewBox="0 0 1080 ${EH}">
      <rect width="1080" height="${EH}" fill="${skin}"/>
      <ellipse cx="540" cy="${EH + 40}" rx="120" ry="70" fill="${skinD}" opacity=".35"/>
      ${eye(300)}${eye(780)}
      <g class="brows"><path d="M170 120 Q300 108 420 146" stroke="${hair}" stroke-width="34" stroke-linecap="round" fill="none"/><path d="M660 146 Q780 108 910 120" stroke="${hair}" stroke-width="34" stroke-linecap="round" fill="none"/></g>
      <rect x="0" y="0" width="1080" height="56" fill="${brim}"/><path d="M0 56 Q540 92 1080 56 L1080 70 Q540 108 0 70Z" fill="${brim}" opacity=".55"/>
      ${sweat ? `<path class="sweat" d="M980 150 Q994 182 980 196 Q966 182 980 150Z" fill="#E8F4F8" opacity=".9"/>` : ""}
    </svg></div>`;
  }
  $("#wEyes").innerHTML = eyeStrip("eyM", "#C98B62", "#9C6440", "#6E4420", "#151515", 26, false) + eyeStrip("eyS", "#F2C6A0", "#C99472", "#1D1815", "#3b2a1d", -26, true)
    + `<div style="position:absolute;left:0;top:${EH - 4}px;width:1080px;height:8px;background:#050505"></div>`;
  gsap.set("#eyS", { y: EH, x: 1080 });   // parked off screen until its slide starts (no one-frame flash)
  gsap.set("#eyM", { x: -1080 });

  // the hands (W3): two halves, each a hip with a holstered phone and a hand hovering over it, fingers twitching
  function handHalf(id, shirt, skin, skinD, flipX) {
    const W2 = 540, H = BB - BT;
    const fingers = [[-48, 76], [-17, 84], [14, 82], [44, 70]].map(([dx, len], i) => `<g class="fg" style="transform-origin:${270 + dx}px 330px"><rect x="${270 + dx - 15}" y="318" width="30" height="${len}" rx="15" fill="${skin}"/><rect x="${270 + dx - 15}" y="${318 + len - 18}" width="30" height="16" rx="8" fill="${skinD}" opacity=".35"/></g>`).join("");
    return `<div id="${id}" style="position:absolute;left:${flipX ? 540 : 0}px;top:0;width:${W2}px;height:${H}px;overflow:hidden"><svg width="${W2}" height="${H}" viewBox="0 0 ${W2} ${H}"><g ${flipX ? `transform="translate(${W2} 0) scale(-1 1)"` : ""}>
      <rect width="${W2}" height="${H}" fill="${shirt}"/><rect y="${H - 200}" width="${W2}" height="200" fill="#1F2B48"/>
      <rect y="${H - 214}" width="${W2}" height="34" fill="#4A3020"/><rect x="60" y="${H - 220}" width="54" height="46" rx="5" fill="none" stroke="#D9B45E" stroke-width="7"/>
      <g transform="translate(250 ${H - 300})"><g class="gun"><rect x="6" y="40" width="86" height="40" rx="9" fill="#4a4e55"/><rect x="14" y="46" width="58" height="28" rx="7" fill="#5c6169"/><path d="M84 50 L108 22 L117 31 L95 58Z" fill="#3a3d42"/><path d="M22 52 Q8 -20 26 -56 Q48 -74 72 -58 Q78 -10 68 52Z" fill="#EDE3CC" stroke="#9C8763" stroke-width="6"/><circle cx="47" cy="-12" r="7" fill="#9C8763"/></g>
        <path d="M-16 70 L112 70 L118 250 Q48 290 -22 250Z" fill="#7A4A26"/><path d="M-16 70 L112 70" stroke="#5A3418" stroke-width="8"/>${[0, 1, 2].map((k) => `<circle cx="${10 + k * 38}" cy="90" r="5" fill="#D9B45E"/>`).join("")}</g>
      <g class="hand"><rect x="198" y="-40" width="150" height="270" rx="60" fill="${shirt}"/><rect x="198" y="-40" width="150" height="270" rx="60" fill="#000" opacity=".1"/><rect x="190" y="200" width="166" height="40" rx="20" fill="#fff" opacity=".9"/>
        <rect x="206" y="236" width="128" height="104" rx="44" fill="${skin}"/>${fingers}
        <g class="thumb" style="transform-origin:${210}px 280px"><rect x="166" y="266" width="62" height="28" rx="14" fill="${skin}" transform="rotate(38 210 280)"/></g></g>
    </g></svg></div>`;
  }
  $("#wHands").innerHTML = handHalf("hdM", "#F08A3C", "#C98B62", "#9C6440", false) + handHalf("hdS", "#8E5BD0", "#F2C6A0", "#C99472", true)
    + `<div style="position:absolute;left:536px;top:0;width:8px;height:100%;background:#050505"></div>`;

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Frizeru, dva klijenta, jedan termin. Sedamnaest nula nula." — frame 0: both men jammed in the doorway at once,
  // shoving shoulder to shoulder; on "dva" they burst through into the shop (hop); on "jedan" Kenan's "?" and their "17:00"
  // bubbles; on "Sedamnaest" the push into the clock; on the second "nula" its minute hand clicks onto 12
  const MX = 1135, SX = 1330;   // where they land in the shop (clear of the chair and the door)
  tl.set("#mirza", { x: DX - 38 - 80, y: K.TOP - 30, scale: 0.92, transformOrigin: "50% 100%", zIndex: 10 }, 0);
  tl.set("#senad", { x: DX + 30 - 80, y: K.TOP - 30, scale: 0.92, transformOrigin: "50% 100%", zIndex: 10 }, 0);
  gsap.set("#mirza", { x: DX - 38 - 80, y: K.TOP - 30, scale: 0.92, transformOrigin: "50% 100%" });
  gsap.set("#senad", { x: DX + 30 - 80, y: K.TOP - 30, scale: 0.92, transformOrigin: "50% 100%" });
  // the shove in the doorframe (from frame 0): they bump into each other, both stuck
  tl.fromTo(q("mirza", "upper"), { x: 0, rotation: 0 }, { x: 7, rotation: 3, svgOrigin: "80 300", duration: 0.11, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, 0);
  tl.fromTo(q("senad", "upper"), { x: 0, rotation: 0 }, { x: -7, rotation: -3, svgOrigin: "80 300", duration: 0.11, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, 0.05);
  eyes("mirza", 7, 0, 0, 0.01); eyes("senad", -7, 0, 0, 0.01);
  K.cam(S.H0b, 0.02, c.push17 - 0.02, "sine.inOut");
  // the burst: both pop out of the doorway into the shop and land side by side
  tl.set(["#mirza", "#senad"], { zIndex: 30 }, c.burst + 0.06);
  tl.fromTo("#mirza", { x: DX - 38 - 80, y: K.TOP - 30, scale: 0.92 }, { keyframes: [{ x: (DX - 38 + MX) / 2 - 80, y: K.TOP - 80, scale: 0.97, duration: 0.16, ease: "power2.out" }, { x: MX - 80, y: K.TOP, scale: 1, duration: 0.18, ease: "power2.in" }], ...IR }, c.burst);
  tl.fromTo("#senad", { x: DX + 30 - 80, y: K.TOP - 30, scale: 0.92 }, { keyframes: [{ x: (DX + 30 + SX) / 2 - 80, y: K.TOP - 70, scale: 0.97, duration: 0.17, ease: "power2.out" }, { x: SX - 80, y: K.TOP, scale: 1, duration: 0.18, ease: "power2.in" }], ...IR }, c.burst + 0.04);
  tl.fromTo("#doorLeaf", { rotation: 0 }, { rotation: 0, scaleX: 0.08, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.burst);
  // "jedan termin": Kenan's "?"; both point at the chair, glaring; their 17:00 bubbles
  K.qBubble(1, 780 + 40, 760, c.one);
  arm("mirza", "R", -70, c.one, 0.16); arm("senad", "L", 70, c.one + 0.05, 0.16);
  eyes("mirza", -8, 3, c.one); eyes("senad", -8, 3, c.one);
  say("bt1", MX - 55, 790, "17:00", c.one + 0.05, c.push17 + 0.25, 54, "tm");
  say("bt2", SX + 55, 790, "17:00", c.one + 0.15, c.push17 + 0.25, 54, "tm");
  eyes("kenan", 8, 0, c.one);
  K.mood("kenan", "confused", c.one);
  // "Sedamnaest nula nula": the push into the clock; sepia starts creeping in; the minute hand clicks onto 12
  K.cam(S.CL, c.push17, 0.75, "power2.inOut");
  K.cam(S.CLb, c.push17 + 0.75, c.brk - c.push17 - 0.75 + 0.3, "sine.in");
  tl.fromTo("#hSec", { rotation: 0 }, { rotation: 300, svgOrigin: "0 0", duration: c.tick17 - c.push17, ease: "none", ...IR }, c.push17);
  tl.fromTo("#hMin", { rotation: (HM(16, 59) + 0.6) * 6 }, { rotation: HM(17, 0) * 6, svgOrigin: "0 0", duration: 0.08, ease: "back.out(3)", ...IR }, c.tick17);
  tl.set("#hSec", { rotation: 360, svgOrigin: "0 0" }, c.tick17);
  tl.fromTo("#cam", { filter: "sepia(0) saturate(1)" }, { filter: "sepia(0.85) saturate(0.9)", duration: c.brk - c.push17, ease: "power1.in", ...IR }, c.push17);

  // THE BREAK — the clock face becomes the town clock: #west dissolves in (its clock exactly over the shop clock), the
  // letterbox bars slide in, then the pull back to the high-noon main street; the toll; the tumbleweed; the title
  const scrX = 540, scrY = 960 + S.CLb.s * (CK.y - S.CLb.wy), Zs = (S.CLb.s * 80) / TC.r;  // shop clock face r 80 world
  tl.set("#west", { visibility: "visible" }, c.brk);
  tl.fromTo("#west", { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power1.inOut", ...IR }, c.brk);
  tl.fromTo("#wWide", { x: scrX - TC.x, y: scrY - TC.y, scale: Zs }, { x: 0, y: 0, scale: 1, duration: 0.85, ease: "power3.inOut", ...IR }, c.brk + 0.05);
  tl.fromTo("#wBarT", { y: -BT }, { y: 0, duration: 0.5, ease: "power2.out", ...IR }, c.brk + 0.15);
  tl.fromTo("#wBarB", { y: 1920 - BB }, { y: 0, duration: 0.5, ease: "power2.out", ...IR }, c.brk + 0.15);
  gsap.set(["#wBarT"], { y: -BT }); gsap.set(["#wBarB"], { y: 1920 - BB });
  tl.set("#cam", { filter: "none" }, c.brk + 0.25);
  // the town clock's minute hand trembles on 12 with the toll
  tl.fromTo("#wMin", { rotation: -4 }, { rotation: 0, svgOrigin: "0 0", duration: 0.5, ease: "elastic.out(1.2, 0.3)", ...IR }, c.brk + 0.05);
  // the tumbleweed rolls across the street, bouncing
  {
    const a = c.weed, d = c.eyes - a + 0.1;
    tl.fromTo("#wWeed", { x: 1120, y: BB - 175 }, { x: -170, duration: d, ease: "none", ...IR }, a);
    tl.fromTo("#wWeed", { rotation: 0 }, { rotation: -720, duration: d, ease: "none", ...IR }, a);
    const n = Math.max(2, Math.round(d / 0.34)), st = d / n;
    tl.fromTo("#wWeed", { y: BB - 175 }, { y: BB - 225, duration: st / 2, yoyo: true, repeat: n * 2 - 1, ease: "sine.out", ...IR }, a);
  }
  tl.fromTo("#wDust", { x: -200 }, { x: -520, duration: c.draw - c.brk, ease: "none", ...IR }, c.brk);
  // the men: a slow lean, the spurs; hands hovering
  tl.fromTo("#wM", { x: 0 }, { x: 10, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.brk + 0.4);
  tl.fromTo("#wS", { x: 0 }, { x: -10, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.brk + 0.5);
  // film scratches jump about (stepped on purpose: old film)
  for (let t = c.brk, k = 0; t < c.draw; t += 0.1, k++) tl.set(".wsc", { x: (i) => [((k * 37) % 9) * 40 - 160, ((k * 53) % 7) * 50 - 150, ((k * 29) % 11) * 30 - 150][i], opacity: (i) => ((k + i) % 3 ? 1 : 0) }, t);
  // the title slams into the lower bar
  tl.fromTo("#wTitle", { autoAlpha: 0, scale: 1.7 }, { autoAlpha: 1, scale: 1, duration: 0.26, ease: "back.out(1.6)", ...IR }, c.title);
  gsap.set("#wTitle", { autoAlpha: 0 });
  // W2: the eye strips (Mirza's from the left, Senad's from the right), the squint, the eyes dart, the sweat drop
  tl.set("#wEyes", { visibility: "visible" }, c.eyes);
  tl.fromTo("#eyM", { x: -1080 }, { x: 0, duration: 0.32, ease: "power3.out", ...IR }, c.eyes);
  tl.fromTo("#eyS", { x: 1080, y: EH }, { x: 0, y: EH, duration: 0.32, ease: "power3.out", ...IR }, c.eyes + 0.06);
  tl.to("#wTitle", { autoAlpha: 0, duration: 0.2 }, c.eyes);
  tl.fromTo("#wEyes .lid", { y: -60 }, { y: 0, duration: 0.3, ease: "power2.inOut", ...IR }, c.squint);
  tl.fromTo("#eyM .pup", { x: 0 }, { x: 14, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.squint + 0.35);
  tl.fromTo("#eyS .pup", { x: 0 }, { x: -14, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.squint + 0.42);
  tl.fromTo("#eyS .sweat", { y: 0, opacity: 0 }, { y: 90, opacity: 0.9, duration: 0.7, ease: "power1.in", ...IR }, c.eyes + 0.3);
  tl.fromTo("#wEyes", { scale: 1 }, { scale: 1.05, transformOrigin: "50% 50%", duration: c.hands - c.eyes, ease: "none", ...IR }, c.eyes);
  // W3: the hands over the holsters (Mirza's from below on the left, Senad's on the right), fingers twitching
  gsap.set("#hdM", { y: BB - BT }); gsap.set("#hdS", { y: -(BB - BT) });   // parked off screen until they slide in
  tl.set("#wHands", { visibility: "visible" }, c.hands);
  tl.fromTo("#hdM", { y: BB - BT }, { y: 0, duration: 0.3, ease: "power3.out", ...IR }, c.hands);
  tl.fromTo("#hdS", { y: -(BB - BT) }, { y: 0, duration: 0.3, ease: "power3.out", ...IR }, c.hands + 0.04);
  tl.set("#wEyes", { visibility: "hidden" }, c.hands + 0.34);
  ["#hdM", "#hdS"].forEach((h, j) => {
    document.querySelectorAll(h === "#hdM" ? "#hdM .fg" : "#hdS .fg").forEach((f, i) => {
      const n = 3 + ((i + j) % 2);
      tl.fromTo(f, { rotation: 0 }, { rotation: (i % 2 ? -1 : 1) * (7 + i * 2), duration: 0.09 + 0.02 * i, yoyo: true, repeat: n * 2 - 1, ease: "sine.inOut", ...IR }, c.twitch + 0.07 * i + 0.11 * j);
    });
    tl.fromTo(`${h} .hand`, { y: 0 }, { y: 14, duration: (c.grab - c.hands - 0.12) / 2, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.hands + 0.1);
  });
  tl.fromTo("#wHands", { scale: 1 }, { scale: 1.06, transformOrigin: "50% 50%", duration: c.aim - c.hands, ease: "none", ...IR }, c.hands);
  // THE DRAW: both hands slam down and yank up out of frame
  // THE GRAB: the hands slap down onto the grips; THE DRAW: hands and revolvers yank up out of the holsters
  ["#hdM .hand", "#hdS .hand"].forEach((h) => tl.fromTo(h, { y: 0 }, { y: 96, duration: 0.1, ease: "power3.in", ...IR }, c.grab));
  ["#hdM .gun", "#hdS .gun"].forEach((h) => tl.fromTo(h, { y: 0 }, { y: -700, duration: 0.16, ease: "power3.in", ...IR }, c.draw));
  ["#hdM .hand", "#hdS .hand"].forEach((h) => tl.fromTo(h, { y: 96 }, { y: -604, duration: 0.16, ease: "power3.in", immediateRender: false }, c.draw));

  // W4: THE AIM — both arms swing up from the frame edges, revolvers out, barrels crossing at each other over the street,
  // the town clock between them on 17:00; the hammers click back; the fingers tighten… and we cut away before the shot
  {
    const H = BB - BT, HZA = 520;
    const rev = (sleeve, sleeveD, skin, skinD) => `<g class="arm">
        <rect x="-900" y="-6" width="866" height="96" rx="40" fill="${sleeve}"/><rect x="-900" y="56" width="866" height="34" rx="17" fill="${sleeveD}" opacity=".55"/>
        <rect x="-74" y="-10" width="34" height="104" rx="14" fill="#F4F1EA"/>
        <rect x="60" y="-36" width="210" height="22" rx="5" fill="#3a3d42"/><rect x="60" y="-38" width="210" height="7" rx="3" fill="#7a8088"/><rect x="258" y="-48" width="9" height="13" rx="2" fill="#3a3d42"/>
        <rect x="-2" y="-52" width="74" height="46" rx="9" fill="#4a4e55"/><rect x="14" y="-48" width="48" height="36" rx="9" fill="#5c6169"/><path d="M14 -36 H62 M14 -23 H62" stroke="#3a3d42" stroke-width="3"/>
        <g class="hammer"><path d="M2 -48 L-20 -70 L-9 -76 L14 -50Z" fill="#3a3d42"/></g>
        <path d="M16 -8 Q16 30 52 24 Q58 4 46 -8" fill="none" stroke="#3a3d42" stroke-width="7"/>
        <path d="M0 -14 L-36 70 Q-26 90 2 84 L26 -10Z" fill="#EDE3CC" stroke="#9C8763" stroke-width="4"/>
        <ellipse cx="-14" cy="34" rx="42" ry="50" fill="${skin}"/><path d="M-50 20 Q-14 4 22 18" stroke="${skinD}" stroke-width="5" fill="none" opacity=".5"/>
        <g class="fin"><rect x="10" y="4" width="40" height="20" rx="10" fill="${skin}"/></g>
        <rect x="-28" y="-30" width="44" height="22" rx="11" fill="${skin}" transform="rotate(-18 -6 -19)"/>
      </g>`;
    const tower = `<rect x="505" y="${HZA - 250}" width="70" height="250" fill="#9A6838" opacity=".8"/><path d="M490 ${HZA - 250} L540 ${HZA - 312} L590 ${HZA - 250}Z" fill="#7E5128" opacity=".8"/>
      <g transform="translate(540 ${HZA - 196})"><circle r="30" fill="#D9B45E"/><circle r="25" fill="#FBF6EA"/><rect x="-2" y="-20" width="4" height="22" fill="#1d1d1d"/><rect x="-2.5" y="-2" width="5" height="16" fill="#1d1d1d" transform="rotate(150)"/></g>`;
    $("#wAim").innerHTML = `<svg width="1080" height="${H}" viewBox="0 0 1080 ${H}">
      <defs><linearGradient id="aSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F6DDA8"/><stop offset="1" stop-color="#E7B06A"/></linearGradient></defs>
      <rect width="1080" height="${HZA}" fill="url(#aSky)"/><circle cx="880" cy="140" r="70" fill="#FFF8E4" opacity=".9"/>
      <rect y="${HZA}" width="1080" height="${H - HZA}" fill="#D2A060"/>
      <g opacity=".75"><rect x="40" y="${HZA - 200}" width="200" height="200" fill="#B9834E"/><rect x="250" y="${HZA - 140}" width="140" height="140" fill="#A8743F"/><rect x="690" y="${HZA - 150}" width="150" height="150" fill="#A8743F"/><rect x="850" y="${HZA - 210}" width="200" height="210" fill="#B9834E"/></g>
      ${tower}
      <g transform="translate(170 330) scale(1.7)"><g id="amM">${rev("#F08A3C", "#C86A24", "#C98B62", "#9C6440")}</g></g>
      <g transform="translate(910 610) scale(-1.7 1.7)"><g id="amS">${rev("#8E5BD0", "#6E43A8", "#F2C6A0", "#C99472")}</g></g>
    </svg>`;
    tl.set("#wAim", { visibility: "visible" }, c.aim);
    tl.set("#wHands", { visibility: "hidden" }, c.aim + 0.3);
    tl.fromTo("#wAim", { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.14, ease: "power2.out", ...IR }, c.aim);
    // plain transform attributes, baked per frame (svgOrigin misplaces children of a scaled group)
    const BASE = { amM: "translate(170 330) scale(1.7)", amS: "translate(910 610) scale(-1.7 1.7)" };
    const swing = (id, a0, jit) => {
      const ang = driver([[a0, 38], [a0 + 0.3, 0, "back.out(1.5)"]]), dx = driver([[a0, -160], [a0 + 0.3, 0, "power2.out"]]);
      const shake = (t) => (t > c.trig - 0.1 && t < c.trig + 0.3 ? Math.sin((t - c.trig) * 63) * 2.2 * jit : 0);
      bake(`#${id}`, a0, c.back + 0.4, (t) => ({ attr: { transform: `${BASE[id]} translate(${dx(t).toFixed(2)} ${shake(t).toFixed(2)}) rotate(${ang(t).toFixed(2)} -700 40)` } }), 30);
    };
    $("#amM").parentNode.setAttribute("transform", ""); $("#amS").parentNode.setAttribute("transform", "");
    $("#amM").setAttribute("transform", `${BASE.amM} translate(-160 0) rotate(38 -700 40)`); $("#amS").setAttribute("transform", `${BASE.amS} translate(-160 0) rotate(38 -700 40)`);
    swing("amM", c.aim, 1); swing("amS", c.aim + 0.05, -1);
    [["#amM .hammer", c.cock], ["#amS .hammer", c.cock + 0.14]].forEach(([h, t]) => tl.fromTo(h, { attr: { transform: "rotate(0 6 -50)" } }, { attr: { transform: "rotate(-32 6 -50)" }, duration: 0.07, ease: "power3.out", ...IR }, t));
    tl.fromTo(["#amM .fin", "#amS .fin"], { attr: { transform: "rotate(0 14 14)" } }, { attr: { transform: "rotate(16 14 14)" }, duration: 0.18, ease: "power2.in", ...IR }, c.trig);
    tl.fromTo("#wAim svg", { scale: 1 }, { scale: 1.12, transformOrigin: "540px 470px", duration: c.back - c.aim + 0.3, ease: "power1.in", ...IR }, c.aim);
  }
  // back to the shop: the western slides off left, the shop slides in from the right, the bars open, the grade lifts
  tl.fromTo("#west", { x: 0 }, { x: -1080, duration: 0.36, ease: "power2.inOut", ...IR }, c.back);
  tl.fromTo("#west", { filter: "blur(0px)" }, { filter: "blur(6px)", duration: 0.18, yoyo: true, repeat: 1, ease: "power1.in", ...IR }, c.back);
  tl.set("#west", { visibility: "hidden" }, c.back + 0.38);
  K.cam(S.R2pre, c.back - 0.02, 0.01);
  K.cam(S.R2, c.back, 0.36, "power2.inOut", 6);
  // the shop as it comes back: both men face each other with their phones up, Kenan between them, sweating
  {
    const t0 = c.brk + 0.4;
    tl.set(["#bt1", "#bt2", "#qb1"], { autoAlpha: 0 }, t0);
    arm("mirza", "R", 0, t0, 0.01); arm("senad", "L", 0, t0, 0.01);
    K.phonePose("mirza", t0, true); K.phonePose("senad", t0, true);
    eyes("mirza", 8, 0, t0, 0.01); eyes("senad", -8, 0, t0, 0.01);
    K.mood("mirza", "angry", t0); K.mood("senad", "angry", t0);
    tl.set("#hSec", { rotation: 30 }, t0);
  }
  say("rk1", MX - 90, 790, Z.rek[0], c.rek, c.whip3 + 0.17, 50);
  say("rk2", SX + 70, 790, Z.rek[1], c.rek + 0.32, c.whip3 + 0.17, 50);
  tl.fromTo(["#mirza", "#senad"], { y: K.TOP }, { y: K.TOP - 16, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.rek);
  K.mood("kenan", "confused", c.back);
  eyes("kenan", 8, -2, c.back + 0.1);
  head("kenan", 6, c.rek, 0.2);
  head("kenan", -4, c.rek + 0.32, 0.2);
  K.cam(S.H0b, c.back + 0.36, c.whip3 - c.back - 0.36, "sine.inOut");

  // v03 "Pa si termine pisao u svesku. I prolio kafu po njoj." — whip to the side table: Kenan writes "Mirza 17:00"; on
  // "prolio" the cup tips and the coffee floods the page over Mirza's row; on "njoj" he writes "Senad 17:00" under the stain
  K.whip(S.S3, c.whip3);
  {
    const t0 = c.whip3 + 0.17;
    tl.set(["#mirza", "#senad"], { autoAlpha: 0 }, t0);
    tl.set(["#stable", "#sveska", "#cup"], { autoAlpha: 1 }, t0);
    K.posX("kenan", 318, t0);
    tl.set("#kenan", { zIndex: 19 }, t0);
    K.mood("kenan", "smile", t0);
    eyes("kenan", -4, 7, t0); head("kenan", -5, t0, 0.15);
    tl.set("#pen", { autoAlpha: 1, x: 420, y: 846 }, t0);
  }
  const writeRow = (i, t, d) => {
    const y = 846 + i * 50;
    tl.fromTo("#pen", { x: 420, y }, { x: 600, y: y - 4, duration: d, ease: "none", ...IR }, t);
    tl.fromTo("#pen", { rotation: 0 }, { rotation: 8, duration: 0.07, yoyo: true, repeat: Math.max(1, Math.round(d / 0.07) - 1), ease: "sine.inOut", ...IR }, t);
    tl.fromTo(`#svR${i}`, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: d, ease: "none", ...IR }, t);
  };
  writeRow(0, c.write3, 0.5);
  tl.to("#pen", { x: 470, y: 760, duration: 0.2, ease: "power2.out" }, c.write3 + 0.55);
  // the spill: his elbow knocks the cup, it tips toward the page, the coffee floods out
  tl.fromTo("#cupG", { rotation: 0 }, { rotation: -100, duration: 0.2, ease: "power2.in", ...IR }, c.spill3);
  tl.fromTo("#cup", { x: 0, y: 0 }, { x: -28, y: -6, duration: 0.2, ease: "power2.in", ...IR }, c.spill3);
  tl.fromTo("#svBlob", { scale: 0 }, { scaleX: 1, scaleY: 0.62, duration: 0.45, ease: "power2.out", ...IR }, c.flood3);
  K.mood("kenan", "confused", c.spill3 + 0.05);
  tl.fromTo("#kenan", { y: K.TOP }, { y: K.TOP - 22, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.spill3 + 0.05);
  K.mood("kenan", "bored", c.write3b - 0.15);
  writeRow(1, c.write3b, 0.45);
  K.cam({ s: 1.42, wx: 505, wy: 935 }, c.whip3 + 0.34, c.whip4 - c.whip3 - 0.34, "sine.inOut");

  // v04 "Pa si ih pisao u telefon. Telefon se ugasio." — whip to Kenan at the mirror with his phone up: the notes list, he
  // types "17:00 Mirza"; the battery blinks 1 %; on "ugasio" the screen goes black (an empty red battery)
  K.whip(S.P4, c.whip4);
  {
    const t0 = c.whip4 + 0.17;
    tl.set(["#stable", "#sveska", "#cup", "#pen"], { autoAlpha: 0 }, t0);
    K.posX("kenan", 780, t0);
    tl.set("#kenan", { zIndex: 19 }, t0);
    tl.set(q("kenan", "armsDown"), { opacity: 0 }, t0);
    tl.set("#kphone", { autoAlpha: 1 }, t0);
    K.mood("kenan", "smile", t0);
    eyes("kenan", 0, 8, t0); head("kenan", 0, t0, 0.15);
  }
  tl.fromTo("#kpRow", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "steps(8)", ...IR }, c.type4);
  tl.fromTo("#kpCaret", { x: 0 }, { x: $("#kpRow").offsetWidth + 1, duration: 0.5, ease: "steps(8)", ...IR }, c.type4);
  tl.fromTo("#kpCaret", { opacity: 1 }, { opacity: 0, duration: 0.12, yoyo: true, repeat: 7, ease: "steps(1)", ...IR }, c.type4 + 0.5);
  tl.fromTo("#kpBat", { opacity: 1 }, { opacity: 0, duration: 0.12, yoyo: true, repeat: 5, ease: "steps(1)", ...IR }, c.low4);
  tl.fromTo("#kpDead", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "power2.in", ...IR }, c.die4);
  tl.fromTo("#kphone", { x: 0 }, { x: 5, duration: 0.04, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.die4);
  K.mood("kenan", "confused", c.die4 + 0.05);
  eyes("kenan", 0, 3, c.die4 + 0.05);
  K.cam({ s: 1.55, wx: 780, wy: 990 }, c.whip4 + 0.34, c.whip5 - c.whip4 - 0.34, "sine.inOut");

  // v05 "Pa si slobodne termine stavio na story." — pull out: the phone works again; a story card pops beside him:
  // SLOBODNO DANAS 17:00
  K.cam(S.P5, c.whip5, 0.45, "power2.inOut");
  tl.to("#kpDead", { opacity: 0, duration: 0.1 }, c.whip5 + 0.2);
  tl.fromTo("#story", { autoAlpha: 0, scale: 0.4, x: -120, y: 120 }, { autoAlpha: 1, scale: 1, x: 0, y: 0, transformOrigin: "0% 100%", duration: 0.34, ease: "back.out(1.6)", ...IR }, c.story5);
  K.mood("kenan", "happy", c.story5);
  eyes("kenan", 8, -2, c.story5);
  tl.fromTo("#stSlot", { scale: 1 }, { scale: 1.12, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.slot5);
  tl.fromTo("#story", { rotation: 0 }, { rotation: 1.5, duration: 0.7, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.story5 + 0.4);

  // v06 "Javila se dvojica. Za isto vrijeme." — two DM replies pop at once under the story: Mirza "Uzimam 17h!", Senad
  // "Moje 17h!"; on "isto" they bump into each other; Kenan boils over
  [c.dm6a, c.dm6b].forEach((t, i) => tl.fromTo(`#dm${i}`, { autoAlpha: 0, scale: 0.3, y: 40 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2)", transformOrigin: "50% 100%", ...IR }, t));
  tl.fromTo("#dm0", { x: 0 }, { x: 40, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.same6);
  tl.fromTo("#dm1", { x: 0 }, { x: -40, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.same6);
  K.mood("kenan", "confused", c.dm6a + 0.1);
  eyes("kenan", 6, 8, c.dm6a + 0.1);
  K.boil("kenan", c.same6, c.whip7 + 0.1);
  K.cam({ s: 1.15, wx: 975, wy: 900 }, c.whip5 + 0.45, c.whip7 - c.whip5 - 0.45, "sine.inOut");

  // v07 RE-HOOK "I opet obojica u pet. U jednoj stolici." — whip to the chair: both men drop into the one chair at once,
  // squeezed side by side, shoving; Kenan behind them holds his head
  K.whip(S.C7, c.whip7);
  {
    const t0 = c.whip7 + 0.17;
    tl.set(["#story", "#dm0", "#dm1", "#kphone"], { autoAlpha: 0 }, t0);
    tl.set(q("kenan", "flush"), { opacity: 0 }, t0);
    tl.set(q("kenan", "armsDown"), { opacity: 1 }, t0);
    K.phonePose("mirza", t0, false); K.phonePose("senad", t0, false);
    K.mood("kenan", "bored", t0);
    tl.set("#mirza", { autoAlpha: 1, zIndex: 10, x: DX - 38 - 80, y: K.TOP - 30, scale: 0.92, transformOrigin: "50% 100%" }, t0);   // jammed in the doorway again (the hook)
    tl.set("#senad", { autoAlpha: 1, zIndex: 10, x: DX + 30 - 80, y: K.TOP - 30, scale: 0.92, transformOrigin: "50% 100%" }, t0);
  }
  // they drop in from both sides at once on "obojica"
  // both burst through the door together again (the hook) and rush to the one chair, from the first frame of the shot
  {
    const a = c.whip7 + 0.17, d = c.sit7 - a;
    tl.fromTo("#mirza", { x: DX - 38 - 80, y: K.TOP - 30, scale: 0.92 }, { x: 977 - 48 - 80, y: K.TOP, scale: 1, duration: d, ease: "power2.inOut", ...IR }, a);
    tl.fromTo("#senad", { x: DX + 30 - 80, y: K.TOP - 30, scale: 0.92 }, { x: 977 + 48 - 80, y: K.TOP, scale: 1, duration: d, ease: "power2.inOut", ...IR }, a);
    tl.set("#mirza", { zIndex: 16 }, a + 0.12); tl.set("#senad", { zIndex: 15 }, a + 0.12);
    tl.fromTo(["#mirza", "#senad"], { rotation: 0 }, { rotation: -4, transformOrigin: "50% 100%", duration: d / 4, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, a);
  }
  K.sit("mirza", c.sit7, 0.2, "chair"); K.sit("senad", c.sit7, 0.2, "chair");
  eyes("mirza", 8, 0, c.sit7); eyes("senad", -8, 0, c.sit7);
  // the shove: shoulders bump, both angry
  [0, 0.26].forEach((o) => {
    tl.fromTo("#mirza", { x: 977 - 48 - 80 }, { x: 977 - 36 - 80, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.shove7 + o);
    tl.fromTo("#senad", { x: 977 + 48 - 80 }, { x: 977 + 36 - 80, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.shove7 + o + 0.04);
  });
  K.mood("mirza", "angry", c.sit7); K.mood("senad", "angry", c.sit7);
  // Kenan behind the chair: both hands to his head
  arm("kenan", "L", 150, c.sit7 + 0.15, 0.2); arm("kenan", "R", -150, c.sit7 + 0.15, 0.2);
  K.mood("kenan", "confused", c.sit7 + 0.15);
  tl.fromTo(q("kenan", "head"), { rotation: -4 }, { rotation: 4, svgOrigin: "80 170", duration: 0.2, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, c.shove7);
  K.cam(S.C7b, c.whip7 + 0.34, c.whip8 - c.whip7 - 0.34, "sine.inOut");

  /* ---------- THE TURN: Senad's room over his shoulder (recepcija v6 rig: ne-dodje-b hand, his purple sleeve) ---------- */
  const APP = { x: -20, y: 190, scale: 1.3, rotation: 2 };
  const PM = APP;
  const SKS = World.SKIN.a, SKSd = "#D8A27E", PUR = "#8E5BD0", PURd = "#6E43A8";
  {
    let boards = "";
    for (let y = 1236; y < 1920; y += 64) boards += `<rect x="0" y="${y}" width="1080" height="4" fill="#B48558"/>`;
    for (let k = 0, y = 1180; y < 1920; k++, y += 64) for (let x = (k % 2) * 170; x < 1080; x += 340) boards += `<rect x="${x}" y="${y + 4}" width="4" height="60" fill="#B48558" opacity=".7"/>`;
    let stripes = "";
    for (let k = 0; k < 6; k++) stripes += `<rect x="${k * 34}" y="0" width="17" height="120" fill="#4DB259"/>`;
    const pl = [["#E04848", 50, 40], ["#E04848", 70, 84], ["#4A8BD6", 140, 34], ["#4A8BD6", 160, 76]].map(([cl, x, y], i) => `<g id="otsP${i}"><circle cx="${x}" cy="${y}" r="7" fill="${cl}"/><circle cx="${x}" cy="${y - 2}" r="2.5" fill="#fff" opacity=".7"/></g>`).join("");
    const host = document.createElement("div");
    host.id = "ots";
    host.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:45;overflow:hidden;visibility:hidden";
    host.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <rect width="1080" height="1180" fill="#E6DCC8"/>${Array.from({ length: 14 }, (_, k) => `<rect x="${30 + k * 78}" y="0" width="26" height="880" fill="#DED3BE"/>`).join("")}
      <rect y="880" width="1080" height="300" fill="#D2C4AA"/><rect y="874" width="1080" height="12" fill="#BFAF92"/>
      <rect y="1146" width="1080" height="34" fill="#F4F1EA"/><rect y="1174" width="1080" height="6" fill="#DCD6CA"/>
      <rect y="1180" width="1080" height="740" fill="#C99A6B"/>${boards}<rect y="1180" width="1080" height="14" fill="#A97B4F" opacity=".6"/>
      <ellipse cx="560" cy="1430" rx="540" ry="130" fill="#5A8FD0"/><ellipse cx="560" cy="1430" rx="500" ry="110" fill="none" stroke="#9DBEE6" stroke-width="5" stroke-dasharray="14 10"/>
      <g transform="translate(320 96)"><rect x="30" y="20" width="250" height="270" fill="#fff"/>
        <rect x="42" y="32" width="226" height="246" fill="#6FBBEA"/><rect x="42" y="190" width="226" height="88" fill="#5CC16A"/><rect x="160" y="130" width="80" height="148" fill="#C4DAE5"/>${[0, 1, 2, 3].map((k) => `<rect x="${172 + (k % 2) * 34}" y="${146 + Math.floor(k / 2) * 40}" width="20" height="24" fill="#EEF5F8"/>`).join("")}<path d="M70 100 Q74 80 94 84 Q104 66 124 78 Q142 74 144 94 Q150 108 130 108 L78 108 Q64 108 70 100Z" fill="#fff"/>
        <rect x="150" y="32" width="10" height="246" fill="#fff"/><rect x="42" y="150" width="226" height="10" fill="#fff"/>
        <rect x="0" y="6" width="310" height="12" rx="6" fill="#6B4527"/><path d="M6 14 Q40 130 20 290 L0 290 L0 14Z" fill="#7C9A5A"/><path d="M304 14 Q270 130 290 290 L310 290 L310 14Z" fill="#7C9A5A"/></g>
      <!-- a western film poster on the wall (he still has the hat on his mind), the floor lamp -->
      <g transform="translate(80 200)"><rect width="170" height="236" fill="#2B2420"/><rect x="10" y="10" width="150" height="216" fill="#E7B06A"/><circle cx="85" cy="80" r="34" fill="#FFF2CF"/><path d="M10 170 L50 130 L80 150 L120 110 L160 160 L160 226 L10 226Z" fill="#B9834E"/>
        <text x="85" y="208" text-anchor="middle" font-family="Rye" font-size="20" fill="#3B2615">DVOBOJ</text></g>
      <rect x="146" y="660" width="9" height="520" fill="#9AA3A8"/><ellipse cx="150" cy="1186" rx="48" ry="12" fill="#8E979D"/>
      <path d="M96 540 L204 540 L230 664 L70 664Z" fill="#F6E3A6"/>
      <rect x="630" y="930" width="450" height="250" rx="10" fill="#8B5A33"/><rect x="630" y="930" width="450" height="16" rx="6" fill="#A06A3E"/><rect x="650" y="970" width="410" height="170" rx="8" fill="#6E4527"/>
      <rect x="690" y="1020" width="150" height="34" rx="9" fill="#EDEFF2"/><rect x="690" y="1042" width="150" height="12" rx="6" fill="#D3D8DD"/><circle cx="822" cy="1034" r="4" fill="#74E3A8"/>
      <g transform="translate(930 858)">${HAT_S.replace(/-26 66/g, "-26 66")}</g>
      <rect x="826" y="868" width="40" height="64" fill="#2B2E35"/><rect x="780" y="922" width="132" height="12" rx="6" fill="#2B2E35"/>
      <rect x="640" y="620" width="420" height="254" rx="14" fill="#1b1d22"/>
      <path d="M80 1930 C70 1820 120 1740 260 1730 C400 1722 480 1780 500 1930 Z" fill="#1F2B48"/><path d="M110 1780 C170 1750 260 1744 330 1760" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <path d="M560 1930 C580 1790 660 1736 800 1742 C930 1750 990 1830 990 1930 Z" fill="#1F2B48"/><path d="M600 1800 C660 1766 760 1756 840 1770" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <svg x="654" y="634" width="392" height="226" viewBox="0 0 208 120" preserveAspectRatio="none"><rect width="208" height="120" fill="#3FA34D"/>${stripes}
        <rect x="6" y="6" width="196" height="108" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><path d="M104 6 V114" stroke="#fff" stroke-width="2.5" opacity=".85"/><circle cx="104" cy="60" r="16" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
        <rect x="6" y="38" width="20" height="44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><rect x="182" y="38" width="20" height="44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
        ${pl}<g id="otsBall"><circle cx="104" cy="60" r="5" fill="#fff"/><circle cx="104" cy="60" r="5" fill="none" stroke="#1b1d22" stroke-width="1"/></g>
        <rect x="156" y="8" width="44" height="14" rx="3" fill="#141414" opacity=".75"/><text x="178" y="19" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="10" fill="#fff">0 : 0</text></svg>
    </svg>`;
    $("#dusk").before(host);
  }
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "", battery: 71 });
  ph.home.style.display = "none";
  const B = Z.booking;
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  sbTime.textContent = B.statusTime;
  ph.content.innerHTML = `${Screens.flow()}${Screens.done()}`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  // the hand (ne-dodje-b hand(), poziv v11 geometry, via recepcija): his RIGHT hand, thumb on the right edge, purple sleeve
  function hand(id, skin, sleeve, mirror) {
    const [sl, sd] = skin, [s0, s1] = sleeve, M = (x) => mirror ? `<g transform="scale(-1 1)">${x}</g>` : x;
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    const back = `<defs><linearGradient id="hb-sk-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm-${id}"><path id="hb-palm-p-${id}" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>` + M(`
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="${s0}"/>
      <path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${s1}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <use href="#hb-palm-p-${id}" fill="url(#hb-sk-${id})"/>
      <g clip-path="url(#hb-palm-${id})"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`);
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    const front = `<defs><linearGradient id="hf-sk-${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>` + M(`
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, hh, w], i) => `<rect x="${182 + i * 1.5}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${hh / 2}" fill="url(#hf-sk-${id})"/><path d="M${190 + i} ${y - hh / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + hh / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + hh / 2 - 2} L${178 + w - i * 2} ${y + hh / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`);
    return { back, front };
  }
  const HS_ = hand("s", [SKS, SKSd], [PUR, PURd], true);
  const mkH = (id, z, html) => { const e = document.createElementNS(SVGNS, "svg"); e.id = id; e.setAttribute("width", "1"); e.setAttribute("height", "1");
    e.style.cssText = `position:absolute;left:195px;top:422px;overflow:visible;z-index:${z};visibility:hidden`; e.innerHTML = html; return e; };
  ph.root.prepend(mkH("hbm", -1, HS_.back)); ph.root.append(mkH("hfm", 60, HS_.front));
  const handOn = (on, t) => tl.set(["#hbm", "#hfm"], { visibility: on ? "visible" : "hidden" }, t);
  gsap.set(ph.root, { x: PM.x - 1080, y: PM.y, scale: PM.scale, rotation: PM.rotation });
  gsap.set("#done", { autoAlpha: 0 });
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

  // v08 "Pa si prešao na Chairo." — one smooth move left from the shop into Senad's room, over his shoulder: his phone in
  // his hand, Kenan's booking flow (1/3 Kenan → Nastavi → 2/3 Fade → Nastavi)
  K.cam(S.SL8, c.whip8, 0.5, "power2.inOut");
  tl.set("#ots", { visibility: "visible" }, c.whip8);
  tl.fromTo("#ots", { x: -1080 }, { x: 0, duration: 0.5, ease: "power2.inOut", ...IR }, c.whip8);
  tl.fromTo(ph.root, { x: PM.x - 1080 }, { x: PM.x, duration: 0.5, ease: "power2.inOut", ...IR }, c.whip8);
  handOn(true, c.whip8);
  tl.set("#prices", { autoAlpha: 0 }, c.whip8 + 0.52);   // behind the room shot (the check sees through #ots)
  tl.set("#prices", { autoAlpha: 1 }, c.slide11);
  tl.fromTo("#ots > svg", { scale: 1, transformOrigin: "540px 900px" }, { scale: 1.05, transformOrigin: "540px 900px", duration: c.slide11 - c.whip8, ease: "none", immediateRender: false }, c.whip8);
  {
    const a = c.whip8, b = c.slide11 + 0.5, D = b - a;
    [[14, -8, 0.7], [-12, 10, 0.9], [-16, 6, 0.8], [10, -12, 0.65]].forEach(([dx, dy, d], i) => tl.fromTo(`#otsP${i}`, { x: 0, y: 0 }, { x: dx, y: dy, duration: d, yoyo: true, repeat: Math.ceil(D / d), ease: "sine.inOut", ...IR }, a));
    const BALL = [[0, 0], [-40, -22], [-30, 20], [30, -24], [48, 14], [0, 0]], step = 0.42;
    const kf = []; for (let k = 0; k * step < D; k++) { const [x, y] = BALL[(k + 1) % BALL.length]; kf.push({ x, y, duration: step, ease: "power1.inOut" }); }
    tl.fromTo("#otsBall", { x: 0, y: 0 }, { keyframes: kf, ...IR }, a);
  }
  const G = Screens.GEO;
  const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
  const title1 = line("#tl0", ["Kod koga ćeš?"]);
  const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, { opacity: 1 }); gsap.set(`#bd${i}`, { width: 18, opacity: 1 }); });
  tl.fromTo("#bc0", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.6)", ...IR }, c.phone8 + 0.12);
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
  touchTap(c.tapB8, 195, 785, "#cta");
  const S2 = stepChange(c.tapB8 + 0.06, "#b-barber", "#b-service", 2);
  flip(title1, "visibility", "inherit", "hidden", S2);
  const mk = (sel, parts) => { const d = document.createElement("div"); d.innerHTML = Screens.titleHTML(parts, 28); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(d); return d; };
  const t2a = mk("#tl0", [{ mark: B.title[0] }, B.title[1]]);
  const t2b = mk("#tl1", [{ mark: B.title[2] }, B.title[3]]);
  const t3a = mk("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[0] }]);
  const t3b = mk("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[1] }]);
  flip(t2a, "visibility", "hidden", "inherit", S2);
  const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
  const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
  function rowPose(row, pos, h) {
    const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
    const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
    return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
  }
  function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
  function rollRows(id, rows, posFn, t0, t1, h) { rows.forEach((i) => { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); }); }
  const sv = { at: c.svc8, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollRows("sv", [0, 1, 2], spos, S2, svEnd + sv.settle, G.service.row);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
  touchTap(c.tapS8, 195, 785, "#cta");
  const S3 = stepChange(c.tapS8 + 0.06, "#b-service", "#b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  flip(t3a, "visibility", "hidden", "inherit", S3 + 0.1);
  poseDrum("dw", B.days.length, 0, G.day.row);
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  gsap.set("#ta", { autoAlpha: 0 });
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  $("#fn0").textContent = `${B.days[0].long} · ${B.timesPick[0]} – ${plus(B.timesPick[0], B.durationMin)}`;
  $("#fn1").textContent = `${B.days[0].long} · ${B.timesPick[1]} – ${plus(B.timesPick[1], B.durationMin)}`;
  gsap.set("#fn0", { opacity: 1 });
  const band = document.createElement("div");
  band.style.cssText = `position:absolute;left:14px;right:14px;top:${G.time.top + (G.time.h - G.timeBand) / 2}px;height:${G.timeBand}px;border-radius:30px;overflow:hidden;pointer-events:none`;
  band.innerHTML = `<span class="stripe" id="stripeT"></span>`;
  $("#b-time").appendChild(band);
  const stripe = (t) => { tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.5, ease: "power2.inOut", ...IR }, t); tl.set("#stripeT", { opacity: 0 }, t + 0.52); };
  // v09 "Kad Mirza zakaže pet, to vrijeme nestane za sve ostale." — 17:00 sits in the band; the stripe on "pet"; on
  // "nestane" the 17:00 row shrinks away and 17:30 rolls up into the band (Mirza has just booked it)
  stripe(c.mark9);
  tl.to("#tb0", { opacity: 0, scale: 0.7, duration: 0.24, ease: "power2.in" }, c.gone9);
  const tpos = driver([[c.gone9 + 0.12, 0], [c.gone9 + 0.5, 1, "power3.inOut"]]);
  rollRows("tb", [1, 2, 3], tpos, c.gone9 + 0.12, c.gone9 + 0.5, G.time.row);
  tl.to("#fn0", { opacity: 0, duration: 0.12 }, c.gone9 + 0.15);
  tl.fromTo("#fn1", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, c.gone9 + 0.3);
  flip(t3a, "visibility", "inherit", "hidden", c.gone9 + 0.35);
  flip(t3b, "visibility", "hidden", "inherit", c.gone9 + 0.35);
  // v10 "Senad vidi pola šest i sam ga uzme." — the stripe over 17:30; Zakaži · 15 KM on "uzme" → Zakazano
  stripe(c.see10);
  touchTap(c.tapZ10, 195, 785, "#cta");
  const tb = c.done10 - 0.02;
  tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
  // hidden from the first frame of the confirmation, so it only staggers in (no flash of the finished screen)
  tl.set(["#done .rise", "#done .rise2", "#done .rise3", "#done .rise4"], { opacity: 0, y: -25 }, tb);
  [[".rise", 0.04], [".rise2", 0.09], [".rise3", 0.15], [".rise4", 0.2]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, tb + d));
  {
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, tb + 0.15);
  }
  tl.fromTo(ph.root, { rotation: PM.rotation }, { rotation: PM.rotation + 0.8, duration: 0.8, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.phone8 + 0.45);
  tl.fromTo(ph.root, { rotation: PM.rotation }, { rotation: PM.rotation + 0.8, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.gone9 + 0.6);

  // the shop, set while it is off screen: 17:00 on the clock, the chair empty, Kenan by it; Mirza waits in the doorway
  // behind the closed door; Senad (with his hat) waits too, hidden
  {
    const t0 = c.done10 + 0.3;
    tl.set(q("kenan", "flush"), { opacity: 0 }, t0);
    arm("kenan", "L", 0, t0, 0.01); arm("kenan", "R", 0, t0, 0.01);
    head("kenan", 0, t0, 0.01); eyes("kenan", 0, 0, t0, 0.01);
    K.mood("kenan", "smile", t0);
    K.stand("mirza", t0, 0.01, "chair"); K.stand("senad", t0, 0.01, "chair");
    K.mood("mirza", "smile", t0); K.mood("senad", "smile", t0);
    eyes("mirza", 0, 0, t0, 0.01); eyes("senad", 0, 0, t0, 0.01);
    tl.set("#mirza", { autoAlpha: 0, zIndex: 10, x: DX - 80, y: K.TOP - 36, scale: 0.9, transformOrigin: "50% 100%" }, t0);
    tl.set("#senad", { autoAlpha: 0, zIndex: 10, x: DX - 80, y: K.TOP - 36, scale: 0.9, transformOrigin: "50% 100%" }, t0);
    tl.set(hatS, { opacity: 1 }, t0);
    tl.set("#doorLeaf", { scaleX: 1 }, t0);
    clockSet(HM(17, 0) - 0.4, t0);
  }
  document.querySelectorAll("#capeM path").forEach((p, i) => p.setAttribute("fill", ["#2E3238", "#3A3F46", "#3A3F46", "#24272C"][i] || "#2E3238"));

  // v11 "U pet sjedne samo Mirza." — one smooth move right into the shop: the clock clicks onto 17:00, the door opens,
  // ONLY Mirza steps in, walks to the chair, sits; Kenan swings the cape on
  K.cam(S.S11pre, c.slide11 - 0.02, 0.01);
  K.cam(S.S11, c.slide11, 0.5, "power2.inOut");
  tl.fromTo("#ots", { x: 0 }, { x: -1080, duration: 0.5, ease: "power2.inOut", immediateRender: false }, c.slide11);
  tl.fromTo(ph.root, { x: PM.x }, { x: PM.x - 1080, duration: 0.5, ease: "power2.inOut", immediateRender: false }, c.slide11);
  tl.set("#ots", { visibility: "hidden" }, c.slide11 + 0.52);
  tl.set(ph.root, { autoAlpha: 0 }, c.slide11 + 0.52);
  handOn(false, c.slide11 + 0.52);
  tl.fromTo("#hMin", { rotation: (HM(17, 0) - 0.4) * 6 }, { rotation: HM(17, 0) * 6, svgOrigin: "0 0", duration: 0.1, ease: "back.out(3)", ...IR }, c.door11 - 0.15);
  eyes("kenan", 8, -4, c.door11 - 0.2);
  K.mood("kenan", "happy", c.door11 + 0.1);
  doorOpen(c.door11);
  tl.set("#mirza", { autoAlpha: 1 }, c.door11);
  eyes("mirza", -8, 0, c.door11);
  tl.fromTo("#mirza", { y: K.TOP - 36, scale: 0.9 }, { y: K.TOP, scale: 1, duration: 0.22, ease: "power2.out", ...IR }, c.in11);
  tl.set("#mirza", { zIndex: 22 }, c.in11 + 0.05);
  K.mood("mirza", "happy", c.in11);
  doorShut(c.walk11 + 0.25);
  K.walk("mirza", DX, K.CHAIRX, c.walk11, c.sit11 - c.walk11, "power1.inOut");
  tl.set("#mirza", { zIndex: 16 }, c.sit11);
  K.sit("mirza", c.sit11, 0.3, "chair");
  eyes("mirza", 0, 0, c.sit11 + 0.3);
  arm("kenan", "R", -125, c.cape11 - 0.12, 0.12); arm("kenan", "L", 40, c.cape11 - 0.12, 0.12);
  arm("kenan", "R", 0, c.cape11 + 0.2, 0.18); arm("kenan", "L", 0, c.cape11 + 0.2, 0.18);
  tl.fromTo("#capeM", { autoAlpha: 0, x: K.CHAIRX - 80 - 70, y: K.TOP - 90, rotation: -18, scaleY: 0.6 }, { autoAlpha: 1, x: K.CHAIRX - 80, y: K.TOP + 6, rotation: 0, scaleY: 1, transformOrigin: "50% 40%", duration: 0.26, ease: "back.out(1.4)", ...IR }, c.cape11);
  K.mood("mirza", "smile", c.cape11 + 0.2);

  // v12 "A Senad dođe u pola šest. Na svoje vrijeme." — Kenan cuts; the clock spins to 17:30; the door opens and Senad
  // strolls in with his cowboy hat, a few slow steps; on "svoje" he tips the hat; Mirza nods to him from the chair
  K.cutting(c.spin12 - 0.1, TOTAL);
  K.cam(S.S11b, c.slide11 + 0.5, c.wide12 - c.slide11 - 0.5, "sine.inOut");
  clockSpin(c.spin12, c.spin12e - c.spin12, HM(17, 0), HM(17, 30), "power1.inOut");
  doorOpen(c.door12);
  tl.set("#senad", { autoAlpha: 1 }, c.door12);
  eyes("senad", -8, 0, c.door12);
  tl.fromTo("#senad", { y: K.TOP - 36, scale: 0.9 }, { y: K.TOP, scale: 1, duration: 0.22, ease: "power2.out", ...IR }, c.in12);
  tl.set("#senad", { zIndex: 22 }, c.in12 + 0.05);
  K.mood("senad", "smile", c.in12);
  doorShut(c.walk12 + 0.3);
  K.walk("senad", DX, 1150, c.walk12, c.tip12 - c.walk12 - 0.1, "sine.inOut");
  tl.fromTo(hatS, { y: 0, rotation: 0 }, { y: -26, rotation: -8, svgOrigin: "80 40", duration: 0.18, yoyo: true, repeat: 1, repeatDelay: 0.2, ease: "power2.out", ...IR }, c.tip12);
  arm("senad", "R", -150, c.tip12 - 0.08, 0.16); arm("senad", "R", 0, c.tip12 + 0.5, 0.18);
  K.mood("senad", "happy", c.tip12);
  eyes("mirza", 8, 0, c.in12 + 0.1);
  head("mirza", 6, c.nod12, 0.12);
  tl.fromTo(q("mirza", "head"), { y: 0 }, { y: 8, duration: 0.1, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.nod12 + 0.1);
  K.mood("mirza", "happy", c.nod12);
  // the end: pull back to the street, the slow pull under the CTA
  K.cam(S.W12, c.wide12, 0.6, "power2.inOut");
  K.cam(S.W12b, c.wide12 + 0.6, TOTAL - c.wide12 - 0.6, "sine.inOut");

  /* ====================================== END BEATS ====================================== */

  K.captions();
  // the break has its own silence: no leftover caption over the western until v02 speaks
  tl.set("#caps", { autoAlpha: 0 }, c.brk + 0.04);
  tl.set("#caps", { autoAlpha: 1 }, c.capOn);
  tl.set("#caps", { autoAlpha: 0 }, c.aim);
  tl.set("#caps", { autoAlpha: 1 }, c.back);
  { const cw = document.querySelectorAll("#caps .cw"), last = cw[cw.length - 1]; tl.to(last, { autoAlpha: 0, duration: 0.1, ease: "power1.in" }, c.card - 0.1); }
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main");
})();
