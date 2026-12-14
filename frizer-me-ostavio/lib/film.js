/* "Frizer me ostavio" — the DOM layer over the drawn world (lib/world.js), on ONE paused root timeline ("main"). Every time is a named
   cue (timing.js, from config.js cues); the small numbers here are the components' own durations.
     the phone is always HELD in a hand in the scene (ne-dodje-b / poziv rig, copied as is: #rig + the hand layers hb-/hf-):
       Emir's right hand (navy hoodie), Tarik's left hand (olive puffer), Leo's left hand (white shirt)
     screens: Leo's storiju (generic story viewer + the corner sticker "DM NE GLEDAM." + the link sticker "ZAKAŽI TERMIN"), the DM
       thread with Leo (history: scrolled, "Seen"), Kemo's chat, the chat list (two barbers reply), the real web booking
       (chairo.app/book: book.ts copy), Leo's inbox (412)
     the hook headline (frame 0, red tape + gold label), the world going soft behind the phone, the glass quick CTA.
   Seek-safe: no Math.random / Date.now / timers; zero-length changes are tl.set / fromTo duration 0. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total, FPS = 30, IR = { immediateRender: false };
  const W0 = window.World, PV = W0.PV;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, immediateRender: false }, t);
  const showL = (sel, t) => flip(sel, "visibility", "hidden", "inherit", t);
  const hideL = (sel, t) => flip(sel, "visibility", "inherit", "hidden", t);
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || FPS))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  let nSweep = 0;
  function stripe(el, t, d, o = {}) {
    if (typeof el === "string") el = $(el);
    const w = document.createElement("span"), BW = o.w || 90;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "sweep"; w.id = `sweep${nSweep++}`; w.style.width = `${BW}px`; if (o.wo) w.style.setProperty("--wo", o.wo); el.appendChild(w);
    const Wd = o.width || 300;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", ...IR }, t);
    tl.fromTo(w, { x: -BW }, { x: Wd + BW / 2, duration: d, ease: "sine.inOut", ...IR }, t);
    tl.to(w, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + d * 0.8);
  }
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const ARROW_L = '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', CHEV_R = '<path d="m9 18 6-6-6-6"/>', CHEV_L = '<path d="m15 18-6-6 6-6"/>';
  const LOCK = '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
  const LINK = '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>';
  const MIC = '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/>';
  const ab = (x, y, w, h, cls, html, st = "", id = "") => `<div class="ab ${cls}"${id ? ` id="${id}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;

  /* ================= the phone + the three hands (ne-dodje-b/lib/film.js hand(), copied as is) ================= */
  const ph = IPhone.create($("#ph-host"), { id: "pp", time: "", battery: 23 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  /* the hand (poziv v11 geometry, rig units: phone screen x ±195, y ±422, outer rim ±206 / ±433), a LEFT hand: sleeve + forearm
     from the bottom left → wrist under the phone's lower-left → palm behind the phone; front layer: the thumb up the LEFT edge,
     four fingertips curled over the RIGHT edge. mirror = his RIGHT hand (thumb on the right edge, fingers round the left). */
  function hand(id, skin, sleeve, mirror) {
    const [sl, sd] = skin, [s0, s1] = sleeve, M = (x) => mirror ? `<g transform="scale(-1 1)">${x}</g>` : x;
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    document.getElementById("hb-" + id).innerHTML = `<defs><linearGradient id="hb-sk-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm-${id}"><path id="hb-palm-p-${id}" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>` + M(`
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="${s0}"/>
      <path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${s1}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <use href="#hb-palm-p-${id}" fill="url(#hb-sk-${id})"/>
      <g clip-path="url(#hb-palm-${id})"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`);
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    document.getElementById("hf-" + id).innerHTML = `<defs><linearGradient id="hf-sk-${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>` + M(`
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, hh, w], i) => `<rect x="${182 + i * 1.5}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${hh / 2}" fill="url(#hf-sk-${id})"/><path d="M${190 + i} ${y - hh / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + hh / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + hh / 2 - 2} L${178 + w - i * 2} ${y + hh / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`);
  }
  hand("e", ["#E4AE84", "#C48D63"], ["#34466E", "#26365A"], true);    // Emir: right hand, navy hoodie
  hand("t", ["#C98B62", "#A86E4A"], ["#56683E", "#44542F"], false);   // Tarik: left hand, olive puffer
  hand("l", ["#E4AE84", "#C48D63"], ["#F4F4F0", "#D8D8D2"], false);   // Leo: left hand, white shirt
  const HANDS = { e: ["#hb-e", "#hf-e"], t: ["#hb-t", "#hf-t"], l: ["#hb-l", "#hf-l"] };
  gsap.set([...HANDS.t, ...HANDS.l], { autoAlpha: 0 });
  const swapHand = (from, to, t) => { HANDS[from].forEach((s) => flip(s, "autoAlpha", 1, 0, t)); HANDS[to].forEach((s) => flip(s, "autoAlpha", 0, 1, t)); };
  /* the status bar clock: one span per time */
  const sbTm = ph.status.querySelector(".tm");
  /* fix-1: 02:47 / 03:12 = the earlier night; after the time jump (Tarik's entrance) tonight 21:41 → 21:47 (the booking); 08:31 Leo */
  const SBT = [[Z.phoneTime, 0], [Z.phoneTime2, c.clock312], [Z.phoneTonight[0], c.door], [Z.phoneTonight[1], c.others - 0.01], [Z.phoneTonight[2], c.back - 0.01], [Z.phoneTonight[3], c.web0 - 0.01], ["08:31", PV.inA - 0.01]];
  sbTm.innerHTML = SBT.map(([tx], i) => `<span id="sbt${i}" style="${i ? "position:absolute;left:0;right:0;visibility:hidden" : ""}">${tx}</span>`).join("");
  SBT.forEach(([, t], i) => { if (i) { hideL(`#sbt${i - 1}`, t); showL(`#sbt${i}`, t); } });

  /* the rig puts phone point (px, py) on screen (sx, sy) at scale s (the rig's origin is screen 540, 960; the screen centre is 195, 422) */
  const F = (px, py, s, sy, sx = 540, rot = 0) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s, rotation: rot });
  const camState = { r: null };
  function camTo(st, t, d = 0.34, ease = "power3.inOut") { const from = camState.r; move("#rig", { x: from.x, y: from.y, scale: from.scale, rotation: from.rotation }, st, t, d, ease); camState.r = st; }
  const drift = (t0, t1, k = 1.02) => { const s = camState.r; if (t1 - t0 < 0.25) return; const to = { x: s.x, y: s.y - 6, scale: s.scale * k, rotation: s.rotation + 0.4 };
    move("#rig", { x: s.x, y: s.y, scale: s.scale, rotation: s.rotation }, to, t0, t1 - t0, "sine.inOut"); camState.r = to; };
  /* the phone comes up into the shot (lifted into frame), and the shot cuts away at the window's end */
  function rigIn(st, t, a = 1, d = 0.32) {
    tl.set("#rig", { visibility: "visible" }, t);
    move("#rig", { x: st.x + 40 * a, y: st.y + 300, scale: st.scale * 0.96, rotation: st.rotation + 6 * a }, st, t, d, "power3.out");
    camState.r = st;
  }
  const rigOut = (t) => tl.set("#rig", { visibility: "hidden" }, t);
  gsap.set("#rig", { visibility: "hidden", x: 0, y: 0, scale: 1.3 });
  const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);
  const touch2 = document.createElement("div"); touch2.className = "touch"; ph.screen.append(touch2);
  const tap = (p, t, el = touch) => {
    tl.set(el, { x: p.x, y: p.y }, t - 0.12);
    tl.fromTo(el, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.09, ease: "power2.out", ...IR }, t - 0.12);
    tl.to(el, { scale: 0.8, duration: 0.05, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(el, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.07);
  };
  const press = (sel, t, bg) => tl.to(sel, { backgroundColor: bg || "rgba(255,255,255,0.18)", scale: 0.975, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);

  /* ================= the screens ================= */
  /* --- 1. Leo's storiju: four stories (the drawn shop, P2 figures), the same corner sticker on every one --- */
  const S = P2.SKIN, LK = W0.LOOK;
  const fig = (id, L, x, y, s, back) => `<g transform="translate(${x - 80 * s} ${y - 432 * s}) scale(${s})"><g class="pp2" id="${id}">${back ? P2.svgBack(id, L) : P2.svg(id, L)}</g></g>`;
  const wallBg = (col, dia) => `<rect width="390" height="844" fill="${col}"/>` + Array.from({ length: 70 }, (_, i) => `<path d="M${(i % 7) * 64 + ((Math.floor(i / 7)) % 2) * 32} ${Math.floor(i / 7) * 70 + 20} l9 9 l-9 9 l-9 -9Z" fill="${dia}"/>`).join("");
  const capeP = (x, y) => `<path d="M${x - 60} ${y} Q${x} ${y + 20} ${x + 60} ${y} L${x + 110} ${y + 200} Q${x} ${y + 222} ${x - 110} ${y + 200}Z" fill="#F7F7F3"/><path d="M${x - 52} ${y - 4} Q${x} ${y + 16} ${x + 52} ${y - 4} L${x + 52} ${y + 10} Q${x} ${y + 30} ${x - 52} ${y + 10}Z" fill="#E8E8E0"/>`;
  const STORY = [
    /* s0: Leo cracking up with the client in the chair (the photo Emir can't stop watching) */
    `<svg width="390" height="844" viewBox="0 0 390 844">${wallBg("#F3EFE0", "#E2E6D8")}<rect x="0" y="560" width="390" height="284" fill="#C4955F"/><rect x="190" y="150" width="190" height="300" rx="90" fill="#D9B45E"/><rect x="204" y="164" width="162" height="280" rx="80" fill="#CFE3EA"/>
      <rect x="200" y="430" width="180" height="190" rx="40" fill="#1E5A3C"/>${fig("s0c", { shirt: "#7A2E35", hair: "curly", hairC: "#4a3020", skin: S.a, pants: "#2B3A55" }, 290, 700, 1.05)}${capeP(290, 446)}
      ${fig("s0l", LK.leoClip, 118, 770, 1.2)}</svg>`,
    /* s1: a fresh fade from behind */
    `<svg width="390" height="844" viewBox="0 0 390 844">${wallBg("#F3EFE0", "#E2E6D8")}<rect x="0" y="600" width="390" height="244" fill="#C4955F"/><rect x="40" y="300" width="330" height="330" rx="60" fill="#1E5A3C"/>${fig("s1c", { shirt: "#F7F7F3", hair: "fade", hairC: "#1b1512", skin: S.c }, 210, 900, 1.6, true)}${capeP(210, 590)}<text x="195" y="200" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#141414" text-anchor="middle">FRESH FADE</text></svg>`,
    /* s2: the price board */
    `<svg width="390" height="844" viewBox="0 0 390 844">${wallBg("#F3EFE0", "#E2E6D8")}<rect x="40" y="250" width="310" height="300" rx="12" fill="#6B4527"/><rect x="54" y="264" width="282" height="272" rx="6" fill="#24302A"/>
      <text x="195" y="318" font-family="Plus Jakarta Sans" font-weight="800" font-size="36" fill="#F3D98E" text-anchor="middle">CIJENE</text>${[["Muško šišanje", "15 KM"], ["Fade", "15 KM"], ["Brada", "8 KM"]].map(([n, p], i) => `<text x="70" y="${380 + i * 52}" font-family="Plus Jakarta Sans" font-weight="800" font-size="22" fill="#F2EFE6">${n}</text><text x="320" y="${380 + i * 52}" font-family="Plus Jakarta Sans" font-weight="800" font-size="22" fill="#F3D98E" text-anchor="end">${p}</text>`).join("")}</svg>`,
    /* s3: the shop front */
    `<svg width="390" height="844" viewBox="0 0 390 844"><rect width="390" height="844" fill="#8CCBEA"/><rect x="0" y="180" width="390" height="560" fill="#EFD3AE"/><rect x="20" y="220" width="350" height="90" rx="8" fill="#135E3E"/><text x="195" y="282" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#E7C266" text-anchor="middle" textLength="320" lengthAdjust="spacingAndGlyphs">LEO'S BARBERSHOP</text>
      <rect x="130" y="360" width="130" height="380" fill="#1E6B47"/><rect x="146" y="376" width="98" height="250" fill="#BFD9E8"/><rect x="30" y="360" width="80" height="220" fill="#BFD9E8"/><rect x="280" y="360" width="80" height="220" fill="#BFD9E8"/><rect x="0" y="740" width="390" height="104" fill="#B7B9BC"/></svg>`,
  ];
  const AGO = ["2 h", "5 h", "9 h", "14 h"], CUR = [5, 4, 3, 2];
  const stickerHTML = `<div class="tx">${esc(Z.story.sticker[0])}<small>${esc(Z.story.sticker[1])}</small></div><div class="lk" id="lkS">${ico(LINK, 14, "#2F5FD0", 2.6)}${esc(Z.story.link)}</div>`;
  const STK = { x: 196, y: 604, w: 178 };   // the corner sticker (screen points); its centre is the zoom origin
  const ZO = { x: STK.x + STK.w / 2, y: STK.y + 50 };
  const leoAv = `<div class="av" style="width:34px;height:34px;background:#1E6B47">L</div>`;
  ph.content.innerHTML = `
    <div class="lay" id="L-story"><div class="sv">
      <div id="stz" style="position:absolute;inset:0;transform-origin:${ZO.x}px ${ZO.y}px">
        ${STORY.map((s, i) => `<div class="ab" id="st${i}" style="left:0;top:0;width:390px;height:844px;${i ? "visibility:hidden" : ""}">${s}</div>`).join("")}
        <div class="stk" id="stkA" style="left:${STK.x}px;top:${STK.y}px;width:${STK.w}px">${stickerHTML}</div>
      </div>
      <div id="svTop" style="position:absolute;left:0;right:0;top:0;height:120px;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0))">
        ${Array.from({ length: Z.story.count }, (_, i) => `<div class="pb" style="left:${10 + i * 62.5}px;width:58px"><i id="pb${i}" style="transform:scaleX(${i < 5 ? 1 : 0})"></i></div>`).join("")}
        <div class="sh">${leoAv}${esc(Z.story.handle)} ${AGO.map((a, i) => `<span id="ago${i}"${i ? ' style="display:none"' : ""}>${a}</span>`).join("")}</div>
      </div>
      <div id="svPause" style="position:absolute;inset:0;opacity:0;background:rgba(0,0,0,.12)"></div>
    </div></div>`;

  /* --- 2. the DM thread with Leo: his 9 messages over three weeks (history), "Seen" under the last --- */
  {
    const D = Z.dm, days = ["Pon, 23. nov", "Čet, 3. dec", "Pon, 7. dec"], groups = [[0, 1, 2, 3], [4, 5], [6, 7, 8]];
    let y = 140, h = "";
    groups.forEach((g, gi) => { h += `<div class="dv" style="top:${y}px">${days[gi]}</div>`; y += 34;
      g.forEach((i) => { const two = D.msgs[i].length > 26; h += `<div class="bb me" style="top:${y}px" id="dm${i}">${esc(D.msgs[i])}</div>`; y += (two ? 60 : 39) + 6; }); y += 14; });
    h += `<div class="ab" id="dmSeen" style="right:18px;top:${y - 14}px;font-size:13px;font-weight:600;color:rgba(245,245,247,.6)">${esc(D.seen)}</div>`;
    const LEN = y + 10;
    ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="L-dm"><div class="ms">
      <div id="dmList" style="position:absolute;left:0;right:0;top:0;height:${LEN}px">${h}</div>
      <div class="hd">${ab(14, 66, 26, 30, "", ico(CHEV_L, 26, "#F5F5F7", 2.4))}<div class="av" style="position:absolute;left:44px;top:62px;width:40px;height:40px;background:#1E6B47;font-size:17px">L</div><div class="nm">${esc(D.name)}</div><div class="sb">${esc(D.handle)}</div></div>
      <div class="ft"><div class="in">Poruka…</div>${ab(342, 20, 26, 26, "", ico(MIC, 24, "#F5F5F7", 2))}</div></div></div>`);
    /* the thread is already there (history): it scrolls up through the three weeks in one smooth move; "Seen" sits under the last */
    const end = 752 - LEN;
    gsap.set("#dmList", { y: 0 });
    move("#dmList", { y: 0 }, { y: end }, c.dmMsgs[0], c.dmMsgs[8] - c.dmMsgs[0] + 0.12, "power2.inOut");
    stripe("#dmSeen", c.seen, 0.42, { w: 50, width: 40 });
    tl.fromTo("#dmSeen", { scale: 1 }, { scale: 1.25, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, c.seen);
  }

  /* --- 3. Kemo's chat: the new message lands --- */
  ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="L-kemo"><div class="ms">
      <div class="dv" style="top:150px">Sub, 12. dec</div>
      <div class="bb th" style="top:184px">Jesi gledo novi beat?</div><div class="bb me" style="top:229px">Brutalno brate</div>
      <div class="dv" style="top:300px">Danas</div>
      <div class="bb th" id="kmNew" style="top:334px;font-weight:600">${esc(Z.kemo.text)}</div>
      <div class="hd">${ab(14, 66, 26, 30, "", ico(CHEV_L, 26, "#F5F5F7", 2.4))}<div class="av" style="position:absolute;left:44px;top:62px;width:40px;height:40px;background:#5A4A8A;font-size:17px">K</div><div class="nm">${esc(Z.kemo.name)}</div><div class="sb">aktivan sada</div></div>
      <div class="ft"><div class="in">Poruka…</div>${ab(342, 20, 26, 26, "", ico(MIC, 24, "#F5F5F7", 2))}</div></div></div>`);
  /* --- 4. the chat list: his asks to two other barbers, the replies land --- */
  {
    const O = Z.others, rows = [
      ["Studio Fade", "#B8333B", `Ti: ${O[0].ask}`, O[0].reply, "21:42"], ["Barber Dino", "#2E7A78", `Ti: ${O[1].ask}`, O[1].reply, "21:42"],
      ["Kemo", "#5A4A8A", Z.kemo.text, null, "21:41"], ["Leo", "#1E6B47", `Ti: ${Z.dm.msgs[8]} · Seen`, null, "7.12."]];   // fix-1: tonight's times
    const r = rows.map(([n, col, p, rep, tm], i) => `<div class="row2" id="cr${i}" style="top:${150 + i * 78}px"><div class="av" style="background:${col}">${n[0]}</div><div class="n">${esc(n)}</div>
        <div class="p" id="crp${i}">${esc(p)}</div>${rep ? `<div class="p new" id="crn${i}" style="visibility:hidden">${esc(rep)}</div><div class="dot" id="crd${i}" style="visibility:hidden"></div>` : ""}<div class="tm" id="crt${i}">${tm}</div>${rep ? `<div class="tm" id="crs${i}" style="visibility:hidden;color:#8E9BFF;background:#0b0b0d;padding-left:6px">sada</div>` : ""}</div>`).join("");
    ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="L-list"><div class="ms"><div class="hd" style="height:140px"><div class="ab" style="left:18px;top:70px;font-size:30px;font-weight:800;letter-spacing:-.5px">Poruke</div></div>${r}</div></div>`);
    [[0, c.reply1], [1, c.reply2]].forEach(([i, t]) => { hideL(`#crp${i}`, t); showL(`#crn${i}`, t); showL(`#crd${i}`, t); showL(`#crs${i}`, t);
      tl.fromTo(`#cr${i}`, { backgroundColor: "rgba(255,255,255,0.12)" }, { backgroundColor: "rgba(255,255,255,0)", duration: 0.5, ease: "power2.out", ...IR }, t); });
  }

  /* --- 5. the WEB booking page (chairo.app/book/leo; bsaas-landing book.ts `bs` copy word for word; kako-radi's boxes) --- */
  const WB = Z.web, X0 = 40, CW = 310, PY = 286, NS = 5;
  {
    const title = (t) => ab(X0, PY, CW, 31, "h1", esc(t));
    const ROW1 = PY + 31 + 24;
    const p1 = title(WB.barberTitle) + ab(X0, ROW1, CW, 76, "row", `<span class="avt">L</span><span class="b16" style="flex:1">${esc(WB.barbers[0])}</span>${ico(CHEV_R, 20, "rgba(242,239,230,.4)")}`, "", "wbBar");
    const ROW2 = PY + 31 + 12 + 24 + 24;
    const p2 = title(WB.serviceTitle) + ab(X0, PY + 43, CW, 24, "bd", esc(WB.barbers[0])) +
      WB.services.map(([n, m, p], i) => ab(X0, ROW2 + i * 86, CW, 74, "row", `<span style="flex:1;display:flex;flex-direction:column;gap:2px"><span class="b16">${esc(n)}</span><span class="s14">${esc(m)}</span></span><span class="b16">${esc(p)}</span>`, "", `wbSv${i}`)).join("");
    const MY = PY + 31 + 12 + 24 + 24, SY = MY + 32 + 8, LY = SY + 64 + 8 + 20, GYS = LY + 20 + 8;
    const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const p3 = title(WB.timeTitle) + ab(X0, PY + 43, CW, 24, "bd", `${esc(WB.barbers[0])} · ${esc(WB.services[WB.pickService][0])}`) +
      ab(X0, MY + 6, 200, 20, "sn", esc(cap1(WB.month))) + ab(X0 + CW - 68, MY, 32, 32, "circ", ico(CHEV_L, 16, "#F2EFE6"), "opacity:.3") + ab(X0 + CW - 32, MY, 32, 32, "circ", ico(CHEV_R, 16, "#F2EFE6")) +
      WB.days.map(([wd, dn], i) => ab(X0 + i * 64, SY, 56, 64, "day", `<span class="wd">${esc(wd)}</span><span class="dn">${esc(dn)}</span>`, "", `wbD${i}`)).join("") +
      ab(X0, LY, CW, 20, "sn", esc(cap1(WB.days[WB.pickDay][2])), "font-weight:400;opacity:0", "wbLd") +
      `<div class="ab" id="wbSlots" style="left:0;top:0;width:390px;height:844px;opacity:0">${WB.times.map((t, i) => ab(X0 + i * 106, GYS, 98, 48, "slot", esc(t), "", `wbT${i}`)).join("")}</div>`;
    const p4 = title(WB.detailsTitle) + ab(X0, PY + 43, CW, 72, "bd", esc(WB.detailsBody)) +
      WB.fields.map(([k, v], i) => { const y = PY + 131 + i * 76; return ab(X0, y, CW, 20, "lbl", esc(k)) + ab(X0, y + 24, CW, 44, "fld", `<span class="afv" style="visibility:hidden">${esc(v)}</span>`, "", `wbF${i}`); }).join("") +
      ab(X0, PY + 131 + 4 * 76 + 6, CW, 50, "btn", esc(WB.submitDetails), "", "wbNx");
    const p5 = title(WB.codeTitle) + ab(X0, PY + 43, CW, 120, "bd", esc(WB.codeBody)) + ab(X0, PY + 178, CW, 20, "lbl", esc(WB.codeLabel)) +
      [...WB.code].map((d, i) => ab(X0 + i * 52, PY + 204, 46, 56, "cbx", `<span id="wbK${i}" style="visibility:hidden">${d}</span>`)).join("") +
      ab(X0, PY + 284, CW, 50, "btn", esc(WB.submitCode), "", "wbCf");
    const rowsS = [[WB.when, WB.whenValue], [WB.barber, WB.barbers[0]], [WB.service, `${WB.services[WB.pickService][0]} · ${WB.services[WB.pickService][2]}`], [WB.shop, WB.shopName]];
    const SCY = PY + 31 + 12 + 48 + 24;
    const p6 = ab(X0, PY, CW, 31, "h1", esc(WB.doneTitle), "", "wbDone") + ab(X0, PY + 43, CW, 48, "bd", esc(WB.doneBody)) +
      ab(X0, SCY, CW, 103 + rowsS.length * 58, "sum", "") + ab(X0 + 20, SCY + 16, 270, 20, "sn", esc(WB.reference), "font-weight:400") +
      ab(X0 + 20, SCY + 38, 270, 32, "", esc(WB.ref), "font-size:24px;line-height:32px;font-weight:800;letter-spacing:.12em") + ab(X0 + 20, SCY + 86, CW - 40, 1, "", "", "background:rgba(255,255,255,.08)") +
      rowsS.map(([k, v], i) => { const y = SCY + 100 + i * 58; return ab(X0 + 20, y, CW - 40, 20, "s14", esc(k), "color:rgba(242,239,230,.5)") + ab(X0 + 20, y + 22, CW - 40, 24, "", esc(v), "font-size:15px;line-height:24px"); }).join("");
    const hdr = `<div class="ab" id="wbBack" style="left:${X0 - 8}px;top:206px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;opacity:0">${ico(ARROW_L, 20, "rgba(242,239,230,.7)")}</div>` +
      `<div class="ab sn" id="wbName" style="left:${X0}px;top:214px;width:${CW}px">${esc(WB.shopName)}</div>` +
      Array.from({ length: NS }, (_, i) => `<div class="ab sn" id="wbStep${i}" style="right:${390 - X0 - CW}px;top:214px;font-weight:400;${i ? "visibility:hidden" : ""}">${esc(WB.progress(i + 1, NS))}</div>`).join("") +
      `<div class="ab trk" style="left:${X0}px;top:254px;width:${CW}px"><div class="fill" id="wbFill"></div></div>`;
    const panes = [p1, p2, p3, p4, p5, p6].map((p, i) => `<div class="ab" id="wbP${i}" style="left:0;top:0;width:390px;height:844px;${i ? "opacity:0" : ""}">${p}</div>`).join("");
    ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="L-web"><div class="wb"><div class="ab" id="wbPg" style="left:0;top:0;width:390px;height:844px"><div class="wm">chairo<i></i></div><div class="cd"></div>${hdr}${panes}</div>
      <div class="brw"><div class="bu">${ico(LOCK, 13, "rgba(242,239,230,.7)", 2.2)}${esc(WB.url)}</div></div></div></div>`);
    gsap.set("#wbFill", { scaleX: 1 / NS });
    var WEB = { ROW1, ROW2, SY, GYS, p4y: PY + 131 + 4 * 76 + 6, p5y: PY + 284 };
  }

  /* --- 6. Leo's inbox ("Poruke", 412 unread) --- */
  {
    const I = Z.inbox, names = ["Haris", "Dino", "Faruk", "Senad", "Adnan", "Edin", "Mirza", "Kenan", "Amar", "Tarik"], cols = ["#B8333B", "#2E7A78", "#5A4A8A", "#C9952E", "#3F6FB0", "#7A5234"];
    const rows = Array.from({ length: 16 }, (_, i) => `<div class="row2" style="top:${150 + i * 78}px"><div class="av" style="background:${cols[i % 6]}">${names[i % 10][0]}</div><div class="n">${names[i % 10]}</div><div class="p new">${esc(I.rows[i % I.rows.length])}</div><div class="tm">${["sada", "1 min", "3 min", "6 min", "12 min", "20 min"][i % 6]}</div><div class="dot"></div></div>`).join("");
    ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="L-inbox"><div class="ms"><div id="ibList" style="position:absolute;left:0;right:0;top:0;height:1500px">${rows}</div>
      <div class="hd" style="height:140px"><div class="ab" style="left:18px;top:70px;font-size:30px;font-weight:800;letter-spacing:-.5px">${esc(I.title)}</div>
      <div class="ab" id="ibBadge" style="left:142px;top:72px;height:36px;padding:0 13px;border-radius:18px;background:#E5484D;color:#fff;font-size:22px;font-weight:800;line-height:36px">${esc(I.unread)}</div></div></div></div>`);
  }

  /* ================= the phone through the film ================= */
  /* fix-1: the phone smaller in frame (memory: "phone takes too much of the screen"): the room reads round it; reading beats at
     ×1.5 (messenger text ≈ 24 px at 1080 = 16 px at 720p); the shots cut to Emir's face between (world.js POV windows) */
  const POS = {
    hold: F(195, 422, 1.18, 935), punch: F(195, 440, 1.42, 960), dmHold: F(195, 422, 1.24, 940), seen: F(195, 560, 1.45, 960),
    kemoC: F(195, 330, 1.5, 860), list: F(195, 300, 1.45, 840), zoom: F(195, 400, 1.3, 930), back: F(195, 422, 1.22, 950),
    web: F(195, 470, 1.42, 1000), done: F(195, 420, 1.5, 960),
  };
  /* P1 — Leo's storiju (Emir's hand): story 0 playing; "Smije se" → punch in on Leo laughing; "Meni" → Emir's face (world) */
  showL("#L-story", c.storyIn);
  rigIn(POS.hold, c.storyIn);
  bake("#pb5", c.storyIn, c.grab + 0.3, (t) => ({ scaleX: Math.min(0.9, 0.12 + (t - c.storyIn) * 0.06) }), 10);   // the story plays (stops on the pause)
  camTo(POS.punch, c.punchStory, 0.32, "power3.out");
  drift(c.punchStory + 0.32, c.wounded, 1.03);
  rigOut(c.wounded);
  /* Leo + the client laugh (head bob) while the story plays */
  { const lb = $("#s0l"), cb = $("#s0c"); P2.pose(lb, { mood: "happy", look: 5, head: 6, armR: -120 }); P2.pose(cb, { mood: "happy", look: -4, head: -4 });
    [lb, cb].forEach((b) => { b.style.visibility = ""; b.style.transform = ""; });   // (P2.pose writes an explicit visibility: it must inherit the hidden layer)
    bake("#s0l .head", c.storyIn, c.grab, (t) => ({ attr: { transform: `translate(0 ${(-4 * Math.abs(Math.sin(t * 9))).toFixed(1)}) rotate(${(6 + 4 * Math.sin(t * 9)).toFixed(1)} 80 170)` } }), 15);
    bake("#s0c .head", c.storyIn, c.grab, (t) => ({ attr: { transform: `translate(0 ${(-3 * Math.abs(Math.sin(t * 8 + 1))).toFixed(1)}) rotate(${(-4 + 3 * Math.sin(t * 8 + 1)).toFixed(1)} 80 170)` } }), 15); }
  hideL("#L-story", c.dm - 0.01);
  /* P2 — the DM thread (history scrolls up) → push toward "Seen" → "nijednu odgovorio" = Emir's face (world) */
  showL("#L-dm", c.dm);
  rigIn(POS.dmHold, c.dm);
  drift(c.dm + 0.32, c.dmMsgs[6], 1.01);
  camTo(POS.seen, c.dmMsgs[6], 0.4, "power3.inOut");
  drift(c.dmMsgs[6] + 0.4, c.faceN, 1.03);
  rigOut(c.faceN);
  hideL("#L-dm", c.kemo - 0.01);
  /* P3 — tonight: Kemo's text (ting) → "Keminom spotu" = Emir's face (world) */
  showL("#L-kemo", c.kemo - 0.01);
  rigIn(POS.hold, c.kemo - 0.01);
  tl.fromTo("#kmNew", { opacity: 0, y: 14, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "back.out(1.7)", ...IR }, c.kemo + 0.05);
  gsap.set("#kmNew", { opacity: 0 });
  stripe("#kmNew", c.kemo + 0.6, 0.45, { w: 70, width: 260 });
  camTo(POS.kemoC, c.kemo + 0.3, 0.4, "power2.inOut");
  drift(c.kemo + 0.7, c.faceK, 1.02);
  rigOut(c.faceK);
  hideL("#L-kemo", c.others - 0.01);
  /* P4 — the chat list (the replies land) → Tarik grabs the phone → the paused story → zoom to the sticker */
  showL("#L-list", c.others - 0.01);
  rigIn(POS.list, c.others - 0.01);
  drift(c.others + 0.32, c.grab, 1.02);
  /* the grab: the phone is yanked out right (Emir's hand) and comes back in Tarik's hand, on Leo's story, held on pause */
  const tIn = c.grab + 0.12, tHeld = c.pause + 0.03;
  { const s = camState.r; move("#rig", { x: s.x, y: s.y, scale: s.scale, rotation: s.rotation }, { x: s.x + 760, y: s.y - 120, scale: s.scale, rotation: 24 }, c.grab, 0.12, "power2.in"); }
  swapHand("e", "t", tIn);
  hideL("#L-list", tIn); flip("#stz", "scale", 1, 1, tIn);
  hideL("#L-story", c.dm - 0.005); showL("#L-story", tIn);
  move("#rig", { x: -760, y: POS.back.y - 80, scale: POS.back.scale, rotation: -18 }, POS.back, tIn, 0.2, "power3.out"); camState.r = POS.back;
  tap({ x: 200, y: 420 }, tHeld, touch2);
  tl.fromTo("#svTop", { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "power1.out", ...IR }, tHeld - 0.02);
  tl.fromTo("#svPause", { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", ...IR }, tHeld - 0.02);
  /* "Čitaj ovo" — two fingers spread: the story zooms into the corner sticker */
  const zoomK = 2.25;
  { const p0 = [ZO.x - 20, ZO.y - 30], p1 = [ZO.x + 20, ZO.y + 30];
    tl.set(touch, { x: p0[0], y: p0[1] }, c.zoom - 0.1); tl.set(touch2, { x: p1[0], y: p1[1] }, c.zoom - 0.1);
    tl.fromTo([touch, touch2], { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.08, ease: "power2.out", ...IR }, c.zoom - 0.1);
    tl.fromTo(touch, { x: p0[0], y: p0[1] }, { x: p0[0] - 70, y: p0[1] - 100, duration: 0.36, ease: "power2.out", ...IR }, c.zoom);
    tl.fromTo(touch2, { x: p1[0], y: p1[1] }, { x: p1[0] + 70, y: p1[1] + 100, duration: 0.36, ease: "power2.out", ...IR }, c.zoom);
    tl.to([touch, touch2], { opacity: 0, duration: 0.1, ease: "power1.in" }, c.zoom + 0.36); }
  move("#stz", { scale: 1, x: 0, y: 0 }, { scale: zoomK, x: 195 - ZO.x, y: 380 - ZO.y }, c.zoom, 0.38, "power3.out");
  camTo(POS.zoom, c.zoom, 0.4, "power3.out");
  stripe("#lkS", c.zoom + 0.42, 0.45, { w: 40, width: 130 });
  rigOut(c.face9);
  /* P5 — Tarik taps back through the stories: the same sticker on every one (the story view zoomed a little toward the corner) */
  const backK = 1.3;
  tl.set("#rig", POS.back, c.back);
  rigIn(POS.back, c.back);
  flip("#stz", "scale", zoomK, backK, c.back); flip("#stz", "x", 195 - ZO.x, 0, c.back); flip("#stz", "y", 380 - ZO.y, 0, c.back);
  flip("#svTop", "opacity", 0, 1, c.back); flip("#svPause", "opacity", 1, 0, c.back);
  c.backTaps.forEach((t, i) => {
    tap({ x: 46, y: 470 }, t, touch2);
    hideL(`#st${i}`, t + 0.03); showL(`#st${i + 1}`, t + 0.03);
    flip(`#ago${i}`, "display", "inline", "none", t + 0.03); flip(`#ago${i + 1}`, "display", "none", "inline", t + 0.03);
    flip(`#pb${CUR[i]}`, "scaleX", i ? 0.15 : 0.5, 0, t + 0.03); flip(`#pb${CUR[i + 1]}`, "scaleX", 1, 0.15, t + 0.03);
    tl.fromTo("#stkA", { scale: 1 }, { scale: 1.12, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, t + 0.06);
  });
  drift(c.back + 0.35, c.face10, 1.03);
  rigOut(c.face10);
  /* "…ko uslove korištenja" = the two-shot (world); the phone comes back in EMIR's hand, he taps the link sticker */
  swapHand("t", "e", c.face10 + 0.05);
  tl.set("#rig", POS.back, c.phoneBack);
  rigIn(POS.back, c.phoneBack, 1, 0.22);
  tap({ x: ZO.x + (STK.x + STK.w / 2 - ZO.x) * backK, y: ZO.y + (STK.y + 70 - ZO.y) * backK }, c.tapLink);
  press("#lkS", c.tapLink, "#E8EEFF");
  /* the browser comes up from the bottom (the link opens), the booking page fades up */
  showL("#L-web", c.web0 - 0.01);
  move("#L-web", { y: 844 }, { y: 0 }, c.web0 - 0.01, 0.3, "power3.out");
  hideL("#L-story", c.web0 + 0.3);
  tl.fromTo("#wbPg", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, c.web0 + 0.1);
  camTo(POS.web, c.web0, 0.4, "power2.inOut");
  /* the steps: the pressed row lightens, the old step goes, the next fades up; the bar + the step counter move on */
  const next = (i, t) => {
    tl.to(`#wbP${i}`, { opacity: 0, duration: 0.04, ease: "power1.in" }, t);
    tl.fromTo(`#wbP${i + 1}`, { opacity: 0.25, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: "power3.out", ...IR }, t + 0.04);
    if (i < NS - 1) { hideL(`#wbStep${i}`, t + 0.04); showL(`#wbStep${i + 1}`, t + 0.04); }
    tl.to("#wbFill", { scaleX: Math.min(1, (i + 2) / NS), duration: 0.4, ease: "power3.out" }, t + 0.04);
  };
  tap({ x: 262, y: WEB.ROW1 + 38 }, c.tapBarber); press("#wbBar", c.tapBarber); next(0, c.tapBarber + 0.03);
  tl.fromTo("#wbBack", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", ...IR }, c.tapBarber + 0.05);
  tl.fromTo("#wbName", { x: 0 }, { x: 40, duration: 0.24, ease: "power3.out", ...IR }, c.tapBarber + 0.05);
  tap({ x: 262, y: WEB.ROW2 + 37 }, c.tapService); press("#wbSv0", c.tapService); next(1, c.tapService + 0.03);
  tap({ x: X0 + 28, y: WEB.SY + 32 }, c.tapDay);
  tl.to("#wbD0", { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.12, ease: "power1.out" }, c.tapDay);
  tl.fromTo("#wbLd", { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "power1.out", ...IR }, c.tapDay + 0.03);
  tl.fromTo("#wbSlots", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", ...IR }, c.tapDay + 0.03);
  tap({ x: X0 + 49, y: WEB.GYS + 24 }, c.tapTime);
  tl.to("#wbT0", { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.1, ease: "power1.out" }, c.tapTime);
  next(2, c.tapTime + 0.1);
  /* Tvoji podaci: the browser autofills the four fields at once */
  const tAf = c.tapTime + 0.24;
  WB.fields.forEach((f, i) => { showL(`#wbF${i} .afv`, tAf); tl.fromTo(`#wbF${i}`, { backgroundColor: "rgba(255,255,255,0.06)" }, { backgroundColor: "rgba(232,240,254,0.16)", duration: 0.12, ease: "power1.out", ...IR }, tAf); });
  tap({ x: 195, y: WEB.p4y + 25 }, c.tapDetails); press("#wbNx", c.tapDetails, "#FFFFFF"); next(3, c.tapDetails + 0.03);
  /* the email code (typed in from the email) → Potvrdi termin → Termin je zakazan (on "Ima me!") */
  [...WB.code].forEach((d, i) => showL(`#wbK${i}`, c.codeType + i * 0.045));
  tap({ x: 195, y: WEB.p5y + 25 }, c.tapConfirm); press("#wbCf", c.tapConfirm, "#FFFFFF");
  tl.to("#wbCf", { opacity: 0.6, duration: 0.1, ease: "power1.out" }, c.tapConfirm + 0.05);
  tl.to("#wbBack", { opacity: 0, duration: 0.05, ease: "power1.in" }, c.done - 0.05);
  tl.to("#wbName", { x: 0, duration: 0.24, ease: "power3.out" }, c.done);
  next(4, c.done - 0.04);
  stripe("#wbDone", c.done + 0.12, 0.45, { w: 80, width: 300 });
  camTo(POS.done, c.done, 0.4, "power3.out");
  rigOut(c.shop);
  hideL("#L-web", c.shop + 0.01);
  /* P6 — Leo's phone, turned to Emir: the inbox (the list keeps coming in), punch-in on the 412 badge: the WHOLE phone centred */
  showL("#L-inbox", PV.inA);
  swapHand("e", "l", PV.inA);
  rigIn(F(195, 422, 1.1, 1330), PV.inA, -1);
  move("#ibList", { y: 0 }, { y: -320 }, PV.inA, PV.outA - PV.inA, "sine.inOut");
  camTo(F(195, 300, 1.5, 880), c.badge - 0.05, 0.34, "power3.out");
  tl.fromTo("#ibBadge", { scale: 1 }, { scale: 1.3, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.badge + 0.2);
  drift(c.badge + 0.3, PV.outA, 1.02);
  rigOut(PV.outA);

  /* ================= the world goes soft + a little darker behind the phone (one tl.set per changed frame) ================= */
  {
    const POVW = W0.POV;
    const win = (a, b, t, e = 0.12) => smooth(a - 0.01, a + e, t) * (1 - smooth(b - 0.01, b, t));
    const filterAt = (t) => { const s = Math.max(...POVW.map(([a, b]) => win(a, b, t))); return { filter: `brightness(${lerp(1, 0.86, s).toFixed(3)}) blur(${(2.2 * s).toFixed(2)}px)` }; };   // fix-1: the room reads round the phone
    const nF = Math.ceil(TOTAL * FPS); let last = "";
    for (let i = 0; i <= nF; i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
  }

  /* ================= the HOOK headline (frame 0 = the thumbnail): complete on frame 0, gone as we reach the phone ================= */
  {
    const H = Z.hookText;
    $("#hookA").innerHTML = `<span class="tw"><span class="tape">${esc(H[0])}</span></span><span class="lab">${esc(H[1])}</span>`;
    gsap.set("#hookA", { opacity: 1, y: 0 });
    tl.fromTo("#hookA", { y: 0 }, { y: -10, duration: c.hookOff, ease: "sine.inOut", ...IR }, 0);
    tl.to("#hookA", { opacity: 0, duration: 0.16, ease: "power1.in" }, c.hookOff);
  }

  /* ================= the END: the glass quick CTA over the still-playing spot (all at once; no logo, no counter) ================= */
  {
    const E = Z.endCta;
    $("#eq0").textContent = "Pošalji ovo"; $("#eq1").textContent = "svom frizeru.";
    $("#eq2").textContent = "Koliko te dugo frizer"; $("#eq3").textContent = "držao na seen?";
    $("#eq4").textContent = `${E.ask} ↓`; $("#eq5").textContent = E.barber;
    if (`${$("#eq0").textContent} ${$("#eq1").textContent}` !== E.lines[0] || `${$("#eq2").textContent} ${$("#eq3").textContent}` !== E.lines[1]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.3);
  }

  /* ================= POLISH: the handheld camera (small) ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.cta - 0.4, c.cta + 0.3, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 3 * e * Math.sin(t * 2.7), y: 3 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.15 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
