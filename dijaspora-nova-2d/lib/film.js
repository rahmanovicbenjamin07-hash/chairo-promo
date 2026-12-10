/* "Dijaspora stiže" v1 — the DOM layer over the 3D world (lib/world3d.js), on ONE paused root timeline ("main"). Every time is a named
   cue (timing.js). The story is told by the 3D people; the app shows up once, as part of the story:
     A  his phone in Munich, October: Kemal's profile → the booking link → the Chairo web booking: Muško šišanje → sub 26 → 10:00 →
        "Termin je zakazan"
   Around it: the 3D layer goes soft + darker behind the phone; a white flash on each jump in time/place; a small brand mark at the end
   (all at once). The phone sits at x 470 (clear of the TikTok/IG buttons).
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set (they revert on backwards seeks). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total, FPS = 30;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a) => tl.set(sel, { autoAlpha: 1 }, a);
  const hide = (sel, a) => tl.set(sel, { autoAlpha: 0 }, a);
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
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
    const w = document.createElement("span"), BW = o.w || 120;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "sweep"; w.id = `sweep${nSweep++}`; w.style.width = `${BW}px`; if (o.wo) w.style.setProperty("--wo", o.wo); el.appendChild(w);
    const W = o.width || parseFloat(el.style.width) || 300, x0 = -BW, x1 = W + BW / 2;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + d * 0.8);
  }
  const LOGO_IN = $("#logo-src").innerHTML;
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const ARROW_L = '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', CHEV_R = '<path d="m9 18 6-6-6-6"/>', CHEV_L = '<path d="m15 18-6-6 6-6"/>';
  const CHECK = '<path d="M20 6 9 17l-5-5"/>', LOCK = '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
  const LINK = '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>';
  const CAL = '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', REP = '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>';
  const ab = (x, y, w, h, cls, html, st = "", id = "") => `<div class="ab ${cls}"${id ? ` id="${id}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
  function touchOf(ph, dark) { const t = document.createElement("div"); t.className = dark ? "touch dk2" : "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", immediateRender: false }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  const press = (sel, t, bg) => tl.to(sel, { backgroundColor: bg || "rgba(255,255,255,0.18)", scale: 0.975, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
  /* a page pushed in from the right (the browser's next step) */
  const push = (from, to, t) => {
    show(to, t);
    move(to, { x: 390 }, { x: 0 }, t, 0.26, "power3.out");
    move(from, { x: 0 }, { x: -110 }, t, 0.26, "power3.out");
    hide(from, t + 0.28);
    $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
  };
  /* the rig puts phone point (px, py) on screen (sx, sy) at scale s (the rig's origin is screen 540, 960; the screen centre is point 195, 422) */
  const PX = Z.phone.x;
  const frameAt = (px, py, sx, sy, s) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s });
  const F = (px, py, s, sy = 930) => frameAt(px, py, PX, sy, Math.min(1.8, s));   // nova: centred at x 540, ≤ 1.8 (safe zones)
  const camState = {};
  function camTo(rig, st, t, d = 0.34, ease = "power3.inOut") { const from = camState[rig]; move(rig, { x: from.x, y: from.y, scale: from.scale }, st, t, d, ease); camState[rig] = st; }
  const drift = (rig, t0, t1, k = 1.02) => { const s = camState[rig]; if (t1 - t0 < 0.25) return;
    const to = { x: s.x, y: s.y - 6, scale: s.scale * k }; move(rig, { x: s.x, y: s.y, scale: s.scale }, to, t0, t1 - t0, "sine.inOut"); camState[rig] = to; };
  /* a phone comes into the frame (the camera reaching it from the 3D shot: from big + soft to its framing) and leaves (down + away) */
  function phoneIn(rig, st, t, from = 1.32) {
    tl.set(rig, { x: st.x, y: st.y + 40, scale: st.scale * from, rotationX: 0, opacity: 0 }, t);
    show(rig, t);
    tl.fromTo(rig, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "power1.out", immediateRender: false }, t);
    move(rig, { y: st.y + 40, scale: st.scale * from }, { y: st.y, scale: st.scale }, t, 0.42, "power3.out");
    camState[rig] = st;
  }
  function phoneOut(rig, t, d = 0.3) {
    const s = camState[rig];
    tl.to(rig, { y: s.y + 260, scale: s.scale * 0.82, rotationX: 18, duration: d, ease: "power2.in" }, t);
    tl.to(rig, { opacity: 0, duration: d * 0.6, ease: "power1.in" }, t + d * 0.4);
    hide(rig, t + d);
  }
  gsap.set(["#rigA"], { autoAlpha: 0 });

  /* ================= 1. the 3D layer's look: one value per frame (sharp on the people; soft + darker behind the phones; a touch
     darker under the brand mark at the end) ================= */
  {
    const win = (a, b, t, e = 0.25) => smooth(a - e, a + 0.05, t) * (1 - smooth(b - 0.05, b + e, t));
    const PH = [[c.phIn, c.phOut], [c.snap1 + 0.12, c.munich], [c.snap2 + 0.12, c.night]];   // v3: + behind the photo prints
    const filterAt = (t) => {
      const soft = Math.max(...PH.map(([a, b]) => win(a, b, t)));
      const end = smooth(c.endCard - 0.1, c.endCard + 0.3, t);
      const br = lerp(1, 0.58, soft) * lerp(1, 0.8, end), bl = 14 * soft;
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)` };
    };
    const nF = Math.ceil(TOTAL * FPS);
    let last = "";
    for (let i = 0; i <= nF; i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
    /* the specks + the halo only behind the phones */
    for (const [a, b] of PH) { tl.to("#fx", { opacity: 1, duration: 0.25 }, a); tl.to("#fx", { opacity: 0, duration: 0.25 }, b); }
  }

  /* ================= 2. the flashes: a white flash on each jump in time; the camera's flash at the wedding photo ================= */
  {
    gsap.set("#flash", { opacity: 0 });
    for (const t of c.flashes) tl.fromTo("#flash", { opacity: 0.92 }, { opacity: 0, duration: 0.32, ease: "power2.out", immediateRender: false }, t);
    for (const t of c.snaps) tl.fromTo("#flash", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power2.out", immediateRender: false }, t);   // v3: the camera flash
  }

  /* ================= A. his phone, Munich, October 21:14: the profile → the link → the web booking ================= */
  const phA = IPhone.create($("#phA"), { id: "pa", time: "21:14", battery: 41 });
  {
    const S = Z.salon, Wb = Z.web;
    const TILE = ["#c9b8a6", "#9fc2b8", "#e0b08a", "#b7a8c9", "#a8c0d9", "#d6c7a1"];
    const tiles = Array.from({ length: 12 }, (_, i) => `<i style="background:linear-gradient(${140 + i * 17}deg, ${TILE[i % 6]}, ${TILE[(i + 2) % 6]})"></i>`).join("");
    const stat = (x, n, l) => `<div class="st" style="left:${x}px"><b>${esc(n)}</b>${esc(l)}</div>`;
    const PROF = `<div class="pf"><div class="bk">${ico(CHEV_L, 24, "#111418", 2.2)}</div><div class="hd">${esc(S.handle)}</div>
      <div class="av"><img data-p="Kemal" alt=""></div>${stat(126, S.posts, "objava")}${stat(208, S.followers, "pratilaca")}${stat(292, S.following, "prati")}
      <div class="nm">${esc(S.name)}</div><div class="bio">${esc(S.bio)}</div>
      <div class="lnk" id="pf-lnk">${ico(LINK, 15, "#2f6fdc", 2.2)}<span>${esc(S.link)}</span></div>
      <div class="bt" style="left:16px;width:174px">Prati</div><div class="bt" style="left:200px;width:174px">Poruka</div>
      <div class="gr">${tiles}</div></div>`;

    /* the web booking page: AuthCard ("chairo." wordmark, the card), StepHeader (back arrow, the salon, the 5-step bar), the step */
    const X0 = 40, CW = 310, PY = 272;
    const page = (k, step, inner, back = true) => `<div class="lay wb" id="L-w${k}"><div class="wm">chairo<i></i></div><div class="cd"></div>`
      + (back ? ab(X0 - 8, 192, 36, 36, "", ico(ARROW_L, 20, "rgba(242,239,230,.7)"), "display:flex;align-items:center;justify-content:center") : "")
      + ab(back ? X0 + 34 : X0, 200, CW - 40, 20, "sn", esc(S.name))
      + ab(X0, 240, CW, 4, "trk", `<div class="fill" style="width:${(step / 5 * 100).toFixed(1)}%"></div>`) + inner + "</div>";
    const title = (t, y = PY) => ab(X0, y, CW, 31, "h1", esc(t));
    // 2 · Izaberi uslugu (one barber: Kemal)
    const p2 = title(Wb.serviceTitle) + ab(X0, PY + 43, CW, 24, "bd", esc(Wb.barber))
      + Wb.services.map(([n, m, p], i) => ab(X0, PY + 91 + i * 86, CW, 74, "row", `<span style="flex:1;display:flex;flex-direction:column;gap:2px"><span class="b16">${esc(n)}</span><span class="s14">${esc(m)}</span></span><span class="b16">${esc(p)}</span>`, "", `wb-s${i}`)).join("");
    // 3 · Izaberi dan i vrijeme: he taps sub 26; the picker shows only FREE times (a few left that Saturday)
    const MY = PY + 91, SY = MY + 40, LY = SY + 76, GY = LY + 30;
    const p3 = title(Wb.timeTitle) + ab(X0, PY + 43, CW, 24, "bd", `${esc(Wb.barber)} · ${esc(Wb.services[Wb.pickService][0])}`)
      + ab(X0, MY + 6, 200, 20, "sn", esc(Wb.month)) + ab(X0 + CW - 68, MY, 32, 32, "circ", ico(CHEV_L, 16, "#F2EFE6")) + ab(X0 + CW - 32, MY, 32, 32, "circ", ico(CHEV_R, 16, "#F2EFE6"))
      + Wb.days.map(([wd, dn], i) => ab(X0 + i * 63.5, SY, 56, 64, "day", `<span class="wd">${esc(wd)}</span><span class="dn">${esc(dn)}</span>`, "", `wb-d${i}`)).join("")
      + `<div class="ab" id="wb-times" style="left:0;top:0;opacity:0">` + ab(X0, LY, CW, 20, "sn", esc(Wb.days[0][2]), "font-weight:400")
      + Wb.times.map((t, i) => ab(X0 + (i % 3) * 106, GY + Math.floor(i / 3) * 56, 98, 48, "slot", esc(t), "", `wb-t${i}`)).join("") + `</div>`;
    // done: a check, "Termin je zakazan", the email line, the summary card
    const SUY = PY + 176, rows = [[Wb.reference, Wb.ref], [Wb.when, Wb.whenValue], [Wb.barberK, Wb.barber], [Wb.service, Wb.services[0][0]], [Wb.shopK, S.name]];
    const p6 = ab(X0, PY - 4, 52, 52, "", ico(CHECK, 28, "#141414", 3), "border-radius:50%;background:#F2EFE6;display:flex;align-items:center;justify-content:center", "wb-chk")
      + ab(X0, PY + 62, CW, 31, "h1", esc(Wb.doneTitle), "", "wb-done") + ab(X0, PY + 105, CW, 48, "bd", esc(Wb.doneBody))
      + ab(X0, SUY, CW, 24 + rows.length * 50, "sum", "")
      + rows.map(([k, v], i) => ab(X0 + 18, SUY + 14 + i * 50, CW - 36, 18, "s14", esc(k), "color:rgba(242,239,230,.5);font-size:13px;line-height:18px") + ab(X0 + 18, SUY + 32 + i * 50, CW - 36, 22, "", esc(v), `font-size:${i === 1 ? 15 : 16}px;line-height:22px;font-weight:600`, i === 1 ? "wb-when" : "")).join("");
    /* v3: the family group: last New Year's photo (the caveman, Mama's message) and the family's replies scrolling in */
    const AVc = (ch, col, sz = 30) => `<div class="cav" style="width:${sz}px;height:${sz}px;background:${col};font-size:${Math.round(sz * 0.45)}px">${ch}</div>`;
    const LAUGH = `<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#ffc83a"/><path d="M6.3 9.6q1.6-2.2 3.2 0M14.5 9.6q1.6-2.2 3.2 0" stroke="#5a3a00" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M5.8 13h12.4q-.9 6-6.2 6t-6.2-6z" fill="#5a3a00"/><path d="M8.5 16.6q3.5 1.8 7 0" stroke="#e8564a" stroke-width="1.6" fill="none"/></svg>`;
    const REPL = [["Tetka Zehra", "#d35400", "Z", "Hahahahahaha"], ["Daidža Mujo", "#2e86de", "M", "Ko je ovaj pećinski čovjek"], ["Amra", "#8e44ad", "A", "Emire, jesi to ti?"], ["Dedo Hamo", "#16a085", "H", "Ovo je moj unuk?"], ["Tetak Safet", "#c0392b", "S", "Stavio sam za profilnu"]];
    const RY = (i) => 470 + i * 66, CNT = [14, 19, 23, 28, 34, 41];
    const CHAT = `<div class="ch"><div class="chh">${ab(8, 58, 30, 30, "", ico(CHEV_L, 24, "#2a7de1", 2.4), "display:flex;align-items:center")}
        ${ab(40, 52, 40, 40, "", AVc("F", "#2f7a4a", 40))}${ab(90, 53, 240, 22, "", "Familija", "font-size:17px;font-weight:700")}
        ${ab(90, 75, 260, 18, "", "Mama, Tata, Zehra, Mujo i još 14", "font-size:12.5px;color:#6b7177")}</div>
      <div class="ab" id="chl" style="left:0;top:104px;width:390px;height:1000px">
        ${ab(145, 10, null, null, "chip2", "1. januar")}
        ${ab(12, 54, null, null, "", AVc("T", "#5d6d7e"))}${ab(50, 42, null, null, "nm2", "Tata", "color:#5d6d7e")}${ab(48, 58, null, null, "bub", "Sretna Nova svima")}
        ${ab(12, 392, null, null, "", AVc("M", "#b03a5b"))}${ab(50, 112, null, null, "nm2", "Mama", "color:#b03a5b")}
        ${ab(48, 128, 238, 322, "bub", `<div style="width:214px;height:268px;border-radius:10px;overflow:hidden;background:#333"><img data-p="Fam1" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></div><div style="margin-top:7px">Doček, haha</div>`, "padding:6px 6px 8px 8px;white-space:normal")}
        <div class="ab rx" style="left:200px;top:436px">${LAUGH}${CNT.map((n, i) => `<span id="lc${i}" style="position:absolute;left:28px;${i ? "visibility:hidden" : ""}">${n}</span>`).join("")}<span style="visibility:hidden">00</span></div>
        ${REPL.map(([n, col, ch, txt], i) => `<div class="ab" id="rp${i}" style="left:0;top:${RY(i)}px;width:390px;height:60px;opacity:0">${ab(12, 18, null, null, "", AVc(ch, col))}${ab(50, 0, null, null, "nm2", esc(n), `color:${col}`)}${ab(48, 16, null, null, "bub", esc(txt))}</div>`).join("")}
      </div>
      <div class="chi"><div class="fld">Poruka</div>${ab(12, 18, 28, 28, "", ico('<path d="M12 5v14M5 12h14"/>', 26, "#2a7de1", 2.2))}</div></div>`;
    Screens.injectCss();
    phA.content.innerHTML = `<div class="lay" id="L-chat" style="visibility:visible">${CHAT}</div><div class="lay" id="L-prof">${PROF}</div>`
      + `<div class="lay" id="L-app">${Screens.flow()}${Screens.done()}</div>`;
    const tapD = mkTap(touchOf(phA, true)), tap = mkTap(touchOf(phA));
    gsap.set("#pa-stb", { filter: "invert(1)" }); gsap.set("#pa-home", { backgroundColor: "#111" });

    // the camera reaches his phone: the profile (the same page the 3D phone showed), the link in the bio
    phoneIn("#rigA", F(195, 300, 1.95, 880), c.phIn);
    /* the replies scroll in (each a small pop; the list moves up when they reach the bottom; the laugh count climbs) */
    c.msgs.forEach((t, i) => {
      tl.fromTo(`#rp${i}`, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.24, ease: "back.out(1.8)", immediateRender: false }, t);
      const shift = Math.max(0, RY(i) + 60 - 640);
      if (shift > 0) tl.to("#chl", { y: -shift, duration: 0.28, ease: "power2.out" }, t - 0.04);
      hide(`#lc${i}`, t + 0.05); show(`#lc${i + 1}`, t + 0.05);
      tl.fromTo(`#lc${i + 1}`, { scale: 1.5 }, { scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, t + 0.05);
    });
    camTo("#rigA", F(195, 420, 1.95, 900), c.msgs[1], 0.8, "sine.inOut");
    /* he leaves the group → Kemal's profile (the link in the bio) */
    push("#L-chat", "#L-prof", c.toProf);
    camTo("#rigA", F(195, 240, 2.05, 820), c.toProf + 0.02, 0.36);
    tl.fromTo("#pf-lnk", { backgroundColor: "rgba(47,111,220,0)" }, { backgroundColor: "rgba(47,111,220,0.12)", duration: 0.2, immediateRender: false }, c.tapLink - 0.3);
    tapD({ x: 120, y: 261 }, c.tapLink); tl.to("#pf-lnk", { scale: 0.96, duration: 0.06, yoyo: true, repeat: 1 }, c.tapLink);
    /* nova: the link opens the Chairo app (a sheet from the bottom, dark): the real booking flow, ported from dijaspora-leo v2 */
    show("#L-app", c.appIn);
    move("#L-app", { y: 844 }, { y: 0 }, c.appIn, 0.3, "power3.out");
    tl.set("#pa-stb", { filter: "invert(0)" }, c.appIn + 0.14); tl.set("#pa-home", { backgroundColor: "#fff" }, c.appIn + 0.14);
    hide("#L-prof", c.appIn + 0.32); hide("#L-chat", c.appIn + 0.32);
    camTo("#rigA", F(195, 470, 1.8, 940), c.appIn + 0.02, 0.4);
    const B = Z.booking, G = Screens.GEO, IR = { immediateRender: false };
    const tapA = mkTap(touchOf(phA)), touchD = touchOf(phA);
    gsap.set(touchD, { opacity: 0 });
    const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, immediateRender: false }, t);   // (jedanaest-mirzi: nothing is set at build time)
    const driver = (keys) => { const ks = keys.map(([t, v, e]) => [t, v, e ? gsap.parseEase(e) : (q) => q]);
      return (t) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const q = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](q)); } return ks[ks.length - 1][1]; }; };
    function drag(t, dur, x0, y0, x1, y1) {
      tl.set(touchD, { x: x0, y: y0 }, t - 0.16);
      tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", ...IR }, t - 0.16);
      tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
      tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out", ...IR }, t + dur);
    }
    const btn = (t) => { tapA({ x: 195, y: 785 }, t); tl.fromTo("#cta", { scale: 1 }, { scale: 0.965, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut", ...IR }, t - 0.04); };
    /* the one barber card, centred, his info + the dot */
    gsap.set("#bc0", { transformPerspective: 700, borderRadius: 30, zIndex: 10 }); gsap.set("#bi0", { opacity: 1 }); gsap.set("#bd0", { width: 18, opacity: 1 });
    const nextPill = [...document.querySelectorAll("#bi0 > div")].pop(); nextPill.id = "pa-next";
    const OUT = 0.14, IN = 0.26;
    function stepChange(t, fromSel, toSel, n) {
      const S2 = t + OUT;
      tl.fromTo("#stepview", { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
      flip(`#${fromSel}`, "visibility", "inherit", "hidden", S2);
      flip(`#${toSel}`, "visibility", "hidden", "inherit", S2);
      flip(`#cnt${n - 1}`, "opacity", 0.55, 0, S2);
      flip(`#cnt${n}`, "opacity", 0, 0.55, S2);
      tl.fromTo(`#bar${n}`, { backgroundColor: "rgba(255,255,255,.18)" }, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out", ...IR }, S2);
      tl.fromTo("#stepview", { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
      return S2;
    }
    const titleEl = (sel, parts, hidden) => { const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); if (hidden) el.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(el); return el; };
    const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
    const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
    function rowPose(row, pos, h) {
      const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
      const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
      return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
    }
    function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const q = rowPose(i, pos, h); gsap.set(`#${id}${i}`, q.row); gsap.set(`#${id}${i}l`, q.label); } }
    function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }

    // the phone rises over the sunny flat: 1/3 "Kod koga ćeš?" — Leo; his next free time sweeps ("izabere mene")
    const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
    tl.fromTo("#bc0", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", ...IR }, c.appIn + 0.15);
    stripe("#pa-next", c.stripeK, 0.45, { w: 60, width: 170 });
    drift("#rigA", c.appIn + 0.45, c.tapB - 0.05, 1.03);   // no still hold on the card while he talks
    // Nastavi → 2/3: "Leo mi radi" + the service wheel rolls Brada → Muško šišanje ("uslugu")
    btn(c.tapB);
    const S2 = stepChange(c.tapB + 0.06, "b-barber", "b-service", 2);
    flip(t1, "visibility", "inherit", "hidden", S2);
    const t2a = titleEl("#tl0", [{ mark: B.title[0] }, B.title[1]], true), t2b = titleEl("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
    const t3 = titleEl("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }], true);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    const sv = { at: c.svc, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
    const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    drag(sv.at, sv.duration, 200, 520, 200, 440);
    rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
    flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
    // Nastavi → 3/3: only the free times; the wheel rolls 08:30 → 10:00 ("slobodan termin"); the button: "Zakaži · 15 KM"
    btn(c.tapS);
    const S3 = stepChange(c.tapS + 0.06, "b-service", "b-time", 3);
    flip("#cta0", "opacity", 1, 0, S3);
    flip("#cta1", "opacity", 0, 1, S3);
    poseDrum("dw", B.days.length, 0, G.day.row);
    rollDrum("dw", B.days.length, () => 0, S3, S3 + 0.05, G.day.row);
    gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
    poseDrum("tb", B.timesPick.length, 0, G.time.row);
    const tv = { at: c.roll, duration: 0.18, settle: 0.24 }, tvEnd = tv.at + tv.duration;
    const tpos = driver([[S3, 0], [tv.at, 0], [tvEnd, 1.3, "power1.in"], [tvEnd + tv.settle, B.timePick, "power3.out"]]);
    drag(tv.at, tv.duration, 270, 480, 270, 410);
    rollDrum("tb", B.timesPick.length, tpos, S3, tvEnd + tv.settle, G.time.row);
    flip(t3, "visibility", "hidden", "inherit", tvEnd + tv.settle);
    $("#fn0").textContent = `${B.days[0].long} · ${B.timesPick[B.timePick]} – 10:30`;
    tl.fromTo("#fn0", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, tvEnd + tv.settle);
    { const host = [...document.querySelectorAll("#b-time > div")].find((d) => d.textContent.trim() === B.onlyFree);
      if (host) { host.id = "pa-free"; stripe("#pa-free", c.stripeT, 0.45, { w: 60, width: 354 }); } }
    // Zakaži → Zakazano
    btn(c.tapZ);
    tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, c.done);
    tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.done);
    [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([q, d]) => tl.fromTo(`#done ${q}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, c.done + d));
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, c.done + 0.24);
    camTo("#rigA", F(195, 450, 1.85, 940), c.done + 0.05, 0.45);
    drift("#rigA", c.done + 0.5, c.phOut, 1.02);
    phoneOut("#rigA", c.phOut);
  }

  /* ================= v2: the date TAG on the street this year (all at once, a small pop; off on a cut) ================= */
  {
    tl.set("#tag", { opacity: 1 }, c.tagIn); tl.set("#tag", { opacity: 0 }, c.tagOut);
    tl.fromTo("#tag", { scale: 0.88 }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: false }, c.tagIn);
    tl.fromTo("#tag", { y: 0 }, { y: -8, duration: c.tagOut - c.tagIn - 0.35, ease: "none", immediateRender: false }, c.tagIn + 0.35);
  }

  /* ================= v3: THE PHOTOS: the frame freezes into a print (it starts as the full frame and shrinks into the polaroid);
     this year's print, then last year's slides in under it (the caveman next to the fresh cut) ================= */
  {
    gsap.set(".pol", { autoAlpha: 0 });
    const intro = (sel, t, to) => { tl.set(sel, { autoAlpha: 1, x: 0, y: 90, scale: 1.8, rotation: 0 }, t); tl.to(sel, Object.assign({ duration: 0.62, ease: "power3.out" }, to), t + 0.05); };
    intro("#pol1", c.snap1, { scale: 0.84, rotation: -4, y: -40 });
    tl.to("#pol1", { y: -62, rotation: -4.8, duration: Math.max(0.2, c.munich - c.snap1 - 0.67), ease: "none" }, c.snap1 + 0.67);
    hide("#pol1", c.munich);
    intro("#pol2", c.snap2, { scale: 0.8, rotation: 3.5, x: 70, y: 170 });
    tl.set("#pol1", { x: -780, y: -320, rotation: -16, scale: 0.72 }, c.pair - 0.02); show("#pol1", c.pair);
    tl.to("#pol1", { x: -120, y: -250, rotation: -8, duration: 0.46, ease: "power3.out" }, c.pair);
    tl.to("#pol2", { y: 186, rotation: 4.2, duration: Math.max(0.2, c.night - c.snap2 - 0.67), ease: "none" }, c.snap2 + 0.67);
    hide("#pol1", c.night); hide("#pol2", c.night);
  }

  /* ================= nova: the HOOK headline (frame 0 = the thumbnail): A until the reveal, then B (all at once), off as we find Emir ================= */
  {
    const H = Z.hookText, hl = (t) => esc(t).replace(/FRIZERA/, "<em>FRIZERA</em>");
    $("#hookA").innerHTML = hl(H[0]); $("#hookB").innerHTML = hl(H[1]);
    gsap.set("#hookA", { opacity: 1 }); hide("#hookA", c.hookB);
    tl.set("#hookB", { opacity: 1 }, c.hookB);
    tl.fromTo("#hookB", { scale: 0.9 }, { scale: 1, duration: 0.24, ease: "back.out(2.2)", immediateRender: false }, c.hookB);
    tl.set("#hookB", { opacity: 0 }, c.hookOff);
    tl.fromTo("#hookA", { y: 0 }, { y: -10, duration: c.hookB, ease: "none", immediateRender: false }, 0);
  }

  /* ================= nova: the END card: the scrim, the comment question, the barber line (all at once with the brand; never leaves) ================= */
  {
    const E = Z.endCta;
    $("#ec-q").textContent = E.ask; $("#ec-s").textContent = `${E.askSub} 👇`; $("#ec-b").textContent = E.barber;
    tl.set("#endscrim", { opacity: 1 }, c.endCard);
    tl.set("#endcta", { opacity: 1 }, c.endCard);
    tl.fromTo("#endcta", { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(1.8)", immediateRender: false }, c.endCard);
  }

  /* ================= the end: the brand mark over the photo (all at once) ================= */
  {
    $("#brand-logo").innerHTML = LOGO_IN;
    tl.set("#brand", { opacity: 1 }, c.endCard);
    tl.fromTo("#brand", { scale: 0.86 }, { scale: 1, duration: 0.45, ease: "expo.out", immediateRender: false }, c.endCard);
    tl.fromTo("#brand", { y: 0 }, { y: -10, duration: Math.max(0.3, TOTAL - c.endCard - 0.45), ease: "none", immediateRender: false }, c.endCard + 0.45);
  }

  /* ================= POLISH: the handheld camera, the drifting specks behind the phones, glass glare ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 4 * e * Math.sin(t * 2.7), y: 4 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.2 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    for (let k = 0; k < 18; k++) {
      const el = document.createElement("div"), sz = 18 + rnd() * 60, x0 = rnd() * 1080, y0 = 200 + rnd() * 1500, o = 0.1 + rnd() * 0.25, bl = 1 + rnd() * 5;
      el.className = "pt"; el.style.width = el.style.height = `${sz}px`; el.style.filter = `blur(${bl.toFixed(1)}px)`; $("#fx").appendChild(el);
      gsap.set(el, { x: x0 - sz / 2, y: y0 - sz / 2, opacity: o });
      tl.fromTo(el, { x: x0 - sz / 2, y: y0 - sz / 2 }, { x: x0 - sz / 2 + (rnd() - 0.5) * 160, y: y0 - sz / 2 - 120 - rnd() * 220, duration: TOTAL, ease: "none", immediateRender: false }, 0);
    }
    const sweep = (scr, t) => { const g = document.createElement("i"); g.className = "gsw"; $(scr).appendChild(g);
      tl.fromTo(g, { x: -260, opacity: 0 }, { x: 560, opacity: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, t);
      tl.to(g, { opacity: 0, duration: 0.15 }, t + 0.48); };
    sweep("#pa-scr", c.phIn + 0.1);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
