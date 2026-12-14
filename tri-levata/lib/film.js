/* "Tri levata u 19:55" — the DOM layer over the drawn world (lib/world.js), on ONE paused root timeline ("main"). Every time is a
   named cue (timing.js / config.js). Here: the frame-0 headline, the FANTASY (tint, our own fight HUD, the announcer type, hit
   flashes, speed lines, the spray), Levat 1's phone held in his hands (the web booking: Leo → service → today full → 09:00 →
   "Termin je zakazan"), the glass quick CTA, the handheld camera.
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set / fromTo with immediateRender:false. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total, FPS = 30, IR = { immediateRender: false };
  const L0 = (id) => T.lines[id].start, L1 = (id) => T.lines[id].end;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  const show = (sel, a) => tl.set(sel, { autoAlpha: 1 }, a);
  const hide = (sel, a) => tl.set(sel, { autoAlpha: 0 }, a);
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || FPS))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = []; for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }

  /* ================= the frame-0 headline (ja-sam-prvi v5 tape + label), complete on frame 0, gone as we look at the window ================= */
  {
    const H = Z.hookText;
    $("#hookA").innerHTML = `<span class="tw"><span class="tape">${esc(H[0])}</span></span><span class="lab">${esc(H[1])}</span>`;
    gsap.set("#hookA", { opacity: 1 }); hide("#hookA", c.hookOff);
    tl.fromTo("#hookA", { y: 0 }, { y: -10, duration: c.hookOff, ease: "none", ...IR }, 0);
  }

  /* ================= the world's look: soft + darker behind the held phone ================= */
  {
    const win = (a, b, t, e = 0.12) => smooth(a - e, a + 0.02, t) * (1 - smooth(b - 0.02, b + e, t));
    const filterAt = (t) => { const s = win(c.webIn, c.outrage, t); return { filter: `brightness(${lerp(1, 0.6, s).toFixed(3)}) blur(${(7 * s).toFixed(2)}px)` }; };
    let last = ""; for (let i = 0; i <= Math.ceil(TOTAL * FPS); i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
  }

  /* ================= the FANTASY: the genre break ================= */
  {
    gsap.set(["#hud", "#tint", "#speed", "#ft1", "#ft2", "#ft3", "#flash"], { autoAlpha: 0 });
    // the tint: flickers in (3 frames on/off), holds; gone on the snap (hard)
    [[0, 0.9], [0.05, 0.2], [0.1, 0.95]].forEach(([d, o]) => tl.set("#tint", { autoAlpha: o }, c.fight + d));
    tl.set("#tint", { autoAlpha: 0 }, c.snap);
    // the HUD slams in, gone on the snap
    show("#hud", c.fight + 0.08);
    tl.fromTo("#hud", { scale: 1.25, y: -60 }, { scale: 1, y: 0, duration: 0.24, ease: "back.out(2.2)", ...IR }, c.fight + 0.08);
    hide("#hud", c.snap);
    gsap.set("#hud", { transformOrigin: "540px 320px" });
    // the LEVATI ×3 bar: a third per hit (the red lag behind); LEO stays full; CURA drains with every honk → 1 % before the snap
    gsap.set(["#barR i", "#barR b", "#barL i", "#barL b"], { scaleX: 1 });
    const hits = [[c.hit1, 0.66], [c.hit2, 0.36], [c.hit3, 0.14], [c.land, 0]];
    hits.forEach(([t, v], k) => { const prev = k ? hits[k - 1][1] : 1;
      tl.fromTo("#barR i", { scaleX: prev }, { scaleX: v, duration: 0.08, ease: "power2.out", ...IR }, t);
      tl.fromTo("#barR b", { scaleX: prev }, { scaleX: v, duration: 0.3, ease: "power2.inOut", ...IR }, t + 0.25); });
    gsap.set("#cura .cb i", { scaleX: 0.55 });
    tl.fromTo("#cura .cb i", { scaleX: 0.55 }, { scaleX: 0.28, duration: 0.18, ease: "power2.out", ...IR }, c.honkF);
    tl.fromTo("#cura", { x: 0 }, { x: 10, duration: 0.04, yoyo: true, repeat: 5, ease: "none", ...IR }, c.honkF);
    tl.fromTo("#cura .cb i", { scaleX: 0.28 }, { scaleX: 0.12, duration: 0.6, ease: "sine.inOut", ...IR }, c.land);
    tl.fromTo("#cura .cb i", { scaleX: 0.12 }, { scaleX: 0.01, duration: 0.25, ease: "power2.in", ...IR }, c.snap - 0.45);
    tl.fromTo("#cura", { x: 0 }, { x: 10, duration: 0.04, yoyo: true, repeat: 5, ease: "none", ...IR }, c.snap - 0.25);
    // the round timer: 19:56 (the fight's own clock), the colon blinks
    bake("#timer", c.fight, c.snap, (t) => ({ color: Math.floor((t - c.fight) * 2) % 2 ? "#141414" : "#C8343B" }), 10);
    // the combo counter
    [[c.hit1, "1 HIT"], [c.hit2, "2 HIT"], [c.hit3, "3 HIT"]].forEach(([t, s], k, arr) => {
      tl.set("#combo", { textContent: s }, t);
      tl.fromTo("#combo", { opacity: 1, scale: 1.8 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2.5)", ...IR }, t);
    });
    tl.set("#combo", { opacity: 0 }, c.snap);
    // the announcer type (big, slanted, our own words; slams on each word)
    const slam = (sel, a, b) => { show(sel, a); tl.fromTo(sel, { scale: 2.1, rotation: -6 }, { scale: 1, rotation: -3, duration: 0.16, ease: "power3.out", ...IR }, a); tl.fromTo(sel, { scale: 1 }, { scale: 1.06, duration: Math.max(0.2, b - a - 0.16), ease: "sine.out", ...IR }, a + 0.16); hide(sel, b); };
    slam("#ft1", L0("ann1") - 0.04, c.hit1 - 0.02);
    slam("#ft2", L0("ann2") - 0.04, L1("ann2") + 0.12);
    slam("#ft3", L0("ann3") - 0.04, c.snap);
    // hit-stop flashes (2 frames) on the impacts
    for (const t of [c.fight + 0.02, c.hit1, c.hit2, c.hit3, c.land]) { tl.set("#flash", { autoAlpha: 0.85 }, t); tl.set("#flash", { autoAlpha: 0.3 }, t + 1 / 30); tl.set("#flash", { autoAlpha: 0 }, t + 2 / 30); }
    // speed lines: radial, turning; on through the mid-air fade + a flash of them on each hit
    let lines = ""; for (let i = 0; i < 44; i++) { const a = (i / 44) * Math.PI * 2 + (i % 3) * 0.05, r0 = 360 + (i * 53) % 160, w = 6 + (i % 4) * 5;
      lines += `<path d="M${540 + r0 * Math.cos(a)} ${960 + r0 * Math.sin(a)} L${540 + 1500 * Math.cos(a - 0.012 * w)} ${960 + 1500 * Math.sin(a - 0.012 * w)} L${540 + 1500 * Math.cos(a + 0.012 * w)} ${960 + 1500 * Math.sin(a + 0.012 * w)}Z" fill="#FBF8F0" opacity=".75"/>`; }
    $("#speed").innerHTML = `<g id="spg" transform-origin="540 960">${lines}</g>`;
    // round 1b: only a flash of them on each hit; the mid-air fade has its own trimmer blur around L3's head (lib/world.js)
    const spOn = (t) => [c.hit1, c.hit2, c.hit3].some((h) => t >= h && t < h + 0.2);
    bake("#speed", c.fight, c.snap, (t) => ({ autoAlpha: spOn(t) ? 1 : 0, rotation: (t * 40) % 360, transformOrigin: "540px 960px" }), 30);
    // the spray: a burst of drops from Leo's bottle into L3's face
    const sp = document.createElement("div"); sp.id = "spray"; sp.style.cssText = "position:absolute;inset:0;z-index:7;pointer-events:none;opacity:0"; $("#stage").appendChild(sp);
    sp.innerHTML = Array.from({ length: 16 }, (_, i) => `<i style="position:absolute;left:0;top:0;width:${16 + (i % 3) * 8}px;height:${16 + (i % 3) * 8}px;border-radius:50%;background:#9ED8FF;box-shadow:0 0 0 3px #141414"></i>`).join("");
    const drops = [...sp.children];
    drops.forEach((d, i) => bake(d, c.hit3 - 0.05, c.hit3 + 0.3, (t) => { const u = clamp((t - c.hit3 + 0.05) / 0.3, 0, 1), a = -0.5 + (i / 15) * 1.0;
      return { x: 420 + 260 * u * Math.cos(a * 0.6) + (i % 4) * 6, y: 950 + 260 * u * Math.sin(a * 0.6) - 30 * Math.sin(u * 3), scale: 1 - 0.4 * u }; }, 30));
    tl.set(sp, { opacity: 1 }, c.hit3 - 0.05); tl.set(sp, { opacity: 0 }, c.hit3 + 0.3);
  }

  /* ================= Levat 1's phone: HELD (his hands + tracksuit sleeves from the bottom edge); the web booking ================= */
  const ph = IPhone.create($("#phP"), { id: "pp", time: "19:57", battery: 41, glare: false });
  {
    const W = Z.web;
    const ab = (x, y, w, h, cls, html, st = "", id = "") => `<div class="ab ${cls}"${id ? ` id="${id}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
    const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
    const CHEV_R = '<path d="m9 18 6-6-6-6"/>', LOCK = '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
    const X0 = 40, CW = 310, PY = 286, title = (t) => ab(X0, PY, CW, 31, "h1", esc(t));
    const ROW1 = PY + 55;
    const p1 = title(W.barberTitle) + ab(X0, ROW1, CW, 76, "row", `<span class="avt">L</span><span class="b16" style="flex:1">${esc(W.barbers[0])}</span>${ico(CHEV_R, 20, "rgba(242,239,230,.4)")}`, "", "wb-leo");
    const ROW2 = PY + 91;
    const p2 = title(W.serviceTitle) + ab(X0, PY + 43, CW, 24, "bd", esc(W.barbers[0])) + W.services.map(([n, m, p], i) => ab(X0, ROW2 + i * 86, CW, 74, "row", `<span style="flex:1;display:flex;flex-direction:column;gap:2px"><span class="b16">${esc(n)}</span><span class="s14">${esc(m)}</span></span><span class="b16">${esc(p)}</span>`, "", `wb-sv${i}`)).join("");
    const MY = PY + 91, SY = MY + 40, LY = SY + 92, GY = LY + 28;
    const p3 = title(W.timeTitle) + ab(X0, PY + 43, CW, 24, "bd", `${esc(W.barbers[0])} · ${esc(W.services[W.pickService][0])}`) + ab(X0, MY + 6, 200, 20, "sn", esc(W.month.charAt(0).toUpperCase() + W.month.slice(1)))
      + W.days.map(([wd, dn], i) => ab(X0 + i * 64, SY, 56, 64, `day${i === W.fullDay ? " full" : ""}${i === W.pickDay ? " on" : ""}`, `<span class="wd">${esc(wd)}</span><span class="dn">${esc(dn)}</span>`)).join("")
 + ab(X0, LY, CW, 20, "sn", esc(W.days[W.pickDay][2].charAt(0).toUpperCase() + W.days[W.pickDay][2].slice(1)), "font-weight:400")
      + W.times.map((t, i) => ab(X0 + (i % 3) * 106, GY + Math.floor(i / 3) * 56, 98, 48, "slot", esc(t), "", `wb-t${i}`)).join("");
    const rowsS = [[W.when, W.whenValue], [W.barber, W.barbers[0]], [W.service, `${W.services[W.pickService][0]} · ${W.services[W.pickService][2]}`], [W.shopK, W.shop]];
    const SC = PY + 31 + 12 + 48 + 24;
    const p4 = `<div id="wb-done">` + ab(X0, PY, CW, 31, "h1 rise", esc(W.doneTitle)) + ab(X0, PY + 43, CW, 48, "bd rise2", esc(W.doneBody.replace("{email}", W.email)))
      + `<div class="rise3">` + ab(X0, SC, CW, 16 + 20 + 2 + 32 + 16 + 1 + 16 + rowsS.length * 46 + (rowsS.length - 1) * 12 + 16, "sum", "") + ab(X0 + 20, SC + 16, 270, 20, "sn", esc(W.reference), "font-weight:400")
      + ab(X0 + 20, SC + 38, 270, 32, "", esc(W.ref), "font-size:24px;line-height:32px;font-weight:800;letter-spacing:.12em") + ab(X0 + 20, SC + 86, CW - 40, 1, "", "", "background:rgba(255,255,255,.08)")
      + rowsS.map(([k, v], i) => { const y = SC + 103 + i * 58; return ab(X0 + 20, y, CW - 40, 20, "s14", esc(k), "color:rgba(242,239,230,.5)") + ab(X0 + 20, y + 22, CW - 40, 24, "", esc(v), "font-size:15px;line-height:24px"); }).join("") + `</div></div>`;
    const hdr = ab(X0, 214, CW, 20, "sn", esc(W.shop)) + `<div class="ab trk" style="left:${X0}px;top:254px;width:${CW}px"><div class="fill" id="wb-fill"></div></div>`;
    ph.content.innerHTML = `<div class="lay" id="L-web" style="visibility:visible"><div class="wb"><div class="wm">chairo<i></i></div><div class="cd"></div>${hdr}
      <div class="ab" id="wb-p1" style="left:0;top:0;width:390px;height:844px">${p1}</div><div class="ab" id="wb-p2" style="left:0;top:0;width:390px;height:844px;opacity:0">${p2}</div>
      <div class="ab" id="wb-p3" style="left:0;top:0;width:390px;height:844px;opacity:0">${p3}</div><div class="ab" id="wb-p4" style="left:0;top:0;width:390px;height:844px;visibility:hidden">${p4}</div>
      <div class="tb"><div class="pill">${ico(LOCK, 15, "rgba(242,239,230,.7)", 2.2)}<span style="font-size:19px">${esc(W.url)}</span></div></div></div></div>`;
    gsap.set("#wb-fill", { scaleX: 1 / 4 });
    /* his hands: the tracksuit sleeves (navy, white stripes) up from the bottom edge, the hands round the phone's sides */
    const sk = "#E4AE84", sl = "#24308A";
    $("#handsP").innerHTML = `<path d="M-330 1100 L-300 520 Q-292 380 -215 330 L-150 420 Q-200 470 -205 560 L-190 1100Z" fill="${sl}"/><path d="M-298 1100 L-270 540" stroke="#F2EFE6" stroke-width="12"/>`
      + `<path d="M330 1100 L300 520 Q292 380 215 330 L150 420 Q200 470 205 560 L190 1100Z" fill="${sl}"/><path d="M298 1100 L270 540" stroke="#F2EFE6" stroke-width="12"/>`
      + `<path d="M-232 250 Q-246 330 -214 410 Q-180 446 -150 420 L-176 250Z" fill="${sk}"/>${[0, 1, 2].map((k) => `<rect x="-204" y="${170 + k * 46}" width="34" height="38" rx="17" fill="${sk}"/>`).join("")}<path d="M-190 420 Q-150 400 -120 330" stroke="${sk}" stroke-width="30" stroke-linecap="round" fill="none"/>`
      + `<path d="M232 250 Q246 330 214 410 Q180 446 150 420 L176 250Z" fill="${sk}"/>${[0, 1, 2].map((k) => `<rect x="170" y="${170 + k * 46}" width="34" height="38" rx="17" fill="${sk}"/>`).join("")}`;
    /* the rig: up into the frame (from below + soft), held, a small breathing sway; down at the outrage */
    const S = 1.75, RY = -117;
    gsap.set("#rigP", { autoAlpha: 0, scale: S, y: RY });
    show("#rigP", c.webIn);
    move("#rigP", { y: RY + 420, rotation: 4 }, { y: RY, rotation: 0, duration: 0.24 }, c.webIn, 0.24, "power3.out");
    bake("#rigP", c.webIn + 0.25, c.outrage - 0.2, (t) => ({ x: 6 * Math.sin(t * 2.1), y: RY + 5 * Math.sin(t * 2.7), rotation: 0.6 * Math.sin(t * 1.7) }), 30);
    move("#rigP", { y: RY, rotation: 0 }, { y: RY + 900, rotation: -6 }, c.outrage - 0.2, 0.2, "power2.in");
    hide("#rigP", c.outrage);
    tl.fromTo("#L-web .wb > .wm, #L-web .cd", { opacity: 1 }, { opacity: 1, duration: 0.01, ...IR }, c.webIn);
    /* taps: the finger dot + the press, the next step ≤ 0.05 s after the press */
    const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);
    const tap = (p, t) => { tl.set(touch, { x: p.x, y: p.y }, t - 0.12); tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.09, ease: "power2.out", ...IR }, t - 0.12);
      tl.to(touch, { scale: 0.8, duration: 0.05, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02); tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06); };
    const press = (sel, t) => tl.to(sel, { backgroundColor: "rgba(255,255,255,0.18)", scale: 0.985, duration: 0.05, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    const next = (from, to, t, fill) => { tl.fromTo(from, { opacity: 1 }, { opacity: 0, duration: 0.04, ease: "power1.in", ...IR }, t); tl.fromTo(to, { opacity: 0.3, y: 6 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", ...IR }, t + 0.04); tl.to("#wb-fill", { scaleX: fill, duration: 0.35, ease: "power3.out" }, t); };
    tap({ x: 262, y: ROW1 + 38 }, c.tapLeo); press("#wb-leo", c.tapLeo); next("#wb-p1", "#wb-p2", c.tapLeo + 0.01, 2 / 4);
    tap({ x: 200, y: ROW2 + 37 }, c.tapSvc); press("#wb-sv0", c.tapSvc); next("#wb-p2", "#wb-p3", c.tapSvc + 0.01, 3 / 4);
    const ti = W.times.indexOf(W.pickTime);
    tap({ x: X0 + (ti % 3) * 106 + 49, y: GY + Math.floor(ti / 3) * 56 + 24 }, c.tapTime);
    tl.fromTo(`#wb-t${ti}`, { backgroundColor: "rgba(255,255,255,0.08)", color: "#F2EFE6" }, { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.04, ...IR }, c.tapTime + 0.005);
    tl.fromTo("#wb-p3", { opacity: 1 }, { opacity: 0, duration: 0.05, ...IR }, c.done - 0.05);
    tl.to("#wb-fill", { scaleX: 1, duration: 0.3, ease: "power3.out" }, c.done);
    Screens.reveal(tl, "#wb-p4", c.done, { items: [[".rise", 0.0], [".rise2", 0.06], [".rise3", 0.12]], y: 8, dur: 0.24 });
  }

  /* ================= the end: the glass quick CTA over the still-playing morning (lib/cta.js quick + glass; no logo, no counter) ================= */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  /* ================= the handheld camera (small) ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 3 * e * Math.sin(t * 2.7), y: 3 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.15 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
