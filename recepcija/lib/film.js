/* lib/film.js — "Recepcija": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   Hook "Nije X, nego Y": Kenan is not a barber, he is a receptionist with scissors (frame 0: a reception desk in front of
   his shop, headset, vest, phone at the ear, scissors, the desk bell) → re-hook: the half-fade client in the chair, glaring,
   the clock spins 20 minutes → the chores (calls, DMs, calling Mirza, moving Senad in the sveska) → he fires the receptionist
   (himself): headset, bell and vest into a box, the desk rolls down the street → the app does the desk's job: Mirza books
   himself on his sofa (v5: over his shoulder, ONE phone in his own hand, his room indoors), gets the reminder that evening and
   moves his booking himself (v4: no barber-side inserts, no half-fade return) → v5: at 18:30 he walks into the shop and sits
   in the chair → "Ti si opet frizer." (the wide, Kenan cutting Mirza, the slow pull back, his nod) → glass FRIZER CTA.
   Every time is a cue from config.js (c.<name>). Seek-safe: no random, no timers. Helpers copied from preko-puta. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const SVGNS = "http://www.w3.org/2000/svg";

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
  const eyes = (id, dx, dy, t, d) => tl.to(document.getElementById(id).querySelectorAll(".eyesO circle:nth-child(n+3)"), { x: dx, y: dy || 0, duration: d ?? 0.14, ease: "power2.out" }, t);
  const head = (id, rot, t, d) => tl.to(q(id, "head"), { rotation: rot, svgOrigin: "80 170", duration: d ?? 0.2, ease: "power2.out" }, t);
  const arm = (id, side, rot, t, d, ease) => tl.to(q(id, side === "L" ? "armL" : "armR"), { rotation: rot, svgOrigin: side === "L" ? "28 198" : "132 198", duration: d ?? 0.18, ease: ease || "power2.out" }, t);
  const hop = (id, t, h, base) => { const y0 = base ?? K.TOP; tl.fromTo(`#${id}`, { y: y0 }, { y: y0 - (h || 30), duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, ...IR }, t); };
  // a speech bubble over a head (world space, tail down; big world type so it reads at 720p)
  function say(id, x, bottom, text, t, tOut, size, cls) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 400}px;top:${bottom}px;width:800px;height:0;z-index:44"><div class="sb ${cls || ""}" style="left:50%;bottom:16px;transform:translateX(-50%);font-size:${size || 60}px;padding:12px 30px 16px;border-radius:34px">${text}</div></div>`);
    if (t <= 0) { gsap.set(`#${id}`, { autoAlpha: 1 }); }
    else {
      gsap.set(`#${id}`, { autoAlpha: 0 });
      tl.fromTo(`#${id}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, t);
    }
    if (tOut != null) tl.to(`#${id}`, { autoAlpha: 0, duration: 0.12 }, tOut);
  }
  function poof(i, x, y, t, s) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="poof${i}" data-layout-allow-overlap style="left:${x - 160}px;top:${y - 120}px;width:320px;height:240px;z-index:45">
      <svg width="320" height="240" viewBox="0 0 320 240"><g fill="#fff"><circle cx="160" cy="120" r="80"/><circle cx="80" cy="140" r="58"/><circle cx="240" cy="140" r="58"/><circle cx="120" cy="70" r="50"/><circle cx="210" cy="74" r="46"/></g></svg></div>`);
    gsap.set(`#poof${i}`, { autoAlpha: 0 });
    tl.fromTo(`#poof${i}`, { autoAlpha: 1, scale: 0.3 }, { scale: s || 1.2, duration: 0.3, ease: "power2.out", ...IR }, t);
    tl.to(`#poof${i}`, { autoAlpha: 0, scale: (s || 1.2) * 1.15, duration: 0.25, ease: "power1.in" }, t + 0.25);
  }
  // an extra SVG group inside a person (person coordinates, 160 × 440 box); where: "head" | "upper" | "beforePhone"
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
  // a world element
  function wo(id, x, y, w, h, z, html, extra) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" ${extra || ""} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z}">${html}</div>`);
    return $("#" + id);
  }
  const HM = (h, m) => h * 60 + m;
  function clockSet(T, t) { [["#hMin", T * 6], ["#hHour", T * 0.5]].forEach(([h, r]) => (t == null ? gsap.set(h, { rotation: r, svgOrigin: "0 0" }) : tl.set(h, { rotation: r, svgOrigin: "0 0" }, t))); }

  /* ---------- camera places (next to the kit's SH) ---------- */
  const S = {
    R1: { s: 1.22, wx: 500, wy: 960 },        // v01/v03: the reception desk, Kenan behind it, the bell, the key board
    R1b: { s: 1.5, wx: 490, wy: 930 },      // v01: push in on the headset + scissors
    C2: { s: 1.0, wx: 900, wy: 960 },        // v02: the half-fade client in the chair, the clock
    C2b: { s: 1.08, wx: 925, wy: 955 },      // its slow push-in end
    H4: { s: 1.0, wx: -890, wy: 960 },       // v04: Mirza on his sofa, Kenan on the phone
    H4b: { s: 1.06, wx: -890, wy: 975 },
    W4: { s: 1.0, wx: 640, wy: 1000 },       // v04: the sveska on the desk, Kenan, the client tapping his watch
    S5: { s: 0.62, wx: 720, wy: 880 },       // v05: the shop wide (the firing, the shove)
    D4: { s: 0.95, wx: 1030, wy: 975 },      // v04b: the chair + the door (he leaves)
    M6: { s: 1.3, wx: -720, wy: 1000 },      // v06–v08: Mirza sitting up on his sofa (left), his phone big in his hand (low right)
    K7: { s: 1.1, wx: 900, wy: 1080 },       // v07/v08: Kenan cutting at the chair, his phone on the counter in front (low right)
    D9: { s: 1.0, wx: 1060, wy: 985 },       // v09: the door + the chair (he comes back)
    C9: { s: 1.0, wx: 900, wy: 990 },        // v09/v10: Kenan + the client in the chair
    C9b: { s: 1.12, wx: 905, wy: 975 },
    // v5: v06 the room slides in from the left in lockstep with the world (the camera moves left by exactly one screen)
    SL6: { s: 0.62, wx: 720 - 1080 / 0.62, wy: 880 },
    // v5: v09n the shop at 18:30: the clock, the door, the chair, Kenan waiting (and the screen-wide offset it slides in from)
    S9: { s: 1.15, wx: 960, wy: 860 },
    S9pre: { s: 1.15, wx: 960 - 1080 / 1.15, wy: 860 },
    W11: { s: 0.45, wx: 1300, wy: 790 },     // v11: the wide street, the shop + the desk standing down the street
    W11b: { s: 0.39, wx: 1330, wy: 805 },    // v5: the slow pull back to the end (under the CTA)
  };
  // frame 0 is the reception, already busy (no measured build in this film): the kit's camera starts from SH.wide0
  Object.assign(SH.wide0, S.R1);
  gsap.set("#zoom", { scale: S.R1.s });
  gsap.set("#world", { x: -S.R1.wx, y: -S.R1.wy });
  K.marquee();
  gsap.set("#couch", { autoAlpha: 0 }); // the kit's waiting couch is not in this film
  // more asphalt under the world's ground (the end wide sees below it)
  $("#world").insertAdjacentHTML("beforeend", `<div class="wo" style="left:-3000px;top:2660px;width:7200px;height:1600px;z-index:4;background:#2F3437"></div>`);

  /* ---------- the world: the reception ---------- */
  const KX0 = 450;                 // Kenan behind the desk
  const DESK = { x: 240, y: 1040, w: 460, h: 188 };
  // the polished reception desk (front-facing, on casters so it can roll), a brass RECEPCIJA plate; the box rides on it later
  wo("desk", DESK.x, DESK.y - 100, DESK.w, DESK.h + 100, 20, `<svg width="${DESK.w}" height="${DESK.h + 100}" viewBox="0 -100 ${DESK.w} ${DESK.h + 100}" overflow="visible">
    <g id="box" opacity="0" transform="translate(-280 0)"><rect x="300" y="-92" width="124" height="92" fill="#C9935A"/><rect x="300" y="-92" width="124" height="14" fill="#B47E46"/><path d="M300 -92 L282 -118 L330 -118 L348 -92Z" fill="#D9A56B"/><path d="M424 -92 L442 -118 L394 -118 L376 -92Z" fill="#D9A56B"/><rect x="352" y="-70" width="20" height="56" fill="#E2C08F" opacity=".7"/></g>
    <rect x="-8" y="0" width="${DESK.w + 16}" height="20" rx="6" fill="#F3EEE4"/><rect x="-8" y="14" width="${DESK.w + 16}" height="8" fill="#DCD3C2"/>
    <rect x="6" y="22" width="${DESK.w - 12}" height="140" fill="#7B4A2A"/><rect x="6" y="22" width="${DESK.w - 12}" height="10" fill="#5E361D"/>
    ${[0, 1, 2].map((k) => `<rect x="${24 + k * 146}" y="44" width="124" height="98" rx="6" fill="none" stroke="#94603A" stroke-width="5"/>`).join("")}
    <rect x="168" y="70" width="124" height="38" rx="6" fill="#D9B45E"/><text x="230" y="97" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="20" letter-spacing="1" fill="#5E361D">RECEPCIJA</text>
    <rect x="6" y="160" width="${DESK.w - 12}" height="8" fill="#D9B45E"/>
    ${[40, DESK.w - 40].map((x) => `<g class="wheel" style="transform-origin:${x}px 172px"><circle cx="${x}" cy="172" r="16" fill="#2B2E35"/><circle cx="${x}" cy="172" r="6" fill="#9AA3A8"/><rect x="${x - 2}" y="158" width="4" height="28" fill="#4a4e57"/></g>`).join("")}
  </svg>`);
  // the desk bell (z 12: behind the slapping hand, on the desk top)
  wo("dbell", 530, DESK.y - 40, 50, 40, 12, `<svg width="50" height="40" viewBox="0 0 50 40"><g id="dbellTop" style="transform-origin:25px 34px"><rect x="22" y="0" width="6" height="8" rx="2" fill="#9AA3A8"/><path d="M5 32 Q5 8 25 8 Q45 8 45 32Z" fill="#D9B45E"/><path d="M12 22 Q16 13 24 12" stroke="#FFF3C4" stroke-width="4" fill="none" stroke-linecap="round"/></g><rect x="0" y="31" width="50" height="9" rx="3" fill="#2B2E35"/></svg>`);
  // the key board behind the desk (hotel keys on hooks, numbered tags)
  wo("keys", 405, 610, 190, 150, 10, `<svg width="190" height="150" viewBox="0 0 190 150"><rect x="4" y="6" width="190" height="150" rx="8" fill="rgba(0,0,0,.08)"/><rect width="186" height="146" rx="8" fill="#8B5A33"/><rect x="8" y="8" width="170" height="130" rx="5" fill="#A06A3E"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const x = 30 + (k % 4) * 42, y = 34 + Math.floor(k / 4) * 60; return `<circle cx="${x}" cy="${y}" r="4" fill="#D9B45E"/><path d="M${x} ${y} V${y + 14}" stroke="#D9B45E" stroke-width="3"/><rect x="${x - 10}" y="${y + 14}" width="20" height="26" rx="4" fill="${k === 5 ? "#A06A3E" : "#F3EEE4"}"/><text x="${x}" y="${y + 33}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="11" fill="#5E361D">${k === 5 ? "" : 10 + k}</text>`; }).join("")}</svg>`);
  $("#keys").setAttribute("data-layout-allow-overlap", "");
  $("#prices").setAttribute("data-layout-allow-overlap", ""); // world boards behind the caption band: the caption wins
  // the wall clock moves left of the mirror (it spins on line 2, seen with the chair)
  gsap.set("#clock", { x: 710 - 587, y: 700 - 640 });
  clockSet(HM(16, 40));
  // the sveska on the desk (v04): Mirza / Senad / Adnan, Senad's 17:30 struck, 18:00 written next to it
  const SV = Z.sveska;
  wo("sveska", 232, 862, 296, 190, 21, `<svg width="296" height="190" viewBox="0 0 296 190" style="position:absolute;left:0;top:0"><rect x="6" y="8" width="296" height="190" rx="8" fill="rgba(0,0,0,.18)"/><rect width="296" height="190" rx="8" fill="#FFFDF4"/>
    ${[0, 1, 2].map((k) => `<rect x="0" y="${56 + k * 50}" width="296" height="2.5" fill="#A9C6E8"/>`).join("")}<rect x="42" y="0" width="2.5" height="190" fill="#E58B8B"/>
    ${Array.from({ length: 7 }, (_, k) => `<rect x="${24 + k * 40}" y="-10" width="8" height="24" rx="4" fill="#8E979D"/>`).join("")}</svg>
    ${SV.map(([n, t], i) => `<div class="sv" style="left:54px;top:${12 + i * 50}px;font-size:40px;font-weight:700;color:#1d2a55;line-height:44px">${n}</div><div class="sv" id="svT${i}" style="left:${i === 1 ? 156 : 170}px;top:${12 + i * 50}px;font-size:40px;font-weight:700;color:#1d2a55;line-height:44px">${t}</div>`).join("")}
    <div id="svStrike" style="position:absolute;left:150px;top:80px;width:84px;height:5px;border-radius:3px;background:#C8333B;transform-origin:0 50%"></div>
    <div class="sv" id="svNew" style="left:232px;top:56px;font-size:38px;font-weight:700;color:#C8333B;line-height:44px;transform:rotate(-6deg)">${SV[1][2]}</div>`);
  gsap.set("#sveska", { autoAlpha: 0 });
  gsap.set("#svStrike", { scaleX: 0 });
  gsap.set("#svNew", { clipPath: "inset(0 100% 0 0)" });
  // the writing hand with a pencil (over the page, z 22; Kenan's arm reaches to it behind the page)
  wo("pen", 0, 0, 120, 120, 22, `<svg width="120" height="120" viewBox="0 0 120 120" overflow="visible"><path d="M28 70 L70 20" stroke="#F2B84B" stroke-width="10" stroke-linecap="round"/><path d="M28 70 L22 80" stroke="#2a2a2a" stroke-width="6" stroke-linecap="round"/><circle cx="44" cy="56" r="15" fill="#E4AE84"/><rect x="50" y="56" width="22" height="50" rx="11" fill="#E4AE84" transform="rotate(-30 50 56)"/></svg>`, "data-layout-allow-overlap");
  gsap.set("#pen", { autoAlpha: 0 });
  // v3: the shop door (back wall, right of the mirror): the half-fade client leaves through it (v04b) and comes back (v09).
  // Layers: the doorway (z 9) < him while inside it (z 10) < the glass leaf (z 11, hinged right) < the frame (z 12).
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
  gsap.set(["#pole", "#plant"], { autoAlpha: 0 });   // the door stands where the pole + plant were
  gsap.set("#counter", { x: -45 });

  /* ---------- Mirza's lived-in room: headphones + a controller on the sofa, a mug on the side table ---------- */
  wo("mzProps", -1430 + 240, 905, 600, 325, 12, `<svg width="600" height="325" viewBox="0 0 600 325"><g transform="translate(450 140)"><path d="M0 24 Q0 -10 34 -10 Q68 -10 68 24" stroke="#2B2E35" stroke-width="9" fill="none"/><rect x="-8" y="16" width="20" height="30" rx="8" fill="#2B2E35"/><rect x="56" y="16" width="20" height="30" rx="8" fill="#2B2E35"/></g>
    <g transform="translate(18 82)"><path d="M6 14 Q6 0 22 0 H52 Q68 0 68 14 L72 34 Q74 46 62 44 L52 34 H22 L12 44 Q0 46 2 34Z" fill="#2B2E35"/><circle cx="24" cy="16" r="5" fill="#4a4e57"/><circle cx="50" cy="12" r="3.5" fill="#E86870"/><circle cx="57" cy="20" r="3.5" fill="#74E3A8"/></g></svg>`);
  wo("mzMug", -1430 + 52, 1060, 40, 36, 10, `<svg width="40" height="36" viewBox="0 0 40 36"><rect x="4" y="4" width="26" height="30" rx="5" fill="#E86870"/><path d="M30 10 q8 0 8 8 q0 8 -8 8" stroke="#E86870" stroke-width="4" fill="none"/></svg>`);

  /* ---------- Kenan the receptionist: headset, vest + bow tie, phone at the ear, scissors up ---------- */
  const KS = World.SKIN.b, KSH = "#F4F4F0";
  addG("kenan", "headset", `<path d="M22 100 Q20 26 80 24 Q140 26 138 100" stroke="#2B2E35" stroke-width="9" fill="none"/><rect x="128" y="92" width="22" height="40" rx="9" fill="#2B2E35"/><rect x="10" y="92" width="22" height="40" rx="9" fill="#2B2E35"/>
    <path d="M140 126 Q132 152 104 150" stroke="#2B2E35" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="100" cy="150" r="7" fill="#2B2E35"/>`, "head");
  addG("kenan", "vest", `<path d="M30 216 Q30 190 58 187 L80 236 L102 187 Q130 190 130 216 L128 306 L32 306Z" fill="#7A2335"/><path d="M112 189 Q130 193 130 216 L128 306 L110 306Z" fill="rgba(0,0,0,.14)"/>
    <path d="M80 236 V300" stroke="rgba(0,0,0,.22)" stroke-width="3"/>${[252, 272, 292].map((y) => `<circle cx="80" cy="${y}" r="3.5" fill="#D9B45E"/>`).join("")}
    <rect x="40" y="226" width="30" height="12" rx="3" fill="#D9B45E"/><path d="M68 190 L80 197 L68 204Z M92 190 L80 197 L92 204Z" fill="#141414"/><circle cx="80" cy="197" r="4" fill="#141414"/>`, "beforePhone");
  addG("kenan", "pocket", `<rect x="88" y="254" width="18" height="30" rx="4" fill="#141414"/><rect x="90" y="257" width="14" height="22" rx="3" fill="#2a2a2a"/><rect x="84" y="270" width="26" height="18" rx="3" fill="#1A5A3C"/>`, "beforePhone", 0);
  // the left hand holds the phone at the ear (over the headset cup)
  addG("kenan", "earL", `<path d="M28 206 L-4 262" stroke="${KSH}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M-4 262 L12 134" stroke="${KS}" stroke-width="22" stroke-linecap="round" fill="none"/>
    <g transform="rotate(-10 14 112)"><rect x="0" y="72" width="30" height="62" rx="7" fill="#1d1d1f"/><rect x="3" y="76" width="24" height="54" rx="5" fill="#2e2e33"/></g><circle cx="13" cy="128" r="13" fill="${KS}"/>`, "upper");
  // the right hand up with the scissors (thumb + ring finger in the loops, blades up); it slaps the bell on frame 0
  const scis = addG("kenan", "scisR", `<path d="M132 206 L170 252" stroke="${KSH}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M170 252 L178 176" stroke="${KS}" stroke-width="22" stroke-linecap="round" fill="none"/>
    <path d="M172 158 L162 96" stroke="#C9CED3" stroke-width="7" stroke-linecap="round"/><path d="M184 158 L194 96" stroke="#AEB5BA" stroke-width="7" stroke-linecap="round"/><circle cx="178" cy="150" r="4" fill="#6b7277"/>
    <circle cx="170" cy="170" r="9" fill="none" stroke="#2B2E35" stroke-width="5"/><circle cx="188" cy="172" r="9" fill="none" stroke="#2B2E35" stroke-width="5"/><circle cx="178" cy="174" r="12" fill="${KS}"/>`, "upper");
  gsap.set(q("kenan", "armL"), { opacity: 0 });
  gsap.set(q("kenan", "armR"), { opacity: 0 });
  K.mood("kenan", "smile", 0);

  /* ---------- the half-fade client in the chair: long right side, cape, arms crossed, a watch across the wrist ---------- */
  // the grown-out right half: a tall messy quiff on top + the side down to the ear (a man's overgrown cut, not a bob)
  addG("hf", "hLong", `<path d="M80 62 Q78 30 92 12 Q100 26 106 8 Q114 24 126 10 Q130 30 142 26 Q138 46 146 58 Q144 80 140 110 Q134 86 120 76 Q100 68 80 70Z" fill="#2a1d15"/><path d="M80 62 L80 72" stroke="#2a1d15" stroke-width="2"/>`, "head");
  K.sit("hf", 0, 0.01, "chair");
  gsap.set("#capeH", { autoAlpha: 1, y: K.TOP + 6 });
  const HFS = "#E4AE84", HFT = "#3FB0B0";
  wo("xarms", K.CHAIRX - 80, K.TOP + 6, 160, 440, 17, `<svg width="160" height="440" viewBox="0 0 160 440" overflow="visible">
    <rect x="18" y="232" width="34" height="34" rx="12" fill="${HFT}"/><rect x="108" y="246" width="34" height="34" rx="12" fill="${HFT}"/>
    <rect x="38" y="236" width="88" height="26" rx="13" fill="${HFS}"/><rect x="34" y="252" width="90" height="26" rx="13" fill="#D99D72"/>
    <rect x="102" y="248" width="10" height="34" rx="3" fill="#2B2E35"/><rect x="97" y="254" width="20" height="20" rx="5" fill="#2B2E35"/><rect x="100" y="257" width="14" height="14" rx="3" fill="#F2EFE6"/>
    <g id="xTap"><circle cx="126" cy="249" r="13" fill="${HFS}"/></g><circle cx="34" cy="265" r="13" fill="#D99D72"/></svg>`);
  K.mood("hf", "angry", 0);
  eyes("hf", -7, 0, 0, 0.01);
  function tapWatch(t, n) { tl.fromTo("#xTap", { x: 0, y: 0 }, { x: -12, y: 10, duration: 0.09, ease: "power2.in", yoyo: true, repeat: n * 2 - 1, ...IR }, t); }

  /* ---------- the street: the desk ends lying down the street (set when it has rolled out of frame) ---------- */
  const ROLL = 1900;

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Ti nisi frizer. Ti si recepcioner sa makazama." — frame 0: Kenan behind the desk, the phone at his ear, the
  // "Brko Barber, izvolite!" bubble, his scissors hand down on the bell (ding); it springs back up; push in on "recepcioner"
  say("bub1", KX0 + 40, 790, Z.bubble1, 0, c.bubOut1, 56);
  gsap.set(scis, { rotation: 62, svgOrigin: "132 206" });
  tl.fromTo(scis, { rotation: 62 }, { rotation: 0, svgOrigin: "132 206", duration: 0.32, ease: "back.out(1.8)", ...IR }, c.bell1 + 0.06);
  gsap.set("#dbellTop", { scaleY: 0.86 });
  tl.fromTo("#dbellTop", { scaleY: 0.86 }, { scaleY: 1, duration: 0.25, ease: "back.out(3)", ...IR }, c.bell1 + 0.06);
  tl.fromTo("#dbell", { rotation: -4 }, { rotation: 4, duration: 0.05, yoyo: true, repeat: 5, ease: "sine.inOut", transformOrigin: "50% 100%", ...IR }, c.bell1);
  tl.set("#dbell", { rotation: 0 }, c.bell1 + 0.32);
  // talking into the phone while he works: the head nods a little, eyes on the camera
  tl.fromTo(q("kenan", "head"), { rotation: -3 }, { rotation: 3, svgOrigin: "80 170", duration: 0.28, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, 0.2);
  K.mood("kenan", "laugh", 0.25);
  K.mood("kenan", "smile", c.push1);
  K.cam(S.R1b, c.push1, 14 / 30, K.pushEase);
  // the scissors snip in the air while he is pushed in on
  tl.fromTo(scis, { rotation: 0 }, { rotation: -6, svgOrigin: "132 206", duration: 0.12, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, c.push1 + 0.3);

  // v02 "A iza tebe čovjek sa pola fadea čeka dvadeset minuta." — RE-HOOK: whip to the chair: the half fade, cape, arms
  // crossed, glaring at the desk; the clock spins 20 minutes; he boils over on "dvadeset minuta"
  K.whip(S.C2, c.whip2);
  K.cam(S.C2b, c.whip2 + 0.34, c.whip3 - c.whip2 - 0.34, "sine.inOut");
  head("hf", -4, c.glare2, 0.2);
  tapWatch(c.glare2 + 0.3, 2);
  {
    const a = c.spin2, b = c.spin2e;
    tl.fromTo("#hMin", { rotation: HM(16, 40) * 6 }, { rotation: HM(17, 0) * 6, svgOrigin: "0 0", duration: b - a, ease: "power1.inOut", ...IR }, a);
    tl.fromTo("#hHour", { rotation: HM(16, 40) * 0.5 }, { rotation: HM(17, 0) * 0.5, svgOrigin: "0 0", duration: b - a, ease: "power1.inOut", ...IR }, a);
    tl.fromTo("#hSec", { rotation: 0 }, { rotation: 360 * 6, svgOrigin: "0 0", duration: b - a, ease: "power1.inOut", ...IR }, a);
  }
  // he boils over (the kit's K.boil without its stress hops: he is seated under the cape)
  {
    const t0 = c.spin2 + 0.1, t1 = c.whip3 + 0.1, cyc = 0.5;
    K.mood("hf", "angry", t0);
    tl.fromTo(q("hf", "flush"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out", ...IR }, t0);
    [0, 1, 2].forEach((k) => {
      const pf = q("hf", "p" + k), s0 = t0 + 0.12 + k * 0.17, reps = Math.max(1, Math.floor((t1 - s0) / cyc)), dx = k === 0 ? -14 : k === 1 ? 14 : 0;
      tl.fromTo(pf, { opacity: 0, scale: 0.35, x: 0, y: 0 }, { keyframes: [{ opacity: 0.95, scale: 0.8, x: dx * 0.5, y: -26, duration: cyc * 0.35, ease: "power1.out" }, { opacity: 0, scale: 1.25, x: dx, y: -70, duration: cyc * 0.65, ease: "sine.in" }], repeat: reps - 1, ...IR }, s0);
      tl.set(pf, { opacity: 0 }, s0 + reps * cyc);
    });
  }
  tl.set(q("hf", "flush"), { opacity: 0 }, c.whip3 + 0.17);
  K.mood("hf", "angry", c.whip3 + 0.17);

  // v03 "Javljaš se na telefon, odgovaraš na poruke," — whip back to the desk: the phone at his ear buzzes (ring), he nods into
  // it; on "odgovaraš" both hands on the phone at his chest (scissors down), two DM cards pop over him
  K.whip(S.R1, c.whip3);
  const earL = q("kenan", "earL");
  tl.fromTo(earL, { x: 0 }, { x: 4, duration: 0.04, yoyo: true, repeat: 9, ease: "sine.inOut", ...IR }, c.ring3);
  tl.set(earL, { x: 0 }, c.ring3 + 0.42);
  K.mood("kenan", "confused", c.ring3);
  K.mood("kenan", "laugh", c.ear3);
  tl.fromTo(q("kenan", "head"), { rotation: 0 }, { rotation: 4, svgOrigin: "80 170", duration: 0.16, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.ear3);
  // both hands on the phone
  tl.set([earL, scis], { opacity: 0 }, c.dm3 - 0.08);
  K.phonePose("kenan", c.dm3 - 0.08, true);
  K.mood("kenan", "bored", c.dm3);
  eyes("kenan", 0, 6, c.dm3 - 0.05);
  head("kenan", 5, c.dm3 - 0.05);
  Z.dms.forEach((m, i) => {
    const x = i ? 540 : 70, y = i ? 700 : 690;
    wo(`dm${i}`, x, y, 330, 90, 44, `<div class="dm" style="left:0;top:0"><span class="av" style="background:${m.c}">${m.who[0]}</span><div><div class="nm">${m.who}</div><div class="tx">${m.text}</div></div></div>`, "data-layout-allow-overlap");
    gsap.set(`#dm${i}`, { autoAlpha: 0 });
    const t = i ? c.dm3b : c.dm3;
    tl.fromTo(`#dm${i}`, { autoAlpha: 0, scale: 0.3, y: 40 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2)", transformOrigin: i ? "0% 100%" : "100% 100%", ...IR }, t);
    tl.to(`#dm${i}`, { autoAlpha: 0, duration: 0.1 }, c.whip4 + 0.17);
  });
  tl.fromTo(q("kenan", "pglow"), { opacity: 1 }, { opacity: 0.55, duration: 0.07, yoyo: true, repeat: 9, ...IR }, c.dm3 + 0.1);

  // v04 "zoveš Mirzu da ne zaboravi, pomjeraš Senada na šest." — whip to Mirza on his sofa: his phone at his ear, Kenan's
  // reminder in a dark bubble from it, Mirza rolls his eyes; whip back: the sveska on the desk, 17:30 struck, 18:00 written;
  // the half-fade client taps his watch
  K.sit("mirzaH", 0, 0.01);
  K.mood("mirzaH", "smile", 0);
  K.whip(S.H4, c.whip4);
  K.cam(S.H4b, c.whip4 + 0.34, c.whip4b - c.whip4 - 0.34, "sine.inOut");
  const mEar = addG("mirzaH", "earL", `<path d="M28 206 L-4 262" stroke="#F08A3C" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M-4 262 L12 134" stroke="#C98B62" stroke-width="22" stroke-linecap="round" fill="none"/>
    <g transform="rotate(-10 14 112)"><rect x="0" y="72" width="30" height="62" rx="7" fill="#1d1d1f"/><rect x="3" y="76" width="24" height="54" rx="5" fill="#2e2e33"/></g><circle cx="13" cy="128" r="13" fill="#C98B62"/>`, "upper", 0);
  tl.set(mEar, { opacity: 1 }, c.whip4 + 0.17);
  tl.set(q("mirzaH", "armL"), { opacity: 0 }, c.whip4 + 0.17);
  say("mbub", -890 - 170, 800, Z.mirzaCall, c.mBub4, c.whip4b + 0.17, 50, "call");
  K.mood("mirzaH", "bored", c.mBub4 + 0.15);
  eyes("mirzaH", 2, -7, c.mBub4 + 0.2);
  head("mirzaH", -5, c.mBub4 + 0.2, 0.3);
  // back to the desk: Kenan has put the phone down (arms down), the sveska stands on the desk, he writes with his left hand
  K.whip(S.W4, c.whip4b);
  const W4 = c.whip4b + 0.17;
  K.phonePose("kenan", W4, false);
  K.posX("kenan", 610, W4);
  tl.set(q("kenan", "armL"), { opacity: 1 }, W4);
  tl.set(q("kenan", "armR"), { opacity: 1 }, W4);
  tl.set("#sveska", { autoAlpha: 1 }, W4);
  K.mood("kenan", "bored", W4);
  eyes("kenan", -8, 5, W4);
  head("kenan", -6, W4, 0.2);
  arm("kenan", "L", 62, W4, 0.25);
  // the pen hand moves along the struck time, then writes 18:00
  tl.set("#pen", { autoAlpha: 1, x: 370, y: 870 }, W4);
  tl.to("#pen", { x: 382, y: 846, duration: 0.25, ease: "power2.out" }, W4);
  tl.fromTo("#pen", { x: 382 }, { x: 466, duration: 0.22, ease: "power1.inOut", ...IR }, c.strike4);
  tl.fromTo("#svStrike", { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: "power1.inOut", ...IR }, c.strike4);
  tl.fromTo("#pen", { x: 466, y: 846 }, { x: 540, y: 824, duration: 0.42, ease: "none", ...IR }, c.write4);
  tl.fromTo("#pen", { rotation: 0 }, { rotation: 8, duration: 0.07, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, c.write4);
  tl.fromTo("#svNew", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.42, ease: "none", ...IR }, c.write4);
  K.mood("hf", "angry", W4);
  tapWatch(c.watch4, 3);
  head("hf", -6, c.watch4, 0.2);

  // v04b (v3) "Pa ti se klijent iznervirao i otišao." — the chair + the door: he gets up, pulls the cape off, walks to the
  // door, opens it, steps through; it shuts behind him
  K.whip(S.D4, c.whipX);
  tl.set("#pen", { autoAlpha: 0 }, c.whipX + 0.17);
  K.mood("kenan", "confused", c.whipX + 0.17);
  eyes("kenan", 8, 0, c.whipX + 0.17);
  arm("kenan", "L", 0, c.whipX + 0.17, 0.15);
  K.mood("hf", "angry", c.whipX + 0.17);
  tl.set("#xarms", { autoAlpha: 0 }, c.upX);
  K.stand("hf", c.upX, 0.2, "chair");
  tl.set("#hf", { zIndex: 22 }, c.upX + 0.05);
  tl.fromTo("#capeH", { x: K.CHAIRX - 80, y: K.TOP + 6, rotation: 0, autoAlpha: 1 }, { x: K.CHAIRX - 80 - 60, y: K.TOP - 150, rotation: -35, autoAlpha: 0, duration: 0.32, ease: "power2.out", ...IR }, c.capeX);
  arm("hf", "R", -120, c.capeX - 0.04, 0.12); arm("hf", "R", 0, c.capeX + 0.18, 0.15);
  eyes("hf", 8, 0, c.walkX);
  K.walk("hf", K.CHAIRX, DR.x + DR.w / 2, c.walkX, c.inX - c.walkX, "power1.inOut");
  doorOpen(c.doorX);
  tl.set("#hf", { zIndex: 10 }, c.inX);
  tl.fromTo("#hf", { y: K.TOP, scale: 1 }, { y: K.TOP - 36, scale: 0.9, transformOrigin: "50% 100%", duration: 0.2, ease: "power2.out", ...IR }, c.inX);
  doorShut(c.shutX);
  K.show("hf", c.shutX + 0.17, false);
  tl.set("#hf", { y: K.TOP, scale: 1 }, c.shutX + 0.18);

  // v05 "Pa si otpustio recepcionera." — the pull to the shop wide; a box lands on the desk; on "otpustio" the headset, the
  // vest and the bell fly into it; on "recepcionera" he shoves the desk out of the shop, it rolls down the street (follow)
  K.cam(S.S5, c.wide5, 0.42, "power2.inOut");
  tl.set(["#pen"], { autoAlpha: 0 }, c.wide5);
  arm("kenan", "L", 0, c.wide5, 0.2);
  head("kenan", 0, c.wide5, 0.2);
  eyes("kenan", 0, 0, c.wide5);
  tl.to("#sveska", { autoAlpha: 0, duration: 0.15 }, c.wide5 + 0.05);
  tl.set("#box", { opacity: 1 }, c.box5);
  tl.fromTo("#box", { y: -260 }, { y: 0, duration: 0.24, ease: "bounce.out", ...IR }, c.box5);
  K.mood("kenan", "laugh", c.fire5 - 0.1);
  // into the box (box centre ≈ world 600, 990; Kenan's box-left at 610 − 80 = 530 → person coords (70, 194))
  const hs = q("kenan", "headset"), vs = q("kenan", "vest");
  tl.fromTo(hs, { x: 0, y: 0, rotation: 0, scale: 1 }, { keyframes: [{ x: -140, y: -110, rotation: -40, duration: 0.16, ease: "power2.out" }, { x: -282, y: 150, rotation: -120, scale: 0.55, duration: 0.2, ease: "power2.in" }], svgOrigin: "80 60", ...IR }, c.fire5);
  tl.set(hs, { opacity: 0 }, c.fire5 + 0.36);
  tl.fromTo(vs, { x: 0, y: 0, rotation: 0, scale: 1 }, { keyframes: [{ x: -150, y: -160, rotation: -30, duration: 0.16, ease: "power2.out" }, { x: -290, y: -30, rotation: -80, scale: 0.4, duration: 0.2, ease: "power2.in" }], svgOrigin: "80 245", ...IR }, c.fire5 + 0.06);
  tl.set(vs, { opacity: 0 }, c.fire5 + 0.42);
  tl.set(q("kenan", "pocket"), { opacity: 1 }, c.fire5 + 0.42);
  tl.fromTo("#dbell", { x: 0, y: 0 }, { keyframes: [{ x: -110, y: -110, duration: 0.14, ease: "power2.out" }, { x: -230, y: -10, duration: 0.14, ease: "power2.in" }], ...IR }, c.fire5 + 0.1);
  tl.set("#dbell", { autoAlpha: 0 }, c.fire5 + 0.28);
  hop("kenan", c.fire5, 22);
  arm("kenan", "L", 40, c.fire5, 0.12); arm("kenan", "L", 0, c.fire5 + 0.25, 0.15);
  // the shove: Kenan hops forward into it, the desk lurches and rolls off to the right (the casters spin), out of the shop
  K.posX("kenan", 610, c.fire5 + 0.4);
  tl.fromTo("#kenan", { x: 610 - 80 }, { x: 640 - 80, duration: 0.12, ease: "power2.out", ...IR }, c.shove5);
  arm("kenan", "L", -70, c.shove5 - 0.05, 0.1); arm("kenan", "R", -60, c.shove5 - 0.05, 0.1);
  arm("kenan", "L", 0, c.shove5 + 0.35, 0.2); arm("kenan", "R", 0, c.shove5 + 0.35, 0.2);
  tl.fromTo("#desk", { x: 0 }, { x: ROLL, duration: 1.15, ease: "power1.in", ...IR }, c.roll5 - 0.05);
  tl.fromTo("#desk .wheel", { rotation: 0 }, { rotation: 900, duration: 1.15, ease: "power1.in", ...IR }, c.roll5 - 0.05);
  tl.fromTo("#desk", { rotation: 0 }, { rotation: -2, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: "50% 100%", ...IR }, c.roll5 - 0.05);
  // v3: the camera holds the shop while the desk rolls out of frame (no follow right, then back left)
  K.mood("hf", "confused", c.fire5);
  eyes("hf", 8, 0, c.roll5);

  /* ---------- the phone: ONE iPhone, Mirza's, in his own left hand. v5 (owner: "fix the two phones"): v06–v08 are one
     over-the-shoulder shot from Mirza on his sofa (#ots, screen space). v6: the ne-dodje-b rig (his knees at the bottom, the
     phone held in his right hand with the copied ne-dodje-b hand, orange sleeve), no head/shoulder foreground; the room
     beyond (the TV with his game, the window, the floor lamp). No small chest phone anywhere. ---------- */
  // v6 (owner: the giant hair blob + tube forearm): the approved ne-dodje-b over-the-shoulder rig, copied as is: the room in
  // front of him, his knees at the bottom, the phone HELD in his right hand (ne-dodje-b hand(), poziv v11 geometry, mirror).
  // Framings as in ne-dodje-b (phone centre = (540 + x, 960 + y)): LOCK = ne-dodje-b MP0 (the phone low, the room above it);
  // APP = its app push, at the lock's scale and a little lower so the one-word captions (y 447–587) stay above the screen
  const APP = { x: -20, y: 190, scale: 1.3, rotation: 2 }, LOCK = { x: -40, y: 480, scale: 1.3, rotation: 3 };
  const PM = APP;
  const SKM = World.SKIN.c, SKMd = "#A86E4A", ORG = "#F08A3C", ORGd = "#C96E2C";
  {
    // the room over his shoulder: the opposite wall of the same room (same sage wall, wainscot, wood floor, rug)
    let boards = "";
    for (let y = 1236; y < 1920; y += 64) boards += `<rect x="0" y="${y}" width="1080" height="4" fill="#B48558"/>`;
    for (let k = 0, y = 1180; y < 1920; k++, y += 64) for (let x = (k % 2) * 170; x < 1080; x += 340) boards += `<rect x="${x}" y="${y + 4}" width="4" height="60" fill="#B48558" opacity=".7"/>`;
    let stripes = "";
    for (let k = 0; k < 6; k++) stripes += `<rect x="${k * 34}" y="0" width="17" height="120" fill="#4DB259"/>`;
    const pl = [["#E04848", 50, 40], ["#E04848", 70, 84], ["#4A8BD6", 140, 34], ["#4A8BD6", 160, 76]].map(([c, x, y], i) => `<g id="otsP${i}"><circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y - 2}" r="2.5" fill="#fff" opacity=".7"/></g>`).join("");
    const host = document.createElement("div");
    host.id = "ots";
    host.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:45;overflow:hidden;visibility:hidden";
    host.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <defs><radialGradient id="otsGl" cx="150" cy="600" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFE08A" stop-opacity=".8"/><stop offset=".45" stop-color="#FFD27A" stop-opacity=".3"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
        <linearGradient id="otsSkyD" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#151d4a"/><stop offset="1" stop-color="#3a2a5e"/></linearGradient></defs>
      <rect width="1080" height="1180" fill="#D6E4DA"/>${Array.from({ length: 14 }, (_, k) => `<rect x="${30 + k * 78}" y="0" width="26" height="880" fill="#CFDED3"/>`).join("")}
      <rect y="880" width="1080" height="300" fill="#C3D6C9"/><rect y="874" width="1080" height="12" fill="#AFC7B7"/>
      <rect y="1146" width="1080" height="34" fill="#F4F1EA"/><rect y="1174" width="1080" height="6" fill="#DCD6CA"/>
      <rect y="1180" width="1080" height="740" fill="#C99A6B"/>${boards}<rect y="1180" width="1080" height="14" fill="#A97B4F" opacity=".6"/>
      <ellipse cx="560" cy="1430" rx="540" ry="130" fill="#E58A4E"/><ellipse cx="560" cy="1430" rx="500" ry="110" fill="none" stroke="#F3B37A" stroke-width="5" stroke-dasharray="14 10"/>
      <!-- the window (day pane; the dusk pane fades in on v07) -->
      <g transform="translate(320 96)"><rect x="30" y="20" width="250" height="270" fill="#fff"/>
        <g><rect x="42" y="32" width="226" height="246" fill="#6FBBEA"/><rect x="42" y="190" width="226" height="88" fill="#5CC16A"/><rect x="160" y="130" width="80" height="148" fill="#C4DAE5"/>${[0, 1, 2, 3].map((k) => `<rect x="${172 + (k % 2) * 34}" y="${146 + Math.floor(k / 2) * 40}" width="20" height="24" fill="#EEF5F8"/>`).join("")}<path d="M70 100 Q74 80 94 84 Q104 66 124 78 Q142 74 144 94 Q150 108 130 108 L78 108 Q64 108 70 100Z" fill="#fff"/></g>
        <g id="otsWinD" opacity="0"><rect x="42" y="32" width="226" height="246" fill="url(#otsSkyD)"/><rect x="42" y="210" width="226" height="68" fill="#1d2a3a"/><rect x="160" y="130" width="80" height="148" fill="#2a3350"/>${[0, 1, 2, 3].map((k) => `<rect x="${172 + (k % 2) * 34}" y="${146 + Math.floor(k / 2) * 40}" width="20" height="24" fill="${k === 2 ? "#3a4566" : "#FFD66B"}"/>`).join("")}<circle cx="90" cy="84" r="20" fill="#F6F1D5"/><circle cx="100" cy="78" r="18" fill="url(#otsSkyD)"/>${[[130, 60], [70, 140], [240, 56], [200, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join("")}</g>
        <rect x="150" y="32" width="10" height="246" fill="#fff"/><rect x="42" y="150" width="226" height="10" fill="#fff"/>
        <rect x="0" y="6" width="310" height="12" rx="6" fill="#6B4527"/><path d="M6 14 Q40 130 20 290 L0 290 L0 14Z" fill="#E06A4E"/><path d="M304 14 Q270 130 290 290 L310 290 L310 14Z" fill="#E06A4E"/></g>
      <!-- a framed picture, the floor lamp (left) -->
      <rect x="96" y="214" width="150" height="120" fill="#D9B45E"/><rect x="106" y="224" width="130" height="100" fill="#BFE3F2"/><circle cx="206" cy="250" r="13" fill="#F2B84B"/><path d="M106 324 L156 268 L190 306 L206 290 L236 324Z" fill="#4CAF62"/>
      <rect x="146" y="660" width="9" height="520" fill="#9AA3A8"/><ellipse cx="150" cy="1186" rx="48" ry="12" fill="#8E979D"/>
      <path id="otsShade" d="M96 540 L204 540 L230 664 L70 664Z" fill="#F6E3A6"/>
      <!-- the low cabinet: console, his headphones; the TV on its stand -->
      <rect x="630" y="930" width="450" height="250" rx="10" fill="#8B5A33"/><rect x="630" y="930" width="450" height="16" rx="6" fill="#A06A3E"/><rect x="650" y="970" width="410" height="170" rx="8" fill="#6E4527"/>
      <rect x="690" y="1020" width="150" height="34" rx="9" fill="#EDEFF2"/><rect x="690" y="1042" width="150" height="12" rx="6" fill="#D3D8DD"/><circle cx="822" cy="1034" r="4" fill="#74E3A8"/>
      <g transform="translate(940 870)"><path d="M0 40 Q0 -6 46 -6 Q92 -6 92 40" stroke="#2B2E35" stroke-width="12" fill="none"/><rect x="-12" y="28" width="28" height="40" rx="11" fill="#2B2E35"/><rect x="76" y="28" width="28" height="40" rx="11" fill="#2B2E35"/></g>
      <rect x="826" y="868" width="40" height="64" fill="#2B2E35"/><rect x="780" y="922" width="132" height="12" rx="6" fill="#2B2E35"/>
      <rect x="640" y="620" width="420" height="254" rx="14" fill="#1b1d22"/>
      <!-- v6: his knees at the bottom (ne-dodje-b #mpov), his navy trousers -->
      <path d="M80 1930 C70 1820 120 1740 260 1730 C400 1722 480 1780 500 1930 Z" fill="#1F2B48"/><path d="M110 1780 C170 1750 260 1744 330 1760" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <path d="M560 1930 C580 1790 660 1736 800 1742 C930 1750 990 1830 990 1930 Z" fill="#1F2B48"/><path d="M600 1800 C660 1766 760 1756 840 1770" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <rect id="otsDim" width="1080" height="1920" fill="#141c4a" opacity="0"/>
      <rect id="otsGlow" width="1080" height="1920" fill="url(#otsGl)" opacity="0"/>
      <path id="otsShadeOn" d="M96 540 L204 540 L230 664 L70 664Z" fill="#FFF4C4" opacity="0"/>
      <svg x="654" y="634" width="392" height="226" viewBox="0 0 208 120" preserveAspectRatio="none"><rect width="208" height="120" fill="#3FA34D"/>${stripes}
        <rect x="6" y="6" width="196" height="108" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><path d="M104 6 V114" stroke="#fff" stroke-width="2.5" opacity=".85"/><circle cx="104" cy="60" r="16" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
        <rect x="6" y="38" width="20" height="44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><rect x="182" y="38" width="20" height="44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
        ${pl}<g id="otsBall"><circle cx="104" cy="60" r="5" fill="#fff"/><circle cx="104" cy="60" r="5" fill="none" stroke="#1b1d22" stroke-width="1"/></g>
        <rect x="156" y="8" width="44" height="14" rx="3" fill="#141414" opacity=".75"/><text x="178" y="19" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="10" fill="#fff">1 : 0</text></svg>
    </svg>`;
    $("#dusk").before(host);
  }
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "", battery: 64 });
  ph.home.style.display = "none";
  const B = Z.booking, MV = Z.move;
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  sbTime.innerHTML = `<span class="stk"><span id="sb0">${B.statusTime}</span><span id="sb1">${MV.status}</span></span>`;
  const bellI = `<svg width="20" height="20" viewBox="0 0 40 40" fill="none" stroke="#F2EFE6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 27 V18 Q11 10 20 10 Q29 10 29 18 V27 L31 29 H9Z"/><path d="M17 32 Q20 35 23 32"/></svg>`;
  const lock = (id, L, P, wp) => `<div class="scr" id="${id}"><div class="${wp}"></div><div class="ld">${L.date}</div><div class="lt">${L.time}</div>${ChairoNotif.html({ id: id + "n", title: P.title, body: P.body, time: P.time, top: 268 })}</div>`;
  ph.content.innerHTML = `${Screens.flow()}${Screens.done()}
    ${lock("lkM", Z.lockM, Z.pushM, "wpm")}
    <div class="ap" id="scMv"><div class="top"><span class="shop">${ChairoCTA.chairSvg(22, "#F2EFE6", 50)}Brko Barber</span><span class="bellb">${bellI}</span></div>
      <div class="hi">${MV.hi}</div>
      <div class="card">${Screens.portrait("kenan", 354, 330)}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,#0b0b0b 100%)"></div>
        <span class="pill" style="left:14px;background:rgba(0,0,0,.4)">${MV.day}</span>
        <div style="position:absolute;left:18px;right:18px;bottom:16px"><div class="tm" style="position:relative;display:inline-block;overflow:hidden"><span class="stk" id="mvT"><span>${MV.from}</span><span>${MV.to}</span></span><span class="stripe" id="stripeMv"></span></div>
          <div style="font-size:15px;opacity:.85;margin:4px 0 12px">${MV.line}</div><div class="acts"><span id="mvPom" style="display:inline-block">Pomjeri</span><span>Upute</span><span>Otkaži</span></div></div>
      </div></div>`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  // tap targets measured before anything is transformed (phone points)
  const C0 = ph.content.getBoundingClientRect();
  const PT = (sel) => { const r = $(sel).getBoundingClientRect(); return [r.left - C0.left + r.width / 2, r.top - C0.top + r.height / 2]; };
  const pBan = PT("#lkMn"), pPom = PT("#mvPom");
  /* v6: the hand (copied from ne-dodje-b lib/film.js hand(), poziv v11 geometry, rig units: phone screen x ±195, y ±422,
     outer rim ±206 / ±433), mirror = his RIGHT hand (thumb on the right edge, fingers round the left). Back layer under the
     phone, front layer over it; both live inside the phone's element, so they move with it. Only the colours are Mirza's. */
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
  const HM_ = hand("m", [SKM, SKMd], [ORG, ORGd], true);   // Mirza: right hand, his orange sleeve
  const mkH = (id, z, html) => { const e = document.createElementNS(SVGNS, "svg"); e.id = id; e.setAttribute("width", "1"); e.setAttribute("height", "1");
    e.style.cssText = `position:absolute;left:195px;top:422px;overflow:visible;z-index:${z};visibility:hidden`; e.innerHTML = html; return e; };
  ph.root.prepend(mkH("hbm", -1, HM_.back)); ph.root.append(mkH("hfm", 60, HM_.front));
  const handOn = (on, t) => tl.set(["#hbm", "#hfm"], { visibility: on ? "visible" : "hidden" }, t);
  gsap.set(ph.root, { x: PM.x - 1080, y: PM.y, scale: PM.scale, rotation: PM.rotation });
  const screens = ["#flow", "#done", "#lkM", "#scMv"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  // status bar: 14:10 on Mirza's booking, 20:01 when he moves it; none on the lock screens (iOS shows the big clock there)
  const showScreen = (sel, t, sb) => { screens.forEach((x) => tl.set(x, { autoAlpha: x === sel ? 1 : 0 }, t)); tl.set(sbTime, { opacity: sb == null ? 0 : 1 }, t); if (sb != null) { tl.set("#sb0", { opacity: sb === 0 ? 1 : 0 }, t); tl.set("#sb1", { opacity: sb === 1 ? 1 : 0 }, t); } };
  gsap.set("#sb1", { opacity: 0 });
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
  // v06 "Sad klijent sam bira slobodno vrijeme i zakaže." — THE TURN: one smooth move left from the shop into Mirza's room:
  // Mirza sitting up on his sofa, his phone comes up in his hand next to him: 1/3 Kenan → Nastavi → 2/3 the drum rolls to
  // Fade → Nastavi → 3/3 Petak, only the free times (17:00 first), the stripe → "Zakaži · 15 KM" → Zakazano
  // v5: ONE smooth move left: the world pans exactly one screen while the over-the-shoulder room (#ots)
  // and his phone in his hand slide in with it, in lockstep (same ease, same duration), so it reads as one camera move
  K.cam(S.SL6, c.whip6, 0.5, "power2.inOut");
  tl.set("#ots", { visibility: "visible" }, c.whip6);
  tl.fromTo("#ots", { x: -1080 }, { x: 0, duration: 0.5, ease: "power2.inOut", ...IR }, c.whip6);
  tl.fromTo(ph.root, { x: PM.x - 1080 }, { x: PM.x, duration: 0.5, ease: "power2.inOut", ...IR }, c.whip6);
  handOn(true, c.whip6);
  showScreen("#flow", c.whip6, 0);
  // v6: the room eases a little closer over the whole shot (ne-dodje-b: #mpov-svg 1 → 1.07), never a frozen frame
  tl.fromTo("#ots > svg", { scale: 1, transformOrigin: "540px 900px" }, { scale: 1.05, transformOrigin: "540px 900px", duration: c.slide9 - c.whip6, ease: "none", immediateRender: false }, c.whip6);
  // the game on his TV keeps playing (players drift, the ball runs between them)
  {
    const a = c.whip6, b = c.slide9 + 0.5, D = b - a;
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
  const t3 = mk("#tl2", [B.days[0].phrase[0] + B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }]);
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
    tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.5, ease: "power2.inOut", ...IR }, c.free6);
    tl.set("#stripeT", { opacity: 0 }, c.free6 + 0.52);
  }
  touchTap(c.tapZ6, 195, 785, "#cta");
  const tb = c.done6 - 0.02;
  tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
  tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
  [[".rise", 0.04], [".rise2", 0.09], [".rise3", 0.15], [".rise4", 0.2]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, tb + d));
  {
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, tb + 0.15);
  }
  // a gentle hand sway while he holds it (never a frozen phone)
  tl.fromTo(ph.root, { rotation: PM.rotation }, { rotation: PM.rotation + 0.8, duration: 0.8, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.phone6 + 0.45);

  // v07 "Dan prije mu stigne podsjetnik." — (v4: no shop insert) the same sofa, the same shot: time passes to the evening:
  // the dusk tint comes in while his phone dips and comes back up on the lock screen; "Sutra imaš termin" lands on it
  // v5: the evening reads inside: the window goes dusk, the room dims, the floor lamp clicks on (its warm glow)
  tl.fromTo("#otsWinD", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut", ...IR }, c.eve7);
  tl.fromTo("#otsDim", { opacity: 0 }, { opacity: 0.4, duration: 0.45, ease: "power1.inOut", ...IR }, c.eve7);
  tl.fromTo(["#otsGlow", "#otsShadeOn"], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power2.out", ...IR }, c.lamp7);
  tl.fromTo(ph.root, { x: APP.x, y: APP.y, rotation: APP.rotation }, { x: LOCK.x, y: LOCK.y + 260, rotation: LOCK.rotation, duration: 0.2, ease: "power2.in", ...IR }, c.eve7);
  showScreen("#lkM", c.eve7 + 0.2);
  tl.fromTo(ph.root, { y: LOCK.y + 260 }, { y: LOCK.y, duration: 0.25, ease: "power3.out", immediateRender: false }, c.eve7 + 0.2);
  tl.fromTo(ph.root, { y: LOCK.y, scale: LOCK.scale }, { y: LOCK.y - 14, scale: LOCK.scale + 0.02, duration: c.app8 - c.eve7 - 0.45, ease: "none", immediateRender: false }, c.eve7 + 0.45);
  ChairoNotif.arrive(tl, "#lkMn", c.ban7m, { shake: "#phoneHost", buzz: 0.1 });

  // v08 "A ako ne može, pomjeri termin iz aplikacije." — the same shot, the same evening: Mirza taps the reminder, his booking
  // opens (17:00) → Pomjeri → 18:30 (the stripe); he stays with it until the v11 move (v4: no "Termin pomjeren" shop insert)
  touchTap(c.tapN8, pBan[0], pBan[1], "#lkMn");
  showScreen("#scMv", c.app8, 1);
  // v6: his booking opens and the frame eases up to the app framing (ne-dodje-b appIn: 0.45 s, power2.inOut)
  tl.fromTo(ph.root, { x: LOCK.x, y: LOCK.y - 14, scale: LOCK.scale + 0.02, rotation: LOCK.rotation }, { x: APP.x, y: APP.y, scale: APP.scale, rotation: APP.rotation, duration: 0.45, ease: "power2.inOut", immediateRender: false }, c.app8);
  tl.fromTo("#scMv", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", ...IR }, c.app8);
  touchTap(c.tapP8, pPom[0], pPom[1], "#mvPom");
  {
    const sp = document.querySelectorAll("#mvT > span");
    tl.to(sp[0], { opacity: 0, y: 16, duration: 0.14, ease: "power2.in" }, c.new8);
    tl.fromTo(sp[1], { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", ...IR }, c.new8 + 0.1);
    tl.fromTo("#stripeMv", { opacity: 1, x: -100 }, { x: 260, duration: 0.5, ease: "power2.inOut", ...IR }, c.new8 + 0.18);
    tl.set("#stripeMv", { opacity: 0 }, c.new8 + 0.7);
  }
  // the hand sway again while he holds the moved booking (never a frozen phone); a small satisfied nod of his head
  tl.fromTo(ph.root, { rotation: PM.rotation }, { rotation: PM.rotation + 0.8, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.new8 + 0.3);

  // the shop, set while it is off screen: Kenan in his apron by the chair (the phone in his pocket), the chair empty; the
  // half-fade client is long gone (he walked out on v04b). v5: Mirza (from the room, hidden behind the over-the-shoulder shot)
  // stands inside the shop doorway, behind the closed door; the clock reads 18:15
  {
    const t0 = c.new8 + 0.2;
    K.show("kenan", t0, true);
    tl.set("#kenan", { zIndex: 19 }, t0);
    K.posX("kenan", 780, t0);
    tl.set(q("kenan", "pocket"), { opacity: 1 }, t0);
    tl.set(q("kenan", "armL"), { opacity: 1 }, t0);
    tl.set(q("kenan", "armR"), { opacity: 1 }, t0);
    arm("kenan", "L", 0, t0, 0.01);
    K.mood("kenan", "smile", t0);
    head("kenan", 0, t0, 0.01);
    eyes("kenan", 0, 0, t0, 0.01);
    clockSet(HM(18, 15), t0);
    tl.set(mEar, { opacity: 0 }, t0);
    tl.set(q("mirzaH", "armL"), { opacity: 1 }, t0);
    K.phonePose("mirzaH", t0, false);
    K.stand("mirzaH", t0, 0.01);
    K.mood("mirzaH", "smile", t0);
    head("mirzaH", 0, t0, 0.01);
    eyes("mirzaH", 0, 0, t0, 0.01);
    tl.set("#mirzaH", { autoAlpha: 0, zIndex: 10, x: DR.x + DR.w / 2 - 80, y: K.TOP - 36, scale: 0.9, transformOrigin: "50% 100%" }, t0);
  }
  // v5: Mirza's cape in the shop: the same drape, charcoal (Adnan's/the half-fade's were off-white)
  document.querySelectorAll("#capeM path").forEach((p, i) => p.setAttribute("fill", ["#2E3238", "#3A3F46", "#3A3F46", "#24272C"][i] || "#2E3238"));

  // v09n (v5) "I u pola sedam sjedne tačno na svoje vrijeme." — one smooth move right from his room to the shop: the room, his
  // head and his phone slide out left while the shop comes in from the right, in lockstep. The clock spins 18:15 → 18:30 on
  // "pola sedam"; the door opens, Mirza steps in through it, walks to the chair and sits ("sjedne"); Kenan swings the cape on
  K.cam(S.S9pre, c.slide9 - 0.02, 0.01);
  K.cam(S.S9, c.slide9, 0.5, "power2.inOut");
  tl.fromTo("#ots", { x: 0 }, { x: -1080, duration: 0.5, ease: "power2.inOut", immediateRender: false }, c.slide9);
  tl.fromTo(ph.root, { x: PM.x }, { x: PM.x - 1080, duration: 0.5, ease: "power2.inOut", immediateRender: false }, c.slide9);
  tl.set("#ots", { visibility: "hidden" }, c.slide9 + 0.52);
  tl.set(ph.root, { autoAlpha: 0 }, c.slide9 + 0.52);
  handOn(false, c.slide9 + 0.52);
  {
    const a = c.tick9, d = 0.45;
    tl.fromTo("#hMin", { rotation: HM(18, 15) * 6 }, { rotation: HM(18, 30) * 6, svgOrigin: "0 0", duration: d, ease: "power2.out", ...IR }, a);
    tl.fromTo("#hHour", { rotation: HM(18, 15) * 0.5 }, { rotation: HM(18, 30) * 0.5, svgOrigin: "0 0", duration: d, ease: "power2.out", ...IR }, a);
    tl.fromTo("#hSec", { rotation: 0 }, { rotation: 360 * 2, svgOrigin: "0 0", duration: d, ease: "power2.out", ...IR }, a);
  }
  // Kenan glances at the clock, then at the door as it opens
  eyes("kenan", -8, -6, c.tick9);
  eyes("kenan", 8, 0, c.door9);
  K.mood("kenan", "happy", c.door9 + 0.1);
  doorOpen(c.door9);
  tl.set("#mirzaH", { autoAlpha: 1 }, c.door9);
  eyes("mirzaH", -8, 0, c.door9);
  tl.fromTo("#mirzaH", { y: K.TOP - 36, scale: 0.9 }, { y: K.TOP, scale: 1, duration: 0.25, ease: "power2.out", ...IR }, c.out9);
  tl.set("#mirzaH", { zIndex: 22 }, c.out9 + 0.05);
  K.mood("mirzaH", "happy", c.out9);
  doorShut(c.walk9 + 0.3);
  // v6: one walk from the door to the chair at a natural pace (≈ 0.75 s, steps ≈ 0.16 s), then he sits (0.3 s)
  K.walk("mirzaH", DR.x + DR.w / 2, K.CHAIRX, c.walk9, c.sit9 - c.walk9, "power1.inOut");
  tl.set("#mirzaH", { zIndex: 16 }, c.sit9);
  K.sit("mirzaH", c.sit9, 0.3, "chair");
  eyes("mirzaH", 0, 0, c.sit9 + 0.3);
  // the cape: Kenan swings it up and over, it settles on Mirza's neck (one clean drape, charcoal)
  arm("kenan", "R", -125, c.cape9 - 0.12, 0.12); arm("kenan", "L", 40, c.cape9 - 0.12, 0.12);
  arm("kenan", "R", 0, c.cape9 + 0.2, 0.18); arm("kenan", "L", 0, c.cape9 + 0.2, 0.18);
  tl.fromTo("#capeM", { autoAlpha: 0, x: K.CHAIRX - 80 - 70, y: K.TOP - 90, rotation: -18, scaleY: 0.6 }, { autoAlpha: 1, x: K.CHAIRX - 80, y: K.TOP + 6, rotation: 0, scaleY: 1, transformOrigin: "50% 40%", duration: 0.26, ease: "back.out(1.4)", ...IR }, c.cape9);
  K.mood("mirzaH", "smile", c.cape9 + 0.2);

  // v11 "Ti si opet frizer." — the pull back from the chair to the wide street: Kenan cutting Mirza in his apron, the desk
  // standing down the street; the camera keeps pulling back slowly to the end. After the line Mirza checks the fresh cut
  // (a look left, a look right) and nods, a sparkle; Kenan keeps cutting; the glass CTA comes in over it
  K.cam(S.W11, c.wide11, 0.6, "power2.inOut");
  K.cam(S.W11b, c.wide11 + 0.6, TOTAL - c.wide11 - 0.6, "sine.inOut");
  K.cutting(c.wide11 - 0.05, TOTAL);
  K.mood("kenan", "happy", c.wide11);
  eyes("kenan", 8, 2, c.wide11);
  K.mood("mirzaH", "happy", c.wide11 + 0.2);
  head("mirzaH", -7, c.nod11, 0.16);
  head("mirzaH", 7, c.nod11 + 0.2, 0.2);
  head("mirzaH", 0, c.nod11 + 0.44, 0.12);
  tl.fromTo(q("mirzaH", "head"), { y: 0 }, { y: 8, duration: 0.1, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.nod11 + 0.56);
  wo("spark11", K.CHAIRX + 40, K.TOP - 30, 120, 120, 30, `<svg width="120" height="120" viewBox="-60 -60 120 120"><path d="M0 -52 Q8 -8 52 0 Q8 8 0 52 Q-8 8 -52 0 Q-8 -8 0 -52Z" fill="#FFF3B0"/><path d="M0 -26 Q4 -4 26 0 Q4 4 0 26 Q-4 4 -26 0 Q-4 -4 0 -26Z" fill="#fff"/></svg>`, "data-layout-allow-overlap");
  gsap.set("#spark11", { autoAlpha: 0 });
  tl.fromTo("#spark11", { autoAlpha: 1, scale: 0.2, rotation: 0 }, { scale: 1.1, rotation: 45, duration: 0.25, ease: "back.out(2)", ...IR }, c.nod11 + 0.56);
  tl.to("#spark11", { autoAlpha: 0, scale: 0.6, duration: 0.2, ease: "power1.in" }, c.nod11 + 0.86);

  /* ====================================== END BEATS ====================================== */

  K.captions();
  { const cw = document.querySelectorAll("#caps .cw"), last = cw[cw.length - 1]; tl.to(last, { autoAlpha: 0, duration: 0.1, ease: "power1.in" }, c.card - 0.1); }
  // the end: the glass quick CTA over the still-playing last scene (lib/cta.js quick + glass, noBrand)
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main");
})();
