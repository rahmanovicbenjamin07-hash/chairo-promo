/* lib/film.js — "Koliko je?": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*). THIS file is the story:
   HOOK      Kenan mid-cut (Senad caped, waiting), answering the same DM again; the counter 45 → 46 → 47.
   BREAK     the counter grows over the frame and lands as the scoreboard of a TV game show ("KOLIKO JE?"): studio lights,
             LED floor, contestant desk with Kenan still typing, the host with a mic: "47! Čestitamo!", buzzer, applause,
             confetti; a whip back to the shop and the story goes on.
   FIXES     the price in his bio (two DMs anyway) → a story with the price list (they reply "koliko je?") → the price list
             taped on the door → Adnan stands right in front of it and phones him: "Halo, brate, koliko je fade?" (re-hook).
   TURN      the door opens: Adnan books in Chairo (Kenan → Fade · 15 KM → the free times → Zakaži → Zakazano), and comes.
   PAYOFF    Edin knocks: "Koliko je?"; Kenan, cutting, just points at the phone in Edin's hand; the host pops in: "48?",
             Kenan shakes his head, wrong-answer buzzer. "Cijena je već u Chairu." → glass CTA.
   Every time is a cue from config.js (c.<name>), never a typed second. Seek-safe: no random, no timers.
   Helpers copied from preko-puta / recepcija (eyes/head/arm/hop, say bubbles, the door, phone, taps, drums). */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL, q, Z } = K;
  const $ = (s) => document.querySelector(s);
  tl.to({}, { duration: TOTAL }, 0);
  const SVGNS = "http://www.w3.org/2000/svg";
  const FR = 1 / 30;

  /* ---------- small helpers (preko-puta / recepcija) ---------- */
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // deterministic pseudo-random in [0, 1) from an integer (seek-safe: the same every frame)
  const hsh = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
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
  function say(id, x, bottom, text, t, tOut, size, cls) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 400}px;top:${bottom}px;width:800px;height:0;z-index:44"><div class="sb ${cls || ""}" style="left:50%;bottom:16px;transform:translateX(-50%);font-size:${size || 60}px;padding:12px 30px 16px;border-radius:34px">${text}</div></div>`);
    gsap.set(`#${id}`, { autoAlpha: 0 });
    tl.fromTo(`#${id}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, t);
    if (tOut != null) tl.to(`#${id}`, { autoAlpha: 0, duration: 0.12 }, tOut);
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
  function wo(id, x, y, w, h, z, html, extra) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" ${extra || ""} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z}">${html}</div>`);
    return $("#" + id);
  }
  const HM = (h, m) => h * 60 + m;
  function clockSet(T, t) { [["#hMin", T * 6], ["#hHour", T * 0.5]].forEach(([h, r]) => (t == null ? gsap.set(h, { rotation: r, svgOrigin: "0 0" }) : tl.set(h, { rotation: r, svgOrigin: "0 0" }, t))); }
  function clockSpin(T0, T1, t, d) { [["#hMin", 6], ["#hHour", 0.5]].forEach(([h, k]) => tl.fromTo(h, { rotation: T0 * k }, { rotation: T1 * k, svgOrigin: "0 0", duration: d, ease: "power2.inOut", ...IR }, t)); }
  // the phone at the ear (recepcija): the left arm up, the hand + a dark phone at the ear
  function earArm(id, sleeve, skin) {
    return addG(id, "earL", `<path d="M28 206 L-4 262" stroke="${sleeve}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M-4 262 L12 134" stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/>
      <g transform="rotate(-10 14 112)"><rect x="0" y="72" width="30" height="62" rx="7" fill="#1d1d1f"/><rect x="3" y="76" width="24" height="54" rx="5" fill="#2e2e33"/></g><circle cx="13" cy="128" r="13" fill="${skin}"/>`, "upper", 0);
  }
  const ear = (id, t, on) => { tl.set(q(id, "earL"), { opacity: on ? 1 : 0 }, t); tl.set(q(id, "armL"), { opacity: on ? 0 : 1 }, t); if (on) tl.fromTo(q(id, "earL"), { y: 60 }, { y: 0, duration: 0.16, ease: "back.out(1.8)", ...IR }, t); };

  /* ---------- camera places ---------- */
  const SX = 5600; // the game-show studio, far right of the street (world x)
  const S = {
    HK: { s: 1.35, wx: 661, wy: 1020 },     // hook + v03/v04: Kenan (right) answering, Senad caped in the chair; the phone left
    HKb: { s: 1.42, wx: 668, wy: 1012 },    // its slow push-in end
    ST: { s: 1.25, wx: SX, wy: 1050 },      // the studio: scoreboard top, host + Kenan at the desk, the LED floor
    STb: { s: 1.25, wx: SX + 60, wy: 1050 },// its slow push
    DS: { s: 1.35, wx: 1160, wy: 1000 },    // v05/v06: the door (sheet on the glass) + Kenan beside it
    DSb: { s: 1.45, wx: 1190, wy: 985 },    // v06: push in on the two phones
    DT: { s: 1.0, wx: 1250, wy: 1162 },     // v07/v08: Adnan in the open doorway over the booking phone
    DTb: { s: 1.05, wx: 1250, wy: 1150 },
    C: { s: 1.0, wx: 1060, wy: 990 },       // v08–v10: the chair + the door (Adnan sits, Edin knocks, the host pops in)
    Cb: { s: 1.06, wx: 1080, wy: 985 },
    W11: { s: 0.45, wx: 760, wy: 760 },     // v11: the street, the shop sign, under the CTA
    W11b: { s: 0.42, wx: 760, wy: 740 },
  };
  // frame 0 is already busy (no measured build): the camera starts on the hook shot
  Object.assign(SH.wide0, S.HK);
  K.cam(S.HK, 0, 0.001);
  gsap.set("#zoom", { scale: S.HK.s });
  gsap.set("#world", { x: -S.HK.wx, y: -S.HK.wy });
  K.marquee();
  gsap.set(["#couch", "#counter", "#pole", "#plant"], { autoAlpha: 0 }); // the door stands where the counter, pole + plant were
  $("#prices").setAttribute("data-layout-allow-overlap", "");
  clockSet(HM(16, 5));

  /* ======================================================================================================
     THE SETS
     ====================================================================================================== */

  /* ---------- the shop door (recepcija's, wider): the price sheet is taped on its glass (rides with the leaf) ---------- */
  const DR = { x: 1170, y: 760, w: 160, h: 436 };
  wo("doorway", DR.x, DR.y, DR.w, DR.h, 9, `<svg width="${DR.w}" height="${DR.h}" viewBox="0 0 ${DR.w} ${DR.h}"><rect width="${DR.w}" height="${DR.h}" fill="#CFE6EE"/><rect y="${DR.h - 120}" width="${DR.w}" height="120" fill="#B9C2C6"/><rect y="${DR.h - 60}" width="${DR.w}" height="60" fill="#3F4549"/><rect x="96" y="40" width="44" height="${DR.h - 160}" fill="#E8EEF0"/></svg>`, "data-layout-allow-overlap");
  wo("doorLeaf", DR.x, DR.y, DR.w, DR.h, 11, `<svg width="${DR.w}" height="${DR.h}" viewBox="0 0 ${DR.w} ${DR.h}" style="position:absolute;left:0;top:0"><path fill-rule="evenodd" d="M0 0 H${DR.w} V${DR.h} H0Z M12 12 V${DR.h - 58} H${DR.w - 12} V12Z" fill="#1E5A3C"/><rect x="12" y="12" width="${DR.w - 24}" height="${DR.h - 70}" fill="#BFE0E8" opacity=".38"/><path d="M24 40 L60 20 M24 90 L90 40" stroke="#fff" stroke-opacity=".55" stroke-width="8"/>
    <rect x="14" y="250" width="10" height="56" rx="5" fill="#D9B45E"/></svg>
    <div class="sheet" id="sheet" style="left:16px;top:230px;width:128px;height:150px;transform:rotate(-2deg)"><div class="tp" style="left:-10px;top:-6px;transform:rotate(-30deg)" id="tp0"></div><div class="tp" style="right:-10px;top:-6px;transform:rotate(30deg)" id="tp1"></div>
      <div class="h" style="font-size:22px;margin-top:14px">CIJENE</div><div style="font-size:20px;margin-top:8px">Fade</div><div class="p" style="font-size:40px">15 KM</div><div style="font-size:16px;color:#515151;margin-top:2px">Klasično 12</div></div>`, "data-layout-allow-overlap");
  wo("doorFrame", DR.x - 12, DR.y - 14, DR.w + 24, DR.h + 14, 12, `<svg width="${DR.w + 24}" height="${DR.h + 14}" viewBox="0 0 ${DR.w + 24} ${DR.h + 14}"><rect width="12" height="${DR.h + 14}" fill="#135E3E"/><rect x="${DR.w + 12}" width="12" height="${DR.h + 14}" fill="#135E3E"/><rect width="${DR.w + 24}" height="14" fill="#135E3E"/></svg>`, "data-layout-allow-overlap");
  gsap.set("#doorLeaf", { transformOrigin: "100% 50%" });
  gsap.set("#sheet", { autoAlpha: 0 });
  gsap.set(["#tp0", "#tp1"], { autoAlpha: 0 });
  const doorOpen = (t) => tl.fromTo("#doorLeaf", { scaleX: 1 }, { scaleX: 0.16, duration: 0.22, ease: "power2.out", ...IR }, t);
  const doorShut = (t) => tl.fromTo("#doorLeaf", { scaleX: 0.16 }, { scaleX: 1, duration: 0.18, ease: "power2.in", ...IR }, t);

  /* ---------- the studio ("KOLIKO JE?"): world x SX ± 1100, its own wall, lights, scoreboard, desk, LED floor, audience ---------- */
  const STW = 2400, STL = SX - STW / 2;
  // the wall: deep purple, two arcs of bulbs, neon strips, a starburst behind the scoreboard
  const arcs = [560, 760].map((r, k) => Array.from({ length: 23 }, (_, i) => { const a = Math.PI * (i / 22); return `<circle class="bl b${i % 3}" cx="${STW / 2 - Math.cos(a) * r}" cy="${1090 - Math.sin(a) * r * 0.95}" r="${k ? 11 : 9}" fill="#FFE7A0"/>`; }).join("")).join("");
  const rays = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, b = a + Math.PI / 16; return `<path d="M${STW / 2} 500 L${STW / 2 + Math.cos(a) * 1400} ${500 + Math.sin(a) * 1400} L${STW / 2 + Math.cos(b) * 1400} ${500 + Math.sin(b) * 1400}Z" fill="#fff" opacity=".045"/>`; }).join("");
  const strips = [-760, -620, 620, 760].map((dx, i) => `<rect x="${STW / 2 + dx - 9}" y="200" width="18" height="1000" rx="9" fill="${i % 3 ? "#FF3D9A" : "#21D4FD"}" opacity=".9"/><rect x="${STW / 2 + dx - 30}" y="200" width="60" height="1000" rx="30" fill="${i % 3 ? "#FF3D9A" : "#21D4FD"}" opacity=".18"/>`).join("");
  wo("stWall", STL, -700, STW, 1928, 5, `<svg width="${STW}" height="1928" viewBox="0 -700 ${STW} 1928" style="position:absolute;left:0;top:0">
    <defs><linearGradient id="stg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#12062e"/><stop offset=".6" stop-color="#2c0d55"/><stop offset="1" stop-color="#4a1470"/></linearGradient>
      <radialGradient id="stglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF3D9A" stop-opacity=".35"/><stop offset="1" stop-color="#FF3D9A" stop-opacity="0"/></radialGradient></defs>
    <rect y="-700" width="${STW}" height="1928" fill="url(#stg)"/>${rays}
    <ellipse cx="${STW / 2}" cy="980" rx="900" ry="300" fill="url(#stglow)"/>
    ${strips}${arcs}
    <rect y="1150" width="${STW}" height="78" fill="#1a0838"/><rect y="1150" width="${STW}" height="6" fill="#FFD23F" opacity=".8"/></svg>`, "data-layout-allow-overlap");
  // the LED floor: rows of glowing tiles in three colours (they chase while the show is on)
  {
    let tiles = "";
    for (let r = 0; r < 9; r++) for (let k = 0; k < 16; k++) {
      const w = 150, h = 70 + r * 12, y = r * (h + 8) + r * r * 4, x = k * (w + 8) - 8 + (r % 2) * 40;
      tiles += `<rect class="led l${(k + r) % 3}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${["#FF3D9A", "#21D4FD", "#8E5BD0"][(k + 2 * r) % 3]}" opacity=".5"/>`;
    }
    wo("stFloor", STL, 1228, STW, 1500, 6, `<svg width="${STW}" height="1500" viewBox="0 0 ${STW} 1500" style="position:absolute;left:0;top:0"><rect width="${STW}" height="1500" fill="#0d0520"/>${tiles}</svg>`, "data-layout-allow-overlap");
  }
  // the scoreboard: a gold frame with chasing bulbs, the show title, the LED panel ("47×"; the hook counter lands exactly on it)
  const PNL = { w: 322, h: 232, cx: SX, cy: 502 }; // = #cnt (320 × 230 px) × 1.26 / 1.25 at the studio shot
  const SBW = 700, SBH = 400, SBX = SX - SBW / 2, SBY = 252;
  wo("board", SBX, SBY, SBW, SBH, 20, `<svg width="${SBW}" height="${SBH}" viewBox="0 0 ${SBW} ${SBH}" style="position:absolute;left:0;top:0">
    <rect x="6" y="10" width="${SBW - 12}" height="${SBH - 14}" rx="40" fill="rgba(0,0,0,.35)"/><rect width="${SBW}" height="${SBH - 12}" rx="40" fill="#D9B45E"/><rect x="14" y="14" width="${SBW - 28}" height="${SBH - 40}" rx="30" fill="#3a1166"/>
    ${Array.from({ length: 30 }, (_, i) => { const p = i / 30, per = 2 * (SBW - 60) + 2 * (SBH - 72); let d = p * per, x, y; const w = SBW - 60, h = SBH - 72; if (d < w) { x = 30 + d; y = 7; } else if ((d -= w) < h) { x = SBW - 7; y = 30 + d; } else if ((d -= h) < w) { x = SBW - 30 - d; y = SBH - 19; } else { d -= w; x = 7; y = SBH - 42 - d; } return `<circle class="bl b${i % 3}" cx="${x}" cy="${y}" r="7" fill="#FFF8DC"/>`; }).join("")}
    <text x="${SBW / 2}" y="98" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="62" letter-spacing="2" fill="#FFD23F">KOLIKO JE?</text></svg>
    <div id="pnl" style="position:absolute;left:${PNL.cx - PNL.w / 2 - SBX}px;top:${PNL.cy - PNL.h / 2 - SBY}px;width:${PNL.w}px;height:${PNL.h}px;border-radius:40px;background:#120a2a;box-shadow:0 0 0 6px #FFD23F">
      <div class="sbd" style="inset:0;font-size:169px;letter-spacing:-6px;padding-bottom:6px">47<i style="font-style:normal;font-size:97px;margin-left:6px;opacity:.8">×</i></div></div>`, "data-layout-allow-overlap");
  // the spotlights: three soft beams from the top, sweeping
  ["-1", "0", "1"].forEach((k, i) => {
    const x = SX + (+k) * 520;
    wo(`beam${i}`, x - 260, -400, 520, 1700, 26, `<svg width="520" height="1700" viewBox="0 0 520 1700" style="position:absolute;left:0;top:0"><defs><linearGradient id="bm${i}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M245 0 L275 0 L520 1700 L0 1700Z" fill="url(#bm${i})"/></svg>`, "data-layout-allow-overlap");
    gsap.set(`#beam${i}`, { transformOrigin: "50% 0%", rotation: (+k) * -14, opacity: 0.55 });
  });
  // the contestant desk: purple + gold, the KENAN plate, the big red buzzer
  const DK = { x: SX - 170 - 170, y: 1088, w: 340, h: 150 };
  wo("desk", DK.x, DK.y - 40, DK.w, DK.h + 40, 29, `<svg width="${DK.w}" height="${DK.h + 40}" viewBox="0 -40 ${DK.w} ${DK.h + 40}" style="position:absolute;left:0;top:0">
    <g id="buzzer"><rect x="236" y="-6" width="70" height="14" rx="5" fill="#2B2E35"/><path d="M244 -4 Q244 -38 271 -38 Q298 -38 298 -4Z" fill="#D9363E"/><path id="buzzGlow" d="M244 -4 Q244 -38 271 -38 Q298 -38 298 -4Z" fill="#FF8A8A" opacity="0"/><path d="M254 -16 Q258 -30 270 -31" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <path d="M0 6 H${DK.w} L${DK.w - 18} ${DK.h} H18Z" fill="#5a1a9a"/><path d="M0 6 H${DK.w} V24 H0Z" fill="#FFD23F"/><path d="M${DK.w - 40} 24 L${DK.w - 18} ${DK.h} H${DK.w - 58}Z" fill="rgba(0,0,0,.18)"/>
    <rect x="70" y="50" width="200" height="60" rx="12" fill="#120a2a"/><text x="170" y="93" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" letter-spacing="3" fill="#FFD23F">KENAN</text></svg>`, "data-layout-allow-overlap");
  // the audience: a row of dark heads + shoulders in the foreground (some hands go up on the applause)
  {
    let aud = "";
    for (let i = 0; i < 15; i++) {
      const x = 60 + i * 110 + (i % 2) * 30, y = 40 + (i % 3) * 22;
      aud += `<g class="aud a${i}"><g class="ah" opacity="0"><rect x="${x - 50}" y="${y - 60}" width="20" height="90" rx="10" fill="#22103d"/><rect x="${x + 30}" y="${y - 60}" width="20" height="90" rx="10" fill="#22103d"/></g><circle cx="${x}" cy="${y}" r="42" fill="#22103d"/><path d="M${x - 70} ${y + 140} Q${x - 70} ${y + 44} ${x} ${y + 44} Q${x + 70} ${y + 44} ${x + 70} ${y + 140}Z" fill="#22103d"/></g>`;
    }
    wo("aud", SX - 860, 1470, 1720, 260, 60, `<svg width="1720" height="260" viewBox="0 0 1720 260" overflow="visible" style="position:absolute;left:0;top:0">${aud}</svg>`, "data-layout-allow-overlap");
  }
  // confetti (world, in front of everyone): 46 pieces, deterministic
  const CONF = ["#FFD23F", "#FF3D9A", "#21D4FD", "#7CE3A4", "#fff", "#FF8A3D"];
  for (let i = 0; i < 46; i++) wo(`cf${i}`, SX - 620 + hsh(i) * 1240, -60, 22, 34, 58, `<div style="width:${14 + Math.round(hsh(i + 50) * 10)}px;height:${22 + Math.round(hsh(i + 90) * 12)}px;border-radius:3px;background:${CONF[i % CONF.length]}"></div>`, "data-layout-allow-overlap");
  gsap.set(Array.from({ length: 46 }, (_, i) => `#cf${i}`), { autoAlpha: 0 });

  // the host: bow tie, a moustache, the mic in his right hand (raised); his left arm sweeps to the board
  function dressHost(id) {
    addG(id, "bow", `<path d="M66 190 L80 198 L66 206Z M94 190 L80 198 L94 206Z" fill="#FFD23F"/><circle cx="80" cy="198" r="5" fill="#FFD23F"/><path d="M60 186 L80 222 L100 186" stroke="#F4F4F0" stroke-width="12" fill="none"/>`, "beforePhone");
    addG(id, "stache", `<path d="M56 128 Q66 118 80 126 Q94 118 104 128 Q96 136 80 131 Q64 136 56 128Z" fill="#141414"/>`, "head");
    // the mic arm (right): upper arm out, forearm up, the hand holds a mic at the mouth
    addG(id, "micR", `<path d="M132 206 L170 250" stroke="#6A2BC2" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M170 250 L134 168" stroke="#F2C6A0" stroke-width="22" stroke-linecap="round" fill="none"/>
      <rect x="114" y="150" width="14" height="44" rx="6" fill="#2B2E35" transform="rotate(-24 121 172)"/><circle cx="114" cy="146" r="13" fill="#9AA3A8"/><circle cx="114" cy="146" r="13" fill="url(#none)" stroke="#6E777D" stroke-width="2"/><circle cx="134" cy="170" r="13" fill="#F2C6A0"/>`, "upper", 0);
    // the pointing arm (left), straight out and up toward the board
    addG(id, "ptL", `<g class="ptLg" style="transform-origin:28px 198px"><rect x="14" y="190" width="26" height="60" rx="12" fill="#6A2BC2"/><rect x="16" y="240" width="22" height="58" rx="11" fill="#F2C6A0"/><circle cx="27" cy="302" r="12" fill="#F2C6A0"/></g>`, "upper", 0);
  }
  dressHost("hostS");
  dressHost("host2");
  const hostMic = (id, t, on) => { tl.set(q(id, "micR"), { opacity: on ? 1 : 0 }, t); tl.set(q(id, "armR"), { opacity: on ? 0 : 1 }, t); };
  const hostPoint = (id, t, rot, d) => { tl.set(q(id, "ptL"), { opacity: 1 }, t); tl.set(q(id, "armL"), { opacity: 0 }, t); tl.fromTo(q(id, "ptLg"), { rotation: 0 }, { rotation: rot, svgOrigin: "28 198", duration: d || 0.2, ease: "back.out(2)", ...IR }, t); };
  hostMic("hostS", 0, true);
  K.mood("hostS", "laugh", 0);
  hostMic("host2", 0, true);
  K.mood("host2", "laugh", 0);
  // Kenan's studio double: in his apron behind the desk, still on his phone
  K.phonePose("kenS", 0, true);
  K.mood("kenS", "bored", 0);

  /* ---------- the people in the shop ---------- */
  // Senad waits in the chair, caped (half cut), through the hook and the fixes
  K.sit("senad", 0, 0.01, "chair");
  gsap.set("#capeS", { autoAlpha: 1, y: K.TOP + 6 });
  K.mood("senad", "bored", 0);
  eyes("senad", -8, 0, 0, 0.01);
  // Kenan answers on his phone; later the phone at his ear
  K.phonePose("kenan", 0, true);
  K.mood("kenan", "smile", 0);
  eyes("kenan", 0, 6, 0, 0.01);
  earArm("kenan", "#F4F4F0", World.SKIN.b);
  earArm("adnan", "#4A8BD6", World.SKIN.a);
  // the morning cape tints (memory: swaps in the chair read as new clients only with different capes)
  [["capeA", "#DCE9F7", "#CBDDF0"]].forEach(([id, a, b]) => document.querySelectorAll("#" + id + " path").forEach((p, i) => p.setAttribute("fill", i === 0 ? a : b)));

  /* ---------- the phone (screen space; lib/iphone.js) with this film's screens ---------- */
  const PS = 0.92, PY = 295;
  Screens.injectCss();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "16:05", battery: 41 });
  ph.home.style.display = "none";
  const B = Z.booking, IB = Z.inbox, PF = Z.profile, STY = Z.story;
  const av = (n, col, sz) => `<span class="av" style="background:${col}${sz ? `;width:${sz}px;height:${sz}px` : ""}">${n[0]}</span>`;
  const chairLogo = (sz) => ChairoCTA.chairSvg(sz, "#F2EFE6", 50);
  const inbox = `<div class="scr ib" id="scIb"><div class="ht">Poruke</div><div class="rows" id="ibRows">${IB.rows.map((r, i) => `<div class="row" id="ib${i}" style="top:${i * 100}px">${av(r.n, r.c)}
      <div class="tx"><div class="nm">${r.n}</div><div class="pv" style="overflow:hidden"><span class="q" id="ibq${i}" style="opacity:${r.done ? 0 : 1}">${r.q}</span><span class="a" id="iba${i}" style="opacity:${r.done ? 1 : 0}"><b>Ti:</b> ${IB.answer}</span><span class="stripe" id="ibs${i}"></span></div></div>
      <span class="tm2">${r.t}</span>${r.done ? "" : `<span class="dot" id="ibd${i}"></span>`}</div>`).join("")}</div></div>`;
  const prof = `<div class="scr pf" id="scPf"><div class="un">${PF.user}</div><div class="top"><span class="pav">${chairLogo(46)}</span><div class="sts">${PF.stats.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div></div>
      <div class="bio"><div class="n">${PF.name}</div>${PF.bio.map((x) => `<div>${x}</div>`).join("")}<div class="pr" id="pfPr">${PF.price}<span class="stripe" id="pfS"></span></div></div>
      <div class="btns"><span>Prati</span><span>Poruka</span></div><div class="grid">${Array.from({ length: 9 }, (_, i) => `<i style="background:${["#2a2b30", "#33343a", "#26272b"][i % 3]}"></i>`).join("")}</div>
      ${PF.dms.map((d, i) => `<div class="tst" id="pfT${i}" style="top:${56 + i * 92}px">${av(d.n, d.c)}<div><b>${d.n}</b><span>${d.q}</span></div></div>`).join("")}</div>`;
  const story = `<div class="scr sty" id="scSt"><div class="pg"><i><b></b></i><i><b id="stPg"></b></i><i><b style="transform:scaleX(0)"></b></i></div>
      <div class="who"><span class="pav">${chairLogo(22)}</span>${PF.user} <em>${STY.ago}</em></div>
      <div class="card" id="stCard"><h3>CIJENE</h3>${Z.prices.rows.map(([a, b]) => `<div class="r"><span>${a}</span><b>${b}</b></div>`).join("")}</div>
      ${STY.replies.map((r, i) => `<div class="rp" id="stR${i}" style="bottom:${100 + i * 92}px"><small>${r.n} je odgovorio na tvoju priču</small><div><i style="background:${r.c}">${r.n[0]}</i>${r.q}</div></div>`).join("")}
      <div class="inp">Pošalji poruku…</div></div>`;
  ph.content.innerHTML = `${inbox}${prof}${story}${Screens.flow()}${Screens.done()}`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  const screens = ["#scIb", "#scPf", "#scSt", "#flow", "#done"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  const showScreen = (sel, t) => screens.forEach((x) => tl.set(x, { autoAlpha: x === sel ? 1 : 0 }, t));
  // a screen slides in from the right over the old one (0.3 s), like opening another app view
  function slideTo(sel, t, from) {
    screens.forEach((x) => { if (x !== sel && x !== from) tl.set(x, { autoAlpha: 0 }, t); });
    tl.fromTo(sel, { autoAlpha: 1, x: 390 }, { x: 0, duration: 0.3, ease: "power3.out", ...IR }, t);
    if (from) { tl.to(from, { x: -120, duration: 0.3, ease: "power3.out" }, t); tl.set(from, { autoAlpha: 0, x: 0 }, t + 0.31); }
  }
  const offY = (sc) => Math.max(1450, 1010 + 434 * sc);
  const rise = (t, sc = PS, y = PY) => tl.fromTo(ph.root, { y: offY(sc), scale: sc }, { y, scale: sc, duration: 0.45, ease: "power3.out", ...IR }, t);
  const drop = (t, sc = PS, y = PY) => tl.fromTo(ph.root, { y, scale: sc }, { y: offY(sc), scale: sc, duration: 0.35, ease: "power2.in", ...IR }, t);
  // the side phone (hook + fixes): true size, left of Kenan (preko-puta's chat phone, mirrored)
  const P1 = 1.15, PY1 = 140, X1 = -225;
  gsap.set(ph.root, { x: X1, y: PY1, scale: P1 });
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
  const stripe = (sel, t, x0, x1, d) => { tl.fromTo(sel, { opacity: 1, x: x0 }, { x: x1, duration: d || 0.5, ease: "power2.inOut", ...IR }, t); tl.set(sel, { opacity: 0 }, t + (d || 0.5) + 0.02); };
  // typing flicker of a phone held in front (the screen glow blinks with each key)
  const typing = (id, a, b) => { const n = Math.max(2, Math.floor((b - a) / 0.09)); tl.fromTo(q(id, "pglow"), { opacity: 1 }, { opacity: 0.55, duration: 0.045, yoyo: true, repeat: n - 1, ...IR }, a); tl.set(q(id, "pglow"), { opacity: 1 }, a + n * 0.045); };

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 HOOK "Frizeru, danas si 47 puta napisao: fade 15 KM." — frame 0: Kenan by the chair, Senad caped and waiting, the
  // inbox full of "Ti: Fade 15 KM"; Haris' question is answered (46), Emir's slides in and is answered on "47" (pop);
  // his eyes go dead on "napisao", the stripe passes over the answer on "fade 15 KM"
  K.cam(S.HKb, 0.001, c.grow - 0.001, "sine.inOut");
  gsap.set("#ibRows", { y: -100 });
  gsap.set("#ib0", { opacity: 0 });
  gsap.set(["#kc1", "#kc2"], { autoAlpha: 0 });
  typing("kenan", 0.0, c.send1);
  // Haris (row 1) answered: the answer types in, his dot goes, counter 46
  const answer = (i, t) => {
    tl.set(`#ibq${i}`, { opacity: 0 }, t);
    tl.fromTo(`#iba${i}`, { opacity: 1, clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.18, ease: "none", ...IR }, t);
    if ($(`#ibd${i}`)) tl.set(`#ibd${i}`, { opacity: 0 }, t);
  };
  const count = (k, t) => {
    tl.set(`#kc${k - 1}`, { autoAlpha: 0 }, t);
    tl.set(`#kc${k}`, { autoAlpha: 1 }, t);
    tl.fromTo("#cnt", { scale: 1.22 }, { scale: 1, duration: 0.3, ease: "back.out(2.6)", ...IR }, t);
  };
  answer(1, c.send1);
  count(1, c.send1 + 0.1);
  tl.fromTo("#ibRows", { y: -100 }, { y: 0, duration: 0.28, ease: "power3.out", ...IR }, c.new2);
  tl.fromTo("#ib0", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, c.new2);
  K.mood("senad", "angry", c.new2);
  typing("kenan", c.new2 + 0.25, c.send2);
  answer(0, c.send2);
  count(2, c.send2 + 0.04);
  head("kenan", 4, c.send2, 0.2);
  // "napisao": dead eyes, a slow sigh of the head; Senad taps his foot (hops) behind
  K.mood("kenan", "bored", c.dead1);
  head("kenan", -3, c.dead1, 0.4);
  stripe("#ibs0", c.stripe1, -60, 260, 0.55);
  K.sway("senad", 0.2, c.grow, 2);
  hop("senad", c.dead1 + 0.2, 10, K.TOP + 6);

  // THE BREAK (≈ 2.5 s, its own set, light and sound): on the last word the counter grows over the whole frame; the camera
  // is in the studio under it; the box shrinks into the scoreboard's LED panel (same size, same digits) and hands over to it.
  // The buzzer lights, the beams sweep, the floor chases; the host, mic up: "47!" (the board flashes, ding) "Čestitamo!"
  // (confetti, applause, the audience's hands go up); Kenan, at the desk, is still typing; then a whip back to the shop.
  {
    const g = c.grow, L0 = c.land;
    tl.fromTo("#cnt", { scale: 1 }, { scale: 17, duration: c.studio - g, ease: "power2.in", ...IR }, g);
    K.cam(S.ST, c.studio, 0.001);
    K.cam(S.STb, c.studio + 0.01, c.whip3 - c.studio - 0.01, "sine.inOut");
    tl.set(ph.root, { autoAlpha: 0 }, c.studio);
    // the box lands on the panel: centre (540, 275) at ×1.26 (the panel is the same box at the studio scale)
    tl.fromTo("#cnt", { scale: 17, y: 0 }, { scale: 1.26, y: 10, duration: 0.34, ease: "power3.out", ...IR }, L0);
    tl.to("#cnt", { autoAlpha: 0, duration: 0.08 }, L0 + 0.34);
    tl.fromTo("#flash", { opacity: 0.55 }, { opacity: 0, duration: 0.35, ease: "power2.out", ...IR }, L0 + 0.05);
    // the panel pulses with the camera push (the box is gone by then; the push carries the board)
    tl.fromTo("#pnl", { boxShadow: "0 0 0 6px #FFD23F" }, { boxShadow: "0 0 0 6px #FFD23F, 0 0 60px 10px rgba(255,210,63,.75)", duration: 0.12, yoyo: true, repeat: 3, ...IR }, c.ding);
    // the buzzer glows; the beams sweep; the floor chases
    tl.fromTo("#buzzGlow", { opacity: 0 }, { opacity: 1, duration: 0.06, yoyo: true, repeat: 5, ...IR }, c.buzz);
    [0, 1, 2].forEach((i) => tl.fromTo(`#beam${i}`, { rotation: (i - 1) * -14 }, { rotation: (i - 1) * -14 + (i === 1 ? 10 : (i - 1) * 16), duration: 0.6, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, L0));
    const nChase = Math.ceil((c.whip3 + 0.4 - L0) / 0.12);
    for (let k = 0; k < nChase; k++) { const t = L0 + k * 0.12; tl.set(".led.l" + (k % 3), { opacity: 0.95 }, t); tl.set(".led.l" + ((k + 2) % 3), { opacity: 0.35 }, t); }
    // the host: mic up, a step in, the left arm sweeps to the board on "47!", then to Kenan on "Čestitamo!"
    tl.fromTo("#hostS", { x: SX + 330 - 80 + 70 }, { x: SX + 330 - 80, duration: 0.3, ease: "power3.out", ...IR }, L0);
    hostPoint("hostS", c.host47, 150, 0.2);
    hop("hostS", c.host47, 26);
    eyes("hostS", -4, -8, c.host47);
    tl.to(q("hostS", "ptLg"), { rotation: 95, svgOrigin: "28 198", duration: 0.2, ease: "power2.out" }, c.cheer - 0.1);
    eyes("hostS", -8, 0, c.cheer - 0.1);
    hop("hostS", c.cheer, 30);
    K.sway("hostS", c.host47 + 0.3, c.whip3 + 0.3, 4);
    // Kenan the contestant: typing the whole time; on "Čestitamo" he looks up, deadpan, and back down
    typing("kenS", c.studio, c.cheer);
    eyes("kenS", 0, 6, 0, 0.01);
    eyes("kenS", 7, -4, c.cheer + 0.05);
    K.mood("kenS", "smile", c.cheer + 0.05);
    eyes("kenS", 0, 6, c.cheer + 0.6);
    K.mood("kenS", "bored", c.cheer + 0.6);
    typing("kenS", c.cheer + 0.6, c.whip3 + 0.3);
    // confetti: falls from above the frame across the whole set, spinning, swaying
    for (let i = 0; i < 46; i++) {
      const t = c.cheer - 0.05 + hsh(i + 7) * 0.35, d = 1.1 + hsh(i + 13) * 0.6, x0 = (hsh(i + 21) - 0.5) * 60;
      tl.set(`#cf${i}`, { autoAlpha: 1 }, t);
      tl.fromTo(`#cf${i}`, { y: 0, x: x0, rotation: hsh(i + 3) * 360 }, { y: 1250 + hsh(i + 31) * 450, x: x0 + (hsh(i + 41) - 0.5) * 220, rotation: hsh(i + 3) * 360 + 540 * (i % 2 ? 1 : -1), duration: d, ease: "power1.in", ...IR }, t);
    }
    // the audience: hands up and bobbing on the applause
    document.querySelectorAll("#aud .aud").forEach((el, i) => {
      const t = c.host47 + 0.15 + (i % 4) * 0.05;
      tl.set(el.querySelector(".ah"), { opacity: 1 }, t);
      tl.fromTo(el, { y: 0 }, { y: -18, duration: 0.14, yoyo: true, repeat: 7, ease: "sine.inOut", ...IR }, t + (i % 3) * 0.04);
    });
  }

  // v03 "Pa si stavio cijenu u bio. Niko ne čita bio." — whip back: the same shop shot, the phone shows his profile; the
  // stripe passes the price in the bio; on "Niko" the DMs drop in anyway (Faruk, Senad — who sits right there in the chair)
  K.whip(S.HK, c.whip3);
  K.cam(S.HKb, c.whip3 + 0.34, c.drop5 - c.whip3 - 0.34, "sine.inOut");
  tl.set("#cnt", { autoAlpha: 0 }, c.whip3);
  tl.set(ph.root, { autoAlpha: 1 }, c.whip3 + 0.17);
  showScreen("#scPf", c.whip3 + 0.17);
  K.mood("kenan", "smile", c.whip3 + 0.17);
  typing("kenan", c.whip3 + 0.2, c.stripe3);
  stripe("#pfS", c.stripe3, -60, 300, 0.55);
  gsap.set(["#pfT0", "#pfT1"], { autoAlpha: 0 });
  [c.dm3a, c.dm3b].forEach((t, i) => tl.fromTo(`#pfT${i}`, { autoAlpha: 1, y: -120 }, { y: 0, duration: 0.3, ease: "back.out(1.6)", ...IR }, t));
  K.mood("kenan", "confused", c.dm3a);
  eyes("kenan", 0, 6, c.dm3a);
  // Senad (the second DM) holds up his own phone in the chair: he wrote it
  K.phonePose("senad", c.dm3b - 0.25, true);
  K.mood("senad", "smile", c.dm3b - 0.25);
  eyes("kenan", 8, 2, c.dm3b + 0.1);
  head("kenan", 6, c.dm3b + 0.1);
  K.phonePose("senad", c.story4 + 0.3, false);
  K.mood("senad", "bored", c.story4 + 0.3);

  // v04 "Pa si okačio cjenovnik u story. A oni na story: koliko je?" — the story with the price card; the replies stack:
  // "koliko je?" × 3; Kenan boils
  slideTo("#scSt", c.story4, "#scPf");
  eyes("kenan", 0, 6, c.story4);
  head("kenan", 0, c.story4);
  K.mood("kenan", "smile", c.story4);
  gsap.set("#stCard", { autoAlpha: 0 });
  tl.fromTo("#stCard", { autoAlpha: 1, scale: 0.6, rotation: -12 }, { scale: 1, rotation: -3, duration: 0.35, ease: "back.out(1.8)", ...IR }, c.card4);
  tl.fromTo("#stPg", { scaleX: 0 }, { scaleX: 1, duration: c.drop5 - c.story4, ease: "none", transformOrigin: "0% 50%", ...IR }, c.story4);
  gsap.set(["#stR0", "#stR1", "#stR2"], { autoAlpha: 0 });
  c.rp4.forEach((t, i) => tl.fromTo(`#stR${i}`, { autoAlpha: 1, y: 40, scale: 0.85 }, { y: 0, scale: 1, duration: 0.26, ease: "back.out(2)", transformOrigin: "100% 100%", ...IR }, t));
  K.mood("kenan", "confused", c.rp4[0]);
  K.boil("kenan", c.boil4, c.drop5);

  // v05 "Pa si zalijepio cijene na vrata." — the phone drops; one pan right to the door; he walks over and slaps the price
  // sheet on the glass, two strips of tape
  drop(c.drop5, P1, PY1);
  tl.set(q("kenan", "flush"), { opacity: 0 }, c.pan5 + 0.3);
  K.phonePose("kenan", c.pan5, false);
  K.mood("kenan", "smile", c.pan5 + 0.2);
  K.cam(S.DS, c.pan5, 0.55, "power2.inOut", 4);
  K.cam(S.DSb, c.pan5 + 0.55, c.cam7 - c.pan5 - 0.55, "sine.inOut");
  K.walk("kenan", 780, 1092, c.pan5, c.sheet5 - 0.12 - c.pan5, "power1.out");
  arm("kenan", "R", -100, c.sheet5 - 0.12, 0.14);
  tl.fromTo("#sheet", { autoAlpha: 1, scale: 1.35, rotation: -10 }, { scale: 1, rotation: -2, duration: 0.18, ease: "power3.out", ...IR }, c.sheet5);
  c.tape5.forEach((t, i) => tl.fromTo(`#tp${i}`, { autoAlpha: 1, scaleX: 0 }, { scaleX: 1, duration: 0.14, ease: "power2.out", transformOrigin: i ? "100% 50%" : "0% 50%", ...IR }, t));
  arm("kenan", "R", -60, c.tape5[1], 0.12);
  arm("kenan", "R", 0, c.tape5[1] + 0.18, 0.18);
  K.mood("kenan", "happy", c.tape5[1] + 0.1);
  eyes("kenan", -6, 0, c.tape5[1] + 0.1);

  // v06 (Adnan) "Halo, brate, koliko je fade?" — Adnan walks up behind the glass, right behind the sheet, reads it, and
  // phones; Kenan's phone rings, he answers; on "fade?" he turns to the door and boils over (the re-hook)
  K.show("adnan", c.adIn6, true);
  tl.fromTo("#adnan", { x: 1300 - 80 }, { x: 1250 - 80, duration: 0.3, ease: "power2.out", ...IR }, c.adIn6);
  K.mood("adnan", "smile", 0);
  eyes("adnan", -4, 8, c.adIn6 + 0.2);
  ear("adnan", c.ear6, true);
  eyes("adnan", -8, 0, c.ear6 + 0.1);
  // the ring: Kenan's hop, the phone comes out to his ear on "brate"
  hop("kenan", c.ring6, 16);
  K.mood("kenan", "confused", c.ring6);
  ear("kenan", c.kEar6, true);
  K.mood("kenan", "smile", c.kEar6 + 0.1);
  tl.fromTo(q("kenan", "earL"), { x: 0 }, { x: 3, duration: 0.04, yoyo: true, repeat: 7, ease: "sine.inOut", ...IR }, c.ring6);
  eyes("kenan", 8, 0, c.boil6 - 0.25);
  head("kenan", 8, c.boil6 - 0.2, 0.25);
  K.boil("kenan", c.boil6, c.cam7);
  tl.fromTo("#cam", { x: 0 }, { x: 9, duration: 0.035, ease: "sine.inOut", yoyo: true, repeat: 5, ...IR }, c.boil6);
  tl.set("#cam", { x: 0 }, c.boil6 + 0.22);

  // v07 "Sad u Chairu klijent vidi uslugu s cijenom i slobodne termine." — the door opens; Adnan, in the doorway, his phone
  // up; the camera frames him over the booking phone: Kenan → Nastavi → Fade · 15 KM (stripe) → Nastavi → the free times
  // today (stripe) …
  doorOpen(c.open7);
  ear("adnan", c.cam7, false);
  ear("kenan", c.cam7, false);
  tl.set(q("kenan", "flush"), { opacity: 0 }, c.cam7);
  K.mood("kenan", "confused", c.cam7);
  head("kenan", 0, c.cam7);
  K.phonePose("adnan", c.cam7, true);
  eyes("adnan", 0, 7, c.cam7);
  tl.set("#adnan", { zIndex: 20 }, c.open7 + 0.2); // in front of the open leaf now
  K.cam(S.DT, c.cam7, 0.45);
  K.cam(S.DTb, c.cam7 + 0.45, c.go8 - c.cam7 - 0.45, "sine.inOut");
  showScreen("#flow", c.cam7);
  tl.set(ph.root, { x: 0 }, c.cam7);
  rise(c.phone7);
  {
    const G = Screens.GEO;
    const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
    const title1 = line("#tl0", ["Kod koga ćeš?"]);
    const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
    B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, { opacity: 1 }); gsap.set(`#bd${i}`, { width: 18, opacity: 1 }); });
    tl.fromTo("#bc0", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.6)", ...IR }, c.phone7 + 0.12);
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
    touchTap(c.tapB7, 195, 785, "#cta");
    const S2 = stepChange(c.tapB7 + 0.06, "#b-barber", "#b-service", 2);
    flip(title1, "visibility", "inherit", "hidden", S2);
    const mk = (sel, parts) => { const d = document.createElement("div"); d.innerHTML = Screens.titleHTML(parts, 28); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(d); return d; };
    const t2a = mk("#tl0", [{ mark: B.title[0] }, B.title[1]]);
    const t2b = mk("#tl1", [{ mark: B.title[2] }, B.title[3]]);
    const t3 = mk("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }]);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    // 2/3: the service drum rolls from Klasično to Fade; the stripe passes over "Fade · 15 KM" on "cijenom"
    const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
    const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
    function rowPose(row, pos, h) {
      const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
      const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
      return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
    }
    function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
    function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
    const sv = { at: c.svc7, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
    const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    drag(sv.at, sv.duration, 200, 520, 200, 440);
    rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
    flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
    {
      const band = document.createElement("div");
      band.style.cssText = `position:absolute;left:14px;right:14px;top:${G.service.top + (G.service.h - G.service.band) / 2}px;height:${G.service.band}px;border-radius:30px;overflow:hidden;pointer-events:none`;
      band.innerHTML = `<span class="stripe" id="stripeSv"></span>`;
      $("#b-service").appendChild(band);
      tl.fromTo("#stripeSv", { opacity: 1, x: -100 }, { x: 420, duration: 0.55, ease: "power2.inOut", ...IR }, c.stripeS7);
      tl.set("#stripeSv", { opacity: 0 }, c.stripeS7 + 0.57);
    }
    // 3/3: danas, only the free times (16:30 first); the stripe passes over them; Zakaži · 15 KM
    touchTap(c.tapS7, 195, 785, "#cta");
    const S3 = stepChange(c.tapS7 + 0.06, "#b-service", "#b-time", 3);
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
      tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.55, ease: "power2.inOut", ...IR }, c.free7);
      tl.set("#stripeT", { opacity: 0 }, c.free7 + 0.57);
    }
    // v08 "I samo zakaže." — Zakaži → Zakazano; Adnan happy
    touchTap(c.tapZ8, 195, 785, "#cta");
    const tb = c.done8 - 0.02;
    tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
    tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
    [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, tb + d));
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut" }, tb + 0.24);
  }
  K.mood("adnan", "happy", c.done8 + 0.1);
  hop("adnan", c.done8 + 0.1, 14);
  K.mood("kenan", "happy", c.done8 + 0.15);

  // v08 "… I dođe." — the phone drops; the chair + the door: the clock spins to his time (16:30), Senad is done and gone,
  // Adnan walks in from the door and sits; the cape drops; Kenan starts cutting
  drop(c.go8);
  K.phonePose("adnan", c.go8, false);
  K.cam(S.C, c.cam8, 0.45, "power2.inOut", 4);
  K.cam(S.Cb, c.cam8 + 0.45, c.out11 - c.cam8 - 0.45, "sine.inOut");
  const T8 = c.cam8 + 0.2; // inside the blur
  K.show("senad", T8, false);
  tl.set("#capeS", { autoAlpha: 0 }, T8);
  K.posX("kenan", 780, T8);
  tl.set(q("kenan", "armR"), { rotation: 0 }, T8);
  clockSpin(HM(16, 5), HM(16, 30), c.cam8 + 0.1, 0.5);
  tl.set("#adnan", { zIndex: 22 }, T8);
  K.walk("adnan", 1250, K.CHAIRX + 60, T8 + 0.02, c.sit8 - 0.2 - T8, "power1.out");
  tl.to("#adnan", { x: K.CHAIRX - 80, duration: 0.18, ease: "power2.out" }, c.sit8 - 0.18);
  tl.set("#adnan", { zIndex: 16 }, c.sit8 - 0.05);
  K.sit("adnan", c.sit8, 0.22, "chair");
  tl.fromTo("#capeA", { autoAlpha: 0, y: K.TOP - 18 }, { autoAlpha: 1, y: K.TOP + 6, duration: 0.18, ease: "power2.out", ...IR }, c.sit8 + 0.12);
  // the door stays open: Edin comes to the doorway (his phone in hand is what Kenan points at)
  K.mood("adnan", "smile", c.sit8);
  K.mood("kenan", "happy", c.sit8);
  K.cutting(c.sit8 + 0.3, c.point9 - 0.05);
  K.cutting(c.hostOut10 + 0.25, TOTAL);

  // v09 (Edin, behind the glass) "Koliko je?" — he knocks; Kenan doesn't even look: his free hand points at the phone in
  // Edin's hand; Edin looks down at it, nods
  K.show("edin", c.edin9, true);
  tl.set("#edin", { zIndex: 20 }, c.edin9);
  tl.fromTo("#edin", { x: 1290 - 80 }, { x: 1250 - 80, duration: 0.25, ease: "power2.out", ...IR }, c.edin9);
  K.mood("edin", "smile", 0);
  eyes("edin", -8, 0, c.edin9);
  arm("edin", "L", 70, c.knock9 - 0.05, 0.1);
  tl.fromTo(q("edin", "armL"), { rotation: 70 }, { rotation: 58, svgOrigin: "28 198", duration: 0.09, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.knock9 + 0.05);
  arm("edin", "L", 0, c.knock9 + 0.45, 0.15);
  K.phonePose("edin", c.knock9 + 0.5, true, false);
  K.mood("kenan", "smile", c.point9 - 0.1);
  eyes("kenan", 0, 5, c.point9 - 0.1);
  arm("kenan", "R", -95, c.point9, 0.2, "back.out(2)");
  K.mood("edin", "confused", c.point9 + 0.05);
  eyes("edin", 0, 8, c.look9);
  tl.set(q("edin", "pglow"), { opacity: 1 }, c.look9);
  head("edin", 6, c.look9 + 0.2, 0.15);
  head("edin", -2, c.look9 + 0.4, 0.15);
  K.mood("edin", "happy", c.look9 + 0.3);

  // v10 (the host pops in from the right, mic up) "48?" — Kenan, still pointing, shakes his head; the wrong-answer buzzer;
  // the host deflates and slides back out
  K.show("host2", c.host10, true);
  tl.fromTo("#host2", { x: 1700 - 80 }, { x: 1460 - 80, duration: 0.3, ease: "back.out(1.6)", ...IR }, c.host10);
  hostPoint("host2", c.host10 + 0.25, 100, 0.2);
  eyes("host2", -8, 0, c.host10);
  K.mood("kenan", "bored", c.shake10 - 0.1);
  tl.fromTo(q("kenan", "head"), { rotation: 0 }, { rotation: -7, svgOrigin: "80 170", duration: 0.1, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.shake10);
  K.mood("host2", "bored", c.wrong10);
  tl.to(q("host2", "ptLg"), { rotation: 10, svgOrigin: "28 198", duration: 0.25, ease: "power2.in" }, c.wrong10 + 0.05);
  tl.to(q("host2", "upper"), { y: 14, duration: 0.25, ease: "power2.out" }, c.wrong10 + 0.05);
  tl.to("#host2", { x: 1760 - 80, duration: 0.35, ease: "power2.in" }, c.hostOut10);
  K.show("host2", c.hostOut10 + 0.4, false);
  arm("kenan", "R", 0, c.hostOut10, 0.2);
  K.mood("kenan", "happy", c.hostOut10);

  // v11 "Cijena je već u Chairu." — one pull back to the street (the sign readable); the glass CTA after the last word
  K.cam(S.W11, c.out11, c.card - c.out11, "power2.inOut");
  K.cam(S.W11b, c.card, TOTAL - c.card, "sine.inOut");
  K.mood("adnan", "happy", c.out11);

  /* ====================================== END BEATS ====================================== */

  K.captions();
  { const cw = document.querySelectorAll("#caps .cw"), last = cw[cw.length - 1]; tl.to(last, { autoAlpha: 0, duration: 0.1, ease: "power1.in" }, c.card - 0.1); }
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main");
})();
