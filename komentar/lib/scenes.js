/* "Komentar FRIZER" — the whole film on one paused root timeline ("main"). Every time comes from timing.js. (v3: scene 1 is the 3D salon, lib/salon.js)
   1 a pencil draws a phone on paper → 2 it becomes the real phone (night): the client books, three choices
   lift out of the screen → 3 sunrise: Danas → 4 a booking lifts out, flips to the client's side, comes back
   moved → 5 a ring of Fridays orbits the phone → 6 three phones, one reminder each → 7 evening: bars rise
   out of the tilted screen → 8 a page turns: chat, call and notebook get crossed out → 9 the sketch again,
   the real phone spins out of it: Chairo → 10 "Napiši FRIZER u komentar". */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, S = window.Screens, K = window.Sketch;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const smooth = (p) => p * p * (3 - 2 * p);
  const TOTAL = T.total, LN = T.lines;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  const at = (sel, vars, t) => tl.set(sel, vars, t);
  const to = (sel, vars, t) => tl.to(sel, vars, t);
  const show = (sel, a, b) => { tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a); if (b !== undefined) tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, b); };
  const fade = (sel, from, toV, t, d, e) => tl.fromTo(sel, { opacity: from }, { opacity: toV, duration: d || 0.4, ease: e || "power2.inOut", immediateRender: false }, t);

  /* ================= backgrounds ================= */
  {
    let r = ""; for (let y = 150; y < 1920; y += 64) r += `<div class="rule" style="top:${y}px"></div>`;
    r += `<div class="rule" style="top:0;bottom:0;left:112px;width:2px;height:auto;background:rgba(200,80,70,.16)"></div>`;
    $("#rules").innerHTML = r; $("#rules2").innerHTML = r;
    let s = ""; for (let i = 0; i < 46; i++) s += `<div class="star" id="star${i}" style="left:${Math.round(hash(i) * 1060)}px;top:${Math.round(hash(i + 50) * 1300)}px;transform:scale(${(0.4 + hash(i + 90) * 0.9).toFixed(2)})"></div>`;
    $("#stars").innerHTML = s;
    let d = ""; for (let i = 0; i < 24; i++) d += `<div class="star" style="left:${Math.round(hash(i + 7) * 1060)}px;top:${Math.round(hash(i + 70) * 900)}px;opacity:.6;transform:scale(${(0.3 + hash(i + 33) * 0.6).toFixed(2)})"></div>`;
    $("#dusk-stars").innerHTML = d;
    for (let i = 0; i < 46; i += 3) tl.fromTo(`#star${i}`, { opacity: 1 }, { opacity: 0.25, duration: 0.8 + hash(i) * 0.8, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, c.real + hash(i + 3));
    ["#dots-teal", "#dots-violet", "#dots-green"].forEach((q) => tl.fromTo(q, { y: 0 }, { y: -54 * 3, duration: 12, ease: "none", immediateRender: false }, c.lift - 1));
  }
  const BG = [["#bg-night", c.real, c.morning], ["#bg-morning", c.morning, c.lift], ["#bg-teal", c.lift, c.stalniIn], ["#bg-violet", c.stalniIn, c.remIn],
    ["#bg-green", c.remIn, c.eveIn], ["#bg-dusk", c.eveIn, c.page + 0.8]];
  BG.forEach(([q, a], i) => { if (i) fade(q, 0, 1, a, 0.8); });
  // the night spreads out of the phone like ink
  tl.fromTo("#bg-night", { opacity: 1, clipPath: "circle(0px at 540px 640px)" }, { clipPath: "circle(1500px at 540px 640px)", duration: 0.75, ease: "power2.in", immediateRender: false }, c.real);
  gsap.set("#bg-night", { opacity: 0 });
  tl.set("#bg-night", { opacity: 1 }, c.real);
  at("#bg-night", { clipPath: "none" }, c.real + 0.8);
  BG.forEach(([q, , b], i) => { if (i < BG.length - 1) at(q, { opacity: 0 }, BG[i + 1][1] + 0.85); });
  tl.fromTo("#moon", { y: 40, rotation: -8 }, { y: -30, rotation: 4, duration: c.morning - c.real, ease: "sine.inOut", immediateRender: false }, c.real);
  tl.fromTo(["#sun", "#sun-glow"], { y: 0 }, { y: -360, duration: c.lift - c.morning + 0.6, ease: "power1.out", immediateRender: false }, c.morning);

  /* ================= 1. the pencil sketch ================= */
  const NS = "http://www.w3.org/2000/svg";
  function buildSketch(svg, prefix, cx, cy) {
    svg.insertAdjacentHTML("beforeend", K.filter(`${prefix}-f`));
    const g = document.createElementNS(NS, "g"); g.setAttribute("filter", `url(#${prefix}-f)`); g.id = `${prefix}-g`; svg.appendChild(g);
    const specs = K.phone(cx, cy).map((s, i) => {
      const mk = (w, op, dx) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", s.d); p.setAttribute("fill", "none"); p.setAttribute("stroke", s.light ? "#6E6A62" : "#33312C");
        p.setAttribute("stroke-width", w); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); p.setAttribute("opacity", op); if (dx) p.setAttribute("transform", `translate(${dx} ${dx * 0.7})`); g.appendChild(p); return p; };
      const a = mk(s.w, s.light ? 0.5 : 0.85), b = mk(s.w * 0.5, 0.35, 1.8);
      const len = a.getTotalLength();
      [a, b].forEach((p) => gsap.set(p, { strokeDasharray: `${len} ${len + 20}`, strokeDashoffset: len }));
      return Object.assign({}, s, { a, b, len, i });
    });
    svg.insertAdjacentHTML("beforeend", K.pencil(`${prefix}-pen`));
    return specs;
  }
  function drawSketch(specs, t0, t1, pen, from, exit) {
    const gap = 0.03, sum = specs.reduce((a, s) => a + s.t + gap, 0), k = (t1 - t0) / sum;
    let t = t0;
    specs.forEach((s) => { s.s = t; s.d = s.t * k; t += (s.t + gap) * k;
      tl.to([s.a, s.b], { strokeDashoffset: 0, duration: s.d, ease: "none" }, s.s); });
    const P = (s, p) => { const q = s.a.getPointAtLength(clamp(p, 0, 1) * s.len); return [q.x, q.y]; };
    const first = P(specs[0], 0), last = P(specs[specs.length - 1], 1);
    bake(pen, t0 - 0.35, t1 + 0.55, (tt) => {
      let x, y;
      if (tt < t0) { const p = smooth(clamp((tt - t0 + 0.35) / 0.35, 0, 1)); x = lerp(from[0], first[0], p); y = lerp(from[1], first[1], p); }
      else if (tt >= t1) { const p = smooth(clamp((tt - t1) / 0.5, 0, 1)); x = lerp(last[0], exit[0], p); y = lerp(last[1], exit[1], p); }
      else {
        const i = specs.findIndex((s) => tt < s.s + s.d);
        const s = specs[Math.max(0, i)];
        if (tt >= s.s) [x, y] = P(s, (tt - s.s) / s.d);
        else { const pr = specs[i - 1], p = smooth((tt - pr.s - pr.d) / (s.s - pr.s - pr.d)); const A = P(pr, 1), B = P(s, 0); x = lerp(A[0], B[0], p); y = lerp(A[1], B[1], p) - 18 * Math.sin(Math.PI * p); }
      }
      return { x, y, rotation: 3 * Math.sin(tt * 9) };
    }, 30);
    tl.set(pen, { opacity: 1 }, t0 - 0.35);
    tl.set(pen, { opacity: 0 }, t1 + 0.55);
  }
  /* ================= 1. the 3D salon (lib/salon.js) ================= */
  Salon.build();
  Salon.animate(tl, c, bake);
  show("#salon", 0, c.real + 0.85);

  /* ================= the phones ================= */
  const stage = $("#stage");
  const P2 = S.phone3d("P2", stage, { battery: 64, glow: "#6FE3A8" });
  const P3 = S.phone3d("P3", stage, { battery: 41, glow: "#6FE3A8" });
  const P = S.phone3d("P", stage, { battery: 86, glow: "#7C8CFF" });
  P.ph.content.innerHTML = `<div class="ap" id="apP">${S.b1}${S.b2}${S.b3}${S.done}${S.off}${S.danas}${S.stalni}${S.lock("lockP", "16:30")}${S.ana}${S.splash}</div>`;
  P2.ph.content.innerHTML = `<div class="ap">${S.lock("lockP2", "19:00", "radial-gradient(130% 70% at 30% 20%,#C4683F 0%,#5A2A1E 55%,#1F0F0B 100%)")}</div>`;
  P3.ph.content.innerHTML = `<div class="ap">${S.lock("lockP3", "17:00", "radial-gradient(130% 70% at 30% 20%,#4F6FC0 0%,#1F2C5A 55%,#0B1022 100%)")}</div>`;
  gsap.set(["#lockP2", "#lockP3", "#b1"], { opacity: 1 });
  // status bar clock: one span per time of day
  const tm = P.ph.status.querySelector(".tm");
  tm.innerHTML = ["00:14", "08:02", "20:41"].map((s, i) => `<span id="st${i}" style="position:absolute;left:0;right:0;opacity:${i ? 0 : 1}">${s}</span>`).join("");
  [P2, P3].forEach((p) => { p.ph.status.querySelector(".tm").style.opacity = 0; });
  // touch indicator on the main phone
  const touch = document.createElement("div"); touch.className = "touch"; const ripple = document.createElement("div"); ripple.className = "ripple";
  P.ph.screen.append(touch, ripple);
  const apP = $("#apP");
  function pos(sel) { let el = $(sel), x = el.offsetWidth / 2, y = el.offsetHeight / 2; while (el && el !== apP) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return [x, y]; }
  function tap(sel, t, btn, tch, rip) {
    const [x, y] = Array.isArray(sel) ? sel : pos(sel), T1 = tch || touch, R1 = rip || ripple;
    tl.set(T1, { x, y }, t - 0.24);
    tl.fromTo(T1, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", immediateRender: false }, t - 0.24);
    tl.to(T1, { scale: 0.82, duration: 0.08, ease: "power2.out" }, t - 0.06);
    tl.to(T1, { scale: 1.1, opacity: 0, duration: 0.24, ease: "power2.out" }, t + 0.06);
    tl.set(R1, { x, y }, t + 0.04);
    tl.fromTo(R1, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", immediateRender: false }, t + 0.04);
    if (btn) { tl.to(btn, { scale: 0.95, duration: 0.08, ease: "power2.out" }, t - 0.06); tl.to(btn, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.06); }
  }
  const page = (a, b, t, mode) => {
    if (mode === "slide") { tl.to(a, { x: -110, opacity: 0, duration: 0.34, ease: "power3.inOut" }, t); tl.fromTo(b, { x: 390, opacity: 1 }, { x: 0, opacity: 1, duration: 0.34, ease: "power3.inOut", immediateRender: false }, t); }
    else { tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: false }, t); tl.to(a, { opacity: 0, duration: 0.2 }, t + 0.15); }
  };
  const clock = (i, j, t) => { tl.to(`#st${i}`, { opacity: 0, duration: 0.2 }, t); tl.to(`#st${j}`, { opacity: 1, duration: 0.2 }, t + 0.1); };

  /* the camera on the main phone */
  const R0 = 1 / 1.38; // the phone's start pose for scene 2: life size, centred at (540, 640)
  gsap.set("#P", { x: 0, y: -360, z: 0, scale: R0, rotationX: 0, rotationY: 0, rotationZ: 0 });
  { // scene 1: the phone stands on the salon counter (screen off) while the camera flies in; its screen wakes
    // on "aplikaciju"; on "koja radi umjesto tebe" it lifts off, turns and lands in the start pose at c.real
    const K = 0.36, ON = { x: 0, y: 150 - 433 * K - 8, z: -1050 }, LEAN = 5; // real size next to the scissors cup
    bake("#P", 0, c.real, (t) => {
      const w = Salon.world(ON, t);
      const here = { x: w.x, y: w.y, z: w.z, rotationY: w.ry, rotationX: LEAN };
      if (t <= c.up) return Object.assign(here, { scale: R0 * K, rotationZ: 0 });
      const u = clamp((t - c.up) / (c.real - c.up), 0, 1), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, arc = Math.sin(Math.PI * u);
      return { x: lerp(here.x, 0, e), y: lerp(here.y, -360, e) - 90 * arc, z: lerp(here.z, 0, e), rotationY: lerp(here.rotationY, 0, e) - 28 * arc,
        rotationX: lerp(LEAN, 0, e) + 6 * arc, rotationZ: 0, scale: R0 * lerp(K, 1, e) };
    }, 30);
    // screen off until "aplikaciju"; then the first booking screen and its glow come up
    gsap.set("#off", { opacity: 1 }); gsap.set(P.ph.status, { opacity: 0 }); gsap.set("#P-glow", { opacity: 0 });
    tl.fromTo("#off", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, c.appOn);
    tl.fromTo(P.ph.status, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, c.appOn + 0.05);
    tl.fromTo("#P-glow", { opacity: 0 }, { opacity: 0.55, duration: 0.5, ease: "power2.out", immediateRender: false }, c.appOn);
    tl.fromTo("#P-pin", { scale: 1.38 }, { scale: 1.43, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.appOn);
  }
  gsap.set(["#P2", "#P3"], { x: 0, y: -20, z: -440, autoAlpha: 0 });
  gsap.set("#stage", { autoAlpha: 0 });
  show("#stage", 0, c.page + 0.75);
  const glow = (col, t) => tl.to("#P-glow", { backgroundColor: col, duration: 0.8 }, t);
  const cam = (vars, t, d, e) => tl.to("#P", Object.assign({ duration: d, ease: e || "power3.inOut" }, vars), t);
  cam({ x: -70, y: -10, scale: 1, rotationY: -18, rotationX: 8 }, c.cam2, 0.95);
  cam({ rotationY: -11, rotationX: 5 }, c.cam2 + 0.95, c.morning - c.cam2 - 0.95, "sine.inOut");
  cam({ x: 0, y: 0, rotationY: 14, rotationX: 6 }, c.morning, 0.9); glow("#FFB36B", c.morning);
  cam({ rotationY: 8 }, c.morning + 0.9, c.lift - c.morning - 0.9, "sine.inOut");
  cam({ rotationX: 26, rotationY: -6, y: 70, z: -60 }, c.lift, 0.6); glow("#4FD1C5", c.lift);
  cam({ rotationX: 10, rotationY: 0, y: -40, z: -300 }, c.stalniIn, 0.7); glow("#B18CFF", c.stalniIn);
  cam({ rotationY: 10 }, c.stalniIn + 0.7, c.remIn - c.stalniIn - 0.7, "sine.inOut");
  cam({ rotationX: 0, rotationY: 0, y: -10, z: -420 }, c.remIn, 0.7); glow("#6FE3A8", c.remIn);
  cam({ rotationX: 52, rotationZ: -10, y: 130, z: -170 }, c.eveIn, 0.85); glow("#FF8A5B", c.eveIn);
  cam({ rotationZ: -4 }, c.eveIn + 0.85, c.page - c.eveIn - 0.85 + 0.6, "sine.inOut");

  /* ================= 2. the client books, at midnight ================= */
  const TILES = [["K", "#C89B6D", "Kenan", "frizer"], ["", "", "Fade + brada", "45 min · 20 KM"], ["", "", "Pet 4. · 17:30", "do 18:15"]];
  const SRC = ["#b1card", "#b2sel", "#b3sel"], CUES = [c.b1, c.b2, c.b3];
  TILES.forEach(([l, col, a, b], i) => {
    const el = document.createElement("div"); el.className = "tile3"; el.id = `f${i}`;
    el.innerHTML = `<span class="num" id="fn${i}">${i + 1}</span>${l ? S.av(l, col, 34) : ""}<div><div class="a t">${a}</div><div class="b">${b}</div></div>`;
    const SX = 222, SY = -268 + i * 76;
    el.style.left = `${SX - 94}px`; el.style.top = `${SY - 30}px`;
    P.fl.appendChild(el);
    const [ex, ey] = pos(SRC[i]), dx = ex - 195 - SX, dy = ey - 422 - SY, t = CUES[i];
    gsap.set(el, { x: dx, y: dy, z: 0, scale: 0.7 });
    tap(SRC[i], t, SRC[i]);
    tl.to(SRC[i], { opacity: 0.35, duration: 0.2 }, t + 0.05);
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, t + 0.02);
    tl.to(el, { z: 120, scale: 1.08, duration: 0.24, ease: "power2.out" }, t + 0.02);
    tl.to(el, { x: 0, y: 0, z: 150, scale: 1, rotationY: 12, duration: 0.5, ease: "power3.inOut" }, t + 0.24);
    // tiles hover gently once they are parked
    tl.to(el, { y: -6, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 1 }, t + 0.75);
    // "Tri koraka": the numbers light up one by one
    tl.to(`#fn${i}`, { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.15 }, c.steps + i * 0.14);
    tl.fromTo(el, { scale: 1 }, { scale: 1.12, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.steps + i * 0.14);
    // …and slam back into the phone
    tl.to(el, { x: -SX, y: -SY, z: 0, scale: 0.3, rotationY: 0, opacity: 0, duration: 0.32, ease: "power3.in" }, c.slam + i * 0.05);
  });
  page("#b1", "#b2", c.b1 + 0.12, "slide");
  page("#b2", "#b3", c.b2 + 0.12, "slide");
  page("#b3", "#done", c.booked);
  tl.fromTo("#done-ck", { scale: 0.4, backgroundColor: "rgba(142,230,161,0)" }, { scale: 1, backgroundColor: "rgba(142,230,161,.3)", duration: 0.45, ease: "back.out(2.4)", immediateRender: false }, c.booked + 0.1);
  tl.fromTo("#P-pin", { scale: 1.38 }, { scale: 1.42, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.booked);
  { // midnight: a moon pill floats out beside the phone
    const m = document.createElement("div"); m.className = "moon"; m.id = "moon-pill";
    m.innerHTML = `<svg width="26" height="26" viewBox="-13 -13 26 26"><circle r="11" fill="#F2EFE6"/><circle cx="5" cy="-4" r="9.5" fill="#141832"/></svg><span class="t">00:14</span>`;
    m.style.left = "-282px"; m.style.top = "-300px"; P.fl.appendChild(m);
    tl.fromTo(m, { opacity: 0, z: 0, x: 120, scale: 0.6 }, { opacity: 1, z: 140, x: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)", immediateRender: false }, c.midnight);
    tl.to(m, { opacity: 0, z: 60, duration: 0.3 }, c.morning);
  }

  /* ================= 3. morning: Danas ================= */
  at("#off", { opacity: 1 }, c.morning + 0.05);
  at("#done", { opacity: 0 }, c.morning + 0.1);
  tl.to("#st0", { opacity: 0, duration: 0.15 }, c.morning);
  tl.fromTo("#danas", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, c.danasOn);
  at("#off", { opacity: 0 }, c.danasOn + 0.4);
  tl.to("#st1", { opacity: 1, duration: 0.2 }, c.danasOn);
  S.DROWS.forEach((_, i) => tl.fromTo(`#dr${i}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, c.danasOn + 0.15 + i * 0.09));
  tl.fromTo("#novo", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(3)", immediateRender: false }, c.danasOn + 0.95);
  tl.fromTo("#sweep", { y: 0, opacity: 0 }, { y: 300, opacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, c.wave);
  tl.to("#sweep", { opacity: 0, duration: 0.25 }, c.wave + 0.6);

  /* ================= 4. move an appointment ================= */
  {
    const mc = document.createElement("div"); mc.className = "mcard"; mc.id = "mc";
    mc.style.left = "-150px"; mc.style.top = "-100px";
    const pillS = (id, txt, bg, fg, op) => `<span id="${id}" style="position:absolute;right:0;top:0;height:24px;padding:0 10px;border-radius:12px;background:${bg};color:${fg};font-size:11.5px;font-weight:800;display:flex;align-items:center;gap:4px;white-space:nowrap;opacity:${op}">${txt}</span>`;
    mc.innerHTML = `<div class="mface">
        <div class="r" style="gap:10px">${S.av("A", "#8FB3E0", 36)}<div><div style="font-size:17px;font-weight:700">Adnan</div><div style="font-size:12px;color:rgba(242,239,230,.6)">Fade · 15 KM</div></div>
          <div style="margin-left:auto;position:relative;width:120px;height:24px">${pillS("mcs0", "Danas", "rgba(255,255,255,.08)", "rgba(242,239,230,.7)", 1)}${pillS("mcs1", "čeka Adnana", "rgba(242,196,107,.18)", "#F2C46B", 0)}${pillS("mcs2", `${S.I.check("#8EE6A1", 13)}Prihvaćeno`, "rgba(142,230,161,.16)", "#8EE6A1", 0)}</div></div>
        <div class="r t" style="margin-top:22px;gap:12px;font-size:42px;font-weight:700;letter-spacing:-1.5px"><span id="mc-old">16:00</span><span style="opacity:.5">${S.I.arrow}</span>
          <span class="roll"><span id="mc-q" style="opacity:.3">–:–</span><span id="mc-new" style="top:52px">18:30</span></span></div>
        <div style="position:relative;height:18px;margin-top:20px;font-size:12.5px;font-weight:600;color:rgba(242,239,230,.55)"><span id="mcl0" style="position:absolute">Predloži novo vrijeme</span><span id="mcl1" style="position:absolute;opacity:0;color:#8EE6A1">Adnan je prihvatio · obaviješten</span></div></div>
      <div class="mface bk">
        <div style="font-size:10.5px;font-weight:800;letter-spacing:.9px;opacity:.5">KENAN PREDLAŽE NOVO VRIJEME</div>
        <div style="font-size:23px;font-weight:700;letter-spacing:-.5px;margin-top:6px">Može li u 18:30?</div>
        <div class="r t" style="margin-top:12px;gap:8px">
          <div style="flex:1;height:46px;border-radius:14px;background:rgba(255,255,255,.07);padding:5px 12px"><div style="font-size:9.5px;font-weight:800;letter-spacing:.8px;opacity:.5">SADA</div><b style="font-size:17px">16:00</b></div>
          <span style="opacity:.6">${S.I.arrow}</span>
          <div style="flex:1;height:46px;border-radius:14px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1.5px #F2EFE6;padding:5px 12px"><div style="font-size:9.5px;font-weight:800;letter-spacing:.8px;opacity:.5">NOVO</div><b style="font-size:17px">18:30</b></div></div>
        <div class="r" style="margin-top:12px;gap:8px">
          <div style="flex:1;height:40px;border-radius:20px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:14.5px;font-weight:700">Odbij</div>
          <div id="mc-acc" style="flex:1;height:40px;border-radius:20px;background:#515151;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14.5px;font-weight:700;position:relative"><span id="mc-ck" style="display:flex;width:0;overflow:hidden">${S.I.check("#0b2414", 16)}</span><span id="mc-acc-t">Prihvati</span></div></div>
        <div class="touch" id="mc-touch"></div><div class="ripple" id="mc-rip"></div></div>`;
    P.fl.appendChild(mc);
    const ROW5 = 212 + 4 + 5 * 52 + 26 - 422, ROW6 = ROW5 + 52;
    gsap.set(mc, { y: ROW5, z: 0, scale: 0.3 });
    tl.to("#dr5", { opacity: 0.25, duration: 0.25 }, c.lift + 0.05);
    tl.fromTo(mc, { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, c.lift + 0.05);
    tl.to(mc, { y: -50, z: 200, scale: 1.18, rotationX: -20, duration: 0.6, ease: "back.out(1.3)" }, c.lift + 0.05);
    tl.to(mc, { y: -62, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 1 }, c.lift + 0.7);
    // a new time rolls in
    tl.to("#mc-q", { y: -52, duration: 0.35, ease: "power3.inOut" }, c.newTime);
    tl.to("#mc-new", { y: -52, duration: 0.35, ease: "power3.inOut" }, c.newTime);
    tl.to("#mcs0", { opacity: 0, duration: 0.15 }, c.newTime + 0.1); tl.to("#mcs1", { opacity: 1, duration: 0.2 }, c.newTime + 0.15);
    // turn the card over: the client's side
    tl.to(mc, { rotationY: 180, duration: 0.55, ease: "power2.inOut" }, c.flipC);
    // tap Prihvati
    const accXY = [218, 156]; // centre of Prihvati inside the card back
    tap(accXY, c.accept, "#mc-acc", "#mc-touch", "#mc-rip");
    tl.to("#mc-acc", { backgroundColor: "#8EE6A1", color: "#0b2414", duration: 0.2 }, c.accept + 0.03);
    tl.to("#mc-ck", { width: 18, duration: 0.2, ease: "power2.out" }, c.accept + 0.05);
    tl.to("#mcs1", { opacity: 0, duration: 0.1 }, c.accept + 0.2); tl.to("#mcs2", { opacity: 1, duration: 0.1 }, c.accept + 0.2);
    tl.to("#mcl0", { opacity: 0, duration: 0.1 }, c.accept + 0.2); tl.to("#mcl1", { opacity: 1, duration: 0.1 }, c.accept + 0.2);
    tl.to("#mc-old", { opacity: 0.35, duration: 0.1 }, c.accept + 0.2);
    tl.to(mc, { rotationY: 360, duration: 0.5, ease: "power2.inOut" }, c.flipBack);
    // back into the list, one slot lower: 18:30 is after Dino
    tl.to(mc, { y: ROW6, z: 0, scale: 0.3, rotationX: 0, opacity: 0, duration: 0.42, ease: "power3.in" }, c.drop);
    tl.to("#adn-a", { y: -22, duration: 0.3, ease: "power3.inOut" }, c.drop + 0.2);
    tl.to("#adn-b", { y: -22, duration: 0.3, ease: "power3.inOut" }, c.drop + 0.2);
    tl.to("#dr5", { y: 52, opacity: 1, duration: 0.35, ease: "power3.inOut" }, c.drop + 0.25);
    tl.to("#dr6", { y: -52, duration: 0.35, ease: "power3.inOut" }, c.drop + 0.25);
    tl.fromTo("#dr5", { backgroundColor: "rgba(142,230,161,0)" }, { backgroundColor: "rgba(142,230,161,.18)", duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, c.drop + 0.4);
  }

  /* ================= 5. a regular appointment: a ring of Fridays ================= */
  page("#danas", "#stalni", c.stalniIn + 0.15, "slide");
  gsap.set("#ch0", { backgroundColor: "#F2EFE6", color: "#141414" });
  tap("#ch1", c.chip2, "#ch1");
  tl.to("#ch0", { backgroundColor: "rgba(255,255,255,0.08)", color: "#F2EFE6", duration: 0.2 }, c.chip2 + 0.03);
  tl.to("#ch1", { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.2 }, c.chip2 + 0.03);
  tl.to("#sl0", { opacity: 0, duration: 0.15 }, c.chip2 + 0.08); tl.to("#sl1", { opacity: 1, duration: 0.2 }, c.chip2 + 0.12);
  tap("#sendDino", c.ring - 0.12, "#sendDino");
  {
    const DATES = [["4.", "DEC"], ["18.", "DEC"], ["1.", "JAN"], ["15.", "JAN"], ["29.", "JAN"], ["12.", "FEB"], ["26.", "FEB"], ["12.", "MAR"]];
    const ring = document.createElement("div"); ring.className = "slot"; ring.id = "ring";
    ring.style.top = "250px";
    ring.innerHTML = DATES.map(([d, m], i) => `<div class="slot" id="rs${i}"><div class="dtile" id="rt${i}"><span class="w">PET</span><span class="d t">${d}</span><span class="m">${m}</span><span class="h t">${S.I.rep("#F2EFE6", 11)}17:30</span></div></div>`).join("");
    P.fl.appendChild(ring);
    gsap.set(ring, { rotationX: -12 });
    const R = 255;
    DATES.forEach((_, i) => {
      gsap.set(`#rs${i}`, { rotationY: i * 45 });
      gsap.set(`#rt${i}`, { z: 0, scale: 0.2, opacity: 0 });
      tl.to(`#rt${i}`, { z: R, scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.3)" }, c.ring + 0.1 + i * 0.07);
      tl.to(`#rt${i}`, { z: 0, scale: 0.2, opacity: 0, duration: 0.35, ease: "power2.in" }, c.remIn + i * 0.025);
    });
    bake(ring, c.ring, c.remIn + 0.45, (t) => ({ rotationY: -48 * (t - c.ring) - 20 }), 30);
    tl.set(ring, { autoAlpha: 0 }, c.remIn + 0.5); // gone for good once its scene is over
  }

  /* ================= 6. reminders: three phones ================= */
  const NOTES = [[P, "n0", "Termin uskoro", "Fade + brada · Kenan, danas u 17:30"], [P2, "n1", "Sutra imaš termin", "Fade · Kenan, sutra u 09:00"], [P3, "n2", "Termin uskoro", "Samo brada · Amar, danas u 18:00"]];
  NOTES.forEach(([p, id, t1, t2], i) => {
    p.fl.insertAdjacentHTML("beforeend", S.notif(id, t1, t2));
    const el = $(`#${id}`); el.style.left = "-179px"; el.style.top = "-150px";
    tl.fromTo(el, { opacity: 0, z: 260, y: -40 }, { opacity: 1, z: 18, y: 0, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, c.notif + i * 0.14);
    tl.fromTo(`#${p.id}`, { rotationX: 0 }, { rotationX: -4, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.notif + i * 0.14 + 0.3);
  });
  tl.fromTo("#lockP", { opacity: 0 }, { opacity: 1, duration: 0.35, immediateRender: false }, c.remIn + 0.2);
  at("#stalni", { opacity: 0 }, c.remIn + 0.6);
  tl.to(tm, { opacity: 0, duration: 0.2 }, c.remIn + 0.2);
  tl.to("#P2", { autoAlpha: 1, x: -275, z: -780, rotationY: 30, rotationZ: -4, duration: 0.75, ease: "power3.out" }, c.remIn + 0.3);
  tl.to("#P3", { autoAlpha: 1, x: 275, z: -780, rotationY: -30, rotationZ: 4, duration: 0.75, ease: "power3.out" }, c.remIn + 0.38);
  tl.to(["#P2", "#P3"], { x: 0, z: -440, rotationY: 0, rotationZ: 0, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, c.eveIn);
  tl.to("#n0", { opacity: 0, duration: 0.2 }, c.eveIn + 0.1);

  /* ================= 7. evening: bars rise out of the screen ================= */
  tl.fromTo("#ana", { opacity: 0 }, { opacity: 1, duration: 0.35, immediateRender: false }, c.eveIn + 0.15);
  at("#lockP", { opacity: 0 }, c.eveIn + 0.55);
  tl.to(tm, { opacity: 1, duration: 0.2 }, c.eveIn + 0.2);
  at("#st1", { opacity: 0 }, c.eveIn + 0.2); at("#st2", { opacity: 1 }, c.eveIn + 0.2);
  {
    const H = [92, 70, 106, 64, 166, 112, 3];
    const COL = (i) => (i === 4 ? ["#F6D98A", "#E8C46A", "#C9A14A"] : i === 5 ? ["rgba(242,239,230,.28)", "rgba(242,239,230,.16)", "rgba(242,239,230,.1)"] : ["#EDE9E0", "#C4BFB4", "#A39E94"]);
    const W = 30, D = 28;
    H.forEach((h, i) => {
      const [ct, cf, cs] = COL(i), dash = i === 5 ? "box-shadow:inset 0 0 0 1.5px rgba(242,239,230,.55);" : "";
      const b = document.createElement("div"); b.className = "box3"; b.id = `bx${i}`;
      b.style.left = `${34 + i * 46 - 195}px`; b.style.top = `${438 - 422}px`;
      b.innerHTML = `<div id="bxs${i}" style="left:${W}px;top:0;width:0;height:${D}px;background:${cs};transform-origin:0 0;transform:rotateY(-90deg)"></div>
        <div id="bxf${i}" style="left:0;top:${D}px;width:${W}px;height:0;background:${cf};transform-origin:0 0;transform:rotateX(90deg);${dash}"></div>
        <div id="bxt${i}" style="left:0;top:0;width:${W}px;height:${D}px;background:${ct};${dash}border-radius:2px"></div>`;
      P.fl.appendChild(b);
      gsap.set(b, { opacity: 0 });
      tl.set(b, { opacity: 1 }, c.bars + i * 0.08);
      gsap.set(`#bxt${i}`, { z: 0.5 });
      const t0 = c.bars + i * 0.08, ease = gsap.parseEase("back.out(1.25)");
      bake([`#bxt${i}`], t0, t0 + 0.75, (t) => ({ z: 0.5 + h * ease(clamp((t - t0) / 0.75, 0, 1)) }), 30);
      bake([`#bxf${i}`], t0, t0 + 0.75, (t) => ({ height: h * ease(clamp((t - t0) / 0.75, 0, 1)) }), 30);
      bake([`#bxs${i}`], t0, t0 + 0.75, (t) => ({ width: h * ease(clamp((t - t0) / 0.75, 0, 1)) }), 30);
    });
    // the week's earnings float up above the screen, facing the camera
    const bill = document.createElement("div"); bill.className = "bill"; bill.id = "bill";
    bill.style.left = "-160px"; bill.style.top = "-380px"; bill.style.width = "320px";
    bill.innerHTML = `<div class="t" id="bill-n" style="font-size:64px;font-weight:800;letter-spacing:-2.5px;line-height:1">0 KM</div><div style="font-size:17px;font-weight:700;color:#8EE6A1;margin-top:6px">↑ 15% · ova sedmica</div>`;
    P.fl.appendChild(bill);
    gsap.set(bill, { rotationX: -52, z: 40 });
    tl.to(bill, { opacity: 1, z: 190, duration: 0.7, ease: "power3.out" }, c.bars);
    const cnt = { v: 0 };
    tl.to(cnt, { v: 255, duration: 1.1, ease: "power2.out", onUpdate: () => { const s = `${Math.round(cnt.v)} KM`; $("#bill-n").textContent = s; $("#earn").textContent = s; } }, c.bars);
  }

  /* ================= 8. the page turns: what's gone ================= */
  gsap.set("#page", { rotationY: -96 });
  show("#pagehost", c.page, c.cta);
  tl.to("#page", { rotationY: 0, duration: 0.7, ease: "power2.inOut" }, c.page);
  tl.fromTo("#page-shade", { opacity: 0.7 }, { opacity: 0, duration: 0.7, ease: "power2.in", immediateRender: false }, c.page);
  const psvg = $("#page-svg");
  K.objects.forEach((svg, i) => {
    $(`#obj${i}`).innerHTML = svg;
    const s = $(`#obj${i} svg`);
    s.insertAdjacentHTML("beforeend", `<path id="xs${i}" d="M70 90 C170 170 280 300 380 380" stroke="#C0392B" stroke-width="22" stroke-linecap="round" fill="none" opacity=".92"/><path id="xsb${i}" d="M380 90 C300 160 190 280 80 370" stroke="#C0392B" stroke-width="22" stroke-linecap="round" fill="none" opacity=".92"/>`);
    gsap.set(`#obj${i}`, { transformPerspective: 1300 });
    tl.fromTo(`#obj${i}`, { opacity: 0, y: -560, rotation: -16, rotationX: 40 }, { opacity: 1, y: 0, rotation: 0, rotationX: 0, duration: 0.55, ease: "back.out(1.3)", immediateRender: false }, c.gone[i] - 0.3);
    [`#xs${i}`, `#xsb${i}`].forEach((q, k) => { const p = $(q), len = p.getTotalLength(); gsap.set(p, { strokeDasharray: `${len} ${len + 10}`, strokeDashoffset: len });
      tl.to(p, { strokeDashoffset: 0, duration: 0.14, ease: "power2.in" }, c.slash[i] + k * 0.16); });
    // tossed off the side of the page (not down through the subtitle)
    tl.to(`#obj${i}`, { x: (i % 2 ? 1 : -1) * 900, y: 160, rotation: (i % 2 ? 1 : -1) * 38, rotationX: 30, scale: 0.75, duration: 0.45, ease: "power2.in" }, c.slash[i] + 0.3);
    at(`#obj${i}`, { opacity: 0 }, c.slash[i] + 0.8);
  });
  psvg.insertAdjacentHTML("beforeend", K.pencil("pen2"));
  { // the pencil crosses each one out (twice), then later redraws the phone
    const legs = [];
    [0, 1, 2].forEach((i) => [`#xs${i}`, `#xsb${i}`].forEach((q, k) => legs.push({ el: $(q), s: c.slash[i] + k * 0.16, d: 0.14 })));
    const P0 = (L, p) => { const q = L.el.getPointAtLength(clamp(p, 0, 1) * L.el.getTotalLength()); return [q.x + 320, q.y + 420]; };
    bake("#pen2", c.slash[0] - 0.3, c.slash[2] + 0.75, (t) => {
      const i = legs.findIndex((L) => t < L.s + L.d); let x, y;
      if (i < 0) { const p = smooth(clamp((t - legs[5].s - legs[5].d) / 0.4, 0, 1)), A = P0(legs[5], 1); x = lerp(A[0], 1200, p); y = lerp(A[1], 1500, p); }
      else if (t >= legs[i].s) [x, y] = P0(legs[i], (t - legs[i].s) / legs[i].d);
      else { const A = i ? P0(legs[i - 1], 1) : [1150, 1300], B = P0(legs[i], 0), span = i ? legs[i].s - legs[i - 1].s - legs[i - 1].d : 0.3, p = smooth(clamp(1 - (legs[i].s - t) / span, 0, 1)); x = lerp(A[0], B[0], p); y = lerp(A[1], B[1], p) - 30 * Math.sin(Math.PI * p); }
      return { x, y, rotation: 0 };
    }, 30);
    tl.set("#pen2", { opacity: 1 }, c.slash[0] - 0.3); tl.set("#pen2", { opacity: 0 }, c.slash[2] + 0.75);
  }

  /* ================= 9. the real phone spins in off the paper ================= */
  at("#stage", { zIndex: 30 }, c.rise - 0.05);
  show("#stage", c.rise - 0.05, c.cta + 0.9);
  at("#P", { x: 0, y: -100, z: 0, scale: R0, rotationX: 0, rotationY: 0, rotationZ: 0 }, c.rise - 0.05);
  at("#splash", { opacity: 1 }, c.rise - 0.05);
  at(["#ana", "#bill", "#n0"], { opacity: 0 }, c.rise - 0.05);
  for (let i = 0; i < 7; i++) at(`#bx${i}`, { opacity: 0 }, c.rise - 0.05);
  at(tm, { opacity: 0 }, c.rise - 0.05);
  tl.fromTo("#P", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, c.rise - 0.05);
  tl.to("#P", { keyframes: [{ z: 320, rotationY: 180, rotationX: -14, y: -60, scale: 0.8, duration: 0.6, ease: "power2.in" }, { z: 0, rotationY: 360, rotationX: 0, y: 10, scale: 0.8, duration: 0.65, ease: "power3.out" }] }, c.rise);
  glow("#E8C46A", c.rise);
  show("#ink", c.rise + 0.1);
  tl.fromTo("#ink", { clipPath: "circle(0px at 540px 880px)" }, { clipPath: "circle(1600px at 540px 880px)", duration: 0.85, ease: "power2.in", immediateRender: false }, c.rise + 0.1);
  [[120, -80, 4.2], [-140, 90, 5.1], [90, 120, 3.7]].forEach(([dx, dy, d], k) =>
    tl.fromTo(`#iglow${k}`, { x: 0, y: 0, scale: 1 }, { x: dx, y: dy, scale: 1.15, duration: d, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, c.rise));
  { // the app opens: the chair draws itself on the screen
    const strokes = [...document.querySelectorAll(".splash-chair path")], lens = strokes.map((p) => p.getTotalLength());
    strokes.forEach((p, i) => { gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i] });
      tl.to(p, { strokeDashoffset: 0, duration: 0.75, ease: "power3.inOut" }, c.brand + i * 0.07); });
    tl.fromTo("#splash-word", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, c.brand + 0.5);
  }
  tl.to("#P", { y: 25, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, c.rise + 1.3);

  /* ================= 10. the call to action ================= */
  tl.to("#P", { y: 1150, rotationX: 55, z: -300, duration: 0.75, ease: "power3.in" }, c.cta);
  show("#cta", c.cta + 0.1);
  gsap.set("#k-free", { transformPerspective: 1200, transformOrigin: "50% 100%" });
  tl.fromTo("#k-free", { opacity: 0, rotationX: -80, scale: 0.7 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, c.free);
  $("#pill-av").innerHTML = S.chair(46, "#141414", 52);
  $("#pill-go").innerHTML = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
  $("#pill-tx").innerHTML = "FRIZER".split("").map((ch, i) => `<span id="pk${i}" style="opacity:0">${ch}</span>`).join("");
  tl.fromTo("#pill", { opacity: 0, y: 80, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, c.pill);
  tl.fromTo("#pill-car", { opacity: 1 }, { opacity: 0, duration: 0.28, yoyo: true, repeat: 3, ease: "steps(1)", immediateRender: false }, c.pill + 0.2);
  at("#pill-ph", { opacity: 0 }, c.keys[0] - 0.01);
  c.keys.forEach((t, i) => { at(`#pk${i}`, { opacity: 1 }, t); tl.fromTo(`#pk${i}`, { y: 8 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
  tl.fromTo("#pill-go", { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.post - 0.05);
  tl.to("#pill", { y: -260, opacity: 0, scale: 0.8, duration: 0.45, ease: "power3.in" }, c.post + 0.05);
  tl.to("#k-free", { y: -120, opacity: 0, duration: 0.4, ease: "power3.in" }, c.post + 0.05);
  // the big FRIZER: a 3D block of letters
  {
    const N = 16; let h = "";
    for (let k = N; k >= 0; k--) { const p = k / N, col = k ? `rgb(${Math.round(lerp(220, 92, p))},${Math.round(lerp(168, 58, p))},${Math.round(lerp(78, 24, p))})` : "#F2EFE6"; h += `<div class="L" style="color:${col};transform:translateZ(${-k * 3}px)">FRIZER</div>`; }
    $("#big").innerHTML = h;
    gsap.set("#big", { opacity: 0 });
    tl.fromTo("#big", { opacity: 0, rotationX: -75, scale: 0.6 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.65, ease: "back.out(1.5)", immediateRender: false }, c.final);
    bake("#big", c.final + 0.65, TOTAL, (t) => ({ rotationY: 13 * Math.sin((t - c.final - 0.65) * 2.1), rotationX: 5 * Math.sin((t - c.final) * 1.3) }), 30);
    [["#k-nap", -0.12], ["#k-kom", 0.18], ["#k-chip", 0.45]].forEach(([q, d]) => tl.fromTo(q, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, c.final + d));
    tl.fromTo("#k-chip span", { scale: 1 }, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, c.final + 0.9);
  }
  // a stream of FRIZER comments rising behind
  {
    const NAMES = ["Brko Barber", "salon.ena", "Studio Amar", "barber_mirza", "Frizerski salon Lejla", "Kod Sende", "fade.house", "Damir Barber", "salon_hana", "Muški frizer Edo", "barbershop.tz", "Beauty Ajla", "kenan.cuts", "Salon Lana"];
    const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
    const WORDS = ["FRIZER", "FRIZER", "FRIZER!", "frizer", "FRIZER"];
    let h = "";
    NAMES.forEach((n, i) => { h += `<div class="cm" id="cm${i}">${S.av(n[0].toUpperCase(), COLS[i % COLS.length], 58)}<div><div class="n">${n}</div><div class="w">${WORDS[i % WORDS.length]}</div></div></div>`; });
    $("#stream").innerHTML = h;
    NAMES.forEach((_, i) => {
      const t0 = c.post + 0.1 + i * 0.2, d = 3.4, z = -360 + hash(i + 11) * 360, x = -20 + hash(i + 5) * 520;
      if (t0 > TOTAL - 0.3) return;
      gsap.set(`#cm${i}`, { x, y: 1500, z, rotationY: (hash(i) - 0.5) * 30 });
      tl.to(`#cm${i}`, { y: 120, rotationY: (hash(i + 1) - 0.5) * 30, duration: d, ease: "none" }, t0);
      tl.fromTo(`#cm${i}`, { opacity: 0 }, { opacity: 0.8 + (z + 360) / 2000, duration: 0.3, immediateRender: false }, t0);
      tl.to(`#cm${i}`, { opacity: 0, duration: 0.5 }, t0 + d - 0.6);
    });
  }

  /* ================= titles (top band) ================= */
  {
    const TT = [
      { h: "Klijent sam zakaže", s: [["frizer · usluga · vrijeme", c.cam2 + 0.3], ["…pa makar i pola noći", c.midnight]], a: c.cam2 + 0.3, b: c.morning },
      { h: "Vidiš cijeli dan", s: [["svi termini na jednom mjestu", c.morning + 0.3]], a: c.morning + 0.3, b: c.lift },
      { h: "Pomjeri termin", s: [["klijent prihvati jednim klikom", c.lift + 0.1]], a: c.lift + 0.1, b: c.stalniIn },
      { h: "Stalni termin", s: [["sam se ponavlja", c.stalniIn + 0.2]], a: c.stalniIn + 0.2, b: c.remIn },
      { h: "Podsjetnik", s: [["svakom klijentu, prije termina", c.remIn + 0.2]], a: c.remIn + 0.2, b: c.eveIn },
      { h: "Koliko si zaradio", s: [["svako veče, bez računanja", c.eveIn + 0.2]], a: c.eveIn + 0.2, b: c.page + 0.1 },
      { h: "Ne moraš zamišljati.", s: [], a: LN.v12.start - 0.1, b: c.rise + 0.25, ink: true },
      { h: "Chairo", s: [], a: c.brand, b: c.cta + 0.25, brand: true },
    ];
    const host = $("#titles");
    TT.forEach((T1, i) => {
      const w = document.createElement("div"); w.className = `ttlw${T1.ink ? " ink" : ""}`; w.id = `tt${i}`;
      w.innerHTML = T1.brand
        ? `<div class="h" style="font-size:136px;letter-spacing:-5px;display:inline-block;position:relative">Chairo<span class="bar" id="tbar" style="left:8px;right:8px;bottom:-10px"></span></div>`
        : `<div class="h">${T1.h}</div><div style="position:relative;height:52px">${T1.s.map(([s], k) => `<div class="s" id="ts${i}_${k}" style="position:absolute;left:0;right:0;top:0;opacity:${k ? 0 : 1}">${s}</div>`).join("")}</div>`;
      host.appendChild(w);
      tl.fromTo(w, { opacity: 0, rotationX: -85, y: 20 }, { opacity: 1, rotationX: 0, y: 0, duration: 0.55, ease: "back.out(1.4)", immediateRender: false }, T1.a);
      tl.to(w, { opacity: 0, rotationX: 70, y: -30, duration: 0.3, ease: "power2.in" }, T1.b - 0.3);
      T1.s.forEach(([, t], k) => { if (k) { tl.to(`#ts${i}_${k - 1}`, { opacity: 0, y: -16, duration: 0.2 }, t); tl.fromTo(`#ts${i}_${k}`, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, t + 0.1); } });
    });
    tl.fromTo("#tbar", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power3.out", immediateRender: false }, c.brand + 0.35);
  }

  /* ================= subtitles: solid box, just below the centre ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a, b, text], i) => {
      const w = document.createElement("div"); w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`; host.appendChild(w);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
