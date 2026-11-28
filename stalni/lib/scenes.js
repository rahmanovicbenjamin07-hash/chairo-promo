/* "Stalni termin" — the whole film on one paused root timeline ("main").
   Every time comes from timing.js (voice-driven cues, see config.js → cues).
   Scenes: the wall calendar (Dino every second Friday) → the same chat again and again → chats piling up
   around Kenan → a repeat arrow sweeps the frame dark (the turn) → one phone, Kenan's side, turned over to
   Dino's side → the shop again, the calendar fills itself, Kenan has a coffee → end card. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, A = Z.app;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const ease = (name) => gsap.parseEase(name);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const TOTAL = T.total;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30)));
    const dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function driver(keys) {
    const ks = keys.map(([t, v, e]) => [t, v, e ? ease(e) : (p) => p]);
    return (t) => {
      if (t <= ks[0][0]) return ks[0][1];
      for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const p = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](p)); }
      return ks[ks.length - 1][1];
    };
  }
  function flip(target, prop, from, to, t) { tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, immediateRender: false }, t); }
  function win(sel, a, b) { tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a); tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, b); }
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function pop(sel, t, d, from) { tl.fromTo(sel, { opacity: 0, scale: from ?? 0.6 }, { opacity: 1, scale: 1, duration: d || 0.4, ease: "back.out(1.8)", immediateRender: false }, t); }
  const blink = (sel, times) => times.forEach((t) => tl.to(sel, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t));

  /* ================= people ================= */
  const DINO = { skin: ["#F0CFB4", "#D3A487"], hair: "quiff", hairColor: ["#7A5638", "#3B2718"], iris: "#5A4030" };
  const KENAN = { skin: ["#E3BE9E", "#BF9373"], hair: "crop", hairColor: ["#4A3628", "#21170F"], iris: "#3E2C20", beard: true };
  const SK = KENAN.skin;
  const head = (id, cx, cy, s, mouth, look) => People.face(Object.assign({ id, cx, cy, s, mouth: mouth || "neutral", neck: 135 }, look || KENAN));
  // a torso under a face: neck line at y0, shoulders ±w, down past the bottom of the frame (a counter covers the rest)
  const torso = (cx, y0, w, fill) => `<path d="M${cx - w * 0.34} ${y0} C${cx - w * 0.62} ${y0 + 8} ${cx - w * 0.9} ${y0 + 30} ${cx - w * 0.97} ${y0 + 95} C${cx - w} ${y0 + 140} ${cx - w * 1.02} ${y0 + 260} ${cx - w * 1.04} 1940 L${cx + w * 1.04} 1940 C${cx + w * 1.02} ${y0 + 260} ${cx + w} ${y0 + 140} ${cx + w * 0.97} ${y0 + 95} C${cx + w * 0.9} ${y0 + 30} ${cx + w * 0.62} ${y0 + 8} ${cx + w * 0.34} ${y0} Z" fill="${fill}"/>`;
  const counter = (x0, x1, top, col) => `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="30" fill="${col[0]}"/><rect x="${x0}" y="${top + 30}" width="${x1 - x0}" height="${1940 - top}" fill="${col[1]}"/>
    <rect x="${x0}" y="${top}" width="${x1 - x0}" height="6" fill="#fff" opacity=".18"/><rect x="${x0}" y="${top + 30}" width="${x1 - x0}" height="14" fill="#000" opacity=".18"/>
    ${Array.from({ length: Math.ceil((x1 - x0) / 270) }, (_, i) => `<rect x="${x0 + i * 270 + 24}" y="${top + 74}" width="222" height="${1900 - top - 74}" rx="10" fill="none" stroke="#4A2E1E" stroke-width="7"/><rect x="${x0 + i * 270 + 112}" y="${top + 110}" width="46" height="12" rx="6" fill="#C9A15A"/>`).join("")}`;
  // Kenan's body — always the mustard shirt and the brown leather apron. pose "rest" = hands on the counter, "down" = arms at his sides
  function kenanBody(id, cx, cy, s, top, pose) {
    const y0 = cy + 112 * s, w = 182 * s, sl = "#B98A2E", SL = 68 * s;
    let arms = "";
    if (pose === "rest") {
      [-1, 1].forEach((k) => {
        const ex = cx + k * w * 1.0, ey = top - 150 * s, hx = cx + k * w * 0.62;
        arms += `<path d="M${cx + k * w * 0.86} ${y0 + 70 * s} C${cx + k * w * 1.04} ${y0 + 170 * s} ${ex} ${ey - 80 * s} ${ex} ${ey}" stroke="${sl}" stroke-width="${SL}" fill="none" stroke-linecap="round"/>
          <path d="M${ex} ${ey} L${hx} ${top - 4}" stroke="${SK[1]}" stroke-width="${44 * s}" stroke-linecap="round"/>
          <ellipse cx="${hx - k * 6 * s}" cy="${top + 2}" rx="${38 * s}" ry="${22 * s}" fill="${SK[0]}"/>`;
      });
    } else {
      [-1, 1].forEach((k) => { arms += `<path d="M${cx + k * w * 0.86} ${y0 + 70 * s} C${cx + k * w * 1.0} ${y0 + 220 * s} ${cx + k * w * 1.0} ${y0 + 420 * s} ${cx + k * w * 0.98} 1940" stroke="${sl}" stroke-width="${SL}" fill="none" stroke-linecap="round"/>`; });
    }
    const back = `<defs><linearGradient id="${id}-shirt" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="#D6A94A"/><stop offset="1" stop-color="#A87A25"/></linearGradient>
        <linearGradient id="${id}-apron" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#5A4434"/><stop offset="1" stop-color="#33271E"/></linearGradient></defs>
      ${torso(cx, y0, w, `url(#${id}-shirt)`)}
      <path d="M${cx - 0.6 * w} ${y0 + 105 * s} L${cx + 0.6 * w} ${y0 + 105 * s} L${cx + 0.72 * w} 1940 L${cx - 0.72 * w} 1940 Z" fill="url(#${id}-apron)"/>
      <path d="M${cx - 0.54 * w} ${y0 + 116 * s} L${cx + 0.54 * w} ${y0 + 116 * s} L${cx + 0.65 * w} 1930 L${cx - 0.65 * w} 1930 Z" fill="none" stroke="#8A6E58" stroke-width="${3 * s}" stroke-dasharray="${9 * s} ${7 * s}" opacity=".7"/>
      <path d="M${cx - 0.55 * w} ${y0 + 110 * s} C${cx - 0.5 * w} ${y0 + 60 * s} ${cx - 0.36 * w} ${y0 + 20 * s} ${cx - 0.26 * w} ${y0 + 6 * s} M${cx + 0.55 * w} ${y0 + 110 * s} C${cx + 0.5 * w} ${y0 + 60 * s} ${cx + 0.36 * w} ${y0 + 20 * s} ${cx + 0.26 * w} ${y0 + 6 * s}" stroke="#2A2019" stroke-width="${14 * s}" fill="none" stroke-linecap="round"/>
      <path d="M${cx - 36 * s} ${y0} L${cx} ${y0 + 60 * s} L${cx + 36 * s} ${y0} Z" fill="#8C6420"/>
      <rect x="${cx - 52 * s}" y="${y0 + 210 * s}" width="${104 * s}" height="${74 * s}" rx="${8 * s}" fill="#2E231B"/><path d="M${cx - 30 * s} ${y0 + 214 * s} L${cx - 26 * s} ${y0 + 172 * s} M${cx - 16 * s} ${y0 + 214 * s} L${cx - 12 * s} ${y0 + 174 * s} M${cx - 2 * s} ${y0 + 214 * s} L${cx + 2 * s} ${y0 + 176 * s}" stroke="#141414" stroke-width="${4 * s}" stroke-linecap="round"/><g fill="none" stroke="#C9C9C9" stroke-width="${5 * s}"><circle cx="${cx + 22 * s}" cy="${y0 + 194 * s}" r="${10 * s}"/><circle cx="${cx + 42 * s}" cy="${y0 + 194 * s}" r="${10 * s}"/></g>`;
    return { back, arms };
  }
  // a round face icon (badges, avatars)
  const faceIcon = (id, look, col, size) => `<svg viewBox="12 8 176 176" width="${size}" height="${size}" aria-hidden="true" style="display:block"><circle cx="100" cy="96" r="88" fill="${col}"/>${People.face(Object.assign({ id, cx: 100, cy: 104, s: 0.74, mouth: "smile", neck: 135 }, look))}</svg>`;

  /* ================= the shop wall and the paper calendar ================= */
  function bottle(x, top, col, h) { return `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`; }
  function wall(id) {
    let s = `<rect width="1080" height="1920" fill="#AFC4A3"/>`;
    for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" y="0" width="60" height="1180" fill="#fff" opacity=".045"/>`;
    s += `<radialGradient id="${id}-wl" cx="25%" cy="8%" r="80%"><stop offset="0" stop-color="#FFF6E2" stop-opacity=".55"/><stop offset="1" stop-color="#FFF6E2" stop-opacity="0"/></radialGradient>
      <rect width="1080" height="1920" fill="url(#${id}-wl)"/>
      <rect x="0" y="1180" width="1080" height="760" fill="#2E5446"/><rect x="0" y="1168" width="1080" height="16" fill="#C9A15A"/>
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 120 + 20}" y="1220" width="80" height="700" rx="6" fill="none" stroke="#24453A" stroke-width="6"/>`).join("")}
      <rect x="690" y="300" width="370" height="18" rx="4" fill="#7A5236"/><rect x="690" y="318" width="370" height="8" fill="#000" opacity=".15"/>
      ${bottle(720, 300, "#2F6FA8", 110)}${bottle(780, 300, "#C8402F", 84)}${bottle(990, 300, "#E8C46A", 96)}`;
    return s;
  }
  // the calendar card; auto = the solved look (green "↻ 17:30" chips instead of red pen circles)
  function calendar(id, M, auto) {
    const x0 = 70, y0 = 200, w = 560, h = 780, cw = w / 7, gy = y0 + 196;
    const rows = Math.ceil((M.firstWeekday + M.days) / 7), rh = (h - 196 - 26) / rows;
    const cell = (d) => { const i = d - 1 + M.firstWeekday; return [x0 + ((i % 7) + 0.5) * cw, gy + (Math.floor(i / 7) + 0.5) * rh]; };
    let s = `<circle cx="${x0 + w / 2}" cy="${y0 - 34}" r="9" fill="#5A4434"/><path d="M${x0 + w / 2} ${y0 - 30} L${x0 + 150} ${y0 + 4} M${x0 + w / 2} ${y0 - 30} L${x0 + w - 150} ${y0 + 4}" stroke="#5A4434" stroke-width="4"/>
      <rect x="${x0 + 12}" y="${y0 + 16}" width="${w}" height="${h}" rx="16" fill="#000" opacity=".14"/>
      <rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="16" fill="#FBF8F1"/>
      <path d="M${x0} ${y0 + 16} Q${x0} ${y0} ${x0 + 16} ${y0} H${x0 + w - 16} Q${x0 + w} ${y0} ${x0 + w} ${y0 + 16} V${y0 + 124} H${x0} Z" fill="#C8402F"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${x0 + 40 + i * 60}" y="${y0 - 12}" width="12" height="30" rx="6" fill="#2A2A2A"/>`).join("")}
      <text x="${x0 + w / 2}" y="${y0 + 74}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="56" fill="#FBF8F1" letter-spacing="5">${M.month}</text>
      <text x="${x0 + w / 2}" y="${y0 + 108}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="#FBF8F1" opacity=".75" letter-spacing="4">2026</text>
      <rect id="${id}-colhl" x="${x0 + 4 * cw + 4}" y="${y0 + 136}" width="${cw - 8}" height="${rows * rh + 56}" rx="14" fill="#E8C46A" opacity="0"/>
      ${Z.weekdays.map((d, i) => `<text x="${x0 + (i + 0.5) * cw}" y="${y0 + 174}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="21" fill="${i === 6 ? "#C8402F" : "#141414"}" opacity=".6">${d}</text>`).join("")}
      ${Array.from({ length: rows - 1 }, (_, r) => `<path d="M${x0 + 20} ${gy + (r + 1) * rh} H${x0 + w - 20}" stroke="#E6DFD0" stroke-width="3"/>`).join("")}`;
    for (let d = 1; d <= M.days; d++) {
      const [x, y] = cell(d), isDino = M.dino.includes(d), sun = (d - 1 + M.firstWeekday) % 7 === 6;
      if (isDino && auto) {
        const k = M.dino.indexOf(d);
        s += `<g id="${id}-ch${k}"><rect x="${x - cw / 2 + 5}" y="${y - rh / 2 + 5}" width="${cw - 10}" height="${rh - 10}" rx="14" fill="#2F6B52"/>
          <text x="${x}" y="${y - 6}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="32" fill="#F2EFE6">${d}</text>
          <path d="M${x - 24} ${y + 20} a7 7 0 0 1 12 -4 M${x - 12} ${y + 12} v5 h-5" stroke="#F2EFE6" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="${x + 8}" y="${y + 26}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#F2EFE6">${M.time}</text></g>`;
      } else {
        s += `<text x="${x}" y="${y + 12}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="34" fill="${sun ? "#C8402F" : "#141414"}" opacity="${sun ? 0.8 : 0.85}">${d}</text>`;
      }
      if (isDino && !auto) {
        const k = M.dino.indexOf(d), rx = cw * 0.47, ry = rh * 0.46;
        let p = "";
        for (let a = 0; a <= 400; a += 8) { const r = 1 + 0.05 * Math.sin((a + k * 40) * Math.PI / 60) + (a > 340 ? (a - 340) * 0.0012 : 0), th = (a - 110) * Math.PI / 180; p += `${a ? "L" : "M"}${(x + rx * r * Math.cos(th)).toFixed(1)} ${(y + ry * r * Math.sin(th)).toFixed(1)} `; }
        s += `<path id="${id}-c${k}" d="${p}" fill="none" stroke="#C8402F" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text id="${id}-tm${k}" x="${x}" y="${y + 35}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#C8402F" opacity="0">${M.time}</text>
          <g id="${id}-sc${k}" opacity="0"><circle cx="${x + 38}" cy="${y - rh * 0.4}" r="21" fill="#141414"/>
            <g transform="translate(${x + 38 - 12} ${y - rh * 0.4 - 12})" fill="none" stroke="#F2EFE6" stroke-width="2.4" stroke-linecap="round"><circle cx="6" cy="18" r="3.5"/><circle cx="18" cy="18" r="3.5"/><path d="M8.5 15.5 L19 3 M15.5 15.5 L5 3"/></g></g>`;
      }
    }
    return { svg: s, cell };
  }

  /* ================= scene windows ================= */
  win("#s-cal", 0, c.chatIn + 0.5);
  win("#s-chat", c.chatIn, c.crowdIn + 0.5);
  win("#s-crowd", c.crowdIn, c.turn + 1.0);
  win("#s-turn", c.turn, c.demoIn + 0.5);
  win("#s-demo", c.demoIn, c.shopAgain + 0.5);
  win("#s-shop", c.shopAgain, c.endIn);
  win("#s-end", c.endIn, TOTAL + 1);

  /* ================= 1. the wall calendar: Dino every second Friday ================= */
  {
    const TOP = 1240, cal = calendar("ca", Z.cal, false), kb = kenanBody("k1", 850, 700, 1.12, TOP, "rest");
    $("#cal-svg").innerHTML = `${wall("w1")}${cal.svg}<g id="k1-all">${kb.back}${head("k1", 850, 700, 1.12)}${kb.arms}</g>${counter(0, 1080, TOP, ["#9A6844", "#5E3A26"])}
      <rect x="120" y="${TOP - 18}" width="150" height="16" rx="6" fill="#141414"/><path d="M130 ${TOP - 18} v-14 M142 ${TOP - 18} v-14 M154 ${TOP - 18} v-14 M166 ${TOP - 18} v-14 M178 ${TOP - 18} v-14 M190 ${TOP - 18} v-14 M202 ${TOP - 18} v-14 M214 ${TOP - 18} v-14 M226 ${TOP - 18} v-14" stroke="#141414" stroke-width="4"/>`;
    tl.fromTo("#cal-cam", { scale: 1 }, { scale: 1.06, duration: c.chatIn + 0.5, ease: "sine.inOut" }, 0);
    // Kenan: looks over at the calendar, blinks, a small nod on every circle
    gsap.set(".k1-iris", { x: -6, y: -3 });
    gsap.set("#k1-head", { svgOrigin: "850 840" });
    blink("#k1-eyes", [1.1, 3.4, 6.2]);
    c.circles.forEach((t) => tl.to("#k1-head", { keyframes: { rotation: [0, -2.5, 0] }, duration: 0.5, ease: "sine.inOut" }, t + 0.1));
    // the red pen circles, one per visit
    c.circles.forEach((t, k) => {
      const p = $(`#ca-c${k}`), len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len + 2, strokeDashoffset: len + 2 });
      tl.to(p, { strokeDashoffset: 0, duration: 0.38, ease: "power2.inOut" }, t);
    });
    // same day: the Friday column lights up · same time: 17:30 in every circle · same cut: scissors
    tl.to("#ca-colhl", { opacity: 0.5, duration: 0.35, ease: "power2.out" }, c.sameDay);
    Z.cal.dino.forEach((_, k) => {
      const [x, y] = cal.cell(Z.cal.dino[k]);
      gsap.set(`#ca-tm${k}`, { svgOrigin: `${x} ${y + 34}` });
      tl.fromTo(`#ca-tm${k}`, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, c.sameTime + k * 0.08);
      gsap.set(`#ca-sc${k}`, { svgOrigin: `${x + 38} ${y - 40}` });
      tl.fromTo(`#ca-sc${k}`, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, c.sameCut + 0.1 + k * 0.12);
    });
  }

  /* ================= 2. the same chat, again and again ================= */
  {
    const CH = Z.chat, H = 412, WIN = 740;
    $("#chat-av").innerHTML = faceIcon("cav", DINO, "#9FC2B8", 110);
    $("#chat-nm").textContent = CH.name; $("#chat-st").textContent = CH.status;
    const TICK = (col) => `<svg width="34" height="20" viewBox="0 0 34 20" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10.5 L7 15.5 L17 4.5"/><path d="M14 15.5 L24 4.5"/></svg>`;
    let html = "";
    c.ex.forEach((_, i) => {
      html += `<div class="dchip" id="dc${i}" style="top:${i * H}px">${CH.dates[i]}</div>
        <div class="bo" id="bo${i}" style="top:${i * H + 84}px">${CH.out}<span class="mt">16:58 <span style="position:relative;display:inline-block;width:34px;height:20px"><span style="position:absolute;inset:0">${TICK("rgba(242,239,230,.6)")}</span><span class="rd" id="rd${i}" style="position:absolute;inset:0">${TICK("#8EE6A1")}</span></span></span></div>
        <div class="bi" id="bi${i}" style="top:${i * H + 272}px">${CH.in}</div>`;
    });
    $("#chat-col").innerHTML = html;
    // the chat slides up over the calendar
    tl.fromTo("#s-chat", { y: 1920 }, { y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.chatIn);
    c.ex.forEach((t, i) => {
      const bottom = i * H + 372 + 34, y = Math.min(0, WIN - bottom);
      if (y < 0) tl.to("#chat-col", { y, duration: 0.3, ease: "power2.out" }, t - 0.2);
      pop(`#dc${i}`, t - 0.14, 0.25, 0.8);
      tl.fromTo(`#bo${i}`, { opacity: 0, y: 30, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "back.out(1.6)", immediateRender: false, transformOrigin: "100% 100%" }, t);
      tl.fromTo(`#bi${i}`, { opacity: 0, y: 30, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "back.out(1.6)", immediateRender: false, transformOrigin: "0% 100%" }, c.exIn[i]);
      tl.fromTo(`#rd${i}`, { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, c.exIn[i] - 0.1);
    });
  }

  /* ================= 3. not just Dino: chats pile up around Kenan ================= */
  {
    const CR = Z.crowd, S = 1.9, CX = 540, CY = 640, kb = kenanBody("k3", CX, CY, S, 1940, "down");
    $("#crowd-svg").innerHTML = `<rect width="1080" height="1920" fill="#5B3B5E"/>
      <radialGradient id="cr-l" cx="50%" cy="35%" r="60%"><stop offset="0" stop-color="#8A5A84" stop-opacity=".7"/><stop offset="1" stop-color="#8A5A84" stop-opacity="0"/></radialGradient><rect width="1080" height="1920" fill="url(#cr-l)"/>
      <g id="k3-body">${kb.back}${kb.arms}</g>
      <g id="k3-all"><g id="k3n">${head("k3", CX, CY, S, "neutral")}</g><g id="k3f" style="visibility:hidden">${head("k3f", CX, CY, S, "frown")}</g></g>`;
    // the chats: [x, y, rotation]
    const POS = [[40, 330, -4], [660, 360, 3], [30, 570, 3], [664, 600, -3], [60, 1190, -2], [620, 1210, 4], [70, 800, -5], [610, 830, 2], [40, 130, 3], [640, 150, -3], [330, 1340, -3], [350, 600, 6]];
    const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#C9C4B8", "#A7C7E7"];
    $("#crowd-bubbles").innerHTML = CR.names.map((n, i) => `<div class="cb" id="cb${i}"><span class="a" style="background:${COLS[i % COLS.length]}">${n[0]}</span><div><div class="n">${n}</div><div class="m">${CR.text}</div></div><span class="u">1</span></div>`).join("");
    CR.names.forEach((_, i) => {
      const [x, y, r] = POS[i];
      gsap.set(`#cb${i}`, { x, y, rotation: r, transformOrigin: "50% 50%" });
      tl.fromTo(`#cb${i}`, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, c.pops[i]);
      tl.fromTo(`#cb${i}`, { y }, { y: y - 10, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, c.pops[i] + 0.32);
    });
    $("#badge-n").textContent = CR.badge;
    pop("#badge", c.twenty, 0.45, 0.3);
    tl.to("#badge", { keyframes: { scale: [1, 1.12, 1] }, duration: 0.35, ease: "power1.inOut" }, c.sigh);
    // the chat swipes away, Kenan comes in from the right
    tl.fromTo("#s-chat", { x: 0 }, { x: -1080, duration: 0.45, ease: "power3.inOut", immediateRender: false }, c.crowdIn);
    tl.fromTo("#s-crowd", { x: 1080 }, { x: 0, duration: 0.45, ease: "power3.inOut", immediateRender: false }, c.crowdIn);
    tl.fromTo("#crowd-cam", { scale: 1 }, { scale: 1.08, duration: c.turn - c.crowdIn + 0.6, ease: "sine.in", immediateRender: false }, c.crowdIn);
    // Kenan: looks at the viewer, eyes dart to the chats, brows up on "dvadeset", then a tired frown and a slow head shake
    gsap.set("#k3-all", { svgOrigin: `${CX} ${CY + 260}` });
    gsap.set([".k3-iris", ".k3f-iris"], { x: 0, y: 0 });
    tl.to(".k3-iris", { keyframes: { x: [0, -6, -6, 6, 6, 0] }, duration: 1.4, ease: "none" }, c.others);
    tl.to("#k3-brows", { y: -12, duration: 0.2, ease: "power2.out" }, c.twenty);
    blink("#k3-eyes", [c.crowdIn + 0.7]);
    flip("#k3n", "visibility", "inherit", "hidden", c.again); flip("#k3f", "visibility", "hidden", "inherit", c.again);
    tl.set(".k3f-iris", { y: 4 }, c.again);
    tl.to("#k3f-eyes", { scaleY: 0.55, transformOrigin: "50% 50%", duration: 0.25, ease: "power2.inOut" }, c.sigh - 0.2);
    tl.to("#k3-all", { keyframes: { rotation: [0, -3, 3, -2, 0] }, duration: 1.1, ease: "sine.inOut" }, c.sigh - 0.1);
    tl.to("#k3-body", { y: 10, duration: 0.5, ease: "power2.inOut" }, c.sigh - 0.1);
  }

  /* ================= 4. the turn: a repeat arrow sweeps the frame dark ================= */
  {
    const R = 130, a0 = -70, a1 = 220, P = (a, r) => [(r || R) * Math.cos(a * Math.PI / 180), (r || R) * Math.sin(a * Math.PI / 180)];
    const [sx, sy] = P(a0), [ex, ey] = P(a1), th = a1 * Math.PI / 180, tx = -Math.sin(th), ty = Math.cos(th), nx = Math.cos(th), ny = Math.sin(th);
    $("#rep-arc").setAttribute("d", `M${sx.toFixed(1)} ${sy.toFixed(1)} A${R} ${R} 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`);
    $("#rep-head").setAttribute("d", `M${(ex + tx * 46).toFixed(1)} ${(ey + ty * 46).toFixed(1)} L${(ex + nx * 40 - tx * 6).toFixed(1)} ${(ey + ny * 40 - ty * 6).toFixed(1)} L${(ex - nx * 40 - tx * 6).toFixed(1)} ${(ey - ny * 40 - ty * 6).toFixed(1)} Z`);
    const W0 = c.turn, W1 = c.turn + 0.9, wa = driver([[W0, 0], [W1, 360, "power2.inOut"]]);
    gsap.set("#wipe", { "--a": 0 });
    bake("#wipe", W0, W1, (t) => ({ "--a": wa(t) }), 30);
    // the arrow rides the edge of the sweep, then settles and shrinks above the words
    const arc = $("#rep-arc"), len = arc.getTotalLength();
    gsap.set(arc, { strokeDasharray: len + 2, strokeDashoffset: len + 2 });
    gsap.set("#rep-g", { svgOrigin: "0 0" });
    gsap.set("#rep", { opacity: 0 });
    tl.set("#rep", { opacity: 1 }, W0);
    tl.to(arc, { strokeDashoffset: 0, duration: 0.35, ease: "power2.out" }, W0);
    bake("#rep-g", W0, W1, (t) => ({ rotation: wa(t) - 90 - a1 + 360 }), 30);
    tl.to("#rep", { scale: 0.62, y: -150, duration: 0.6, ease: "power3.inOut" }, W1 + 0.05);
    tl.to("#rep", { opacity: 0, duration: 0.3 }, c.demoIn - 0.35);
    $("#t1-in").textContent = T.lines.v06.text;
    // shown text can differ from what is spoken ("Čero" is said, "Chairo" is written); the marker goes under the first word
    const l2 = Z.vo.find((v) => v.id === "v07").show || T.lines.v07.text, cut = l2.indexOf(" ");
    $("#t2-in").innerHTML = `<span style="position:relative;display:inline-block;isolation:isolate">${l2.slice(0, cut)}<span class="mk" id="t2-mk" style="left:4px;right:6px"></span></span>${l2.slice(cut)}`;
    gsap.set(["#t1-in", "#t2-in"], { yPercent: 110 });
    tl.fromTo("#t1-in", { yPercent: 110 }, { yPercent: 0, duration: 0.55, ease: "power3.out", immediateRender: false }, T.lines.v06.start - 0.1);
    tl.fromTo("#t2-in", { yPercent: 110 }, { yPercent: 0, duration: 0.55, ease: "power3.out", immediateRender: false }, c.turnLine2 - 0.1);
    tl.fromTo("#t2-mk", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.inOut", immediateRender: false }, c.turnLine2 + 0.35);
    tl.to(["#t1-in", "#t2-in"], { yPercent: -115, duration: 0.35, ease: "power2.in" }, Math.max(c.demoIn - 0.4, T.lines.v07.end + 0.05));
  }

  /* ================= 5. the app: one phone, turned over from Kenan's side to Dino's ================= */
  const CREAM = "#F2EFE6";
  const svg = (d, s, col, w) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${col || CREAM}" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;flex:none">${d}</svg>`;
  const X = (s) => svg('<path d="M6 6 L18 18 M18 6 L6 18"/>', s || 18, CREAM, 2.2);
  const BACK = svg('<path d="M19 12H5M11 6l-6 6 6 6"/>', 18);
  const REP = (s, col) => svg('<path d="M17 2.5l3 3-3 3"/><path d="M4 11.5v-1a5 5 0 0 1 5-5h11"/><path d="M7 21.5l-3-3 3-3"/><path d="M20 12.5v1a5 5 0 0 1-5 5H4"/>', s || 16, col);
  const SEARCH = svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 16, "rgba(242,239,230,.5)", 2.2);
  const CAL = (s) => svg('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7"/>', s || 18);
  const PIN = svg('<path d="M12 21 C7 15.5 5.5 12.5 5.5 9.8 C5.5 6 8.4 3.5 12 3.5 C15.6 3.5 18.5 6 18.5 9.8 C18.5 12.5 17 15.5 12 21 Z"/><circle cx="12" cy="9.8" r="2.3"/>', 18);
  const OK = (s, col) => svg('<path d="M5 12.5 L10 17.5 L19 7"/>', s || 16, col || CREAM, 2.8);
  const STORE = svg('<path d="M4 9.5 5.5 4h13L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 11.5V20h13v-8.5"/>', 15);
  const PEN = svg('<path d="M4 20h4L19 9l-4-4L4 16z"/>', 13);
  const W = A.who, TM = A.time, SN = A.sent, OF = A.offer, LS = A.list;

  const kenanHTML = `<div class="ap" id="kAp">
    <div class="pg" id="kWho">
      <div class="r sp" style="position:absolute;left:18px;right:18px;top:58px"><span class="ic40">${X()}</span><span class="r" style="gap:6px;height:32px;padding:0 13px;border-radius:16px;background:rgba(255,255,255,.08);font-size:13px;font-weight:700">${STORE}Salon</span></div>
      <div class="ttl" style="position:absolute;left:18px;top:116px">${W.title} <span class="u">${W.titleU}</span>?</div>
      <div class="seg" style="top:170px"><span class="on" id="segOn"></span>
        <span class="lb" id="segA" style="left:0"><span style="position:relative">${W.once}</span></span>
        <span class="lb" id="segB" style="left:50%"><span class="r" style="gap:7px;position:relative">${REP(15)}${W.series}</span></span>
        <span class="lb" id="segAd" style="left:0;color:#141414"><span>${W.once}</span></span>
        <span class="lb" id="segBd" style="left:50%;color:#141414;opacity:0"><span class="r" style="gap:7px">${REP(15, "#141414")}${W.series}</span></span></div>
      <div class="r" style="position:absolute;left:18px;right:18px;top:228px;height:44px;padding:0 16px;border-radius:22px;background:rgba(255,255,255,.07);font-size:14px;color:rgba(242,239,230,.5)">${SEARCH}${W.search}</div>
      <div class="dim2" style="position:absolute;left:24px;top:292px;font-size:13px;font-weight:700">${W.recent}</div>
      <div class="card" style="position:absolute;left:18px;right:18px;top:318px;padding:6px">
        ${W.rows.map(([n, sv, col], i) => `<div class="lrow" id="kr${i}"><span class="hl"></span><span class="av" style="background:${col}">${i === 0 ? faceIcon("kdav", DINO, col, 40) : n[0]}</span><div><div class="nm" id="krn${i}">${n}</div><div class="sv">${sv}</div></div>${i === 0 ? `<span class="ck" id="kck">${OK(14)}</span>` : ""}</div>`).join("")}</div>
      <div class="btn" id="kNext">${W.next}</div></div>
    <div class="pg" id="kTime">
      <div class="r sp" style="position:absolute;left:18px;right:18px;top:58px"><span class="ic40">${BACK}</span><span class="dim2" style="font-size:13px;font-weight:700">${TM.step}</span></div>
      <div class="r" style="position:absolute;left:18px;right:18px;top:110px;gap:6px"><span class="bar" style="flex:1;height:4px;border-radius:2px;background:${CREAM}"></span><span style="flex:1;height:4px;border-radius:2px;background:${CREAM}"></span><span style="flex:1;height:4px;border-radius:2px;background:${CREAM}"></span></div>
      <div class="ttl" style="position:absolute;left:18px;right:18px;top:136px">${TM.t1[0]}<span class="u">${TM.t1[1]}</span>${TM.t1[2]}<br>${TM.t2[0]}<span class="u t">${TM.t2[1]}</span></div>
      <div class="wh"><div class="sel"></div>
        <div class="col" style="left:18px">${TM.days.map((d, i) => `<div class="it" id="wd${i}" style="left:0;font-size:18px;font-weight:700;transform-origin:0% 50%">${d}</div>`).join("")}</div>
        <div class="col" style="right:18px">${TM.times.map((d, i) => `<div class="it" id="wt${i}" style="right:0;font-size:46px;font-weight:800;letter-spacing:-1.6px;transform-origin:100% 50%">${d}</div>`).join("")}</div></div>
      <div class="r dim2" style="position:absolute;left:0;right:0;top:552px;justify-content:center;gap:7px;font-size:14px;font-weight:700">${REP(15, "rgba(242,239,230,.6)")}${TM.repeats}</div>
      <div class="r" style="position:absolute;left:0;right:0;top:582px;justify-content:center;gap:8px">${TM.chips.map((ch, i) => `<span class="chip" id="chip${i}"><span class="on"></span>${ch}<span class="tx2">${ch}</span></span>`).join("")}</div>
      <div class="dim2" style="position:absolute;left:0;right:0;top:634px;height:20px;font-size:12.5px;text-align:center"><span id="tl0" style="position:absolute;left:0;right:0">${TM.line0}</span><span id="tl1" style="position:absolute;left:0;right:0;opacity:0">${TM.line1}</span></div>
      <div class="btn" id="kSend">${TM.send}</div></div>
    <div class="pg" id="kSent" style="opacity:0">
      <div style="position:absolute;left:18px;top:96px;width:56px;height:56px;border-radius:50%;background:#515151;display:flex;align-items:center;justify-content:center">${OK(24)}</div>
      <div class="dim2" style="position:absolute;left:18px;top:170px;font-size:14px">${SN.kicker}</div>
      <div style="position:absolute;left:18px;top:194px;font-size:32px;font-weight:600;letter-spacing:-1px;line-height:1.25">Svake <span class="u">2 sedmice</span><br>petkom u <span class="u t">17:30</span>.</div>
      <div class="card" style="position:absolute;left:18px;right:18px;top:300px;padding:6px 16px 4px">
        <div class="r" style="gap:12px;height:64px"><span class="av" style="width:44px;height:44px">${faceIcon("ksav", DINO, "#9FC2B8", 44)}</span><div><div style="font-size:16px;font-weight:700">Dino</div><div class="dim2" style="font-size:12.5px">Fade + brada · 45 min · kod Kenana</div></div><b style="margin-left:auto;font-size:16px">20 KM</b></div>
        <div class="box">${[["Ponavlja se", "Svake 2 sedmice"], ["Vrijeme", "17:30 – 18:15"], ["Prvi put", "Pet, 13. novembar"]].map(([k, v]) => `<div class="ln" style="border-top:1px solid rgba(255,255,255,.08)"><span class="dim2">${k}</span><b class="t">${v}</b></div>`).join("")}</div></div>
      <div class="btn">Gotovo</div></div>
    <div class="hi"></div></div>`;

  const dinoHTML = `<div class="ap" id="dAp">
    <div class="pg" id="dOffer">
      <div style="position:absolute;left:18px;right:18px;top:58px;height:40px"><span class="ic40" style="position:absolute;left:0;top:0">${X()}</span><div class="dim2" style="text-align:center;line-height:40px;font-size:14px;font-weight:700">${OF.head}</div></div>
      <div class="card" id="dCard" style="position:absolute;left:18px;right:18px;top:118px;height:218px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
        <span style="width:64px;height:64px;border-radius:50%;overflow:hidden">${faceIcon("doav", KENAN, "#D6A94A", 64)}</span>
        <div class="dim2" style="font-size:13px;margin-top:10px">${OF.from}</div>
        <div style="font-size:27px;font-weight:700;letter-spacing:-.8px;line-height:1.15;margin-top:4px">${OF.t1}<br><span class="t">${OF.t2}</span></div>
        <div class="dim2" style="font-size:13px;margin-top:6px">${OF.meta}</div></div>
      <div class="card" style="position:absolute;left:18px;right:18px;top:350px;padding:4px 14px">${OF.rows.map(([k, v], i) => `<div class="r" style="gap:12px;height:62px;${i ? "border-top:1px solid rgba(255,255,255,.08)" : ""}"><span class="ic40" style="border-radius:12px">${i ? PIN : CAL(18)}</span><div><div class="dim2" style="font-size:12px">${k}</div><div style="font-size:15px;font-weight:700">${v}</div></div></div>`).join("")}</div>
      <div class="r dim2" style="position:absolute;left:22px;right:22px;top:494px;gap:10px;align-items:flex-start;font-size:13px;line-height:1.4">${REP(16, "rgba(242,239,230,.6)")}<span>${OF.note}</span></div>
      <div class="r" style="position:absolute;left:18px;right:18px;bottom:34px;gap:10px"><span style="flex:1;height:50px;border-radius:25px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700">${OF.decline}</span><span id="dAcc" style="flex:1.4;height:50px;border-radius:25px;background:#F2EFE6;color:#141414;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700">${OF.accept}</span></div></div>
    <div class="pg" id="dList">
      <div class="r" style="position:absolute;left:18px;top:58px;gap:10px;font-size:16px;font-weight:700"><span style="width:32px;height:32px;border-radius:50%;background:#2F5C4A;color:#F2EFE6;font-size:8px;font-weight:800;display:flex;align-items:center;justify-content:center;letter-spacing:.4px">BRKO</span>${LS.shop}</div>
      <div style="position:absolute;left:18px;top:106px;font-size:32px;font-weight:700;letter-spacing:-1px">${LS.title}</div>
      <div class="seg" style="top:158px"><span class="on"></span><span class="lb" style="left:0;color:#141414">${LS.tabs[0]}</span><span class="lb dim2" style="left:50%">${LS.tabs[1]}</span></div>
      <div class="card" style="position:absolute;left:18px;right:18px;top:216px;padding:14px">
        <div class="r" style="gap:12px"><span style="width:48px;height:48px;border-radius:50%;overflow:hidden;flex:none">${faceIcon("dlav", KENAN, "#D6A94A", 48)}</span><div style="flex:1"><div class="r dim2" style="gap:6px;font-size:12.5px">${REP(13, "rgba(242,239,230,.6)")}${LS.kicker}</div><div class="t" style="font-size:21px;font-weight:700;letter-spacing:-.5px">${LS.head}</div><div class="dim2" style="font-size:12.5px">${LS.sub}</div></div><span class="sb" style="gap:5px;display:flex">${PEN}Uredi</span></div>
        <div id="dr0" style="margin-top:12px;border-radius:18px;background:rgba(255,255,255,.07);padding:12px">
          <div class="r" style="gap:12px"><span class="tile"><b>${LS.next[0]}</b><i>${LS.next[1]}</i></span><div><div class="dim2" style="font-size:12px">${LS.next[2]}</div><div class="t" style="font-size:18px;font-weight:700">${LS.next[3]}</div></div></div>
          <div class="r" style="gap:8px;margin-top:10px"><span class="sb" style="flex:1;justify-content:center;height:38px;border-radius:19px">${LS.move}</span><span class="sb" style="flex:1;justify-content:center;height:38px;border-radius:19px">${LS.cancelOne}</span></div></div>
        ${LS.dates.map(([d, m], i) => `<div class="r" id="dr${i + 1}" style="gap:12px;height:62px;${i ? "border-top:1px solid rgba(255,255,255,.08);" : "margin-top:6px;"}"><span class="tile" style="width:46px;height:46px"><b>${d}</b><i>${m}</i></span><span class="t" style="font-size:16px;font-weight:700">${LS.when}</span><span class="r" style="margin-left:auto;gap:6px"><span class="sb">${LS.move}</span><span class="sb">${LS.cancel}</span></span></div>`).join("")}</div></div>
    <div class="hi"></div></div>`;

  const pa = IPhone.create($("#hA"), { id: "pa", time: "16:44", battery: 58 });
  const pb = IPhone.create($("#hB"), { id: "pb", time: "16:45", battery: 72 });
  [pa, pb].forEach((p) => { p.home.style.display = "none"; });
  pa.content.innerHTML = kenanHTML;
  pb.content.innerHTML = dinoHTML;
  const fingers = {};
  [[pa, "a"], [pb, "b"]].forEach(([p, k]) => {
    const t = document.createElement("div"); t.className = "touch"; t.id = `touch-${k}`;
    const r = document.createElement("div"); r.className = "ripple"; r.id = `ripple-${k}`;
    p.screen.append(t, r); gsap.set([t, r], { xPercent: -50, yPercent: -50 });
    fingers[k] = { t, r, ap: p.content.querySelector(".ap") };
  });
  function at(sel, k) {
    const el = $(sel), ap = fingers[k].ap;
    let x = 0, y = 0, e = el;
    while (e && e !== ap) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return [x + el.offsetWidth / 2, y + el.offsetHeight / 2];
  }
  function tap(k, t, sel, btn) {
    const { t: touch, r: ripple } = fingers[k], [x, y] = at(sel, k);
    tl.set(touch, { x, y }, t - 0.24);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", immediateRender: false }, t - 0.24);
    tl.to(touch, { scale: 0.82, duration: 0.08, ease: "power2.out" }, t - 0.06);
    if (btn) tl.to(btn, { scale: 0.965, duration: 0.08, ease: "power2.out" }, t - 0.06);
    tl.to(touch, { scale: 1.1, opacity: 0, duration: 0.24, ease: "power2.out" }, t + 0.06);
    tl.set(ripple, { x, y }, t + 0.04);
    tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", immediateRender: false }, t + 0.04);
    if (btn) tl.to(btn, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.06);
  }

  // one fixed phone position (it never moves up or down inside the frame); the hosts turn over around its centre
  const PS = 1.5, PY = -205, PX = 0;
  gsap.set([pa.root, pb.root], { scale: PS, y: PY, x: PX });
  gsap.set(["#hA", "#hB"], { transformPerspective: 2600, transformOrigin: `${540 + PX}px ${960 + PY}px` });
  gsap.set(["#whoA", "#whoB"], { transformPerspective: 1600 });
  $("#whoA").innerHTML = `<span class="f">${faceIcon("waf", KENAN, "#D6A94A", 104)}</span><div class="n">Kenan</div><div class="r">frizer</div>`;
  $("#whoB").innerHTML = `<span class="f">${faceIcon("wbf", DINO, "#9FC2B8", 104)}</span><div class="n">Dino</div><div class="r">mušterija</div>`;
  tl.fromTo(["#demo-bg", "#demo-grid"], { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.inOut", immediateRender: false }, c.demoIn);
  tl.fromTo("#demo-grid", { y: 0 }, { y: -166, duration: c.shopAgain - c.demoIn, ease: "none", immediateRender: false }, c.demoIn);
  // Kenan's phone swings in
  tl.fromTo("#hA", { rotationY: -70, x: 300, opacity: 0 }, { rotationY: 0, x: 0, opacity: 1, duration: 0.6, ease: "power3.out", immediateRender: false }, c.demoIn + 0.05);
  gsap.set("#hB", { rotationY: -90, opacity: 0 });
  fadeIn("#whoA", c.demoIn + 0.45, 0.4, 30);

  // ---- Kenan: Stalni termin → Dino → Nastavi → Pet 13. · 17:30 → every 2 weeks → Pošalji Dinu ----
  gsap.set("#kTime", { x: 390 });
  tap("a", c.segTap, "#segB");
  tl.to("#segOn", { x: 171, duration: 0.3, ease: "power3.inOut" }, c.segTap + 0.02);
  tl.to("#segAd", { opacity: 0, duration: 0.15 }, c.segTap + 0.05); tl.to("#segBd", { opacity: 1, duration: 0.2 }, c.segTap + 0.15);
  tap("a", c.dinoTap, "#kr0", "#kr0");
  tl.to("#kr0 .hl", { opacity: 1, duration: 0.2 }, c.dinoTap + 0.03);
  tl.to(["#kr0 .nm", "#kr0 .sv"], { color: "#141414", duration: 0.2 }, c.dinoTap + 0.03);
  tl.fromTo("#kck", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, c.dinoTap + 0.05);
  tap("a", c.nextTap, "#kNext", "#kNext");
  tl.to("#kWho", { x: -120, opacity: 0, duration: 0.4, ease: "power3.inOut" }, c.nextTap + 0.1);
  tl.to("#kTime", { x: 0, duration: 0.4, ease: "power3.inOut" }, c.nextTap + 0.1);
  // the day + time wheels settle on Pet 13. · 17:30
  const pose = (i, pos) => { const d = Math.abs(i - pos); return { y: 94 + (i - pos) * 52, scale: d < 1 ? lerp(1, 0.8, d) : 0.8 - Math.min(0.15, (d - 1) * 0.15), opacity: d < 1 ? lerp(1, 0.4, d) : Math.max(0, 0.4 - (d - 1) * 0.25) }; };
  const wpos = driver([[c.wheel, TM.timePick - 1.6], [c.wheel + 0.9, TM.timePick, "power3.out"]]);
  TM.days.forEach((_, i) => gsap.set(`#wd${i}`, pose(i, wpos(0) + (TM.dayPick - TM.timePick))));
  TM.times.forEach((_, i) => gsap.set(`#wt${i}`, pose(i, wpos(0))));
  TM.days.forEach((_, i) => bake(`#wd${i}`, c.wheel, c.wheel + 0.9, (t) => pose(i, wpos(t) + (TM.dayPick - TM.timePick)), 30));
  TM.times.forEach((_, i) => bake(`#wt${i}`, c.wheel, c.wheel + 0.9, (t) => pose(i, wpos(t)), 30));
  gsap.set("#chip0 .on", { opacity: 1 }); gsap.set("#chip0 .tx2", { opacity: 1 });
  tap("a", c.everyTap, "#chip1", "#chip1");
  [["#chip0", 0], ["#chip1", 1]].forEach(([q, on]) => { tl.to(`${q} .on`, { opacity: on, duration: 0.18 }, c.everyTap + 0.04); tl.to(`${q} .tx2`, { opacity: on, duration: 0.18 }, c.everyTap + 0.04); });
  flip("#tl0", "opacity", 1, 0, c.everyTap + 0.1); flip("#tl1", "opacity", 0, 1, c.everyTap + 0.1);
  tl.fromTo("#tl1", { y: 6 }, { y: 0, duration: 0.25, ease: "power2.out", immediateRender: false }, c.everyTap + 0.1);
  tap("a", c.sendTap, "#kSend", "#kSend");
  tl.to("#kTime", { opacity: 0, duration: 0.2 }, c.sendTap + 0.15);
  tl.fromTo("#kSent", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, c.sendTap + 0.2);

  // ---- the phone turns over: Dino's side, the offer is waiting ----
  tl.to("#hA", { rotationY: 90, duration: 0.3, ease: "power2.in" }, c.flip);
  tl.to("#whoA", { rotationY: 90, opacity: 0, duration: 0.3, ease: "power2.in" }, c.flip);
  tl.fromTo("#hB", { rotationY: -90, opacity: 1 }, { rotationY: 0, opacity: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, c.flip + 0.3);
  tl.fromTo("#whoB", { rotationY: -90, opacity: 0 }, { rotationY: 0, opacity: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, c.flip + 0.3);
  tl.fromTo("#dCard", { scale: 0.94 }, { scale: 1, duration: 0.45, ease: "back.out(2)", immediateRender: false }, c.flip + 0.55);
  tap("b", c.acceptTap, "#dAcc", "#dAcc");
  gsap.set("#dList", { x: 390 });
  tl.to("#dOffer", { x: -120, opacity: 0, duration: 0.4, ease: "power3.inOut" }, c.acceptTap + 0.25);
  tl.to("#dList", { x: 0, duration: 0.4, ease: "power3.inOut" }, c.acceptTap + 0.25);
  // every next Friday fills in by itself
  c.dateRows.forEach((_, i) => gsap.set(`#dr${i}`, { opacity: 0 }));
  c.dateRows.forEach((t, i) => tl.fromTo(`#dr${i}`, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, t));
  tl.fromTo("#dr0", { boxShadow: "inset 0 0 0 0px rgba(242,239,230,0)" }, { boxShadow: "inset 0 0 0 2px rgba(242,239,230,.9)", duration: 0.3, immediateRender: false }, c.dateRows[0] + 0.2);

  /* ================= 6. the shop again: the calendar fills itself, Kenan has a coffee ================= */
  {
    const TOP = 1240, cal = calendar("cn", Z.calNov, true), kb = kenanBody("k6", 850, 700, 1.12, TOP, "rest");
    const cupX = 560;
    $("#shop-svg").innerHTML = `${wall("w6")}${cal.svg}<g id="k6-all">${kb.back}${head("k6", 850, 700, 1.12, "smile")}${kb.arms}</g>${counter(0, 1080, TOP, ["#9A6844", "#5E3A26"])}
      <g><rect x="${cupX - 52}" y="${TOP - 104}" width="104" height="104" rx="18" fill="#F2EFE6"/><rect x="${cupX - 52}" y="${TOP - 104}" width="104" height="22" rx="10" fill="#6B4129"/>
        <path d="M${cupX + 50} ${TOP - 80} c40 0 40 50 0 50" stroke="#F2EFE6" stroke-width="14" fill="none"/><ellipse cx="${cupX}" cy="${TOP + 2}" rx="78" ry="10" fill="#000" opacity=".15"/></g>
      <g id="steam" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".55"><path id="st0" d="M${cupX - 22} ${TOP - 122} c-18 -30 18 -50 0 -80"/><path id="st1" d="M${cupX + 18} ${TOP - 126} c-18 -30 18 -50 0 -80"/></g>
      <g transform="rotate(-6 250 ${TOP - 12})"><rect x="170" y="${TOP - 22}" width="170" height="22" rx="8" fill="#1A1A1A"/><rect x="178" y="${TOP - 20}" width="154" height="4" rx="2" fill="#3A3A3A"/></g>`;
    // the shop settles in over the phone
    tl.fromTo("#s-shop", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out", immediateRender: false }, c.shopAgain);
    tl.fromTo("#shop-cam", { scale: 1.12 }, { scale: 1, duration: c.endIn - c.shopAgain, ease: "power2.out", immediateRender: false }, c.shopAgain);
    Z.calNov.dino.forEach((d, k) => {
      const [x, y] = cal.cell(d);
      gsap.set(`#cn-ch${k}`, { svgOrigin: `${x} ${y}` });
      tl.fromTo(`#cn-ch${k}`, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, c.shopAgain + 0.4 + k * 0.25);
    });
    [0, 1].forEach((k) => tl.fromTo(`#st${k}`, { y: 0, opacity: 0.6 }, { y: -50, opacity: 0, duration: 1.6, ease: "sine.out", repeat: 2, immediateRender: false }, c.shopAgain + k * 0.7));
    gsap.set("#k6-head", { svgOrigin: "850 840" });
    gsap.set(".k6-iris", { x: -3, y: 2 });
    tl.to(".k6-iris", { x: 0, y: 0, duration: 0.3 }, c.shopAgain + 1.2);
    tl.to("#k6-head", { rotation: -3, duration: 0.8, ease: "sine.inOut" }, c.shopAgain + 0.3);
    blink("#k6-eyes", [c.shopAgain + 0.9, c.shopAgain + 2.7]);
  }

  /* ================= 7. end card ================= */
  {
    const E = Z.endCard;
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    const strokes = [...document.querySelectorAll("#e-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const t0 = c.endLogo, span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    strokes.forEach((p, i) => {
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.set(p, { opacity: 1 }, t0 + i * E.drawStagger);
      tl.to(p, { strokeDashoffset: 0, duration: span * (0.55 + 0.45 * lens[i] / maxLen), ease: "power3.inOut" }, t0 + i * E.drawStagger);
    });
    tl.fromTo("#e-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
    fadeIn("#e-word", t0 + 0.7, 0.5, 28);
    fadeIn("#e-l0", c.endLines - 0.05, 0.45, 28);
    fadeIn("#e-l1", c.endLine2, 0.45, 28);
    fadeIn("#e-url", c.endUrl, 0.5, 20);
    [[120, -80, 4.2], [-140, 90, 5.1], [90, 120, 3.7]].forEach(([dx, dy, d], k) => {
      tl.fromTo(`#eglow${k}`, { x: 0, y: 0, scale: 1 }, { x: dx, y: dy, scale: 1.15, duration: d, ease: "sine.inOut", yoyo: true, repeat: Math.ceil((TOTAL - c.endIn) / d), immediateRender: false }, c.endIn);
    });
  }

  /* ================= subtitles: solid box, just below the centre ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a, b, text], i) => {
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
