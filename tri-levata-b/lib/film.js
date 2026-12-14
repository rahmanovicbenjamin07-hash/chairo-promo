/* "Tri levata u 19:55" (kod-njenih style): the DOM layer over the drawn world (lib/levati2d.js), on ONE paused root timeline ("main").
   Every time is a named cue (timing.js / config.js). Here: the frame-0 headline (kod-njenih type: ink board + gold), the light
   (v05 flicker, the fantasy tint, the lights-off on "cura"), the FANTASY HUD (our own design in kod-njenih's fonts/colours), Levat 1's
   phone HELD in his hands (the web booking, from tri-levata), round 2: frizer-me-ostavio's glass quick CTA (#endg / #endq).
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
  const ICON_UNUSED = `<path d="M337 462V362C337 342.109 344.902 323.032 358.967 308.967C373.032 294.902 392.109 287 412 287H612C631.891 287 650.968 294.902 665.033 308.967C679.098 323.032 687 342.109 687 362V462"/><path d="M612 587V537C612 522.166 616.399 507.666 624.64 495.332C632.881 482.999 644.594 473.386 658.299 467.709C672.003 462.032 687.083 460.547 701.632 463.441C716.18 466.335 729.544 473.478 740.033 483.967C750.522 494.456 757.665 507.82 760.559 522.368C763.453 536.917 761.968 551.997 756.291 565.701C750.614 579.406 741.001 591.119 728.668 599.36C716.334 607.601 701.834 612 687 612V687H337V612C322.166 612 307.666 607.601 295.332 599.36C282.999 591.119 273.386 579.406 267.709 565.701C262.032 551.997 260.547 536.917 263.441 522.368C266.335 507.82 273.478 494.456 283.967 483.967C294.456 473.478 307.82 466.335 322.368 463.441C336.917 460.547 351.997 462.032 365.701 467.709C379.406 473.386 391.119 482.999 399.36 495.332C407.601 507.666 412 522.166 412 537V587"/><path d="M387 687V737"/><path d="M637 687V737"/>`;   // = assets/img/chairo-icon.svg (the app icon)

  /* ================= the frame-0 headline: complete on frame 0, gone as the camera swings to the window ================= */
  {
    const H = Z.hookText;
    $("#hook").innerHTML = `<div class="a">${esc(H[0])}</div><div class="b">${esc(H[1])}</div>`;
    gsap.set("#hook", { opacity: 1 });
    tl.fromTo("#hook", { y: 0 }, { y: -8, duration: c.toWin - 0.12, ease: "none", ...IR }, 0);
    tl.fromTo("#hook", { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "power1.in", ...IR }, c.toWin - 0.12);
  }

  /* ================= the world's look: soft + darker behind the held phone; the end card darkens it ================= */
  {
    const win = (a, b, t, e = 0.12) => smooth(a - e, a + 0.02, t) * (1 - smooth(b - 0.02, b + e, t));
    const filterAt = (t) => { const s = win(c.webIn, c.outrage, t);
      return { filter: `brightness(${lerp(1, 0.6, s).toFixed(3)}) blur(${(7 * s).toFixed(2)}px)` }; };
    let last = ""; for (let i = 0; i <= Math.ceil(TOTAL * FPS); i++) { const f = filterAt(i / FPS); if (f.filter !== last) { tl.set("#glwrap", f, i / FPS); last = f.filter; } }
    gsap.set("#glwrap", filterAt(0));
  }

  /* ================= the light: v05 flicker (3 dips), the lights-off on "cura" (the window keeps the street) ================= */
  {
    gsap.set("#dark", { opacity: 0 });
    [[0, 0.55], [0.07, 0], [0.16, 0.7], [0.22, 0.1], [0.34, 0.5], [0.4, 0]].forEach(([d, o]) => tl.set("#dark", { opacity: o }, c.flick + d));
    tl.set("#dark", { opacity: 0.8 }, c.dark); tl.set("#dark", { opacity: 0 }, c.ext);
  }

  /* ================= the FANTASY (round 2): actual boxing; the HUD keeps score ================= */
  {
    gsap.set(["#hud", "#ft1", "#ft2"], { autoAlpha: 0 });
    gsap.set("#tint", { opacity: 0 });
    [[0, 0.6], [0.05, 0.15], [0.1, 0.55]].forEach(([d, o]) => tl.set("#tint", { opacity: o }, c.fight + d));
    tl.set("#tint", { opacity: 0 }, c.snap);
    show("#hud", c.fight + 0.04);
    gsap.set("#hud", { transformOrigin: "540px 300px" });
    tl.fromTo("#hud", { scale: 1.25, y: -60 }, { scale: 1, y: 0, duration: 0.22, ease: "back.out(2.2)", ...IR }, c.fight + 0.04);
    hide("#hud", c.snap);
    /* LEVATI ×3: a chunk off on every hit (the cream bar drops at once, the red "damage" catches up) */
    gsap.set(["#barR i", "#barR b", "#barL i", "#barL b"], { scaleX: 1 });
    const left = [0.88, 0.77, 0.63, 0.53, 0.42, 0.27, 0.08, 0];
    c.hits.forEach((t, k) => { const prev = k ? left[k - 1] : 1, v = left[k];
      tl.fromTo("#barR i", { scaleX: prev }, { scaleX: v, duration: 0.06, ease: "power2.out", ...IR }, t);
      tl.fromTo("#barR b", { scaleX: prev }, { scaleX: v, duration: 0.2, ease: "power2.inOut", ...IR }, t + 0.12);
      tl.fromTo("#barR", { x: 0 }, { x: 8, duration: 0.03, yoyo: true, repeat: 3, ease: "none", ...IR }, t); });
    /* CURA ČEKA: drops on the honk, drains to the knockout */
    gsap.set("#cura .cb i", { scaleX: 0.55 });
    tl.fromTo("#cura .cb i", { scaleX: 0.55 }, { scaleX: 0.42, duration: 1.2, ease: "none", ...IR }, c.fight + 0.2);
    tl.fromTo("#cura .cb i", { scaleX: 0.42 }, { scaleX: 0.2, duration: 0.16, ease: "power2.out", ...IR }, c.honkF);
    tl.fromTo("#cura", { x: 0 }, { x: 10, duration: 0.04, yoyo: true, repeat: 5, ease: "none", ...IR }, c.honkF);
    tl.fromTo("#cura .cb i", { scaleX: 0.2 }, { scaleX: 0.04, duration: Math.max(0.3, c.snap - c.honkF - 0.4), ease: "sine.in", ...IR }, c.honkF + 0.3);
    bake("#timer", c.fight, c.snap, (t) => ({ color: Math.floor((t - c.fight) * 2) % 2 ? "#E7C266" : "#F2EFE6" }), 10);
    /* the hit counter climbs (the bonk counts two) */
    const cnt = [1, 2, 3, 4, 5, 6, 8, 9];
    c.hits.forEach((t, k) => { tl.set("#combo", { textContent: `${cnt[k]} HIT` }, t);
      tl.fromTo("#combo", { opacity: 1, scale: 1.9, rotation: -8 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.16, ease: "back.out(2.5)", ...IR }, t); });
    tl.set("#combo", { opacity: 0 }, c.snap);
    const slam = (sel, a, b) => { show(sel, a); tl.fromTo(sel, { scale: 2.1, rotation: -6 }, { scale: 1, rotation: -3, duration: 0.16, ease: "power3.out", ...IR }, a); tl.fromTo(sel, { scale: 1 }, { scale: 1.06, duration: Math.max(0.2, b - a - 0.16), ease: "sine.out", ...IR }, a + 0.16); hide(sel, b); };
    /* round 3: the English fighting-game call (our own announcer, ElevenLabs): "ROUND" slams on "Round", the "1" punches in on
       "one" and the card holds until "one" has rung out (the first jabs land under it) */
    const A1 = T.lines.ann1, one = A1.times[A1.text.indexOf("one")];   // times = one per character
    slam("#ft1", L0("ann1") - 0.04, Math.max(c.j1 - 0.02, one + 0.5));
    tl.set("#ft1n", { autoAlpha: 0 }, 0); tl.set("#ft1n", { autoAlpha: 1 }, one - 0.03);
    tl.fromTo("#ft1n", { scale: 2.4, rotation: 8 }, { scale: 1, rotation: 0, duration: 0.14, ease: "power3.out", ...IR }, one - 0.03);
    slam("#ft2", L0("ann2") - 0.04, c.snap);
    /* a white hit frame (2 frames) on the switch and the four big hits only */
    gsap.set("#flash", { autoAlpha: 0 });
    for (const t of [c.fight + 0.02, c.cross, c.upper, c.bonk, c.ko]) { tl.set("#flash", { autoAlpha: 0.55 }, t); tl.set("#flash", { autoAlpha: 0.2 }, t + 1 / 30); tl.set("#flash", { autoAlpha: 0 }, t + 2 / 30); }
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
    /* round 4: his hand = the owner-approved phone-in-hand rig (ne-dodje-b / poziv v11 hand(), copied AS IS from frizer-me-ostavio/lib/film.js):
       his RIGHT hand (mirror), Levat 1's skin (P2 SKIN b) + his blue tracksuit sleeve; thumb on the right rim, fingertips round the left rim */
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
    hand("l1", ["#E4AE84", "#C48D63"], ["#24308A", "#1A2466"], true);
    /* the rig: up into the frame (from below + soft), held, a small breathing sway; down at the outrage */
    const S = 1.4, RY = 50;   /* round 4: the whole phone in frame (rim y ≈ 404 → 1616), the bubble above it */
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

  /* ================= the END (round 2): frizer-me-ostavio's glass quick CTA over the still-playing morning (all at once; no logo, no counter) ================= */
  {
    const E = Z.endCta;
    $("#eq0").textContent = "Pošalji ovo"; $("#eq1").textContent = "svom frizeru.";
    $("#eq2").textContent = "Jesi li ti nekad"; $("#eq3").textContent = "bio levat?";
    $("#eq4").textContent = `${E.ask} ↓`; $("#eq5").textContent = E.barber;
    if (`${$("#eq0").textContent} ${$("#eq1").textContent}` !== E.lines[0] || `${$("#eq2").textContent} ${$("#eq3").textContent}` !== E.lines[1]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.3);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
