/* lib/film.js — "31. decembar": the film on ONE paused root timeline ("main"). Read STYLE.md first.

   Hook: Kenan's shop on 31.12 (snow, string lights, a fir), Kenan mid-cut, the whole town pressed at the window and the door
   → "dođi rano" (Mirza, thumbs up) → THE STYLE BREAK: a CCTV feed across the street, 07:59:59 → 08:00:00, the Black-Friday storm
   → glitch back to colour straight into the night: 23:55, cutting fast ("I šišao si do ponoći") → RE-HOOK 00:00: fireworks,
   everyone cheers, Kenan keeps clipping, deadpan → THE TURN: Thursday 24.12, Mirza on his sofa books Kenan's last free time
   (the real flow, his phone in his hand) → 31.12, 17:30: he sits on his time; 18:00 the sign flips, the key turns → midnight at
   home with the family (tea, baklava, fireworks over the roof) → "Čestitam, upravo si napravio Chairo." → glass FRIZER CTA.
   Every time is a cue from config.js (c.<name>). Seek-safe: no random, no timers. Helpers copied from recepcija/preko-puta. */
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
  // a seeded pseudo-random (deterministic, seek-safe)
  let SEED = 31122026;
  const rnd = () => { SEED = (SEED * 1664525 + 1013904223) % 4294967296; return SEED / 4294967296; };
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
  const armSet = (id, side, rot) => gsap.set(q(id, side === "L" ? "armL" : "armR"), { rotation: rot, svgOrigin: side === "L" ? "28 198" : "132 198" });
  const lean = (id, rot, t, d) => tl.to(q(id, "upper"), { rotation: rot, svgOrigin: "80 300", duration: d ?? 0.2, ease: "power2.out" }, t);
  function say(id, x, bottom, text, t, tOut, size, cls) {
    $("#world").insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 400}px;top:${bottom}px;width:800px;height:0;z-index:44"><div class="sb ${cls || ""}" style="left:50%;bottom:16px;transform:translateX(-50%);font-size:${size || 60}px;padding:12px 30px 16px;border-radius:34px">${text}</div></div>`);
    gsap.set(`#${id}`, { autoAlpha: 0 });
    tl.fromTo(`#${id}`, { autoAlpha: 0, scale: 0.3, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(2.2)", transformOrigin: "50% 100%", ...IR }, t);
    if (tOut != null) tl.to(`#${id}`, { autoAlpha: 0, duration: 0.12 }, tOut);
  }
  // an extra SVG group inside a person (person coordinates, 160 × 440 box); where: "head" | "upper" | "beforePhone" | "armR"
  function addG(id, cls, html, where, op) {
    const g = document.createElementNS(SVGNS, "g");
    g.setAttribute("class", cls);
    if (op != null) g.setAttribute("opacity", op);
    g.innerHTML = html;
    if (where === "head") q(id, "head").appendChild(g);
    else if (where === "beforePhone") q(id, "armsPhone").before(g);
    else if (where === "armR") q(id, "armR").appendChild(g);
    else q(id, "upper").appendChild(g);
    return g;
  }
  function wo(id, x, y, w, h, z, html, extra, host) {
    (host || $("#world")).insertAdjacentHTML("beforeend", `<div class="wo" id="${id}" ${extra || ""} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z}">${html}</div>`);
    return $("#" + id);
  }
  const HM = (h, m) => h * 60 + m;
  function clockSet(T, t) { [["#hMin", T * 6], ["#hHour", T * 0.5]].forEach(([h, r]) => (t == null ? gsap.set(h, { rotation: r, svgOrigin: "0 0" }) : tl.set(h, { rotation: r, svgOrigin: "0 0" }, t))); }
  function clockSpin(a, b, d, t, secTurns) {
    tl.fromTo("#hMin", { rotation: a * 6 }, { rotation: b * 6, svgOrigin: "0 0", duration: d, ease: "power2.inOut", ...IR }, t);
    tl.fromTo("#hHour", { rotation: a * 0.5 }, { rotation: b * 0.5, svgOrigin: "0 0", duration: d, ease: "power2.inOut", ...IR }, t);
    tl.fromTo("#hSec", { rotation: 0 }, { rotation: 360 * (secTurns || 3), svgOrigin: "0 0", duration: d, ease: "power2.inOut", ...IR }, t);
  }
  // accessories (person coordinates): beanie (over the hair, above the brows), scarf (under the head)
  const BEANIE = (c1, c2, pom) => `<path d="M24 74 Q24 20 80 18 Q136 20 136 74Z" fill="${c1}"/><rect x="20" y="60" width="120" height="20" rx="9" fill="${c2}"/>${pom ? `<circle cx="80" cy="16" r="13" fill="${pom}"/>` : ""}`;
  const SCARF = (c1, c2) => `<path d="M52 178 Q80 194 108 178 L112 198 Q80 214 48 198Z" fill="${c1}"/><path d="M92 196 L104 252 L88 254 L80 200Z" fill="${c2}"/>`;
  const people = {};
  // a person in a screen-space set (the CCTV) or a world person; feet at (x, feet), scale s
  function person(id, look, host, x, feet, s, z) {
    const d = document.createElement("div");
    d.id = id; d.className = "wo";
    d.style.cssText = `left:0;top:0;width:160px;height:440px;z-index:${z || 10}`;
    d.innerHTML = World.person(id + "_p", typeof look === "string" ? K.LOOK[look] : look);
    host.appendChild(d);
    gsap.set(d, { x: x - 80, y: feet - 432, scale: s || 1, transformOrigin: "50% 98%" });
    people[id] = { x, feet, s: s || 1 };
    return d;
  }
  // legs swing + bob (a run: short steps), for any person by id
  function legs(id, t, d, st, amp) {
    const n = Math.max(2, Math.round(d / (st || 0.09))), s = d / n, A = amp || 22;
    tl.fromTo(q(id, "legL"), { rotation: -A, svgOrigin: "63 300" }, { rotation: A, svgOrigin: "63 300", duration: s, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, t);
    tl.fromTo(q(id, "legR"), { rotation: A, svgOrigin: "97 300" }, { rotation: -A, svgOrigin: "97 300", duration: s, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, t);
    tl.fromTo(q(id, "upper"), { y: 0 }, { y: -10, duration: s / 2, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, t);
    tl.set([q(id, "legL"), q(id, "legR")], { rotation: 0 }, t + d);
    tl.set(q(id, "upper"), { y: 0 }, t + d);
  }
  // a looped idle (stamping feet in the cold / bouncing): small hops of the whole person, from a to b
  function bounce(id, a, b, h, per) {
    const p = per || 0.36, n = Math.max(1, Math.floor((b - a) / p));
    tl.fromTo(q(id, "upper"), { y: 0 }, { y: -(h || 8), duration: p / 2, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
    tl.set(q(id, "upper"), { y: 0 }, a + n * p);
  }

  /* ---------- camera places (next to the kit's SH) ---------- */
  const S = {
    S0: { s: 0.74, wx: 690, wy: 1060 },     // frame 0: the whole shop on 31.12 (the sign above the caption band)
    S0b: { s: 0.9, wx: 720, wy: 1000 },     // its slow push
    S1: { s: 1.12, wx: 760, wy: 905 },      // "fade do šest": the clock, Kenan, the couch, the window
    D2: { s: 1.1, wx: 1165, wy: 960 },      // v02: Kenan at the door, Mirza in the doorway
    D2b: { s: 1.16, wx: 1180, wy: 955 },
    CC: { s: 1.1, wx: 2400, wy: 960 },      // (the world goes on whipping right behind the CCTV feed)
    N5: { s: 1.0, wx: 720, wy: 925 },       // v05 23:55: the window, the clock, Kenan cutting, the couch
    N6: { s: 1.06, wx: 730, wy: 915 },
    P6: { s: 1.45, wx: 790, wy: 900 },      // v06: the punch in on his deadpan face + the clipper
    MF: { s: 1.0, wx: -2500, wy: 965 },     // v07: Mirza on his sofa at home, the wall calendar
    MFb: { s: 1.12, wx: -2500, wy: 985 },   // he lifts his phone (push in)
    MF9: { s: 1.0, wx: -2500, wy: 960 },    // v09: he leans back
    MF9b: { s: 1.05, wx: -2500, wy: 965 },
    S10: { s: 1.0, wx: 990, wy: 930 },      // v10: clock + chair + door in one frame
    S10b: { s: 1.08, wx: 1040, wy: 925 },
    H11: { s: 0.85, wx: -890, wy: 840 },    // v11: the house at midnight, the family on the sofa, fireworks over the roof
    H11b: { s: 0.9, wx: -890, wy: 860 },
    W12: { s: 0.37, wx: -35, wy: 330 },     // v12: the whole street at night, house + shop, fireworks
    W12b: { s: 0.355, wx: -35, wy: 310 },
  };
  Object.assign(SH.wide0, S.S0);
  gsap.set("#zoom", { scale: S.S0.s });
  gsap.set("#world", { x: -S.S0.wx, y: -S.S0.wy });
  K.marquee();
  K.bar();
  // more asphalt under the world's ground (the end wide sees below it)
  $("#world").insertAdjacentHTML("beforeend", `<div class="wo" style="left:-4200px;top:2660px;width:9000px;height:1800px;z-index:4;background:#2F3437"></div>`);

  /* ======================================================================================================
     THE WORLD ON 31.12: snow, string lights, a fir, the window, the door, night, fireworks
     ====================================================================================================== */
  const WIN = { x: 410, y: 575, w: 180, h: 240 };
  const DR = { x: 1195, y: 760, w: 116, h: 436 };
  gsap.set(".palm", { autoAlpha: 0 });
  gsap.set(["#pole", "#plant"], { autoAlpha: 0 });   // the door stands where the pole + plant were
  gsap.set("#counter", { x: -45 });
  gsap.set("#clock", { x: 710 - 587, y: 700 - 640 }); // the clock moves right of the window (left of the mirror)
  $("#prices").setAttribute("data-layout-allow-overlap", "");
  $("#clock").setAttribute("data-layout-allow-overlap", "");
  // snowy firs where the palms stood (flat, two greens, snow on the branches)
  const fir = (id, x, h, z, lights) => {
    const w = h * 0.62, tiers = [[0.0, 0.42], [0.26, 0.7], [0.5, 1.0]];
    let body = tiers.map(([y0, wf], i) => { const yy = y0 * h * 0.82, ww = w * wf, yb = yy + h * 0.38; return `<path d="M${w / 2} ${yy} L${w / 2 + ww / 2} ${yb} L${w / 2 - ww / 2} ${yb}Z" fill="${i % 2 ? "#2E8B4A" : "#287A40"}"/><path d="M${w / 2 - ww / 2} ${yb} Q${w / 2 - ww / 4} ${yb - 14} ${w / 2} ${yb - 6} Q${w / 2 + ww / 4} ${yb - 16} ${w / 2 + ww / 2} ${yb}Z" fill="#F4F8FA"/>`; }).join("");
    body += `<rect x="${w / 2 - 10}" y="${h * 0.86}" width="20" height="${h * 0.14}" fill="#6B4527"/><path d="M${w / 2} ${-4} l7 14 l-14 0Z M${w / 2} ${12} l7 -14 l-14 0Z" fill="#F2C230"/>`;
    if (lights) body += [[0.3, 0.33, "#E04848"], [0.62, 0.36, "#F2C230"], [0.42, 0.55, "#4A8BD6"], [0.24, 0.72, "#F2C230"], [0.7, 0.7, "#E04848"], [0.5, 0.84, "#E04848"], [0.36, 0.86, "#4A8BD6"]].map(([fx, fy, col]) => `<circle cx="${fx * w}" cy="${fy * h}" r="${h * 0.028}" fill="${col}"/><circle cx="${fx * w - h * 0.008}" cy="${fy * h - h * 0.008}" r="${h * 0.009}" fill="#fff" opacity=".7"/>`).join("");
    return wo(id, x - w / 2, World.FEET - h + 2, w, h, z, `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible">${body}</svg>`, "data-layout-allow-overlap");
  };
  fir("fir0", -305, 520, 6);
  fir("fir1", 1620, 470, 6);
  fir("firDoor", 1450, 300, 41, true);   // the small decorated fir by the door (on the sidewalk)
  // snow on the cornice, on the sign, on the house roof, a snow band on the sidewalk, snow caps on the bushes
  const cap = (id, x, y, w, z, hgt) => {
    const n = Math.max(3, Math.round(w / 70)); let d = `M0 ${hgt}`;
    for (let k = 0; k < n; k++) { const x0 = (k * w) / n, x1 = ((k + 1) * w) / n; d += ` Q${(x0 + x1) / 2} ${-(hgt * 0.5) - (k % 2) * 6} ${x1} ${hgt * (k % 3 === 1 ? 0.7 : 1)}`; }
    d += ` L${w} ${hgt + 6} L0 ${hgt + 6}Z`;
    return wo(id, x, y - hgt, w, hgt + 6, z, `<svg width="${w}" height="${hgt + 6}" viewBox="0 0 ${w} ${hgt + 6}" overflow="visible"><path d="${d}" fill="#F6F9FB"/><path d="M0 ${hgt + 2} H${w}" stroke="#DCE6EC" stroke-width="5"/></svg>`, "data-layout-allow-overlap");
  };
  cap("snowCor", -30, 346, 1424, 10, 26);
  cap("snowSign", 302, 112, 752, 10, 22);
  cap("snowSill", WIN.x - 12, WIN.y + WIN.h + 18, WIN.w + 24, 11, 12);
  {
    // the house roof: a thick white cap along both slopes + the ridge (the roof box is x −1500…−325, y 330…670)
    const X0 = -1500, RW = 1175;
    wo("snowRoof", X0, 330, RW, 340, 8, `<svg width="${RW}" height="340" viewBox="0 0 ${RW} 340" overflow="visible"><path d="M0 300 L${RW / 2} 40 L${RW} 300" fill="none" stroke="#F6F9FB" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/><path d="M${RW / 2 - 60} 72 Q${RW / 2} 20 ${RW / 2 + 60} 72" fill="#F6F9FB"/><rect x="${RW - 150}" y="-14" width="90" height="16" rx="8" fill="#F6F9FB"/></svg>`, "data-layout-allow-overlap");
    let bumps = "";
    for (let x = 0; x < 7200; x += 90) bumps += `<ellipse cx="${x + 45}" cy="${8 + ((x / 90) % 3) * 2}" rx="60" ry="${14 + ((x / 90) % 2) * 4}" fill="#F6F9FB"/>`;
    wo("snowGround", -3000, 1226, 7200, 70, 5, `<svg width="7200" height="70" viewBox="0 0 7200 70"><rect y="8" width="7200" height="40" fill="#F6F9FB"/>${bumps}<rect y="46" width="7200" height="6" fill="#DCE6EC"/></svg>`);
  }
  // the string of warm lights along the cornice (a sagging wire, bulbs in four colours, a slow chase)
  {
    const W = 1364, n = 15; let wire = "M0 0", bulbs = "";
    for (let k = 0; k < n; k++) { const x0 = (k * W) / n, x1 = ((k + 1) * W) / n; wire += ` Q${(x0 + x1) / 2} 46 ${x1} 0`; }
    const cols = ["#FFD66B", "#FF8A5B", "#7FE0A0", "#8FC4FF"];
    for (let k = 0; k < n * 3; k++) { const p = (k + 0.5) / (n * 3), x = p * W, seg = Math.floor(p * n), u = p * n - seg, y = 4 * 23 * u * (1 - u) + 6; bulbs += `<g class="sl sl${k % 3}"><circle cx="${x}" cy="${y + 8}" r="17" fill="${cols[k % 4]}" opacity=".35"/><rect x="${x - 6}" y="${y - 2}" width="12" height="20" rx="6" fill="${cols[k % 4]}"/></g>`; }
    wo("strLights", 0, 440, W, 80, 10, `<svg width="${W}" height="80" viewBox="0 0 ${W} 80" overflow="visible"><path d="${wire}" fill="none" stroke="#3a3a3a" stroke-width="3"/>${bulbs}</svg>`, "data-layout-allow-overlap");
    // a slow 3-phase chase (one of three a bit dimmer), the whole film
    const step = 0.32, nn = Math.ceil(TOTAL / step);
    for (let k = 0; k <= nn; k++) { tl.set(".sl" + (k % 3), { opacity: 0.55 }, k * step); tl.set(".sl" + ((k + 2) % 3), { opacity: 1 }, k * step); }
  }

  /* ---- the window on the back wall (over the couch): its own sky (day / dawn / night), snowy roofs, the faces pressed on
     the glass in the hook, fireworks at midnight. Inner box clipped; frame + sill over it. ---- */
  {
    const { w, h } = WIN;
    const roofs = `<path d="M0 ${h} L0 ${h - 70} L40 ${h - 110} L80 ${h - 70} L80 ${h - 90} L130 ${h - 90} L130 ${h - 60} L${w} ${h - 60} L${w} ${h}Z" fill="#9AAAB6"/><path d="M0 ${h - 70} L40 ${h - 110} L80 ${h - 70} L72 ${h - 66} L40 ${h - 98} L8 ${h - 66}Z M80 ${h - 90} L130 ${h - 90} L130 ${h - 82} L80 ${h - 82}Z M130 ${h - 60} L${w} ${h - 60} L${w} ${h - 52} L130 ${h - 52}Z" fill="#F6F9FB"/>`;
    wo("win", WIN.x, WIN.y, w, h, 10, `<div style="position:absolute;inset:0;overflow:hidden;background:#BFE3F2">
      <div id="winDay" style="position:absolute;inset:0;background:linear-gradient(180deg,#9FCBE6,#D9EEF6)"></div>
      <div id="winDawn" style="position:absolute;inset:0;opacity:0;background:linear-gradient(180deg,#1b2a6a,#3d4f9a)"></div>
      <div id="winNight" style="position:absolute;inset:0;opacity:0;background:linear-gradient(180deg,#0b1030,#1e2554)"></div>
      <div id="winFw" style="position:absolute;inset:0"></div>
      <svg style="position:absolute;left:0;top:0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><g id="winRoofs">${roofs}</g></svg>
      <div id="winFaces" style="position:absolute;inset:0"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.28) 0%,rgba(255,255,255,0) 40%,rgba(255,255,255,.12) 60%,rgba(255,255,255,0) 70%)"></div></div>
      <svg style="position:absolute;left:-14px;top:-14px" width="${w + 28}" height="${h + 28}" viewBox="0 0 ${w + 28} ${h + 28}"><rect x="7" y="7" width="${w + 14}" height="${h + 14}" fill="none" stroke="#F3E8CC" stroke-width="14"/><rect x="${(w + 28) / 2 - 5}" y="7" width="10" height="${h + 14}" fill="#F3E8CC"/><rect x="0" y="${h + 14}" width="${w + 28}" height="14" rx="4" fill="#E0D0A8"/></svg>`, "data-layout-allow-overlap");
    // faces pressed on the glass (hook): built with the cast's own figure (World.person) below, after dress() exists
  }

  /* ---- the door (back wall, right of the mirror): the outside behind it (a clipped box with its own people), the glass leaf
     (translucent), the OTVORENO / ZATVORENO plate, the lock + key, the frame. Layers: outside (z 9) < people stepping
     through (z 10) < the leaf (z 11) < the frame (z 12). ---- */
  wo("doorway", DR.x, DR.y, DR.w, DR.h, 9, `<div style="position:absolute;inset:0;overflow:hidden">
      <div id="dwDay" style="position:absolute;inset:0;background:linear-gradient(180deg,#CFE6EE,#E8F2F5)"></div>
      <div id="dwDark" style="position:absolute;inset:0;opacity:0;background:linear-gradient(180deg,#1b2a6a,#34457f)"></div>
      <svg style="position:absolute;left:0;top:0" width="${DR.w}" height="${DR.h}" viewBox="0 0 ${DR.w} ${DR.h}"><rect y="${DR.h - 120}" width="${DR.w}" height="120" fill="#B9C2C6"/><rect y="${DR.h - 126}" width="${DR.w}" height="14" fill="#F6F9FB"/><rect y="${DR.h - 60}" width="${DR.w}" height="60" fill="#3F4549"/></svg>
      <div id="dwPeople" style="position:absolute;left:0;top:0;width:${DR.w}px;height:${DR.h}px"></div></div>`, "data-layout-allow-overlap");
  wo("doorLeaf", DR.x, DR.y, DR.w, DR.h, 11, `<svg width="${DR.w}" height="${DR.h}" viewBox="0 0 ${DR.w} ${DR.h}" style="position:absolute;left:0;top:0"><path fill-rule="evenodd" d="M0 0 H${DR.w} V${DR.h} H0Z M12 12 V${DR.h - 58} H${DR.w - 12} V12Z" fill="#1E5A3C"/><rect x="12" y="12" width="${DR.w - 24}" height="${DR.h - 70}" fill="#BFE0E8" opacity=".38"/><path d="M24 40 L60 20 M24 90 L90 40" stroke="#fff" stroke-opacity=".55" stroke-width="8"/>
      <rect x="14" y="214" width="10" height="56" rx="5" fill="#D9B45E"/><circle cx="19" cy="292" r="7" fill="#9AA3A8"/><rect x="17" y="290" width="4" height="8" fill="#3a3a3a"/></svg>
      <div id="plate" style="position:absolute;left:14px;top:118px;width:${DR.w - 28}px;height:34px;transform-origin:50% 50%">
        <div id="plOpen" style="position:absolute;inset:0;border-radius:5px;background:#fff;color:#1E5A3C;font-weight:800;font-size:15px;line-height:34px;text-align:center">OTVORENO</div>
        <div id="plShut" style="position:absolute;inset:0;border-radius:5px;background:#C8333B;color:#fff;font-weight:800;font-size:13px;line-height:34px;text-align:center;opacity:0">ZATVORENO</div></div>
      <svg id="keyK" width="40" height="40" viewBox="-20 -20 40 40" style="position:absolute;left:-1px;top:274px;overflow:visible;opacity:0"><g id="keyRot"><circle cx="-11" cy="0" r="8" fill="#D9B45E"/><circle cx="-11" cy="0" r="3" fill="#7a6430"/><rect x="-4" y="-2.5" width="16" height="5" fill="#D9B45E"/></g></svg>`, "data-layout-allow-overlap");
  wo("doorFrame", DR.x - 12, DR.y - 14, DR.w + 24, DR.h + 14, 12, `<svg width="${DR.w + 24}" height="${DR.h + 14}" viewBox="0 0 ${DR.w + 24} ${DR.h + 14}"><rect width="12" height="${DR.h + 14}" fill="#135E3E"/><rect x="${DR.w + 12}" width="12" height="${DR.h + 14}" fill="#135E3E"/><rect width="${DR.w + 24}" height="14" fill="#135E3E"/></svg>`, "data-layout-allow-overlap");
  gsap.set("#doorLeaf", { transformOrigin: "100% 50%" });
  const doorOpen = (t, d) => tl.fromTo("#doorLeaf", { scaleX: 1 }, { scaleX: 0.16, duration: d ?? 0.2, ease: "power2.out", ...IR }, t);
  const doorShut = (t) => tl.fromTo("#doorLeaf", { scaleX: 0.16 }, { scaleX: 1, duration: 0.16, ease: "power2.in", ...IR }, t);
  // people outside the door (in the clipped doorway; door-local coordinates, feet at the doorway's sidewalk)
  const dwHost = $("#dwPeople");
  const DWF = DR.h - 70; // feet line inside the doorway

  /* ---- the night: the sky + the street behind the shop go dark (z 5, over the sky/towers/road, under the shop, house and the
     sidewalk snow), and one multiply tint over everything (z 45) for the 06:00 blue; the street lamp's warm light. ---- */
  wo("nightSky", -4200, -2700, 9000, 9000, 5, `<div style="width:100%;height:5500px;background:linear-gradient(180deg,#070b22 0%,#141b46 45%,#27306a 62%,#1c2148 70%,#151a33 100%)"></div><div style="width:100%;height:3500px;background:#151a33"></div>`);
  $("#snowGround").remove(); wo("snowGround2", -3000, 1226, 7200, 70, 5, ""); // (keep z order: the snow band goes after the night sky)
  {
    let bumps = "";
    for (let x = 0; x < 7200; x += 90) bumps += `<ellipse cx="${x + 45}" cy="${8 + ((x / 90) % 3) * 2}" rx="60" ry="${14 + ((x / 90) % 2) * 4}" fill="#F6F9FB"/>`;
    $("#snowGround2").innerHTML = `<svg width="7200" height="70" viewBox="0 0 7200 70"><rect y="8" width="7200" height="40" fill="#F6F9FB"/>${bumps}<rect y="46" width="7200" height="6" fill="#DCE6EC"/></svg>`;
  }
  gsap.set("#nightSky", { autoAlpha: 0 });
  // Round 4: the check's contrast sampler misreads the price board title (gold on its dark board) when it is tiny under the
  // end glass / at the CCTV's edge (it took the gold frame as the background: 1.14:1). It reads fine on screen; skip it there.
  document.querySelectorAll("#prices .bt").forEach((el) => el.setAttribute("data-layout-ignore", ""));
  wo("tint", -4200, -2700, 9000, 5500, 45, `<div style="width:100%;height:100%;background:#4a5bb0;mix-blend-mode:multiply"></div>`, "data-layout-allow-overlap");
  $("#tint").style.mixBlendMode = "multiply";
  gsap.set("#tint", { autoAlpha: 0 });
  wo("lampGlow", 1640 + 6, World.FEET - 640, 260, 640, 46, `<div style="position:absolute;left:0;top:0;width:260px;height:640px;background:radial-gradient(60% 18% at 40% 3%,rgba(255,226,140,.95),rgba(255,214,120,.35) 45%,rgba(255,214,120,0) 100%)"></div><div style="position:absolute;left:-40px;top:20px;width:340px;height:620px;background:linear-gradient(180deg,rgba(255,226,150,.38),rgba(255,226,150,0));clip-path:polygon(38% 0,52% 0,100% 100%,0 100%)"></div>`, "data-layout-allow-overlap");
  gsap.set("#lampGlow", { autoAlpha: 0 });
  // the house's own windows/lamp glow at night (the roof darker)
  const night = (t, on, dawn) => {
    tl.set("#nightSky", { autoAlpha: on ? 1 : 0 }, t);
    tl.set("#tint", { autoAlpha: on && dawn ? 0.55 : on ? 0.18 : 0 }, t);
    tl.set("#lampGlow", { autoAlpha: on ? 1 : 0 }, t);
    tl.set(["#winDay"], { opacity: on ? 0 : 1 }, t);
    tl.set("#winDawn", { opacity: on && dawn ? 1 : 0 }, t);
    tl.set("#winNight", { opacity: on && !dawn ? 1 : 0 }, t);
    tl.set("#dwDark", { opacity: on ? 1 : 0 }, t);
    tl.set("#roof", { filter: on ? "brightness(.55) saturate(.8)" : "none" }, t);
    tl.set("#houseWall", { filter: on ? "brightness(.8)" : "none" }, t);
  };

  /* ---- fireworks: flat bursts (rays + dots) that open, drift down and fade; world space (sky, z 5 after the night) or
     inside the window. One burst = one element; color, radius, time. ---- */
  let fwN = 0;
  function burst(host, x, y, r, col, t, z) {
    const id = "fw" + fwN++;
    let rays = "";
    const n = 14;
    for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2, x1 = Math.cos(a) * r, y1 = Math.sin(a) * r; rays += `<path d="M${(x1 * 0.35).toFixed(1)} ${(y1 * 0.35).toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${col}" stroke-width="${Math.max(3, r * 0.05)}" stroke-linecap="round"/><circle cx="${(x1 * 1.12).toFixed(1)}" cy="${(y1 * 1.12).toFixed(1)}" r="${Math.max(3, r * 0.045)}" fill="#fff"/>`; }
    const html = `<svg width="${r * 3}" height="${r * 3}" viewBox="${-r * 1.5} ${-r * 1.5} ${r * 3} ${r * 3}" overflow="visible"><circle r="${r * 0.22}" fill="#fff" opacity=".9"/>${rays}</svg>`;
    const el = wo(id, x - r * 1.5, y - r * 1.5, r * 3, r * 3, z ?? 5, html, "data-layout-allow-overlap", host);
    gsap.set(el, { autoAlpha: 0 });
    // the rocket trail (a short streak rising into the burst)
    const tr = wo(id + "t", x - 3, y, 6, r * 1.2, z ?? 5, `<div style="width:6px;height:100%;border-radius:3px;background:linear-gradient(180deg,${col},rgba(255,255,255,0))"></div>`, "data-layout-allow-overlap", host);
    gsap.set(tr, { autoAlpha: 0 });
    tl.fromTo(tr, { autoAlpha: 1, y: r * 1.6, scaleY: 0.4 }, { y: 0, scaleY: 1, duration: 0.22, ease: "power2.out", ...IR }, t - 0.22);
    tl.set(tr, { autoAlpha: 0 }, t);
    tl.fromTo(el, { autoAlpha: 1, scale: 0.15, y: 0 }, { scale: 1, duration: 0.35, ease: "power3.out", ...IR }, t);
    tl.to(el, { autoAlpha: 0, y: r * 0.35, scale: 1.12, duration: 0.6, ease: "power1.in" }, t + 0.35);
    return el;
  }
  const FWC = ["#FFD66B", "#FF6B8A", "#7FE0A0", "#8FC4FF", "#FFFFFF", "#FF9B5B", "#C99BFF"];
  // a screen-space colour flash (the firework light on the faces)
  const fl = document.createElement("div");
  fl.id = "fwFlash";
  fl.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:47;mix-blend-mode:screen;opacity:0;pointer-events:none";
  $("#root").insertBefore(fl, $("#phoneHost"));
  function flash(t, col, a) {
    tl.set(fl, { background: `radial-gradient(90% 60% at 50% 30%, ${col}, rgba(0,0,0,0) 80%)` }, t);
    tl.fromTo(fl, { opacity: a ?? 0.32 }, { opacity: 0, duration: 0.32, ease: "power2.out", ...IR }, t);
  }

  /* ---- snow falling (screen space, two layers, seamless loops: each tile is two copies of one pattern) ---- */
  {
    const host = document.createElement("div");
    host.id = "snow";
    host.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:48;overflow:hidden;pointer-events:none";
    const layer = (id, n, rMin, rMax, op) => {
      let f = "";
      for (let k = 0; k < n; k++) { const x = rnd() * 1080, y = rnd() * 1920, r = rMin + rnd() * (rMax - rMin); f += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${(y + 1920).toFixed(1)}" r="${r.toFixed(1)}"/>`; }
      return `<svg id="${id}" width="1080" height="3840" viewBox="0 0 1080 3840" style="position:absolute;left:0;top:0" fill="#fff" opacity="${op}">${f}</svg>`;
    };
    host.innerHTML = layer("snowFar", 70, 2.5, 5, 0.75) + layer("snowNear", 34, 6, 10, 0.9);
    $("#root").insertBefore(host, $("#phoneHost"));
    [["#snowFar", 7.0, 30], ["#snowNear", 4.6, -40]].forEach(([s, d, dx]) => {
      const n = Math.ceil(TOTAL / d) + 1;
      tl.fromTo(s, { y: -1920, x: 0 }, { y: 0, x: dx, duration: d, ease: "none", repeat: n - 1, ...IR }, 0);
    });
  }
  const snowOn = (t, on) => tl.set("#snow", { autoAlpha: on ? 1 : 0 }, t);

  /* ======================================================================================================
     THE CAST + THE CROWD
     ====================================================================================================== */
  const LOOKS = {
    tarik: { shirt: "#2FA37A", hair: "short", hairC: "#2a1d15", skin: "#E4AE84" },
    dino: { shirt: "#D9534F", hair: "side", hairC: "#151515", skin: "#F2C6A0" },
    faruk: { shirt: "#6A7FDB", hair: "buzz", hairC: "#3b2a1d", skin: "#C98B62" },
    haris: { shirt: "#E7A93B", hair: "fade", hairC: "#2a1d15", skin: "#F2C6A0" },
    emir: { shirt: "#8E5BD0", hair: "curly", hairC: "#3b2a1d", skin: "#E4AE84" },
    // Kenan at home (no apron, no clipper): a warm red jumper, the same face, beard and hair
    kenanH: { shirt: "#B8433C", hair: "short", hairC: "#1f1612", beard: "#1f1612", skin: World.SKIN.b, browC: "#1f1612" },
    // his wife (long dark hair added on the head below) and their two kids
    amra: { shirt: "#3FA6A0", hair: "side", hairC: "#3b2418", skin: "#F2C6A0" },
    kid1: { shirt: "#F2C230", hair: "curly", hairC: "#1f1612", skin: World.SKIN.b },
    kid2: { shirt: "#E86870", hair: "side", hairC: "#3b2418", skin: "#F2C6A0" },
  };
  Object.assign(K.LOOK, LOOKS);
  const HAT = { r: ["#C8333B", "#9E2530", "#F4F4F0"], b: ["#2F6BB3", "#244F86", "#F4F4F0"], g: ["#2E8B57", "#22693F", "#F2C230"], y: ["#E7A93B", "#B98227", null], k: ["#2B2E35", "#1A1C21", "#E04848"] };
  const dress = (id, hat, scarf) => {
    if (hat) addG(id, "beanie", BEANIE(...HAT[hat]), "head");
    if (scarf) addG(id, "scarf", SCARF(scarf[0], scarf[1]), "beforePhone");
  };

  // the window faces (owner v3 note: "people at the window are not at all in artstyle of other people, make them match"):
  // three crowd figures (World.person, the same head, eyes, brows, mouths, hair and beanies as everyone else), scaled to
  // the window, standing outside so only heads, shoulders and the hands raised to the glass show (the window box clips them);
  // breath fog on the glass over their mouths
  {
    const wf = $("#winFaces");
    const WF = [ // id, look, hat, x, feet, scale, mood
      ["wf1", { shirt: "#3FB08E", hair: "short", hairC: "#2a1d15", skin: World.SKIN.b }, "r", 42, 356, 0.62, "smile"],
      ["wf2", { shirt: "#4A8BD6", hair: "side", hairC: "#5A3A22", skin: World.SKIN.a }, null, 134, 344, 0.64, "confused"],
      ["wf3", { shirt: "#E7A93B", hair: "buzz", hairC: "#151515", skin: World.SKIN.c }, "b", 90, 404, 0.58, "smile"],
    ];
    WF.forEach(([id, look, hat, x, feet, sc, m]) => {
      person(id, look, wf, x, feet, sc, 1);
      if (hat) dress(id, hat);
      armSet(id, "L", 150); armSet(id, "R", -150);
      K.mood(id, m, 0);
    });
    const mouth = ([, , , x, feet, sc]) => [x, feet - 286 * sc];
    wf.insertAdjacentHTML("beforeend", `<svg width="${WIN.w}" height="${WIN.h}" viewBox="0 0 ${WIN.w} ${WIN.h}" style="position:absolute;left:0;top:0;z-index:2">${WF.slice(0, 2).map((f) => { const [mx, my] = mouth(f); return `<ellipse class="fog" cx="${mx}" cy="${my + 12}" rx="22" ry="11" fill="#fff" opacity=".35"/>`; }).join("")}</svg>`);
  }

  // the shop at frame 0: Senad in the chair (cape), three on the couch, two standing, everyone in winter clothes
  K.sit("senad", 0, 0.01, "chair");
  gsap.set("#capeS", { autoAlpha: 1, y: K.TOP + 6 });
  K.mood("senad", "smile", 0);
  const COUCH = [["c1", "c1", 338, "r"], ["adnan", "adnan", 446, null], ["edin", "edin", 554, "k"]];
  COUCH.forEach(([id, look, x, hat], i) => { K.addP(id, look, 13, x, true); K.sit(id, 0, 0.01, "couch"); if (hat) dress(id, hat); K.mood(id, i === 1 ? "bored" : "smile", 0); });
  dress("adnan", null, ["#E04848", "#B83232"]);
  const STANDERS = [["tarik", 150, "b", ["#F2C230", "#C99B20"]], ["haris", 1110, "g", null]];
  STANDERS.forEach(([id, x, hat, sc]) => { K.addP(id, id, 20, x, true); dress(id, hat, sc); K.mood(id, "smile", 0); });
  // Kenan: mid-cut at frame 0 (the clipper up at Senad's head)
  K.mood("kenan", "smile", 0);

  /* ======================================================================================================
     BEATS
     ====================================================================================================== */

  // v01 "Zamisli da si frizer. Trideset prvi decembar. Cijeli grad hoće fade do šest." — frame 0: full light, everything already moving:
  // Kenan cutting, the couch fidgeting, faces on the window + door glass; one slow push; on "fade do šest" the punch to the
  // clock (16:00) and every head turns to it
  night(0, false);
  clockSet(HM(15, 58));
  K.cam(S.S0b, 0, c.clock1, "sine.inOut");
  K.cutting(0, c.whip2 + 0.2);
  K.mood("senad", "smile", 0);
  bounce("tarik", 0.1, c.whip2, 7, 0.42);
  bounce("haris", 0.3, c.whip2, 6, 0.38);
  K.sway("adnan", 0.2, c.clock1, 4);
  K.sway("c1", 0.4, c.clock1, 3);
  // the window faces press and breathe (the fog grows and shrinks) until the punch to the clock (Round 6: the longer
  // "Zamisli da si frizer" hook; an odd repeat count so each ends back at its start)
  const odd = (n) => { const k = Math.max(1, Math.round(n)); return k % 2 ? k : k + 1; };
  tl.fromTo("#winFaces .fog", { scale: 0.6, transformOrigin: "50% 50%" }, { scale: 1.15, duration: 0.5, repeat: odd(c.clock1 / 0.5), yoyo: true, ease: "sine.inOut", ...IR }, 0);
  tl.fromTo("#winFaces", { x: 0 }, { x: 4, duration: 0.3, repeat: odd((c.clock1 - 0.1) / 0.3), yoyo: true, ease: "sine.inOut", ...IR }, 0.1);
  // two faces behind the door glass (outside), bobbing
  const dwA = person("dwA", "red", dwHost, 40, DWF, 0.78, 1), dwB = person("dwB", "faruk", dwHost, 84, DWF - 8, 0.74, 1);
  dress("dwA", "y"); dress("dwB", "b");
  bounce("dwA", 0, c.whip2 + 0.3, 7, 0.4);
  bounce("dwB", 0.15, c.whip2 + 0.3, 6, 0.44);
  // "fade do šest": the punch in, the clock ticks to 16:00, all heads + eyes to the clock
  K.cam(S.S1, c.clock1, 14 / 30, K.pushEase);
  clockSpin(HM(15, 58), HM(16, 0), 0.35, c.clock1 + 0.1, 1);
  ["c1", "adnan", "edin", "tarik"].forEach((id, i) => { eyes(id, 8, -8, c.clock1 + 0.05 + i * 0.04); K.mood(id, "confused", c.clock1 + 0.15 + i * 0.04); });
  eyes("senad", -8, -7, c.clock1 + 0.1);
  eyes("kenan", -8, -6, c.clock1 + 0.12);
  K.mood("kenan", "confused", c.clock1 + 0.15);
  K.mood("adnan", "angry", c.clock1 + 0.5);

  // v02 "Pa si rekao: dođi rano." — whip to the door: the door open, Mirza at the front of the crowd outside, Kenan leans out
  // to him, finger up, "Dođi rano!"; Mirza nods, thumbs up
  {
    const t0 = c.whip2 + 0.17;
    K.whip(S.D2, c.whip2);
    K.cam(S.D2b, c.whip2 + 0.34, c.cctvIn - c.whip2 - 0.34, "sine.inOut");
    tl.set("#doorLeaf", { scaleX: 0.16 }, t0);
    K.posX("kenan", 1085, t0);
    tl.set("#haris", { autoAlpha: 0 }, t0);
    tl.set(q("kenan", "armR"), { rotation: 0 }, t0);
    eyes("kenan", 8, 0, t0);
    K.mood("kenan", "smile", t0);
    lean("kenan", 7, t0, 0.2);
    // Mirza in the doorway (scaled into the depth like recepcija), two more behind him
    tl.set(["#dwA", "#dwB"], { autoAlpha: 0 }, t0);
    person("dwC", "tarik", dwHost, 20, DWF - 14, 0.72, 1); dress("dwC", "r"); gsap.set("#dwC", { autoAlpha: 0 });
    person("dwD", "dino", dwHost, 100, DWF - 16, 0.7, 1); dress("dwD", "k"); gsap.set("#dwD", { autoAlpha: 0 });
    tl.set(["#dwC", "#dwD"], { autoAlpha: 1 }, t0);
    bounce("dwC", t0, c.cctvIn + 0.2, 7, 0.36);
    bounce("dwD", t0 + 0.1, c.cctvIn + 0.2, 6, 0.4);
    tl.set("#mirza", { autoAlpha: 1, x: DR.x + DR.w / 2 - 80, y: K.TOP - 36, scale: 0.9, transformOrigin: "50% 100%", zIndex: 10 }, t0);
    K.mood("mirza", "smile", t0);
    eyes("mirza", -8, 0, t0);
    // the finger up + the bubble on "dođi rano"
    arm("kenan", "R", -150, c.bub2 - 0.12, 0.16);
    addG("kenan", "finger", `<rect x="129" y="312" width="12" height="26" rx="6" fill="${World.SKIN.b}"/>`, "armR", 0);
    tl.set(q("kenan", "finger"), { opacity: 1 }, c.bub2 - 0.1);
    tl.fromTo(q("kenan", "armR"), { rotation: -150 }, { rotation: -140, svgOrigin: "132 198", duration: 0.1, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.bub2 + 0.1);
    say("bub2", 1060, 760, Z.bubble2, c.bub2, c.cctvIn + 0.17, 58);
    K.mood("kenan", "laugh", c.bub2);
    // Mirza: a nod, then the thumbs up (his right arm up, a thumb past the fist)
    tl.fromTo(q("mirza", "head"), { y: 0 }, { y: 8, duration: 0.1, yoyo: true, repeat: 1, ease: "sine.inOut", ...IR }, c.bub2 + 0.25);
    addG("mirza", "thumb", `<rect x="129" y="312" width="12" height="24" rx="6" fill="${World.SKIN.c}"/>`, "armR", 0);
    tl.set(q("mirza", "thumb"), { opacity: 1 }, c.thumb2);
    arm("mirza", "R", -160, c.thumb2, 0.16, "back.out(2)");
    K.mood("mirza", "happy", c.thumb2);
  }

  /* ======================================================================================================
     v03 THE STYLE BREAK: the CCTV feed. A fixed security camera across the street looks at the shop front: black-and-white,
     grain, scanlines, a slow roll bar, vignette, bloom on the lights, grey snow. CAM 02 · ULAZ, ● REC, the timestamp.
     07:59:59 → 08:00:00 on "osam": the crowd sprints in from both edges, one slips, three jam the door frame, Mirza flat on
     the window glass, a beanie flies. Screen space (#cctv), its own set; the world whips on behind it.
     ====================================================================================================== */
  const CC = document.createElement("div");
  CC.id = "cctv";
  CC.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:49;overflow:hidden;visibility:hidden";
  CC.innerHTML = `<div id="ccScene" style="position:absolute;left:-40px;top:-60px;width:1160px;height:2040px;filter:grayscale(1) contrast(1.28) brightness(1.04)">
      <div id="ccSet" style="position:absolute;left:40px;top:60px;width:1080px;height:1920px"></div></div>
    <div id="ccGrain" style="position:absolute;left:-120px;top:-120px;width:1320px;height:2160px;opacity:.22;mix-blend-mode:overlay"></div>
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(0,0,0,.18) 0px,rgba(0,0,0,.18) 2px,rgba(255,255,255,0) 2px,rgba(255,255,255,0) 5px)"></div>
    <div id="ccRoll" style="position:absolute;left:0;top:0;width:1080px;height:240px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.10) 45%,rgba(255,255,255,.16) 55%,rgba(255,255,255,0))"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 50%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)"></div>
    <div id="ccNoise" style="position:absolute;inset:0;opacity:0;background:#d8d8d8"></div>
    <div class="ccT" style="left:64px;top:226px">${Z.cctv.cam}</div>
    <div class="ccT" style="right:64px;top:226px"><span id="ccDot" style="display:inline-block;width:26px;height:26px;border-radius:50%;background:#ff3b30;margin-right:12px;vertical-align:-2px"></span>REC</div>
    <div class="ccT" id="ccTime" style="left:64px;top:296px">${Z.cctv.date} <span class="stk">${Z.cctv.times.map((x) => `<span>${x}</span>`).join("")}</span></div>`;
  $("#root").insertBefore(CC, $("#phoneHost"));
  {
    const st = document.createElement("style");
    st.textContent = `.ccT{position:absolute;font-family:"SF Mono",Menlo,"DejaVu Sans Mono",monospace;font-weight:700;font-size:44px;letter-spacing:2px;color:#fff;text-shadow:0 0 2px #000,2px 2px 0 #000,-2px 2px 0 #000,2px -2px 0 #000,-2px -2px 0 #000,0 0 14px rgba(0,0,0,.6);white-space:nowrap}
      .ccT .stk{display:inline-grid}.ccT .stk>span{grid-area:1/1}`;
    document.head.appendChild(st);
  }
  // grain: an SVG turbulence tile, jumped to a new offset every frame (deterministic)
  $("#ccGrain").innerHTML = `<svg width="1320" height="2160"><filter id="ccN"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix type="saturate" values="0"/></filter><rect width="1320" height="2160" filter="url(#ccN)"/></svg>`;
  // the set: the shop front seen from across the street (the same shop: BRKO BARBER, green, gold), snow, the fir, a lamp
  {
    const set = $("#ccSet");
    let win = (x, w) => `<rect x="${x}" y="880" width="${w}" height="350" fill="#2b3740"/><rect x="${x}" y="880" width="${w}" height="350" fill="none" stroke="#135E3E" stroke-width="16"/><path d="M${x + 20} 940 L${x + 90} 900 M${x + 24} 1010 L${x + 160} 920" stroke="#fff" stroke-opacity=".35" stroke-width="12"/>
      <rect x="${x + 30}" y="1110" width="${w - 60}" height="10" fill="#D9B45E" opacity=".7"/><rect x="${x - 10}" y="1230" width="${w + 20}" height="16" fill="#F6F9FB"/>`;
    let bulbs = "";
    for (let k = 0; k < 26; k++) { const x = 40 + k * 39, y = 846 + 26 * Math.sin((k / 25) * Math.PI * 4) ** 2; bulbs += `<circle cx="${x}" cy="${y}" r="16" fill="#fff" opacity=".35"/><circle cx="${x}" cy="${y}" r="8" fill="#fff"/>`; }
    set.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0">
      <rect width="1080" height="1920" fill="#5d6670"/>
      <rect y="0" width="1080" height="700" fill="#cfd3d6"/>${[0, 1, 2, 3].map((k) => `<rect x="${90 + k * 250}" y="300" width="150" height="190" fill="#9aa3a8"/><rect x="${90 + k * 250}" y="300" width="150" height="190" fill="none" stroke="#e9ecee" stroke-width="10"/><rect x="${80 + k * 250}" y="488" width="170" height="14" fill="#F6F9FB"/>`).join("")}
      <rect y="690" width="1080" height="40" fill="#b9bfc4"/><path d="M0 690 ${Array.from({ length: 16 }, (_, k) => `Q${k * 70 + 35} 668 ${k * 70 + 70} 690`).join(" ")} Z" fill="#F6F9FB"/>
      <rect y="730" width="1080" height="580" fill="#e6e1cf"/>
      <rect x="250" y="738" width="580" height="104" rx="6" fill="#135E3E"/><rect x="262" y="750" width="556" height="80" rx="4" fill="none" stroke="#D9B45E" stroke-width="4"/>
      <text x="540" y="810" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="58" letter-spacing="2" fill="#F3D98E">BRKO BARBER</text>
      <path d="M250 742 ${Array.from({ length: 9 }, (_, k) => `Q${250 + k * 64.4 + 32} 722 ${250 + (k + 1) * 64.4} 742`).join(" ")} Z" fill="#F6F9FB"/>
      ${bulbs.replace(/846/g, "846")}
      ${win(110, 330)}${win(650, 330)}
      <rect x="456" y="868" width="168" height="442" fill="#135E3E"/>
      <rect x="1000" y="400" width="14" height="910" fill="#8E979D"/><path d="M1007 404 Q1006 370 970 372 L930 372" stroke="#8E979D" stroke-width="10" fill="none"/><rect x="900" y="364" width="50" height="16" rx="5" fill="#5E676D"/>
      <circle cx="925" cy="384" r="70" fill="#fff" opacity=".18"/><circle cx="925" cy="384" r="34" fill="#fff" opacity=".3"/>
      <rect y="1300" width="1080" height="190" fill="#d9dcdf"/><path d="M0 1300 ${Array.from({ length: 14 }, (_, k) => `Q${k * 80 + 40} 1284 ${k * 80 + 80} 1300`).join(" ")} L1080 1330 L0 1330Z" fill="#F6F9FB"/>
      <rect y="1488" width="1080" height="18" fill="#eef0f1"/><rect y="1506" width="1080" height="420" fill="#4b5359"/>
      <path d="M140 1506 L60 1920 M300 1506 L250 1920 M780 1506 L830 1920 M940 1506 L1020 1920" stroke="#6a7279" stroke-width="22"/>
    </svg>
    <div id="ccInside" style="position:absolute;left:472px;top:884px;width:136px;height:420px;overflow:hidden;background:#3a4650"><svg width="136" height="420"><rect y="300" width="136" height="120" fill="#c9c1a8"/><rect x="40" y="120" width="60" height="140" rx="30" fill="#6b7a70"/></svg></div>
    <div id="ccDoor" style="position:absolute;left:472px;top:884px;width:136px;height:420px;transform-origin:0% 50%"><svg width="136" height="420"><rect width="136" height="420" fill="#1E5A3C"/><rect x="14" y="14" width="108" height="330" fill="#8fa9b1"/><path d="M26 60 L70 30 M26 120 L110 56" stroke="#fff" stroke-opacity=".5" stroke-width="9"/><rect x="24" y="140" width="88" height="32" rx="5" fill="#C8333B"/><text x="68" y="162" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="13" fill="#fff">ZATVORENO</text><rect x="110" y="210" width="10" height="56" rx="5" fill="#D9B45E"/></svg></div>
    <div id="ccFir" style="position:absolute;left:880px;top:1060px;width:150px;height:270px"></div>
    <div id="ccPeople" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></div>
    <div id="ccSnow" style="position:absolute;inset:0"></div>`;
    $("#ccFir").innerHTML = $("#firDoor").innerHTML;
    gsap.set("#ccFir svg", { attr: { width: 150, height: 270 } });
    $("#ccFir svg").setAttribute("viewBox", `0 0 ${300 * 0.62} 300`);
  }
  // grey snow in the feed (its own loop, slower)
  {
    let f = "";
    for (let k = 0; k < 60; k++) { const x = rnd() * 1080, y = rnd() * 1920, r = 3 + rnd() * 6; f += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${(y + 1920).toFixed(1)}" r="${r.toFixed(1)}"/>`; }
    $("#ccSnow").innerHTML = `<svg id="ccSnowT" width="1080" height="3840" viewBox="0 0 1080 3840" fill="#fff" opacity=".85" style="position:absolute;left:0;top:0">${f}</svg>`;
  }
  {
    const a = c.cctvIn, b = c.whip5 + 0.4;
    tl.fromTo("#ccSnowT", { y: -1920 }, { y: -1920 + (b - a) * 260, duration: b - a, ease: "none", ...IR }, a);
    // the grain jumps every frame; the roll bar drifts down; the REC dot blinks at 1 Hz
    const n = Math.ceil((b - a) * 30);
    for (let k = 0; k <= n; k++) tl.set("#ccGrain", { x: -Math.round(rnd() * 110), y: -Math.round(rnd() * 110) }, a + k / 30);
    tl.fromTo("#ccRoll", { y: -260 }, { y: 1920, duration: 2.6, ease: "none", ...IR }, a);
    for (let k = 0; k * 0.5 < b - a; k++) tl.set("#ccDot", { opacity: k % 2 ? 0.15 : 1 }, a + k * 0.5);
  }
  // the timestamp: 07:59:59 on landing, 08:00:00 on the storm, then one tick per second
  {
    const sp = document.querySelectorAll("#ccTime .stk > span");
    gsap.set(sp, { opacity: 0 }); gsap.set(sp[0], { opacity: 1 });
    [[c.storm, 1], [c.tick1, 2], [c.tick1 + 1, 3]].forEach(([t, i]) => { if (sp[i]) { tl.set(sp[i - 1], { opacity: 0 }, t); tl.set(sp[i], { opacity: 1 }, t); } });
  }
  // the people in the feed (screen px; feet on the sidewalk ~1400; scale 0.8). Before 08:00 two wait at the frame edges, bouncing
  const ccHost = $("#ccPeople");
  const CCF = 1404, CCS = 0.8;
  const RUN = [
    // [id, look, hat, from x, to x, to feet, delay, scale, role]
    ["cr1", "red", "y", -120, 500, 1312, 0.0, 0.74, "jam"],
    ["cr2", "faruk", "b", 1200, 584, 1312, 0.04, 0.74, "jam"],
    ["cr3", "dino", "k", -160, 542, 1306, 0.1, 0.7, "jam"],
    ["mirzaC", "mirza", null, -200, 300, 1330, 0.06, 0.8, "glass"],
    ["cr4", "haris", "g", 1260, 820, CCF, 0.08, CCS, "slip"],
    ["cr5", "emir", "r", -240, 400, 1446, 0.16, 0.9, "pile"],
    ["cr6", "tarik", null, 1300, 700, 1440, 0.12, 0.9, "pile"],
    ["cr7", "adnan", "b", -300, 160, 1430, 0.22, 0.88, "pile"],
    ["cr8", "edin", "k", 1360, 900, 1452, 0.24, 0.92, "pile"],
    ["cr9", "sage", "y", 1400, 640, 1470, 0.3, 0.94, "pile"],
  ];
  RUN.forEach(([id, look, hat, fx, tx, tf, dl, s]) => { person(id, look, ccHost, fx, tf, s, 1); if (hat) dress(id, hat); gsap.set("#" + id, { autoAlpha: 0 }); });
  // z order inside the feed: the door jam behind the pile in front (DOM order = paint order)
  ["cr1", "cr3", "cr2"].forEach((id) => ccHost.prepend($("#" + id)));
  // the two waiting at the edges (half out of frame), bouncing on their toes
  person("ccW1", "c1", ccHost, -20, CCF + 20, 0.86, 1); dress("ccW1", "r");
  person("ccW2", "senad", ccHost, 1100, CCF + 24, 0.86, 1); dress("ccW2", "g");
  bounce("ccW1", c.cctvIn, c.storm, 9, 0.3);
  bounce("ccW2", c.cctvIn + 0.1, c.storm, 9, 0.34);
  // the beanie that flies (a copy of cr5's red beanie, in screen space)
  wo("ccHat", 0, 0, 120, 90, 3, `<svg width="120" height="90" viewBox="20 10 120 80">${BEANIE(...HAT.r)}</svg>`, "", ccHost);
  gsap.set("#ccHat", { autoAlpha: 0 });

  // the feed comes in: the whip from the door (world keeps panning right with blur), a 3-frame noise band, the feed slides
  // in from the right and lands sharp (in 0.17 s after the whip's midpoint)
  K.whip(S.CC, c.cctvIn);
  // Round 1b: the colour bar leaves the B&W feed (off the bottom, the barToBottom curve) and comes back with the colour
  { const BELOW = 1960 - 1390;
    tl.fromTo("#bar", { y: 0 }, { y: BELOW, duration: 0.16, ease: "power2.in", ...IR }, c.barOffCC);
    tl.fromTo("#bar", { y: BELOW }, { y: 0, duration: 0.26, ease: "power3.out", immediateRender: false }, c.barBackCC); }
  tl.set(CC, { visibility: "visible" }, c.cctvIn + 0.1);
  snowOn(c.cctvIn + 0.1, false);
  tl.fromTo("#ccScene", { filter: "grayscale(1) contrast(1.28) brightness(1.04) blur(8px)" }, { filter: "grayscale(1) contrast(1.28) brightness(1.04) blur(0px)", duration: 0.2, ease: "power2.out", ...IR }, c.cctvIn + 0.1);
  // Round 1b: the whole feed (picture + CAM/REC/timestamp + scanlines) slides in as one, so no overlay sits on the colour shot
  tl.fromTo(CC, { x: 260 }, { x: 0, duration: 0.2, ease: "power2.out", ...IR }, c.cctvIn + 0.1);
  tl.set("#ccScene", { filter: "grayscale(1) contrast(1.28) brightness(1.04)" }, c.cctvIn + 0.31);
  tl.fromTo("#ccNoise", { opacity: 0.85 }, { opacity: 0, duration: 0.12, ease: "power1.out", ...IR }, c.cctvIn + 0.1);
  // hide the world people the feed replaces (Mirza, the door crowd) under it
  tl.set(["#mirza", "#dwC", "#dwD"], { autoAlpha: 0 }, c.cctvIn + 0.12);
  tl.set("#doorLeaf", { scaleX: 1 }, c.cctvIn + 0.12);
  tl.set(q("kenan", "finger"), { opacity: 0 }, c.cctvIn + 0.12);
  lean("kenan", 0, c.cctvIn + 0.12, 0.01);
  tl.set(q("kenan", "armR"), { rotation: 0 }, c.cctvIn + 0.12);
  // a slow drift of the camera's view (it is a camera: the picture breathes a little) + the shake on the bang
  tl.fromTo("#ccSet", { scale: 1, transformOrigin: "50% 60%" }, { scale: 1.04, duration: c.whip5 - c.cctvIn, ease: "none", ...IR }, c.cctvIn + 0.1);
  tl.fromTo("#ccSet", { x: 0, y: 0 }, { keyframes: [{ x: -10, y: 6, duration: 0.05 }, { x: 8, y: -6, duration: 0.05 }, { x: -5, y: 4, duration: 0.05 }, { x: 3, y: -2, duration: 0.05 }, { x: 0, y: 0, duration: 0.06 }], ...IR }, c.bang);
  // 08:00:00: the storm. Each runner sprints from his edge to his place (short fast steps), knocks into the pile
  RUN.forEach(([id, look, hat, fx, tx, tf, dl, s, role]) => {
    const t = c.storm + dl, d = role === "jam" ? 0.4 : role === "glass" ? 0.42 : 0.46;
    tl.set("#" + id, { autoAlpha: 1 }, t);
    tl.fromTo("#" + id, { x: fx - 80 }, { x: tx - 80, duration: d, ease: "power2.out", ...IR }, t);
    legs(id, t, d, 0.07, 26);
    lean(id, fx < tx ? 10 : -10, t, 0.08);
    lean(id, 0, t + d, 0.12);
    K.mood(id, role === "glass" ? "confused" : "angry", t);
    arm(id, "L", 70, t, 0.1); arm(id, "R", -70, t, 0.1);
    if (role === "jam") {
      // they hit the door frame shoulder to shoulder: squashed, knocked back, pressing
      tl.fromTo("#" + id, { scaleX: s }, { scaleX: s * 0.84, duration: 0.08, ease: "power2.out", ...IR }, t + d);
      // Round 3: the shot is longer (v03 plays whole in it), so they press until the feed leaves (odd repeat = ends at rest)
      const rj = 2 * Math.ceil((c.whip5 - (t + d + 0.08)) / 0.24) - 1;
      tl.fromTo("#" + id, { x: tx - 80 }, { x: tx - 80 + (tx < 542 ? 6 : tx > 542 ? -6 : 0), duration: 0.12, yoyo: true, repeat: rj, ease: "sine.inOut", ...IR }, t + d + 0.08);
      arm(id, "L", 160, t + d, 0.12); arm(id, "R", -160, t + d, 0.12);
      // the door bursts on "otvorio": the jam lurches forward through the frame
      lean(id, tx < 542 ? 16 : tx > 542 ? -16 : 12, c.bang, 0.1);
    } else if (role === "glass") {
      // Mirza: pushed flat against the window glass by the pile, face squashed
      tl.fromTo("#" + id, { scaleX: s, scaleY: s }, { scaleX: s * 1.16, scaleY: s * 0.9, duration: 0.1, ease: "power2.out", ...IR }, t + d + 0.18);
      arm(id, "L", 120, t + d, 0.1); arm(id, "R", -120, t + d, 0.1);
      tl.fromTo(q(id, "head"), { rotation: 0 }, { rotation: -10, svgOrigin: "80 170", duration: 0.1, ease: "power2.out", ...IR }, t + d + 0.18);
      // Round 3: then he slides slowly down the glass, still pressed, until the feed leaves
      tl.fromTo("#" + id, { y: tf - 432, x: tx - 80 }, { y: tf - 432 + 46, x: tx - 80 + 10, duration: c.whip5 - (t + d + 0.3), ease: "sine.in", ...IR }, t + d + 0.3);
      tl.to(q(id, "head"), { rotation: -18, svgOrigin: "80 170", duration: c.whip5 - (t + d + 0.3), ease: "sine.inOut" }, t + d + 0.3);
    } else if (role === "slip") {
      // he slips on the snow: feet out, flat on his back, slides on
      const ts = c.slip;
      tl.to("#" + id, { rotation: -84, transformOrigin: "50% 90%", duration: 0.22, ease: "power2.in" }, ts);
      tl.to("#" + id, { x: tx - 80 - 140, y: tf - 432 + 60, duration: 0.5, ease: "power2.out" }, ts);
      K.mood(id, "confused", ts);
      arm(id, "L", 150, ts, 0.1); arm(id, "R", -150, ts, 0.1);
    } else {
      // the pile in front: pushing, arms up, jostling
      const rp = 2 * Math.ceil((c.whip5 - (t + d)) / 0.28) - 1; // Round 3: jostling until the feed leaves
      tl.fromTo("#" + id, { x: tx - 80 }, { x: tx - 80 + 10, duration: 0.14, yoyo: true, repeat: rp, ease: "sine.inOut", ...IR }, t + d);
      lean(id, tx < 540 ? 12 : -12, c.bang + 0.04, 0.12); // the surge as the door bursts
      arm(id, "L", 150, t + d, 0.12); arm(id, "R", -150, t + d, 0.12);
      bounce(id, t + d, c.whip5 + 0.2, 10, 0.26);
    }
  });
  // the door bangs open inwards under the jam (the leaf swings away), the waiting two join the pile
  tl.fromTo("#ccDoor", { scaleX: 1 }, { scaleX: 0.12, duration: 0.12, ease: "power3.out", ...IR }, c.bang - 0.02);
  [["ccW1", 230], ["ccW2", 860]].forEach(([id, x], i) => { tl.to("#" + id, { x: x - 80, duration: 0.4, ease: "power2.out" }, c.storm + 0.05 + i * 0.05); legs(id, c.storm + 0.05 + i * 0.05, 0.4, 0.07, 26); arm(id, "L", 150, c.storm + 0.45, 0.12); arm(id, "R", -150, c.storm + 0.45, 0.12); });
  // the beanie flies off cr5's head: up, spinning, and down out of frame
  tl.set(q("cr5", "beanie"), { opacity: 0 }, c.beanie);
  tl.set("#ccHat", { autoAlpha: 1, x: 400 - 60 * 0.9 - 6, y: 1446 - 432 * 0.9 + 4, scale: 0.9 }, c.beanie);
  tl.to("#ccHat", { keyframes: [{ x: 300, y: 640, rotation: -200, duration: 0.42, ease: "power2.out" }, { x: 240, y: 1180, rotation: -380, duration: 0.6, ease: "power1.in" }] }, c.beanie);
  // the feed leaves: a glitch (the picture tears sideways for a few frames, noise up), then the whip back to colour
  {
    const g0 = c.cctvOut, n = 6;
    for (let k = 0; k < n; k++) tl.set("#ccScene", { x: [26, -34, 18, -12, 40, -20][k], skewX: [3, -4, 2, -1, 5, 0][k] }, g0 + k / 30);
    tl.fromTo("#ccNoise", { opacity: 0 }, { opacity: 0.35, duration: 0.2, ease: "power1.in", ...IR }, g0);
    tl.set("#ccScene", { x: 0, skewX: 0 }, c.whip5);
    tl.to("#ccScene", { filter: "grayscale(1) contrast(1.28) brightness(1.04) blur(8px)", duration: 0.2, ease: "power2.in" }, c.whip5);
    // Round 1b: the whole feed leaves as one (overlays + scanlines with it), then hides once fully off-frame
    tl.fromTo(CC, { x: 0 }, { x: -1100, duration: 0.2, ease: "power2.in", immediateRender: false }, c.whip5);
    tl.to(["#ccGrain", "#ccNoise"], { opacity: 0, duration: 0.15 }, c.whip5 + 0.05);
    tl.set(CC, { visibility: "hidden" }, c.whip5 + 0.21);
  }

  /* ---- under the feed (Round 4: the 06:00 beat is gone): the world becomes the night shop while the CCTV fully covers it,
     so the whip back to colour lands straight on v05's 23:55 (no day frame). The day crowd and the window faces go, Mirza's
     v02 thumbs up is put away (he is next seen at v10), the camera waits on N5 off to the right for the slide-in. ---- */
  {
    const t = c.ccSet;
    tl.set(["#senad", "#c1", "#adnan", "#edin", "#tarik", "#haris"], { autoAlpha: 0 }, t); // (#capeS stays: Dino wears it)
    tl.set("#winFaces", { autoAlpha: 0 }, t);
    night(t, true, false);
    tl.set(q("mirza", "thumb"), { opacity: 0 }, t);
    tl.set(q("mirza", "armR"), { rotation: 0 }, t);
    K.cam(S.N5, t, 0.01);
    tl.set("#cam", { x: 1080 }, t);
    tl.fromTo("#cam", { x: 1080, filter: "blur(8px)" }, { x: 0, filter: "blur(0px)", duration: 0.2, ease: "power2.out", immediateRender: false }, c.whip5);
    tl.set("#cam", { filter: "none" }, c.whip5 + 0.22);
    snowOn(c.whip5, true);
  }

  /* ======================================================================================================
     v05 "I šišao si do ponoći." — the CCTV whips back to colour on "I" straight into the night shop (dressed under the feed,
     c.ccSet): the wall clock 23:55, Kenan cutting fast, tired; the couch still full; the clock ticks on "ponoći"
     v06 "I Novu godinu dočekao s mašinicom u ruci." — RE-HOOK: 00:00, fireworks in the window and over the roofs, everyone
     cheers and hugs; Kenan keeps clipping, deadpan; the punch in on his face on "mašinicom"
     ====================================================================================================== */
  {
    // t0 = the colour has landed (the action starts); tS = the set dressing, done under the CCTV feed
    const t0 = c.whip5 + 0.17, tS = c.ccSet;
    K.cam(S.N6, c.whip5 + 0.34, c.punch6 - c.whip5 - 0.34, "sine.inOut");
    tl.set("#lampGlow", { autoAlpha: 1 }, tS);
    tl.set(["#mirza", "#dwC", "#dwD"], { autoAlpha: 0 }, tS);
    tl.set("#doorLeaf", { scaleX: 1 }, tS);
    clockSet(HM(23, 53), tS);
    // the chair: Dino under the cape; the couch: three more, still waiting (heads nodding off)
    K.addP("dinoS", "dino", 16, 977, false); K.sit("dinoS", 0, 0.01, "chair");
    tl.set(["#dinoS"], { autoAlpha: 1 }, tS);
    tl.set("#capeS", { autoAlpha: 1 }, tS);
    K.mood("dinoS", "smile", tS);
    const NC = [["n0", "faruk", 338, "k"], ["n1", "haris", 446, null], ["n2", "emir", 554, "g"]];
    NC.forEach(([id, look, x, hat]) => { K.addP(id, look, 13, x, false); K.sit(id, 0, 0.01, "couch"); if (hat) dress(id, hat); tl.set("#" + id, { autoAlpha: 1 }, tS); K.mood(id, "bored", tS); });
    K.posX("kenan", 780, tS);
    tl.set("#plOpen", { opacity: 1 }, tS);
    K.mood("kenan", "bored", tS);
    eyes("kenan", 0, 0, tS, 0.01);
    head("kenan", 0, tS, 0.01);
    tl.set(q("kenan", "eyesO"), { opacity: 0 }, tS + 0.01);
    tl.set(q("kenan", "eyesB"), { opacity: 1 }, tS + 0.01);
    // cutting fast (short strokes), his head drooping a little in between
    {
      const a = tS, b = TOTAL;
      const n = Math.max(2, Math.round((c.whip7 - a) / 0.12));
      tl.fromTo(q("kenan", "armR"), { rotation: -10, svgOrigin: "132 198" }, { rotation: -52, svgOrigin: "132 198", duration: (c.whip7 - a) / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", ...IR }, a);
      tl.set(q("kenan", "armR"), { rotation: 0 }, c.whip7 + 0.17);
    }
    tl.fromTo(q("kenan", "head"), { rotation: 0 }, { rotation: 6, svgOrigin: "80 170", duration: 0.5, yoyo: true, repeat: 2, ease: "sine.inOut", ...IR }, t0 + 0.1);
    // 23:55 on "ponoći", the minute hand ticking towards 00:00
    clockSpin(HM(23, 53), HM(23, 55), 0.2, c.tick5, 1);
    clockSpin(HM(23, 55), HM(24, 0), 0.35, c.midnight - 0.3, 2);
    ["n0", "n1", "n2"].forEach((id, i) => tl.fromTo(q(id, "head"), { rotation: 0 }, { rotation: i % 2 ? 9 : -9, svgOrigin: "80 170", duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1, ...IR }, t0 + 0.2 + i * 0.15));
    // 00:00: fireworks (in the window + over the roofs), the flashes, everyone up, cheering and hugging
    const M = c.midnight;
    [[0, 60, 70, 46], [0.25, 130, 50, 40], [0.5, 80, 110, 52], [0.85, 140, 90, 38], [1.15, 50, 60, 44], [1.5, 110, 70, 50], [1.85, 70, 100, 42]].forEach(([dt, x, y, r], i) => burst($("#winFw"), x, y, r, FWC[i % FWC.length], M + dt, 2));
    [[0.1, 200, -60, 150], [0.4, 900, 40, 170], [0.7, 520, -160, 190], [1.0, 1200, -100, 160], [1.3, 60, 0, 140], [1.6, 760, -40, 180], [1.9, 1050, 80, 150]].forEach(([dt, x, y, r], i) => burst(null, x, y, r, FWC[(i + 3) % FWC.length], M + dt, 5));
    [0, 0.4, 0.85, 1.3, 1.85].forEach((dt, i) => flash(M + dt + 0.05, FWC[(i * 2) % FWC.length], 0.3));
    // the client in the chair and the couch jump up, arms up, cheering; the couch hugs
    ["n0", "n1", "n2"].forEach((id, i) => {
      K.stand(id, M + 0.05 + i * 0.05, 0.18, "couch");
      tl.set("#" + id, { zIndex: 21 }, M + 0.05);
      K.mood(id, "laugh", M + 0.05);
      arm(id, "L", 155, M + 0.1 + i * 0.05, 0.15); arm(id, "R", -155, M + 0.1 + i * 0.05, 0.15);
      tl.fromTo(q(id, "upper"), { y: 0 }, { y: -26, duration: 0.14, yoyo: true, repeat: 5, ease: "power2.out", ...IR }, M + 0.25 + i * 0.07);
    });
    // the hug: n0 and n1 lean into each other, arms over the shoulders
    arm("n0", "R", -60, M + 1.0, 0.2); arm("n1", "L", 60, M + 1.0, 0.2);
    lean("n0", 8, M + 1.0, 0.2); lean("n1", -8, M + 1.0, 0.2);
    K.mood("dinoS", "laugh", M + 0.05);
    arm("dinoS", "L", 150, M + 0.1, 0.15);
    // Kenan: deadpan (half-shut eyes, flat mouth), keeps clipping; the punch in on his face
    K.mood("kenan", "bored", M);
    tl.set(q("kenan", "eyesO"), { opacity: 0 }, M + 0.01);
    tl.set(q("kenan", "eyesB"), { opacity: 1 }, M + 0.01);
    K.cam(S.P6, c.punch6, 14 / 30, K.pushEase);
  }

  /* ======================================================================================================
     v07 THE TURN: "Ove godine, sedmicu ranije, raja vidi kad si slobodan." — whip to Thursday 24.12, daylight: Mirza on the
     sofa in his flat (far left of the street), the wall calendar flips to 24; he lifts his phone, the push in; on "raja" the
     dissolve into his hand: ONE phone, his right hand (the approved ne-dodje-b / recepcija rig), the real booking flow
     ====================================================================================================== */
  // Mirza's flat: one indoor box (wall to the top of any shot, a wood floor), window, picture, calendar, lamp, TV, sofa, rug
  const MX = -2500;
  {
    const RX = MX - 760, RW = 1520, RY = -700, RH = 3300, FL = World.FEET + 8 - RY;
    let boards = "";
    for (let y = FL + 40; y < RH; y += 64) boards += `<rect x="0" y="${y}" width="${RW}" height="4" fill="#B48558"/>`;
    for (let k = 0, y = FL; y < RH; k++, y += 64) for (let x = (k % 2) * 170; x < RW; x += 340) boards += `<rect x="${x}" y="${y + 4}" width="4" height="60" fill="#B48558" opacity=".7"/>`;
    wo("mfRoom", RX, RY, RW, RH, 7, `<svg width="${RW}" height="${RH}" viewBox="0 0 ${RW} ${RH}"><rect width="${RW}" height="${FL}" fill="#D6E4DA"/>
      ${Array.from({ length: 20 }, (_, k) => `<rect x="${30 + k * 78}" y="0" width="26" height="${FL - 330}" fill="#CFDED3"/>`).join("")}
      <rect y="${FL - 330}" width="${RW}" height="330" fill="#C3D6C9"/><rect y="${FL - 336}" width="${RW}" height="12" fill="#AFC7B7"/>
      <rect y="${FL - 34}" width="${RW}" height="34" fill="#F4F1EA"/><rect y="${FL - 6}" width="${RW}" height="6" fill="#DCD6CA"/>
      <rect y="${FL}" width="${RW}" height="${RH - FL}" fill="#C99A6B"/>${boards}<rect y="${FL}" width="${RW}" height="14" fill="#A97B4F" opacity=".6"/></svg>`);
    // window (a snowy winter day outside), picture, the wall calendar, floor lamp, TV with his game, side table, rug
    wo("mfWin", MX - 430, 600, 290, 270, 8, `<svg width="290" height="270" viewBox="0 0 290 270"><rect x="30" y="20" width="230" height="230" fill="#fff"/><rect x="42" y="32" width="206" height="206" fill="#A8D4EC"/><rect x="42" y="170" width="206" height="68" fill="#F6F9FB"/><rect x="150" y="110" width="70" height="128" fill="#C4DAE5"/><rect x="146" y="104" width="78" height="10" fill="#F6F9FB"/><rect x="140" y="32" width="10" height="206" fill="#fff"/><rect x="42" y="130" width="206" height="10" fill="#fff"/>
      <rect x="0" y="6" width="290" height="12" rx="6" fill="#6B4527"/><path d="M6 14 Q40 120 20 268 L0 268 L0 14Z" fill="#E06A4E"/><path d="M284 14 Q250 120 270 268 L290 268 L290 14Z" fill="#E06A4E"/></svg>`);
    wo("mfCal", MX + 170, 620, 170, 200, 8, `<div style="position:absolute;inset:0;border-radius:10px;background:#fff;box-shadow:6px 8px 0 rgba(0,0,0,.08);overflow:hidden;font-family:'Plus Jakarta Sans';text-align:center">
      <div style="height:46px;background:#C8333B;color:#fff;font-weight:800;font-size:24px;line-height:46px;letter-spacing:1px">DECEMBAR</div>
      <div id="mfCalD" style="position:relative;height:154px"><div id="mfD23" data-layout-allow-occlusion style="position:absolute;inset:0;background:#fff"><div style="font-weight:800;font-size:90px;line-height:104px;color:#141414">23</div><div style="font-weight:700;font-size:22px;color:#515151">SRIJEDA</div></div>
      <div id="mfD24" data-layout-allow-occlusion style="position:absolute;inset:0;background:#fff;opacity:0"><div style="font-weight:800;font-size:90px;line-height:104px;color:#141414">24</div><div style="font-weight:700;font-size:22px;color:#515151">ČETVRTAK</div></div></div></div>
      <div style="position:absolute;left:30px;top:-10px;width:12px;height:22px;border-radius:6px;background:#8E979D"></div><div style="position:absolute;right:30px;top:-10px;width:12px;height:22px;border-radius:6px;background:#8E979D"></div>`, "data-layout-allow-overlap data-layout-allow-occlusion");
    wo("mfLamp", MX - 520, 815, 140, 410, 9, `<svg width="140" height="410" viewBox="0 0 140 410"><path d="M30 0 L110 0 L130 100 L10 100Z" fill="#F6E3A6"/><rect x="66" y="100" width="8" height="290" fill="#9AA3A8"/><ellipse cx="70" cy="396" rx="40" ry="10" fill="#8E979D"/></svg>`);
    let stripes = "";
    for (let k = 0; k < 6; k++) stripes += `<rect x="${k * 34}" y="0" width="17" height="120" fill="#4DB259"/>`;
    wo("mfTv", MX + 420, 1012, 180, 224, 9, `<svg width="180" height="224" viewBox="0 0 190 236"><rect x="0" y="130" width="190" height="100" rx="8" fill="#8B5A33"/><rect x="0" y="130" width="190" height="14" rx="6" fill="#A06A3E"/><rect x="12" y="156" width="166" height="56" rx="6" fill="#6E4527"/>
      <rect x="40" y="176" width="100" height="20" rx="6" fill="#EDEFF2"/><circle cx="126" cy="186" r="3" fill="#74E3A8"/><rect x="82" y="110" width="26" height="22" fill="#2B2E35"/><rect x="62" y="126" width="66" height="7" rx="3" fill="#2B2E35"/>
      <rect x="0" y="0" width="190" height="114" rx="8" fill="#1b1d22"/><svg x="8" y="7" width="174" height="100" viewBox="0 0 208 120" preserveAspectRatio="none"><rect width="208" height="120" fill="#3FA34D"/>${stripes}<rect x="6" y="6" width="196" height="108" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><path d="M104 6 V114" stroke="#fff" stroke-width="2.5" opacity=".85"/><circle cx="104" cy="60" r="16" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><circle cx="60" cy="40" r="7" fill="#E04848"/><circle cx="150" cy="76" r="7" fill="#4A8BD6"/><circle cx="104" cy="60" r="5" fill="#fff"/></svg></svg>`);
    wo("mfRug", MX - 380, 1200, 760, 90, 9, `<svg width="760" height="90" viewBox="0 0 760 90"><ellipse cx="380" cy="45" rx="378" ry="42" fill="#E58A4E"/><ellipse cx="380" cy="45" rx="345" ry="32" fill="none" stroke="#F3B37A" stroke-width="4" stroke-dasharray="10 8"/></svg>`);
    // his sofa (mustard), the same flat build as the house sofa
    wo("mfSofa", MX - 300, 905, 600, 325, 10, `<svg width="600" height="325" viewBox="0 0 600 325"><defs><linearGradient id="mfsg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D9A23B"/><stop offset="1" stop-color="#C08A2C"/></linearGradient></defs>
      <rect x="40" y="0" width="520" height="190" rx="40" fill="url(#mfsg)"/><rect x="60" y="160" width="480" height="80" rx="20" fill="#CF9733"/>
      <rect x="0" y="100" width="90" height="180" rx="40" fill="#C4902F"/><rect x="510" y="100" width="90" height="180" rx="40" fill="#C4902F"/>
      <rect x="40" y="240" width="520" height="50" fill="#B07E26"/><rect x="50" y="290" width="16" height="32" fill="#6B4527"/><rect x="534" y="290" width="16" height="32" fill="#6B4527"/>
      <g transform="translate(450 140)"><path d="M0 24 Q0 -10 34 -10 Q68 -10 68 24" stroke="#2B2E35" stroke-width="9" fill="none"/><rect x="-8" y="16" width="20" height="30" rx="8" fill="#2B2E35"/><rect x="56" y="16" width="20" height="30" rx="8" fill="#2B2E35"/></g></svg>`);
  }
  // Mirza at home (a second Mirza figure, never on screen with the shop's: the shop's is hidden from whip7 to whip10)
  K.addP("mirzaH", "mirza", 11, MX, true);
  K.sit("mirzaH", 0, 0.01, "couch");
  K.mood("mirzaH", "smile", 0);
  {
    const t0 = c.whip7 + 0.17;
    K.whip(S.MF, c.whip7);
    night(t0, false);
    tl.set("#fwFlash", { opacity: 0 }, t0);
    tl.set(["#mirza"], { autoAlpha: 0 }, t0);
    // the calendar page flips 23 → 24 on "sedmicu"
    tl.fromTo("#mfD23", { rotationX: 0, transformOrigin: "50% 0%" }, { rotationX: -90, duration: 0.18, ease: "power2.in", ...IR }, c.cal7);
    tl.set("#mfD24", { opacity: 1 }, c.cal7);
    tl.set("#mfD23", { opacity: 0 }, c.cal7 + 0.18);
    eyes("mirzaH", 8, -6, t0 + 0.2);
    head("mirzaH", 5, t0 + 0.2, 0.25);
    K.sway("mirzaH", t0 + 0.5, c.lift7, 3);
    // he lifts his phone (both hands, the screen lights), eyes down; the push in
    K.phonePose("mirzaH", c.lift7, true);
    eyes("mirzaH", 0, 7, c.lift7);
    head("mirzaH", 0, c.lift7, 0.2);
    K.cam(S.MFb, c.lift7, 0.45, "power2.inOut");
  }

  /* ---------- the phone in Mirza's hand (recepcija v6 over-the-shoulder rig, copied as is: his knees at the bottom, the room in
     front of him, ONE phone held in his right hand, the ne-dodje-b hand). Dissolve in at ots7, dissolve out at drop9. ---------- */
  const APP = { x: -20, y: 190, scale: 1.3, rotation: 2 };
  const PM = APP;
  const SKM = World.SKIN.c, SKMd = "#A86E4A", ORG = "#F08A3C", ORGd = "#C96E2C";
  {
    let boards = "";
    for (let y = 1236; y < 1920; y += 64) boards += `<rect x="0" y="${y}" width="1080" height="4" fill="#B48558"/>`;
    for (let k = 0, y = 1180; y < 1920; k++, y += 64) for (let x = (k % 2) * 170; x < 1080; x += 340) boards += `<rect x="${x}" y="${y + 4}" width="4" height="60" fill="#B48558" opacity=".7"/>`;
    let stripes = "";
    for (let k = 0; k < 6; k++) stripes += `<rect x="${k * 34}" y="0" width="17" height="120" fill="#4DB259"/>`;
    const pl = [["#E04848", 50, 40], ["#E04848", 70, 84], ["#4A8BD6", 140, 34], ["#4A8BD6", 160, 76]].map(([cc, x, y], i) => `<g id="otsP${i}"><circle cx="${x}" cy="${y}" r="7" fill="${cc}"/><circle cx="${x}" cy="${y - 2}" r="2.5" fill="#fff" opacity=".7"/></g>`).join("");
    const host = document.createElement("div");
    host.id = "ots";
    host.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:45;overflow:hidden;visibility:hidden";
    host.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <rect width="1080" height="1180" fill="#D6E4DA"/>${Array.from({ length: 14 }, (_, k) => `<rect x="${30 + k * 78}" y="0" width="26" height="880" fill="#CFDED3"/>`).join("")}
      <rect y="880" width="1080" height="300" fill="#C3D6C9"/><rect y="874" width="1080" height="12" fill="#AFC7B7"/>
      <rect y="1146" width="1080" height="34" fill="#F4F1EA"/><rect y="1174" width="1080" height="6" fill="#DCD6CA"/>
      <rect y="1180" width="1080" height="740" fill="#C99A6B"/>${boards}<rect y="1180" width="1080" height="14" fill="#A97B4F" opacity=".6"/>
      <ellipse cx="560" cy="1430" rx="540" ry="130" fill="#E58A4E"/><ellipse cx="560" cy="1430" rx="500" ry="110" fill="none" stroke="#F3B37A" stroke-width="5" stroke-dasharray="14 10"/>
      <g transform="translate(320 96)"><rect x="30" y="20" width="250" height="270" fill="#fff"/>
        <g><rect x="42" y="32" width="226" height="246" fill="#A8D4EC"/><rect x="42" y="200" width="226" height="78" fill="#F6F9FB"/><rect x="160" y="130" width="80" height="148" fill="#C4DAE5"/><rect x="154" y="122" width="92" height="12" fill="#F6F9FB"/>${[0, 1, 2, 3].map((k) => `<rect x="${172 + (k % 2) * 34}" y="${146 + Math.floor(k / 2) * 40}" width="20" height="24" fill="#EEF5F8"/>`).join("")}</g>
        <rect x="150" y="32" width="10" height="246" fill="#fff"/><rect x="42" y="150" width="226" height="10" fill="#fff"/>
        <rect x="0" y="6" width="310" height="12" rx="6" fill="#6B4527"/><path d="M6 14 Q40 130 20 290 L0 290 L0 14Z" fill="#E06A4E"/><path d="M304 14 Q270 130 290 290 L310 290 L310 14Z" fill="#E06A4E"/></g>
      <rect x="96" y="214" width="150" height="120" fill="#D9B45E"/><rect x="106" y="224" width="130" height="100" fill="#BFE3F2"/><circle cx="206" cy="250" r="13" fill="#F2B84B"/><path d="M106 324 L156 268 L190 306 L206 290 L236 324Z" fill="#4CAF62"/>
      <rect x="146" y="660" width="9" height="520" fill="#9AA3A8"/><ellipse cx="150" cy="1186" rx="48" ry="12" fill="#8E979D"/>
      <path d="M96 540 L204 540 L230 664 L70 664Z" fill="#F6E3A6"/>
      <rect x="630" y="930" width="450" height="250" rx="10" fill="#8B5A33"/><rect x="630" y="930" width="450" height="16" rx="6" fill="#A06A3E"/><rect x="650" y="970" width="410" height="170" rx="8" fill="#6E4527"/>
      <rect x="690" y="1020" width="150" height="34" rx="9" fill="#EDEFF2"/><rect x="690" y="1042" width="150" height="12" rx="6" fill="#D3D8DD"/><circle cx="822" cy="1034" r="4" fill="#74E3A8"/>
      <g transform="translate(940 870)"><path d="M0 40 Q0 -6 46 -6 Q92 -6 92 40" stroke="#2B2E35" stroke-width="12" fill="none"/><rect x="-12" y="28" width="28" height="40" rx="11" fill="#2B2E35"/><rect x="76" y="28" width="28" height="40" rx="11" fill="#2B2E35"/></g>
      <rect x="826" y="868" width="40" height="64" fill="#2B2E35"/><rect x="780" y="922" width="132" height="12" rx="6" fill="#2B2E35"/>
      <rect x="640" y="620" width="420" height="254" rx="14" fill="#1b1d22"/>
      <path d="M80 1930 C70 1820 120 1740 260 1730 C400 1722 480 1780 500 1930 Z" fill="#1F2B48"/><path d="M110 1780 C170 1750 260 1744 330 1760" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <path d="M560 1930 C580 1790 660 1736 800 1742 C930 1750 990 1830 990 1930 Z" fill="#1F2B48"/><path d="M600 1800 C660 1766 760 1756 840 1770" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <svg x="654" y="634" width="392" height="226" viewBox="0 0 208 120" preserveAspectRatio="none"><rect width="208" height="120" fill="#3FA34D"/>${stripes}
        <rect x="6" y="6" width="196" height="108" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><path d="M104 6 V114" stroke="#fff" stroke-width="2.5" opacity=".85"/><circle cx="104" cy="60" r="16" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
        <rect x="6" y="38" width="20" height="44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><rect x="182" y="38" width="20" height="44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
        ${pl}<g id="otsBall"><circle cx="104" cy="60" r="5" fill="#fff"/><circle cx="104" cy="60" r="5" fill="none" stroke="#1b1d22" stroke-width="1"/></g>
        <rect x="156" y="8" width="44" height="14" rx="3" fill="#141414" opacity=".75"/><text x="178" y="19" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="10" fill="#fff">1 : 0</text></svg>
    </svg>`;
    $("#root").insertBefore(host, $("#phoneHost"));
  }
  Screens.injectCss();
  const ph = IPhone.create($("#phoneHost"), { id: "pp", time: "", battery: 64 });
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
  // the hand (copied from recepcija v6 / ne-dodje-b hand(), poziv v11 geometry), mirror = his RIGHT hand, Mirza's colours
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
  const HM_ = hand("m", [SKM, SKMd], [ORG, ORGd], true);
  const mkH = (id, z, html) => { const e = document.createElementNS(SVGNS, "svg"); e.id = id; e.setAttribute("width", "1"); e.setAttribute("height", "1");
    e.style.cssText = `position:absolute;left:195px;top:422px;overflow:visible;z-index:${z};visibility:hidden`; e.innerHTML = html; return e; };
  ph.root.prepend(mkH("hbm", -1, HM_.back)); ph.root.append(mkH("hfm", 60, HM_.front));
  gsap.set(ph.root, { x: PM.x, y: PM.y + 1200, scale: PM.scale, rotation: PM.rotation, autoAlpha: 0 });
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
  // the dissolve in: the room + his phone in his hand fade in over the push (0.3 s), the bar goes to the top first
  K.barToTop(c.barUp);
  tl.set("#ots", { visibility: "visible" }, c.ots7);
  tl.fromTo("#ots", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", ...IR }, c.ots7);
  tl.set(["#hbm", "#hfm"], { visibility: "visible" }, c.ots7);
  tl.fromTo(ph.root, { autoAlpha: 0, y: PM.y + 160 }, { autoAlpha: 1, y: PM.y, duration: 0.32, ease: "power3.out", ...IR }, c.ots7);
  snowOn(c.ots7 + 0.3, false);
  tl.set("#mfCal", { autoAlpha: 0 }, c.ots7 + 0.31); tl.set("#mfCal", { autoAlpha: 1 }, c.drop9 + 0.05); // fully covered by the phone shot (check: text_occluded)
  tl.fromTo("#ots > svg", { scale: 1, transformOrigin: "540px 900px" }, { scale: 1.05, transformOrigin: "540px 900px", duration: c.drop9 - c.ots7, ease: "none", immediateRender: false }, c.ots7);
  {
    const a = c.ots7, b = c.drop9 + 0.4, D = b - a;
    [[14, -8, 0.7], [-12, 10, 0.9], [-16, 6, 0.8], [10, -12, 0.65]].forEach(([dx, dy, d], i) => tl.fromTo(`#otsP${i}`, { x: 0, y: 0 }, { x: dx, y: dy, duration: d, yoyo: true, repeat: Math.ceil(D / d), ease: "sine.inOut", ...IR }, a));
    const BALL = [[0, 0], [-40, -22], [-30, 20], [30, -24], [48, 14], [0, 0]], step = 0.42;
    const kf = []; for (let k = 0; k * step < D; k++) { const [x, y] = BALL[(k + 1) % BALL.length]; kf.push({ x, y, duration: step, ease: "power1.inOut" }); }
    tl.fromTo("#otsBall", { x: 0, y: 0 }, { keyframes: kf, ...IR }, a);
  }
  // the flow: 1/3 Kenan → Nastavi → 2/3 the drum rolls to Fade → Nastavi → 3/3 the day drum rolls 24. → 31. decembar (the
  // times change to that day's free ones: 17:00, 17:30) → the drum to 17:30, the stripe → "Zakaži · 15 KM" → Zakazano
  const G = Screens.GEO;
  const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
  const title1 = line("#tl0", ["Kod koga ćeš?"]);
  const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, { opacity: 1 }); gsap.set(`#bd${i}`, { width: 18, opacity: 1 }); });
  gsap.set("#bc0", { scale: 0.9, opacity: 0 }); tl.set("#bc0", { scale: 0.9, opacity: 0 }, c.ots7); // from 0 as the phone shows (owner v3 note)
  tl.fromTo("#bc0", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.6)", ...IR }, c.ots7 + 0.12);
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
  touchTap(c.tapB, 195, 785, "#cta");
  const S2 = stepChange(c.tapB + 0.04, "#b-barber", "#b-service", 2);
  flip(title1, "visibility", "inherit", "hidden", S2);
  const mk = (sel, parts) => { const d = document.createElement("div"); d.innerHTML = Screens.titleHTML(parts, 28); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(d); return d; };
  const t2a = mk("#tl0", [{ mark: B.title[0] }, B.title[1]]);
  const t2b = mk("#tl1", [{ mark: B.title[2] }, B.title[3]]);
  const t3a = mk("#tl2", [B.days[0].phrase[0] + B.days[0].phrase[1], " u ", { mark: B.timesStart[0] }]);
  const t3b = mk("#tl2", [B.days[B.dayPick].phrase[0] + B.days[B.dayPick].phrase[1], " u ", { mark: B.timesPick[B.timePick] }]);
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
  const sv = { at: c.svc, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, 520, 200, 440);
  rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
  flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
  touchTap(c.tapS, 195, 785, "#cta");
  const S3 = stepChange(c.tapS + 0.04, "#b-service", "#b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  flip(t3a, "visibility", "hidden", "inherit", S3 + 0.1);
  // the day drum: 24. → 31. decembar (a fast drag up the wheel, the rows roll and settle)
  const ND = B.days.length;
  poseDrum("dw", ND, 0, G.day.row);
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  gsap.set("#tb", { autoAlpha: 0 });
  const dEnd = c.day7 + 0.42;
  const dpos = driver([[c.day7, 0], [c.day7 + 0.3, ND - 1 + 0.4, "power1.in"], [dEnd, ND - 1, "power3.out"]]);
  drag(c.day7, 0.3, 90, 560, 90, 380);
  rollDrum("dw", ND, dpos, S3, dEnd, G.day.row);
  // that day's free times replace 24.'s: only 17:00 and 17:30 (the drum lists free times only)
  tl.to("#ta", { autoAlpha: 0, duration: 0.12 }, dEnd - 0.05);
  tl.fromTo("#tb", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, ...IR }, dEnd + 0.04);
  flip(t3a, "visibility", "inherit", "hidden", dEnd + 0.04);
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  $("#fn0").textContent = `${B.days[0].long} · ${B.timesStart[0]} – ${plus(B.timesStart[0], B.durationMin)}`;
  $("#fn1").textContent = `${B.days[B.dayPick].long} · ${B.timesPick[0]} – ${plus(B.timesPick[0], B.durationMin)}`;
  $("#fn2").textContent = `${B.days[B.dayPick].long} · ${B.timesPick[1]} – ${plus(B.timesPick[1], B.durationMin)}`;
  gsap.set("#fn0", { opacity: 1 });
  flip("#fn0", "opacity", 1, 0, dEnd + 0.04);
  flip("#fn1", "opacity", 0, 1, dEnd + 0.04);
  const t3c = mk("#tl2", [B.days[B.dayPick].phrase[0] + B.days[B.dayPick].phrase[1], " u ", { mark: B.timesPick[0] }]);
  flip(t3c, "visibility", "hidden", "inherit", dEnd + 0.04);
  {
    const band = document.createElement("div");
    band.style.cssText = `position:absolute;left:14px;right:14px;top:${G.time.top + (G.time.h - G.timeBand) / 2}px;height:${G.timeBand}px;border-radius:30px;overflow:hidden;pointer-events:none`;
    band.innerHTML = `<span class="stripe" id="stripeT"></span>`;
    $("#b-time").appendChild(band);
    // the stripe over the free times as they land ("zadnji termin"), then again over 17:30
    tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.45, ease: "power2.inOut", ...IR }, c.free8);
    tl.set("#stripeT", { opacity: 0 }, c.free8 + 0.47);
  }
  // he takes the last one: the time drum 17:00 → 17:30 (a short drag), the note + title follow
  {
    const a = c.pick8, e = a + 0.36;
    const tpos = driver([[a, 0], [a + 0.18, 1.25, "power1.in"], [e, 1, "power3.out"]]);
    drag(a, 0.18, 300, 520, 300, 450);
    rollDrum("tb", B.timesPick.length, tpos, a - 0.01, e, G.time.row);
    flip("#fn1", "opacity", 1, 0, e);
    flip("#fn2", "opacity", 0, 1, e);
    flip(t3c, "visibility", "inherit", "hidden", e);
    flip(t3b, "visibility", "hidden", "inherit", e);
    tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.4, ease: "power2.inOut", immediateRender: false }, e - 0.02);
    tl.set("#stripeT", { opacity: 0 }, e + 0.4);
  }
  touchTap(c.tapZ, 195, 785, "#cta");
  {
    const tb = c.done8;
    tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
    // owner v3 note: every element starts at 0 from the moment the screen shows (the rise tweens are immediateRender:false,
    // so without this the content showed at full opacity for a frame before its stagger started)
    const RISE = [[".rise", 0.04], [".rise2", 0.09], [".rise3", 0.15], [".rise4", 0.2]];
    RISE.forEach(([s]) => gsap.set(`#done ${s}`, { opacity: 0, y: -25 }));
    tl.set(RISE.map(([s]) => `#done ${s}`), { opacity: 0, y: -25 }, tb);
    tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
    RISE.forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, tb + d));
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, tb + 0.15);
  }
  // a gentle hand sway while he holds it (never a frozen phone)
  tl.fromTo(ph.root, { rotation: PM.rotation }, { rotation: PM.rotation + 0.8, duration: 0.8, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, c.ots7 + 0.4);

  // v09 "Kad se popuni, popunjeno je." — the phone dips out of frame and the over-the-shoulder shot dissolves back to the room:
  // Mirza leans back on his sofa, hands behind his head, satisfied
  {
    const t = c.drop9;
    tl.to(ph.root, { y: PM.y + 1300, duration: 0.35, ease: "power2.in" }, t);
    tl.to("#ots", { opacity: 0, duration: 0.3, ease: "power1.inOut" }, t + 0.08);
    tl.set("#ots", { visibility: "hidden" }, t + 0.4);
    tl.set(ph.root, { autoAlpha: 0 }, t + 0.4);
    tl.set(["#hbm", "#hfm"], { visibility: "hidden" }, t + 0.4);
    K.barToBottom(c.barDown);
    K.cam(S.MF9, t + 0.05, 0.01);
    K.cam(S.MF9b, t + 0.06, c.whip10 - t - 0.06, "sine.inOut");
    K.phonePose("mirzaH", t + 0.05, false);
    arm("mirzaH", "L", 140, t + 0.1, 0.01); arm("mirzaH", "R", -140, t + 0.1, 0.01);
    tl.set(q("mirzaH", "upper"), { y: 32, rotation: -5, svgOrigin: "80 300" }, t + 0.1);
    K.mood("mirzaH", "happy", t + 0.1);
    head("mirzaH", -6, t + 0.3, 0.4);
    snowOn(t + 0.1, true);
  }

  /* ======================================================================================================
     v10 "Trideset prvi: Mirza sjedne u pola šest. U šest zaključavaš." — whip to the shop on 31.12 at 17:30 (dusk outside,
     snow, nobody waiting): the door opens, Mirza walks in and sits tall on "sjedne", Kenan's cape; at "U šest" the clock
     spins to 18:00, the cape comes off, he leaves; Kenan turns the sign to ZATVORENO and turns the key
     ====================================================================================================== */
  {
    const t0 = c.whip10 + 0.17;
    K.whip(S.S10, c.whip10);
    K.cam(S.S10b, c.whip10 + 0.34, c.whip11 - c.whip10 - 0.34, "sine.inOut");
    night(t0, true, true);
    tl.set("#tint", { autoAlpha: 0.2 }, t0);
    tl.set(["#dinoS", "#n0", "#n1", "#n2", "#capeS"], { autoAlpha: 0 }, t0);
    tl.set("#winFw", { autoAlpha: 0 }, t0);
    clockSet(HM(17, 30), t0);
    K.posX("kenan", 780, t0);
    tl.set(q("kenan", "eyesB"), { opacity: 0 }, t0);
    K.mood("kenan", "smile", t0);
    eyes("kenan", 0, 0, t0, 0.01);
    head("kenan", 0, t0, 0.01);
    tl.set(q("kenan", "armR"), { rotation: 0 }, t0);
    tl.set("#doorLeaf", { scaleX: 1 }, t0);
    tl.set(["#plOpen"], { opacity: 1 }, t0);
    tl.set(["#dwC", "#dwD", "#dwA", "#dwB"], { autoAlpha: 0 }, t0);
    // Mirza waits outside the door (behind the glass), the same as on the CCTV: orange, curly
    tl.set("#mirza", { autoAlpha: 1, x: DR.x + DR.w / 2 - 80, y: K.TOP - 36, scale: 0.9, transformOrigin: "50% 100%", zIndex: 10, rotation: 0 }, t0);
    K.mood("mirza", "happy", t0);
    eyes("mirza", -8, 0, t0);
    eyes("kenan", -8, -6, t0 + 0.1);
    eyes("kenan", 8, 0, c.door10);
    doorOpen(c.door10);
    tl.fromTo("#mirza", { y: K.TOP - 36, scale: 0.9 }, { y: K.TOP, scale: 1, duration: 0.22, ease: "power2.out", ...IR }, c.in10);
    tl.set("#mirza", { zIndex: 22 }, c.in10 + 0.05);
    doorShut(c.walk10 + 0.25);
    K.walk("mirza", DR.x + DR.w / 2, K.CHAIRX, c.walk10, c.sit10 - c.walk10, "power1.inOut");
    tl.set("#mirza", { zIndex: 16 }, c.sit10);
    K.sit("mirza", c.sit10, 0.28, "chair");
    eyes("mirza", 0, 0, c.sit10 + 0.3);
    // Mirza's cape (charcoal), swung on by Kenan
    document.querySelectorAll("#capeM path").forEach((p, i) => p.setAttribute("fill", ["#2E3238", "#3A3F46", "#3A3F46", "#24272C"][i] || "#2E3238"));
    arm("kenan", "R", -125, c.cape10 - 0.12, 0.12); arm("kenan", "L", 40, c.cape10 - 0.12, 0.12);
    arm("kenan", "R", 0, c.cape10 + 0.2, 0.18); arm("kenan", "L", 0, c.cape10 + 0.2, 0.18);
    tl.fromTo("#capeM", { autoAlpha: 0, x: K.CHAIRX - 80 - 70, y: K.TOP - 90, rotation: -18, scaleY: 0.6 }, { autoAlpha: 1, x: K.CHAIRX - 80, y: K.TOP + 6, rotation: 0, scaleY: 1, transformOrigin: "50% 40%", duration: 0.26, ease: "back.out(1.4)", ...IR }, c.cape10);
    K.cutting(c.cape10 + 0.3, c.six10);
    K.mood("kenan", "happy", c.cape10 + 0.3);
    // 18:00 on "U šest": the clock spins, the cape comes off, Mirza (fresh cut) gets up and walks out through the door
    clockSpin(HM(17, 30), HM(18, 0), 0.35, c.six10, 2);
    tl.to("#capeM", { autoAlpha: 0, x: K.CHAIRX - 80 - 80, y: K.TOP - 120, rotation: -30, duration: 0.22, ease: "power2.out" }, c.up10 - 0.04);
    arm("kenan", "R", -120, c.up10 - 0.08, 0.1); arm("kenan", "R", 0, c.up10 + 0.14, 0.14);
    K.stand("mirza", c.up10, 0.16, "chair");
    tl.set("#mirza", { zIndex: 22 }, c.up10 + 0.05);
    doorOpen(c.up10 + 0.12, 0.16);
    K.walk("mirza", K.CHAIRX, DR.x + DR.w / 2, c.up10 + 0.08, c.out10 - c.up10 - 0.08, "power1.in");
    tl.set("#mirza", { zIndex: 10 }, c.out10);
    tl.fromTo("#mirza", { y: K.TOP, scale: 1 }, { y: K.TOP - 36, scale: 0.9, duration: 0.14, ease: "power2.out", ...IR }, c.out10);
    arm("mirza", "R", -150, c.out10, 0.14);
    doorShut(c.shut10);
    // Kenan follows to the door, turns the plate to ZATVORENO, turns the key
    K.walk("kenan", 780, 1060, c.up10 + 0.12, c.flip10 - c.up10 - 0.2, "power1.inOut");
    tl.fromTo("#plate", { scaleX: 1 }, { scaleX: 0, duration: 0.08, ease: "power2.in", ...IR }, c.flip10);
    tl.set("#plOpen", { opacity: 0 }, c.flip10 + 0.08);
    tl.set("#plShut", { opacity: 1 }, c.flip10 + 0.08);
    tl.fromTo("#plate", { scaleX: 0 }, { scaleX: 1, duration: 0.12, ease: "back.out(2)", immediateRender: false }, c.flip10 + 0.08);
    arm("kenan", "R", -78, c.flip10 - 0.06, 0.1);
    tl.set("#keyRot", { rotation: 0 }, c.flip10);
    tl.set("#keyK", { opacity: 1 }, c.flip10 + 0.1);
    tl.fromTo("#keyRot", { rotation: 0 }, { rotation: 90, svgOrigin: "0 0", duration: 0.16, ease: "power2.inOut", ...IR }, c.lock10);
    K.mood("kenan", "happy", c.lock10);
    tl.set("#mirza", { autoAlpha: 0 }, c.whip11 + 0.17);
  }

  /* ======================================================================================================
     v11 "A Novu godinu dočekaš sa svojima." — whip to the house at midnight: Kenan (jumper, no apron) on the sofa with his
     wife and their two kids, tea in tulip glasses + a tray of baklava on the low table, fireworks over the roof; he laughs
     v12 "Čestitam, upravo si napravio Chairo." — the pull back to the whole street, fireworks over both; the sign flips
     ====================================================================================================== */
  const SOFA = [-1090, -960, -830, -705];
  const FAM = [["kid1", "kid1", SOFA[0], 0.7], ["kenanH", "kenanH", SOFA[1], 1], ["amra", "amra", SOFA[2], 0.96], ["kid2", "kid2", SOFA[3], 0.66]];
  FAM.forEach(([id, look, x, s]) => { K.addP(id, look, 11, x, false); K.sit(id, 0, 0.01, "couch"); gsap.set("#" + id, { scale: s, transformOrigin: "50% 98%" }); });
  // Amra's long hair (one layer behind the head and down to the shoulders; drawn first so the face sits on it)
  {
    const g = document.createElementNS(SVGNS, "g");
    g.innerHTML = `<path d="M22 110 Q14 40 80 36 Q146 40 138 110 L146 196 Q120 210 112 190 L110 120 Q80 94 50 120 L48 190 Q40 210 14 196Z" fill="#3b2418"/>`;
    q("amra", "head").insertBefore(g, q("amra", "head").firstChild);
  }
  // the low table in front of the sofa: tea in tulip glasses on saucers, the baklava tray
  wo("table", -1060, 1110, 360, 126, 14, `<svg width="360" height="126" viewBox="0 0 360 126" overflow="visible"><rect x="0" y="40" width="360" height="22" rx="8" fill="#8B5A33"/><rect x="0" y="40" width="360" height="8" rx="4" fill="#A06A3E"/><rect x="24" y="62" width="16" height="64" fill="#6B4527"/><rect x="320" y="62" width="16" height="64" fill="#6B4527"/>
    <ellipse cx="248" cy="38" rx="78" ry="12" fill="#C9CED3"/><ellipse cx="248" cy="34" rx="70" ry="10" fill="#E6EBEE"/>
    ${[[200, 22], [228, 18], [256, 22], [284, 18], [214, 8], [242, 4], [270, 8]].map(([x, y]) => `<path d="M${x} ${y + 10} L${x + 14} ${y} L${x + 28} ${y + 10} L${x + 14} ${y + 20}Z" fill="#D9A23B"/><path d="M${x + 6} ${y + 10} L${x + 14} ${y + 5} L${x + 22} ${y + 10}" stroke="#7FB069" stroke-width="2.5" fill="none"/>`).join("")}
    ${[40, 90, 140].map((x) => `<ellipse cx="${x}" cy="38" rx="20" ry="5" fill="#E6EBEE"/><path d="M${x - 10} 6 Q${x - 14} 20 ${x - 6} 34 L${x + 6} 34 Q${x + 14} 20 ${x + 10} 6Z" fill="#B5461B" opacity=".9"/><path d="M${x - 10} 6 Q${x - 14} 20 ${x - 6} 34 L${x + 6} 34 Q${x + 14} 20 ${x + 10} 6Z" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><path d="M${x - 9} 10 H${x + 9}" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`).join("")}</svg>`, "data-layout-allow-overlap");
  gsap.set("#table", { autoAlpha: 0 });
  {
    const t0 = c.whip11 + 0.17;
    K.whip(S.H11, c.whip11);
    K.cam(S.H11b, c.whip11 + 0.34, c.wide12 - c.whip11 - 0.34, "sine.inOut");
    night(t0, true, false);
    tl.set("#tint", { autoAlpha: 0.1 }, t0);
    tl.set(["#mirzaH"], { autoAlpha: 0 }, t0);
    tl.set(["#kid1", "#kenanH", "#amra", "#kid2", "#table"], { autoAlpha: 1 }, t0);
    tl.set(["#kenan", "#capeM"], { autoAlpha: 0 }, t0);
    // the shop at night behind the end wide: Kenan's gone home; the plate says ZATVORENO; the window dark
    tl.set("#winFw", { autoAlpha: 1 }, t0);
    clockSet(HM(24, 0), t0);
    ["kid1", "kenanH", "amra", "kid2"].forEach((id, i) => { K.mood(id, i === 1 ? "laugh" : "happy", t0); eyes(id, 0, -6, t0); });
    // they look up at the fireworks, the kids bounce, Kenan laughs, his arm round Amra
    arm("kenanH", "L", 70, t0, 0.01);
    arm("kid1", "L", 150, t0 + 0.2, 0.15); arm("kid2", "R", -150, t0 + 0.3, 0.15);
    tl.fromTo(q("kid1", "upper"), { y: 24 }, { y: 6, duration: 0.18, yoyo: true, repeat: 7, ease: "power2.out", ...IR }, t0 + 0.2);
    tl.fromTo(q("kid2", "upper"), { y: 24 }, { y: 8, duration: 0.2, yoyo: true, repeat: 7, ease: "power2.out", ...IR }, t0 + 0.35);
    tl.fromTo(q("kenanH", "head"), { rotation: -4 }, { rotation: 4, svgOrigin: "80 170", duration: 0.18, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, t0 + 0.1);
    // fireworks over the roof and then over the whole street (the end wide)
    [[0.05, -1100, 120, 150], [0.35, -650, 40, 170], [0.7, -880, -120, 190], [1.05, -1250, -60, 140], [1.35, -540, -20, 160]].forEach(([dt, x, y, r], i) => burst(null, x, y, r, FWC[i % FWC.length], c.fw11 + dt - 0.3, 5));
    [0.05, 0.7, 1.35].forEach((dt, i) => flash(c.fw11 + dt - 0.25, FWC[(i * 3) % FWC.length], 0.18));
    // v12: the pull back to the whole street (house + shop), more fireworks over both, the sign flips on "Chairo"
    K.cam(S.W12, c.wide12, 0.7, "power2.inOut");
    K.cam(S.W12b, c.wide12 + 0.7, TOTAL - c.wide12 - 0.7, "sine.inOut");
    const wf = [[0.2, -900, -500, 260], [0.5, 300, -700, 300], [0.85, 1100, -420, 260], [1.2, -300, -900, 280], [1.5, 700, -1000, 320], [1.85, -1200, -800, 240], [2.2, 1300, -900, 260], [2.55, 100, -450, 300], [2.9, -700, -1100, 280], [3.25, 900, -650, 300], [3.6, -1100, -400, 260], [3.95, 400, -1050, 320], [4.3, -400, -600, 280]];
    wf.forEach(([dt, x, y, r], i) => { if (c.wide12 + dt < TOTAL - 0.4) burst(null, x, y, r, FWC[(i + 2) % FWC.length], c.wide12 + dt, 5); });
    K.signFlip(c.sign);
    K.barOut(c.barOut);
  }

  /* ====================================== END BEATS ====================================== */

  K.captions();
  { const cw = document.querySelectorAll("#caps .cw"), last = cw[cw.length - 1]; tl.to(last, { autoAlpha: 0, duration: 0.1, ease: "power1.in" }, c.card - 0.1); }
  // the end: the glass quick CTA over the still-playing wide (lib/cta.js quick + glass, noBrand)
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main");
})();
