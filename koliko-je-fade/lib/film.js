/* "Koliko je fade?" v2 — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   Same flat illustrated shop as poziv/. Ten client voices pile up over each other (bubbles in the room, DMs stacking on Kenan's
   lock screen, the camera pushes in and shakes, Kenan's face in the mirror gets stressed) → the narrator cuts through, hard
   release → push into Kenan's phone: Raspored, every question bubble flies into its real price and pops → whip to a CLIENT's
   phone (another hand, another case, another room): "Usluge i cijene", service step with the KM price, "Zakazano" → whip back
   to Kenan's lock screen: "Novi termin" → pull back, the shop is calm, Kenan smiles → DM CTA (FRIZER), the last shot (v14: no brand close, the film ends at 30.0 s).

   Seek-safe rules (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout,
   nothing that depends on the previous frame. Use hash(n) for "random" and tl.* for everything that moves. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const TOTAL = T.total;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a, b) => { tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a); if (b !== undefined) tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, b); };
  const at = (sel, vars, t) => tl.set(sel, vars, t);
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  // smooth "random" shake: a few incommensurate sines (seek-safe)
  // v7: the tape-stop into the release — hook time slows to a halt with the sound (same curve as tools/build.mjs), so the shake
  // and the head shake wind down instead of cutting
  // v10 (owner R9): the DJ rewind (c.rew → c.release) replaces the tape-stop: the shake (camera, bubbles, Kenan's head) dies
  // out smoothly over the rewind instead of slowing down
  const damp = (t) => { if (!(c.rew < c.release) || t <= c.rew) return 1; const u = clamp((t - c.rew) / (c.release - c.rew), 0, 1); return 1 - u * u * (3 - 2 * u); };
  const tw = (t) => t;
  const wob = (t, k) => 0.55 * Math.sin(t * 21.3 + k * 1.7) + 0.3 * Math.sin(t * 34.9 + k * 4.1) + 0.15 * Math.sin(t * 53.1 + k * 2.3);

  /* ================= the shop (flat illustration, direction A) + Kenan in the mirror ================= */
  /* v2: Kenan's face, reflected in the arch mirror behind Mirza (we stand where Kenan stands): he gets stressed with the pile-up,
     calm and smiling at the payoff. Hooks: #kn-head (shake), #kn-brows, #kn-eyes, .kn-mouth-up / .kn-mouth-lo (d morph), #kn-sweat. */
  const KEN0 = { skin: ["#E3BE9E", "#BF9373"] };
  const kenanMirror = `<clipPath id="mirr-clip"><rect x="168" y="108" width="544" height="944" rx="272"/></clipPath>
    <g clip-path="url(#mirr-clip)"><g id="kn-refl">
      <path d="M96 560 C110 470 180 428 262 426 C344 428 414 470 428 560 L440 800 L84 800 Z" fill="#B98A2E"/>
      <path d="M226 428 L262 466 L298 428" fill="none" stroke="#8E6A22" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M392 540 C420 480 446 430 470 384" stroke="#B98A2E" stroke-width="74" fill="none" stroke-linecap="round"/>
      <path d="M404 556 C430 500 452 452 474 410" stroke="#000" stroke-opacity=".12" stroke-width="14" fill="none" stroke-linecap="round"/>
      ${People.face({ id: "kn", cx: 262, cy: 322, s: 1.12, mouth: "neutral", neck: 108, skin: KEN0.skin, hair: "quiff", hairColor: ["#4A3428", "#22160F"], iris: "#3B2A20" })}
      <path id="kn-sweat" d="M338 246 C331 263 326 273 326 281 C326 289 331 294 338 294 C345 294 350 289 350 281 C350 273 345 263 338 246 Z" fill="#DDEFF7" stroke="#6E98AE" stroke-width="2.5" opacity="0"/>
    </g><rect x="168" y="108" width="544" height="944" fill="#C9D6CC" opacity=".16"/></g>`;
  const KEN = { skin: ["#E3BE9E", "#BF9373"] };
  const DINO = { skin: ["#D9A47F", "#AE7652"], hair: "curly", hairColor: ["#2E241C", "#16100B"], iris: "#3B2A20", beard: true };   // v6: the client (same skin + denim as the hand on the client's phone)
  const MIRZA = { skin: ["#EBC7A8", "#C99B7A"], hair: "crop", hairColor: ["#3A2B22", "#1A120D"], iris: "#3E2C20", beard: true };
  {
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    let s = `<rect width="1080" height="1920" fill="#AFC4A3"/>`;
    for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" y="0" width="60" height="1920" fill="#fff" opacity=".045"/>`;
    s += `<rect x="150" y="90" width="580" height="980" rx="290" fill="#7A5236"/><rect x="168" y="108" width="544" height="944" rx="272" fill="#C9D6CC"/>${kenanMirror}
      <path d="M480 330 L620 232 M520 404 L660 306" stroke="#fff" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>
      <rect x="780" y="380" width="300" height="18" rx="4" fill="#7A5236"/><rect x="780" y="398" width="300" height="8" fill="#000" opacity=".15"/>
      ${bottle(810, 380, "#2F6FA8", 110)}${bottle(870, 380, "#C8402F", 84)}${bottle(990, 380, "#E8C46A", 96)}`;
    // the counter on the right (wood), the sveska lies open on it with a pen
    s += `<rect x="820" y="1180" width="300" height="130" fill="#C49A6C"/><rect x="820" y="1180" width="300" height="10" fill="#fff" opacity=".18"/>
      <rect x="820" y="1310" width="300" height="22" fill="#7A5236"/><rect x="820" y="1332" width="300" height="600" fill="#9A6B45"/><rect x="820" y="1332" width="300" height="14" fill="#000" opacity=".15"/>`;
    // the chair + Mirza under the cape, white neck strip, head mid-fade
    s += `<rect x="190" y="980" width="500" height="64" rx="32" fill="#2A2A2A"/><rect x="190" y="980" width="500" height="14" rx="7" fill="#fff" opacity=".12"/>
      <rect x="150" y="1060" width="120" height="40" rx="20" fill="#B9B9B9"/><rect x="610" y="1060" width="120" height="40" rx="20" fill="#B9B9B9"/>`;
    const HX = 440, HY = 470, HS = 1.45;
    s += `<path d="M${HX - 70} ${HY + 165} C${HX - 230} ${HY + 200} ${HX - 330} ${HY + 330} ${HX - 360} ${HY + 1500} L${HX + 360} ${HY + 1500} C${HX + 330} ${HY + 330} ${HX + 230} ${HY + 200} ${HX + 70} ${HY + 165} Z" fill="#141414"/>
      <path d="M${HX - 150} ${HY + 260} C${HX - 190} ${HY + 500} ${HX - 200} ${HY + 700} ${HX - 210} ${HY + 1400} M${HX + 120} ${HY + 280} C${HX + 150} ${HY + 520} ${HX + 170} ${HY + 760} ${HX + 190} ${HY + 1400} M${HX - 20} ${HY + 300} C${HX - 30} ${HY + 600} ${HX - 20} ${HY + 900} ${HX - 10} ${HY + 1400}" stroke="#000" stroke-opacity=".5" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M${HX - 260} ${HY + 260} C${HX - 300} ${HY + 380} ${HX - 320} ${HY + 600} ${HX - 330} ${HY + 1400}" stroke="#fff" stroke-opacity=".08" stroke-width="24" fill="none"/>`;
    s += People.face(Object.assign({ id: "mz", cx: HX, cy: HY, s: HS, mouth: "neutral", neck: 120 }, MIRZA));
    // v6: Dino takes the chair after he walks in (swapped while the shop is off screen; never two of anyone on screen)
    s += People.face(Object.assign({ id: "dn", cx: HX, cy: HY, s: HS, mouth: "neutral", neck: 120 }, DINO));
    s += `<path d="M${HX - 74} ${HY + 150} Q${HX} ${HY + 190} ${HX + 74} ${HY + 150} L${HX + 78} ${HY + 178} Q${HX} ${HY + 222} ${HX - 78} ${HY + 178} Z" fill="#F7F4EC"/>`;
    // Kenan's right arm with the clippers at Mirza's temple (mustard shirt)
    s += `<g id="clip-arm">
        <path d="M1130 700 C1000 660 860 600 760 530" stroke="#B98A2E" stroke-width="100" fill="none" stroke-linecap="round"/>
        <path d="M1130 735 C1000 695 870 640 780 575" stroke="#000" stroke-opacity=".12" stroke-width="18" fill="none" stroke-linecap="round"/>
        <g transform="translate(640 440) rotate(-52)">
          <rect x="-34" y="-104" width="68" height="196" rx="30" fill="#1E1E1E"/><rect x="-24" y="-96" width="14" height="176" rx="7" fill="#fff" opacity=".13"/>
          <rect x="-38" y="-128" width="76" height="30" rx="8" fill="#C9C9C9"/><path d="M-30 -128 V-138 M-18 -128 V-138 M-6 -128 V-138 M6 -128 V-138 M18 -128 V-138 M30 -128 V-138" stroke="#9A9A9A" stroke-width="5"/>
        </g>
        <path d="M770 470 C730 450 690 470 680 500 C670 540 700 580 750 590 C790 598 820 570 820 535 C820 500 800 480 770 470 Z" fill="${KEN.skin[1]}"/>
        <path d="M700 470 C670 470 652 492 662 512" stroke="${KEN.skin[0]}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M688 500 C662 506 652 530 668 548" stroke="${KEN.skin[0]}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M700 532 C680 544 678 566 698 578" stroke="${KEN.skin[0]}" stroke-width="26" fill="none" stroke-linecap="round"/>
        <path d="M748 474 C720 440 690 424 664 426" stroke="${KEN.skin[0]}" stroke-width="30" fill="none" stroke-linecap="round"/></g>`;
    s += `<rect id="shop-warm" width="1080" height="1920" fill="#F2A65A" opacity="0"/>`;   // v6: later in the day, warmer light
    $("#shop-svg").innerHTML = s;
    // v4 (owner: "sweat drops, hair etc. must move with the head"): the sweat drop lives INSIDE #kn-head, so the head shake
    // (rotation around the neck) carries it; hair, brows, eyes, mouth and neck are already in that group (People.face)
    $("#kn-head").appendChild($("#kn-sweat"));
  }

  /* ================= hands (shared by Kenan's left hand and, mirrored, the client's right hand) ================= */
  function handSVG(sfx, skin, sleeve, sleeveDark) {
    const [sl, sd] = skin;
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    const back = `<defs><linearGradient id="hb-sk${sfx}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm${sfx}"><path id="hb-palm-p${sfx}" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="${sleeve}"/>
      <path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${sleeveDark}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <use href="#hb-palm-p${sfx}" fill="url(#hb-sk${sfx})"/>
      <g clip-path="url(#hb-palm${sfx})"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`;
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    const front = `<defs><linearGradient id="hf-sk${sfx}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, h, w], i) => `<rect x="${182 + i * 1.5}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="url(#hf-sk${sfx})"/><path d="M${190 + i} ${y - h / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + h / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + h / 2 - 2} L${178 + w - i * 2} ${y + h / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`;
    return { back, front };
  }

  /* ================= Kenan's phone (left hand): DM lock screen → Raspored → his lock screen with "Novi termin" ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const ph = IPhone.create($("#ph-host"), { id: "ph", time: Z.app.clock, battery: 64 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  const CHAIR = [...document.querySelectorAll("#e-logo path")].map((p) => p.getAttribute("d"));
  const chairSvg = (size, color, sw) => `<svg width="${size}" height="${size * 0.893}" viewBox="232 262 560 500" fill="none" stroke="${color}" stroke-width="${sw || 45}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const lockBg = `<div style="position:absolute;inset:0;background:radial-gradient(70% 40% at 50% 0%,#2a2a2e,transparent 70%),linear-gradient(180deg,#141414,#0b0b0b)"></div>
    <div class="lockclock" style="position:absolute;left:0;right:0;top:120px;text-align:center;font-size:92px;font-weight:700;letter-spacing:-2px;color:rgba(242,239,230,.92);font-feature-settings:'tnum'">${Z.app.clock}</div>`;
  // the customer DMs (generic notification cards: initial avatar, name, "sada", text — no messenger branding)
  const AVC = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#C89B6D", "#F2EFE6"];
  const dmCards = Z.dms.map(([n, txt], i) => `<div class="dmn" id="dmn${i}"><span class="dav" style="background:${AVC[i % AVC.length]}">${n[0]}</span><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><b>${n}</b><span style="font-size:13px;color:rgba(242,239,230,.55)">sada</span></div><div class="dtx">${txt}</div></div></div>`).join("");
  const dmsHTML = `<div class="ph" style="background:#0b0b0b;color:#F2EFE6;font-family:'Inter',system-ui,sans-serif">${lockBg}<div id="dm-stack" style="position:absolute;left:9px;right:9px;top:270px;bottom:0">${dmCards}</div><div class="hi" style="background:#F2EFE6"></div></div>`;
  const lockHTML = `<div class="ph" style="background:#0b0b0b;color:#F2EFE6;font-family:'Inter',system-ui,sans-serif">${lockBg}
    <div id="nf-card" style="position:absolute;left:9px;right:9px;top:300px;height:84px;border-radius:24px;display:flex;align-items:center;gap:12px;padding:0 14px 0 12px;background:rgba(72,72,84,.5);box-shadow:inset 0 .5px 0 rgba(255,255,255,.16)">
      <span style="width:44px;height:44px;border-radius:11px;background:#141414;box-shadow:inset 0 0 0 1px rgba(242,239,230,.2);display:flex;align-items:center;justify-content:center;flex:none">${chairSvg(30, "#F2EFE6", 52)}</span>
      <div style="flex:1;min-width:0"><div style="font-size:16px;font-weight:700">${Z.push.title}</div><div style="font-size:14.5px;margin-top:2px;white-space:nowrap">${Z.push.body}</div></div></div>
    <div class="hi" style="background:#F2EFE6"></div></div>`;
  const lay = (id, html, z) => `<div class="lay" id="${id}" style="position:absolute;inset:0;overflow:hidden;z-index:${z || 10}">${html}</div>`;
  ph.content.innerHTML = lay("L-lock", lockHTML) + lay("L-dms", dmsHTML, 12);   // v6: Raspored moved to the phone on the counter
  ph.status.querySelector(".tm").innerHTML = `<span id="tm-plain">${Z.app.clock}</span>`;
  {
    const h = handSVG("", KEN0.skin, "#B98A2E", "#8E6A22");
    $("#hand-back").innerHTML = h.back; $("#hand-front").innerHTML = h.front;
  }

  /* ================= the client's phone (right hand = Kenan's hand mirrored; terracotta case; the client's room) ================= */
  const CLI = { skin: ["#D9A47F", "#AE7652"] };
  const ph2 = IPhone.create($("#ph2-host"), { id: "ph2", time: Z.app.clock, battery: 81 });
  ph2.root.style.left = "0"; ph2.root.style.top = "0"; ph2.root.style.margin = "0";
  const lay2 = (id, html) => `<div class="lay" id="${id}" style="position:absolute;inset:0;overflow:hidden;z-index:10">${html}</div>`;
  ph2.content.innerHTML = `<div id="L-home" style="position:absolute;inset:0">${DZ.home}</div>` + lay2("L-svc", DZ.service) + lay2("L-done", DZ.done);
  {
    const h = handSVG("c", CLI.skin, "#3E5C86", "#2C4466");
    $("#hand-back2").innerHTML = `<g transform="scale(-1 1)">${h.back}</g>`; $("#hand-front2").innerHTML = `<g transform="scale(-1 1)">${h.front}</g>`;
    // the client's room: a warm sand wall, a window, a lamp, a plant
    $("#client-bg").innerHTML = `<rect width="1080" height="1920" fill="#D9C3A2"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${i * 130}" y="0" width="64" height="1920" fill="#fff" opacity=".05"/>`).join("")}
      <rect x="560" y="140" width="420" height="560" rx="18" fill="#F2EFE6"/><rect x="584" y="164" width="372" height="512" rx="8" fill="#BFD6E2"/>
      <path d="M770 164 V676 M584 420 H956" stroke="#F2EFE6" stroke-width="18"/><path d="M610 600 L700 520 L760 580 L840 490 L930 600 V676 H610 Z" fill="#A9C4A0" opacity=".8"/>
      <path d="M180 0 V260" stroke="#3A3A3A" stroke-width="6"/><path d="M110 330 C110 280 140 256 180 256 C220 256 250 280 250 330 Z" fill="#E8C46A"/>
      <rect x="0" y="1500" width="1080" height="420" fill="#B69472"/><rect x="0" y="1500" width="1080" height="16" fill="#fff" opacity=".18"/>
      <path d="M90 1500 C60 1380 70 1300 120 1240 M120 1500 C140 1380 180 1320 230 1290 M100 1500 C40 1440 10 1400 0 1360" stroke="#5E7F57" stroke-width="34" fill="none" stroke-linecap="round"/>
      <rect x="40" y="1470" width="150" height="120" rx="16" fill="#C8654A"/>`;
  }

  // positions inside a screen (phone points), measured before anything is transformed
  const ptIn = (phn, sel) => { const C0 = phn.content.getBoundingClientRect(), r = $(sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2 }; };
  const pZakazi = ptIn(ph2, "#dz-zakazi-btn"), pNastavi = ptIn(ph2, "#dz-nastavi");
  ["L-svc", "L-done"].forEach((id) => gsap.set(`#${id}`, { x: 390 }));
  gsap.set("#L-lock", { x: 0, opacity: 0 });
  gsap.set("#nf-card", { opacity: 0, y: -120 });
  // v3: the service step shows only the picked card (the picker's faded neighbour rows read as ghosting in a video)
  $("#L-svc").querySelectorAll(".t").forEach((e) => { if (e.id !== "dz-fb" && e.id !== "dz-fb-km") e.parentElement.style.opacity = "0"; });
  // v4 (owner: "Fade + brada not centred in its pill"): the drum's centred name sits on the card's centre line, but with the
  // "45 min" sub-line under it the block reads low. Centre the visible block (cap top of the name → sub-line baseline) and the
  // price on the card's centre line (a list row: two lines left, the value right, both centred).
  {
    const card = [...$("#L-svc").querySelectorAll("div")].find((d) => d.style.top === "341px" && d.style.height === "108px");
    const C = card.getBoundingClientRect(), cy = C.top + C.height / 2, k = C.height / 108;
    const nm = $("#dz-fb"), blk = nm.parentElement, sub = nm.nextElementSibling, N = nm.getBoundingClientRect(), S = sub.getBoundingClientRect();
    const top = N.top + 0.2 * N.height, bot = S.bottom - 0.24 * S.height;   // cap top of the name, baseline of the sub-line
    blk.style.top = `${parseFloat(blk.style.top) - ((top + bot) / 2 - cy) / k}px`;
    const km = $("#dz-fb-km"), kp = km.parentElement, K = km.getBoundingClientRect(), kt = K.top + 0.2 * K.height, kb = K.bottom - 0.2 * K.height;
    kp.style.top = `${parseFloat(kp.style.top) - ((kt + kb) / 2 - cy) / k}px`;
  }
  const touch2 = document.createElement("div"); touch2.className = "touch"; ph2.screen.append(touch2);
  function tap(touch, p, t, lead) {
    tl.fromTo(touch, { x: p.x - 60, y: p.y + 150 }, { x: p.x, y: p.y, duration: lead - 0.1, ease: "power2.inOut", immediateRender: false }, t - lead);
    tl.fromTo(touch, { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, t - lead);
    tl.to(touch, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
    tl.to(touch, { opacity: 0, duration: 0.14, ease: "power1.in" }, t + 0.14);
  }
  /* v8 (owner R7: "no outline rings; the thin white gradient line that sweeps quickly from one side to the other, as in
     earlier versions, but faded, clean, small"): a slim slanted sheen passes left → right over the item once (0.55 s,
     power2.inOut) and is gone. The band is a 5-stop gradient (transparent → 0.22 white → transparent, no visible edge), skewed,
     and clipped to the item's own corner radius by an overflow-hidden wrapper (.hl). Nothing is held. Same call as before:
     stripe(sel, t, d, o): d is unused (kept for the call sites); o.host = the rounded card around a square row (the sheen then
     runs on the row, inset, with the card's radius); o.fitText = clip to the words; o.dur = pass length. */
  let nHl = 0;
  function stripe(sel, t, d, o = {}) {
    const el = typeof sel === "string" ? $(sel) : sel, host = o.host || el, w = document.createElement("span");
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    const hr = parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0, IN = o.inset ?? 0, IY = o.insetY ?? IN;
    w.className = "hl"; w.id = `hl${nHl++}`; host.appendChild(w);
    if (host !== el) {
      const H = host.getBoundingClientRect(), E = el.getBoundingClientRect(), k = H.height / host.offsetHeight;
      Object.assign(w.style, { left: `${IN}px`, right: `${IN}px`, top: `${(E.top - H.top) / k + IY}px`, height: `${E.height / k - 2 * IY}px`, bottom: "auto" });
    } else if (o.fitText) {
      const rg = document.createRange(); rg.selectNodeContents(el);
      const R = rg.getBoundingClientRect(), E = el.getBoundingClientRect(), k = E.height / el.offsetHeight;
      Object.assign(w.style, { left: `${(R.left - E.left) / k + IN}px`, width: `${R.width / k - 2 * IN}px`, top: `${(R.top - E.top) / k + IY}px`, height: `${R.height / k - 2 * IY}px` });
      // no box around plain text: the band's ends fade out top and bottom (no hard clip edge in the air)
      const m = "linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%)"; w.style.webkitMaskImage = m; w.style.maskImage = m;
    } else Object.assign(w.style, { left: `${IN}px`, right: `${IN}px`, top: `${IY}px`, bottom: `${IY}px` });
    w.style.borderRadius = `${Math.max(6, (o.r ?? (hr || 16)) - Math.max(0, Math.min(IN, IY)))}px`;
    const sh = document.createElement("span"); sh.className = "sheen"; w.appendChild(sh); gsap.set(sh, { skewX: -20 });
    // v9 (owner R8: "too thin, too fast"): the band element is 0.85 × the item; its Gaussian core (half-max width ≈ 0.32 of
    // the element) is ≈ 27 % of the item. The visible part (alpha > 0.005) is ±0.375 of the element around its centre, so the
    // centre travels from 0.4·BW (+ the skew) before the left edge to 0.4·BW after the right edge: no dead time at the ends.
    const W = w.offsetWidth, H = w.offsetHeight, BW = o.bw ?? Math.round(W * 0.85);
    sh.style.width = `${BW}px`;
    const sk = H * 0.8 * Math.tan(20 * Math.PI / 180) + 2, D = o.dur ?? 1.0;   // fully outside the clip at both ends (skew included)
    at(w, { opacity: 1 }, t);
    tl.fromTo(sh, { x: -0.9 * BW - sk }, { x: W - 0.1 * BW + sk, duration: D, ease: "power2.inOut", immediateRender: false }, t);
    at(w, { opacity: 0 }, t + D);
  }

  /* ================= camera: never stops ================= */
  // Kenan's rig framings (from poziv): medium shot → full phone → pull back
  const MED0 = { x: 40, y: 470, rotation: -2, scale: 1.22 }, MED1 = { x: 36, y: 456, rotation: -2.3, scale: 1.25 },
    FULL = { x: -27, y: -86, rotation: -3.2, scale: 1.571 }, FULL2 = { x: -27, y: -74, rotation: -3.7, scale: 1.55 },
    PULL = { x: 120, y: 1750, rotation: -9, scale: 1.12 }; // v3: on the pull-back he lowers the phone out of frame (pocketed): the payoff is him cutting
  // v6: the rig stays in the medium shot through the hook; while the night covers the shop it is set to the full phone (lock
  // screen, "Novi termin" comes there), drifts, and after the door shot it is out of frame (he put it down: the payoff is cutting)
  const rigEnd = c.door + c.doorD;
  move("#rig", MED0, MED1, 0, c.nightUp);
  move("#rig", FULL, FULL2, c.whipBack, rigEnd - c.whipBack);
  at("#rig", PULL, c.swapDino);
  // #cam (transform-origin 540 900): the hook pushes in on Kenan + Mirza (keeps ≈ (420, 520) still) and shakes harder and harder
  // with the pile-up; the narrator's line is the hard release (shake gone in 0.3 s); then a slow drift until the lights go out.
  const hookCam = (t) => {
    const p = clamp(t / c.release, 0, 1), s = 1 + 0.15 * Math.pow(p, 1.5), a = Math.pow(p, 2.2);
    const w = tw(t); return { scale: s, x: -120 * (1 - s) + 9 * a * wob(w, 1), y: -380 * (1 - s) + 9 * a * wob(w, 2), rotation: 0.7 * a * wob(w, 3) };
  };
  bake("#cam", 0, c.rew, hookCam, 30);
  const REL = { scale: 1.11, x: -120 * -0.11, y: -380 * -0.11, rotation: 0 };
  move("#cam", hookCam(c.rew), REL, c.rew, c.release - c.rew, "power2.out");   // v10: settles over the rewind
  move("#cam", REL, { scale: 1.13, x: 15.6, y: 49.4, rotation: 0 }, c.release, c.nightUp - c.release);
  // whip back from the client's phone to Kenan's (in the shop): the client's room pans out left as the shop comes in from the right
  const WX = 760;
  move("#client", { x: 1080 }, { x: 0 }, c.whipIn, c.whipD, "power3.inOut");
  show("#client", c.whipIn, c.whipBack + c.whipD + 0.02);
  move("#client", { x: 0 }, { x: -1080 }, c.whipBack, c.whipD, "power3.inOut");
  move("#cam", { scale: 1.12, x: WX, y: 0, rotation: 0 }, { x: 0 }, c.whipBack + 0.06, c.whipD, "power3.out");
  // "Novi termin" — the camera pushes onto the banner (≈ 80 % of the frame width)
  let NP = { scale: 1.12, x: 0, y: 0 };
  {
    // geometry, no seek: the banner centre (195, 342 in phone points) through the rig (FULL → FULL2) and the camera (scale 1.12)
    const q = gsap.parseEase("sine.inOut")((c.notifStripe - c.whipBack) / (rigEnd - c.whipBack));
    const RG = { x: lerp(FULL.x, FULL2.x, q), y: lerp(FULL.y, FULL2.y, q), r: lerp(FULL.rotation, FULL2.rotation, q) * Math.PI / 180, s: lerp(FULL.scale, FULL2.scale, q) };
    const lx = 195 - 195, ly = 342 - 422, P = { x: 540 + RG.x + RG.s * (lx * Math.cos(RG.r) - ly * Math.sin(RG.r)), y: 960 + RG.y + RG.s * (lx * Math.sin(RG.r) + ly * Math.cos(RG.r)) };
    const B = { x: 540 + 1.12 * (P.x - 540), y: 900 + 1.12 * (P.y - 900) }, S = 1.12 * 1.6;
    NP = { scale: S, x: -S * (B.x - 540) / 1.12, y: 880 - 900 - S * (B.y - 900) / 1.12 };
    move("#cam", { scale: 1.12, x: 0, y: 0 }, NP, c.whipBack + 0.46, 0.42, "power2.out");
  }
  // v6: on "dođe" the bell rings and we turn LEFT to the door: the shop pans out right as the door comes in from the left
  move("#cam", NP, { x: NP.x + WX }, c.door, c.doorD, "power2.inOut");
  move("#entry", { x: -1080 }, { x: 0 }, c.door, c.doorD, "power2.inOut");
  show("#entry", c.door, c.deskIn + c.deskD + 0.02);
  // v7 (owner R6): on "Bez pitanja." tilt straight DOWN from the door onto the counter in front of us (the door scene moves up
  // out, the counter top rises from below: the phone with Dino's booking); then back UP to the chair for "Ti samo šišaš."
  const PAYm = { scale: 1.08, x: (360 - 540) * (1 - 1.08), y: (520 - 900) * (1 - 1.08), rotation: 0 },
    PAY2 = { scale: 1.16, x: (360 - 540) * (1 - 1.16), y: (520 - 900) * (1 - 1.16) };
  const TY = 760;
  move("#entry", { y: 0 }, { y: -1920 }, c.deskIn, c.deskD, "power2.inOut");
  move("#desk", { y: 1920 }, { y: 0 }, c.deskIn, c.deskD, "power2.inOut");
  at("#cam", Object.assign({}, PAYm, { y: PAYm.y - TY }), c.deskIn + c.deskD + 0.05);   // the shop, framed for the tilt up (hidden)
  show("#desk", c.deskIn, c.pullBack + c.pullD + 0.02);
  move("#desk", { y: 0 }, { y: 1920 }, c.pullBack, c.pullD, "power2.inOut");
  move("#cam", Object.assign({}, PAYm, { y: PAYm.y - TY }), PAYm, c.pullBack, c.pullD, "power2.inOut");
  move("#cam", PAYm, PAY2, c.pullBack + c.pullD, c.cta + 0.4 - c.pullBack - c.pullD, "sine.out");
  // the client's rig drifts the whole time it is on screen
  // v3: it punches in on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" (≥ 24 px at 720p, row centred), holds still while
  // it is read, punches out before the tap
  const CF0 = { x: -18, y: -40, rotation: 3.2, scale: 1.5 }, CF0b = { x: -16, y: -44, rotation: 3.0, scale: 1.52 }, CF1 = { x: -14, y: -48, rotation: 3.4, scale: 1.52 }, CF2 = { x: -10, y: -58, rotation: 4.0, scale: 1.56 };
  const uslRow = $("#dz-usl-sub").closest(".r"), pU = ptIn(ph2, "#dz-usl-sub");
  const pR = (() => { const C0 = ph2.content.getBoundingClientRect(), H0 = $("#ph2-host").getBoundingClientRect(), r = uslRow.getBoundingClientRect(); return { x: r.left - H0.left + r.width / 2, y: r.top - H0.top + r.height / 2, cx: C0.left - H0.left }; })();
  const PS = 3.1, PU = { x: -PS * (pR.x - 195), y: 900 - 960 - PS * (pR.y - 422), rotation: 0, scale: PS };
  move("#rig2", CF0, CF0b, c.whipIn, c.punch - c.whipIn);
  move("#rig2", CF0b, PU, c.punch, c.punchD, "power2.inOut");
  move("#rig2", PU, CF1, c.punchOut, c.punchOutD, "power2.inOut");
  move("#rig2", CF1, CF2, c.punchOut + c.punchOutD, c.whipBack + c.whipD - c.punchOut - c.punchOutD);

  // the clippers keep working (mid-cut): through the hook, again after the pull-back
  const buzz = (a, b) => { const n = Math.max(1, Math.floor((b - a) / 0.26)); tl.fromTo("#clip-arm", { x: 0, y: 0 }, { x: -6, y: 10, duration: (b - a) / n, ease: "sine.inOut", yoyo: true, repeat: n - 1, immediateRender: false }, a); };
  buzz(0, c.rew); buzz(c.cutOn, c.snip - 0.05); buzz(c.snip + 0.45, c.cta + 0.6);
  // v3: on "šišaš" one clean clipper pass up the side of Mirza's head
  tl.fromTo("#clip-arm", { x: 0, y: 0 }, { keyframes: [{ x: 26, y: 34, duration: 0.16, ease: "power2.out" }, { x: -10, y: -26, duration: 0.24, ease: "power2.inOut" }, { x: 0, y: 0, duration: 0.12, ease: "power1.out" }], immediateRender: false }, c.snip - 0.05);
  // Mirza's eyes dart after the voices, then settle
  // v4: they flick up-left to the mirror when Kenan answers, then to the voice that asks again
  // v7: seven voices (c.qs[1…6]), Kenan last-but-one, q10 asks over his tail
  const lastDart = [[c.qs[1], 6, -2], [c.qs[2], -5, -3], [c.qs[3], 6, 0], [c.qs[4], -6, -2], [c.qs[5], 5, -3], [c.kenan + 0.05, -7, -5], [c.qs[6] + 0.05, 6, -2]]
    .reduce((prev, [t, x, y]) => { move(".mz-iris", prev, { x, y }, t, 0.16, "power2.out"); return { x, y }; }, { x: 0, y: 0 });
  move(".mz-iris", lastDart, { x: 0, y: 0 }, c.rew + 0.1, 0.4, "power2.inOut");

  /* ================= Kenan's face in the mirror: stress builds, release, calm smile ================= */
  {
    const up = document.querySelector("#kn-head path[stroke='#6E3E32']"), lo = document.querySelector("#kn-head path[fill='#B96F5E']");
    const MU = { n: "M-15 63 Q0 66 15 63", f: "M-15 68 Q0 58 15 68", s: "M-17 60 Q0 71 17 60" };
    const ML = { n: "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z", f: "M-10 68 Q0 73.5 10 68 Q0 70 -10 68 Z", s: "M-12 63.5 Q0 74 12 63.5 Q0 69 -12 63.5 Z" };
    const mouth = (from, to, t, d) => { tl.fromTo(up, { attr: { d: MU[from] } }, { attr: { d: MU[to] }, duration: d, ease: "power2.inOut", immediateRender: false }, t); tl.fromTo(lo, { attr: { d: ML[from] } }, { attr: { d: ML[to] }, duration: d, ease: "power2.inOut", immediateRender: false }, t); };
    mouth("n", "f", 1.2, 0.6);   // v7: the hook is 5.0 s (was 6.1): his stress builds a bit sooner
    move("#kn-brows", { y: 0 }, { y: 8 }, 1.1, 1.1, "power2.inOut");
    gsap.set("#kn-eyes", { svgOrigin: "0 4" }); // local coords (the eyes sit inside the translate+scale group)
    move("#kn-eyes", { scaleY: 1 }, { scaleY: 0.78 }, 1.8, 0.8, "power2.inOut");
    move("#kn-sweat", { opacity: 0, y: -6 }, { opacity: 1, y: 0 }, 2.5, 0.35, "power2.out");
    move("#kn-sweat", { y: 0 }, { y: 12 }, 2.85, c.release - 2.85, "power1.in");
    // he shakes his head a little as it piles up
    gsap.set("#kn-head", { svgOrigin: "262 440" });
    // v4: he holds still while he answers ("Petnaest."), then shakes harder when they ask again
    const still = (t) => { const a = clamp((t - (c.kenan - 0.2)) / 0.2, 0, 1), b = clamp((c.kenanEnd - 0.05 - t) / 0.2, 0, 1); return 1 - Math.min(a, b); };
    bake("#kn-head", 2.0, c.release, (t) => ({ rotation: (3.2 + 1.6 * clamp((t - c.kenanEnd) / 0.6, 0, 1)) * clamp((t - 2.0) / 1.2, 0, 1) * still(t) * damp(t) * Math.sin((tw(t) - 2.0) * 11) }), 30);
    // v4: Kenan speaks: the mouth opens on each syllable of "Pet-na-est." (from the voice's letter times), flat and tired
    {
      const kt = T.lines.kenan.times, txt = T.lines.kenan.text.toLowerCase();
      const syl = [0, txt.indexOf("na"), txt.indexOf("est")].map((i) => kt[Math.max(0, i)]);
      const OU = "M-13 61 Q0 63 13 61", OL = "M-11 63.5 Q0 77 11 63.5 Q0 66 -11 63.5 Z";
      syl.forEach((t0, i) => {
        const len = i < syl.length - 1 ? syl[i + 1] - t0 : Math.max(0.16, c.kenanEnd - 0.25 - t0);
        tl.fromTo(up, { attr: { d: MU.f } }, { keyframes: [{ attr: { d: OU }, duration: Math.min(0.08, len * 0.4), ease: "power2.out" }, { attr: { d: MU.f }, duration: Math.min(0.12, len * 0.5), ease: "power2.in" }], immediateRender: false }, t0);
        tl.fromTo(lo, { attr: { d: ML.f } }, { keyframes: [{ attr: { d: OL }, duration: Math.min(0.08, len * 0.4), ease: "power2.out" }, { attr: { d: ML.f }, duration: Math.min(0.12, len * 0.5), ease: "power2.in" }], immediateRender: false }, t0);
      });
      // a tired half-blink on the answer
      tl.fromTo("#kn-eyes", { scaleY: 0.78 }, { keyframes: [{ scaleY: 0.45, duration: 0.18, ease: "power2.inOut" }, { scaleY: 0.78, duration: 0.3, ease: "power2.inOut" }], immediateRender: false }, c.kenan);
    }
    // release: a long blink (sigh), then he stays tired until the push
    tl.fromTo("#kn-eyes", { scaleY: 0.78 }, { scaleY: 0.08, duration: 0.12, ease: "power2.in", immediateRender: false }, c.rew + 0.05);   // v10: with the rewind
    tl.fromTo("#kn-eyes", { scaleY: 0.08 }, { scaleY: 0.85, duration: 0.3, ease: "power2.out", immediateRender: false }, c.rew + 0.45);
    // calm at the payoff: smiling, brows back, no sweat
    // v6: when we turn back from the door (a later day) he is calm: no sweat, brows back, eyes open (set while the shop is off
    // screen); he nods to Dino ("Fade i brada, zakazao sam."), then smiles on the payoff
    move("#kn-sweat", { opacity: 1 }, { opacity: 0 }, c.swapDino, 0.3, "power1.out");
    move("#kn-brows", { y: 8 }, { y: 0 }, c.swapDino, 0.3, "power2.inOut");
    move("#kn-eyes", { scaleY: 0.85 }, { scaleY: 1 }, c.swapDino, 0.3, "power2.inOut");
    mouth("f", "n", c.swapDino, 0.3);
    tl.fromTo("#kn-head", { y: 0 }, { keyframes: [{ y: 7, duration: 0.16, ease: "power2.out" }, { y: 0, duration: 0.2, ease: "power2.inOut" }, { y: 5, duration: 0.15, ease: "power2.out" }, { y: 0, duration: 0.22, ease: "power2.inOut" }], immediateRender: false }, c.nod);
    mouth("n", "s", c.nod + 0.3, 0.4);
  }

  /* ================= 1. the question bubbles: one per voice, they pile up and shake ================= */
  const nQ = Math.min(c.qs.length, Z.bubbles.length);
  {
    // [centre x, centre y, rotation, dark?, tail right?, hero?] — Kenan's face (≈ 160–360 × 220–450) and Mirza's eyes stay clear
    // v7: seven bubbles (q1 q2 q4 q5 q6 q9 q10)
    const SLOTS = [[560, 850, -2, 0, 0, 1], [835, 245, 3, 1, 1], [195, 640, -4, 1, 0], [855, 560, -2, 0, 1], [215, 1050, 3, 0, 0],
      [865, 1000, -3, 1, 1], [875, 1330, 3, 0, 1]];
    let h = "";
    for (let i = 0; i < nQ; i++) { const S = SLOTS[i]; h += `<div class="bub${S[3] ? " dk" : ""}${S[4] ? " r" : ""}${S[5] ? " hero" : ""}" id="bub${i}"><span>${Z.bubbles[i][0]}</span></div>`; }
    $("#bubbles").innerHTML = h;
    window.__BUB = { SLOTS };
  }

  /* ================= 2. the phone during the hook: DMs stack on the lock screen and buzz ================= */
  {
    const n = Math.min(c.dms.length, Z.dms.length), STEP = 86;
    for (let i = 0; i < n; i++) gsap.set(`#dmn${i}`, { y: 0, opacity: 0 });
    for (let k = 0; k < n; k++) {
      const t = c.dms[k];
      if (t <= 0.01) { gsap.set(`#dmn${k}`, { opacity: 1, y: 0 }); continue; }
      tl.fromTo(`#dmn${k}`, { opacity: 0, y: -50, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: false }, t);
      for (let j = 0; j < k; j++) tl.fromTo(`#dmn${j}`, { y: STEP * (k - 1 - j) }, { y: STEP * (k - j), duration: 0.3, ease: "power3.out", immediateRender: false }, t);
      // the phone buzzes in his hand
      tl.fromTo("#rigw", { x: 0, rotation: 0 }, { keyframes: [{ x: 4, rotation: 0.6, duration: 0.04 }, { x: -4, rotation: -0.6, duration: 0.05 }, { x: 3, rotation: 0.4, duration: 0.05 }, { x: 0, rotation: 0, duration: 0.05 }], immediateRender: false }, t);
    }
  }

  /* ================= 3. the bubbles float and shake with the pile-up, dim at the release, fade as the lights go out ================= */
  {
    const { SLOTS } = window.__BUB;
    for (let i = 0; i < nQ; i++) {
      const el = $(`#bub${i}`), [x, y, r] = SLOTS[i], t0 = c.qs[i];
      const shake = (t) => 7 * Math.pow(clamp(t / c.rew, 0, 1), 2) * damp(t);
      const pos = (t) => ({ x: x + shake(t) * wob(tw(t), 10 + i), y: y + 6 * Math.sin((t - t0) * 2.4 + i) + shake(t) * wob(tw(t), 20 + i), rotation: r + 1.2 * Math.sin((t - t0) * 1.7 + i * 2) });
      gsap.set(el, Object.assign({ xPercent: -50, yPercent: -50, opacity: t0 <= 0.01 ? 1 : 0 }, pos(t0)));
      if (t0 <= 0.01) tl.fromTo(el, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, 0);   // frame 0: mid-pop
      else tl.fromTo(el, { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, t0);
      bake(el, t0, c.nightUp, pos, 30);
      // the release: everything dims and steps back (the ones around the "Deseti put danas." caption step right back)
      const dimTo = y > 760 && y < 1200 ? 0.14 : 0.42;
      tl.to(el, { opacity: dimTo, scale: 0.86, duration: 0.3, ease: "power2.out" }, c.rew);
      tl.to(el, { opacity: 0, scale: 0.8, duration: 0.3, ease: "power1.in" }, c.nightIn);
    }
  }

  /* ================= 3b. v4: Kenan's own answer, "Petnaest.", a bubble over his reflection (his shirt colour) ================= */
  {
    const el = document.createElement("div"); el.className = "bub kn"; el.id = "bub-kn"; el.innerHTML = `<span>${Z.kenanSays}</span>`; $("#bubbles").appendChild(el);
    const root = $("#root"), RR = root.getBoundingClientRect(), k = RR.width / 1080;
    tl.seek(c.kenan, false); const H = $("#kn-head").getBoundingClientRect(); tl.seek(0, false);
    // above his head, the tail (left, 44 px in) pointing down at him; clamped inside the frame
    const w = el.offsetWidth, hcx = (H.left - RR.left + H.width / 2) / k, htop = (H.top - RR.top) / k;
    const x = clamp(hcx - 74 + w / 2, w / 2 + 40, 1040 - w / 2), y = Math.max(htop - 40, 110);
    const pos = (t) => ({ x, y: y + 4 * Math.sin((t - c.kenan) * 2.2), rotation: -3 + 0.8 * Math.sin((t - c.kenan) * 1.6) });
    gsap.set(el, Object.assign({ xPercent: -50, yPercent: -50, opacity: 0 }, pos(c.kenan)));
    tl.fromTo(el, { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, c.kenan + 0.08);
    bake(el, c.kenan + 0.08, c.nightUp, pos, 30);
    tl.to(el, { opacity: 0.42, scale: 0.86, duration: 0.3, ease: "power2.out" }, c.rew);
    tl.to(el, { opacity: 0, scale: 0.8, duration: 0.3, ease: "power1.in" }, c.nightIn);
  }

  /* ================= 4. the client's phone: what the client sees (home → service step → "Zakazano") ================= */
  const slideIn = (id, t, d) => tl.fromTo(id, { x: 390 }, { x: 0, duration: d || 0.42, ease: "power3.out", immediateRender: false }, t);
  { const card = uslRow.parentElement; stripe(uslRow, c.hlHome[0], 0, { host: card, dur: c.hlHome[1] }); } // v8: a sheen passes over the "Usluge i cijene" row
  tap(touch2, pZakazi, c.tapZakazi, 0.4);
  tl.to("#dz-zakazi-btn", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapZakazi);
  slideIn("#L-svc", c.service);
  {
    const card = [...$("#L-svc").querySelectorAll("div")].find((d) => d.style.top === "341px" && d.style.height === "108px");
    stripe(card, c.hlSvc[0], 0, { dur: c.hlSvc[1] });                                    // Fade + brada · 20 KM (the sheen runs inside the card's radius)
  }
  tap(touch2, pNastavi, c.tapNastavi, 0.4);
  tl.to("#dz-nastavi", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapNastavi);
  slideIn("#L-done", c.done);
  stripe("#dz-dhead", c.hlDone[0], 0, { dur: c.hlDone[1], fitText: true, inset: -12, insetY: -3, r: 12 });   // "Vidimo se u petak u 17:30." (clipped around the text)

  /* ================= 5. back on Kenan's phone: his lock screen, "Novi termin" drops in ================= */
  at("#L-lock", { opacity: 1 }, c.nightUp + 0.1);                       // v6: swapped while the night covers the shop
  at("#L-dms", { opacity: 0 }, c.nightUp + 0.1);
  tl.fromTo("#nf-card", { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.notif);
  stripe("#nf-card", c.hlNotif[0], 0, { dur: c.hlNotif[1] });

  /* ================= v6 · THE COST: the lights go out, Kenan at home at 22:41, the same questions again ================= */
  {
    // the shop darkens to night blue, then the night fades up (never a double exposure: the dip is solid under the fade)
    show("#dip", c.nightIn, c.whipIn + c.whipD + 0.02);
    tl.fromTo("#dip", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.in", immediateRender: false }, c.nightIn);
    show("#night", c.nightUp, c.whipIn + c.whipD + 0.02);
    tl.fromTo("#night-in", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out", immediateRender: false }, c.nightUp);
    // whip out to the client's phone (the night pans out left as the client's room comes in from the right)
    move("#night", { x: 0 }, { x: -760 }, c.whipIn, c.whipD, "power3.in");
    // top: Kenan on the sofa, dim warm lamp, the phone's light on his face (people.js, the same man as in the mirror)
    let h = `<rect width="1080" height="860" fill="#2C3546"/>`;
    for (let x = 0; x < 1080; x += 120) h += `<rect x="${x}" y="0" width="60" height="860" fill="#fff" opacity=".03"/>`;
    h += `<rect x="70" y="80" width="300" height="400" rx="10" fill="#3B2C22"/><rect x="88" y="98" width="264" height="364" rx="4" fill="#18243C"/>
      <path d="M220 98 V462 M88 280 H352" stroke="#3B2C22" stroke-width="12"/><circle cx="300" cy="160" r="28" fill="#E9E3CF" opacity=".9"/>
      ${[[130, 140], [180, 210], [120, 330], [270, 360], [320, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#E9E3CF" opacity=".7"/>`).join("")}
      <defs><radialGradient id="lampG"><stop offset="0" stop-color="#E8B860" stop-opacity=".28"/><stop offset="1" stop-color="#E8B860" stop-opacity="0"/></radialGradient>
        <radialGradient id="phG"><stop offset="0" stop-color="#CFE3F0" stop-opacity=".2"/><stop offset="1" stop-color="#CFE3F0" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="930" cy="280" rx="330" ry="300" fill="url(#lampG)"/>
      <path d="M930 220 V860" stroke="#20242C" stroke-width="10"/><path d="M860 140 L1000 140 L1030 236 L830 236 Z" fill="#E8C46A"/><path d="M846 200 L1016 200" stroke="#fff" stroke-opacity=".2" stroke-width="6"/>
      <path d="M110 860 L110 560 C110 500 150 470 210 470 L870 470 C930 470 970 500 970 560 L970 860 Z" fill="#3D5257"/>
      <path d="M110 560 C110 500 150 470 210 470 L870 470 C930 470 970 500 970 560" stroke="#fff" stroke-opacity=".08" stroke-width="10" fill="none"/>
      <path d="M540 480 V860" stroke="#000" stroke-opacity=".15" stroke-width="6"/>`;
    h += `<g id="kh-torso"><g transform="translate(540 400) scale(1.384) translate(-262 -322)">
        <path d="M96 560 C110 470 180 428 262 426 C344 428 414 470 428 560 L440 800 L84 800 Z" fill="#B98A2E"/>
        <path d="M226 428 L262 466 L298 428" fill="none" stroke="#8E6A22" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>
</g>`;
    h += People.face({ id: "kh", cx: 540, cy: 400, s: 1.55, mouth: "neutral", neck: 120, skin: KEN0.skin, hair: "quiff", hairColor: ["#4A3428", "#22160F"], iris: "#3B2A20" });
    h += `<rect width="1080" height="860" fill="#0E1830" opacity=".3" pointer-events="none"/>`;
    $("#night-svg").innerHTML = h;
    // the phone's light on his face lives in the head group, so it moves with the head
    const glow = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    Object.entries({ cx: 540, cy: 520, rx: 190, ry: 150, fill: "url(#phG)" }).forEach(([k, v]) => glow.setAttribute(k, v));
    $("#kh-head").appendChild(glow);
    // bottom: his phone in his left hand over the sofa cushion
    let b = `<rect width="1080" height="1060" fill="#2B383D"/><rect y="1060" width="1080" height="100" fill="#2B383D"/><path d="M0 420 C300 400 760 400 1080 430" stroke="#000" stroke-opacity=".18" stroke-width="10" fill="none"/>
      <path d="M0 760 C340 740 700 750 1080 780" stroke="#fff" stroke-opacity=".05" stroke-width="14" fill="none"/><rect width="1080" height="1160" fill="#0E1830" opacity=".35"/>`;
    $("#night-bg2").innerHTML = b;
    const hn = handSVG("k3", KEN0.skin, "#B98A2E", "#8E6A22");
    $("#hand-back3").innerHTML = hn.back; $("#hand-front3").innerHTML = hn.front;
    const N = Z.night, ph3 = IPhone.create($("#ph3-host"), { id: "ph3", time: N.clock, battery: 23 });
    ph3.root.style.left = "0"; ph3.root.style.top = "0"; ph3.root.style.margin = "0";
    const keyRows = ["QWERTZUIOP", "ASDFGHJKL", "YXCVBNM"];
    const ban = (id, [n, txt], col) => `<div class="nb" id="${id}"><span class="dav" style="background:${col}">${n[0]}</span><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><b>${n}</b><span style="font-size:13px;color:rgba(242,239,230,.55)">sada</span></div><div style="font-size:16px;margin-top:2px">${txt}</div></div></div>`;
    ph3.content.innerHTML = `<div class="ph" style="background:#0f0f11;color:#F2EFE6;font-family:'Inter',system-ui,sans-serif">
      <div style="position:absolute;left:0;right:0;top:0;height:124px;background:#18181B;border-bottom:1px solid rgba(242,239,230,.08)"></div>
      <div style="position:absolute;left:14px;top:66px;display:flex;align-items:center;gap:12px">
        <svg width="14" height="24" viewBox="0 0 14 24" fill="none" stroke="#F2EFE6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3 L3 12 L11 21"/></svg>
        <span class="av" style="width:42px;height:42px;background:#9FC2B8;font-size:18px">${N.thread[0]}</span>
        <div><div style="font-size:18px;font-weight:700">${N.thread}</div><div style="font-size:12.5px;color:rgba(242,239,230,.5)">aktivan</div></div></div>
      <div style="position:absolute;left:0;right:0;top:152px;text-align:center;font-size:12.5px;color:rgba(242,239,230,.45)">Danas ${N.clock}</div>
      <div class="mb in" style="top:182px">${N.first}</div>
      <div class="mb out" id="n-out" style="top:244px">${N.type}</div>
      <!-- v8 (owner R7: "a normal messenger"): one dock at the bottom = composer bar + keyboard, rounded top, flush to the
           bottom like iOS. The input is a rounded pill, the typed text is left-aligned with a caret. -->
      <div id="n-dock" style="position:absolute;left:0;right:0;bottom:0;height:372px;background:#1C1C1F;border-radius:20px 20px 0 0;box-shadow:0 -1px 0 rgba(242,239,230,.07)">
        <div id="n-comp" style="height:72px;display:flex;gap:10px;align-items:center;padding:0 12px 0 14px;box-sizing:border-box">
          <div style="position:relative;flex:1;height:46px;border-radius:23px;background:#2C2C2F;box-shadow:inset 0 0 0 1px rgba(242,239,230,.06);display:flex;align-items:center;justify-content:flex-start;text-align:left;padding:0 16px;font-size:19px;font-weight:500;overflow:hidden">
            <span id="n-ph" style="position:absolute;left:21px;top:0;bottom:0;display:flex;align-items:center;color:rgba(242,239,230,.42)">Poruka…</span>
            <span id="n-tx" style="white-space:pre">${[...N.type].map((ch, i) => `<span id="nk${i}" style="display:none">${ch}</span>`).join("")}</span><span id="n-caret" style="display:inline-block;width:2px;height:23px;margin-left:1px;border-radius:1px;background:#E8C46A;opacity:0"></span></div>
          <span id="n-go" style="width:42px;height:42px;border-radius:50%;background:#E8C46A;display:flex;align-items:center;justify-content:center;flex:none">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></span></div>
        <div class="kb" id="n-kb" style="position:relative;bottom:auto;height:300px;background:transparent;padding-top:6px">${keyRows.map((r) => `<div class="kr">${[...r].map((k) => `<span class="kk">${k}</span>`).join("")}</div>`).join("")}
          <div class="kr"><span class="kk" style="width:84px;font-size:15px">123</span><span class="kk" style="width:190px;font-size:15px">razmak</span><span class="kk" style="width:84px;font-size:15px">↵</span></div></div></div>
      ${ban("nb0", N.banners[0], "#E39A6E")}${ban("nb1", N.banners[1], "#B9A8D6")}${ban("nb2", N.reply, "#8FB3E0")}
      <div class="hi" style="background:#F2EFE6"></div></div>`;
    gsap.set("#n-dock", { y: 280 }); gsap.set("#n-kb", { opacity: 0 });   // only the composer bar shows (above the home indicator) until he starts typing
    const R3 = { x: 0, y: 0, rotation: -2, scale: 1.14 };
    move("#rig3", R3, { x: 6, y: -8, rotation: -2.6, scale: 1.15 }, c.nightUp, c.sigh - c.nightUp);
    move("#rig3", { x: 6, y: -8, rotation: -2.6, scale: 1.15 }, { x: 14, y: 40, rotation: 1.5, scale: 1.15 }, c.sigh, c.whipIn + c.whipD - c.sigh, "power2.inOut");   // he lets the phone sink
    // banners: each drops in on its word and pushes the previous one up and out
    const bans = ["#nb0", "#nb1", "#nb2"], bt = [c.nDms[0], c.nDms[1], c.nReply];
    bans.forEach((q, i) => {
      tl.fromTo(q, { opacity: 0, y: -90 }, { opacity: 1, y: 0, duration: 0.32, ease: "power3.out", immediateRender: false }, bt[i]);
      if (i < 2) tl.to(q, { y: -90, opacity: 0, duration: 0.26, ease: "power2.in" }, bt[i + 1] - 0.04);   // v7: the next one pushes it out
      tl.fromTo("#rigw3", { x: 0, rotation: 0 }, { keyframes: [{ x: 4, rotation: 0.6, duration: 0.04 }, { x: -4, rotation: -0.6, duration: 0.05 }, { x: 3, rotation: 0.4, duration: 0.05 }, { x: 0, rotation: 0, duration: 0.05 }], immediateRender: false }, bt[i]);
    });
    // he types the same answer again (keyboard up, letter by letter), sends it
    tl.fromTo("#n-dock", { y: 280 }, { y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.nKeys[0] - 0.32);   // keyboard + composer rise as one
    tl.fromTo("#n-kb", { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "power1.out", immediateRender: false }, c.nKeys[0] - 0.32);
    at("#n-caret", { opacity: 1 }, c.nKeys[0] - 0.32);
    at("#n-ph", { opacity: 0 }, c.nKeys[0]);
    c.nKeys.forEach((t, i) => { at(`#nk${i}`, { display: "inline" }, t); });
    tl.fromTo("#n-go", { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.nSend - 0.08);
    c.nKeys.forEach((_, i) => { at(`#nk${i}`, { display: "none" }, c.nSend); }); at("#n-ph", { opacity: 1 }, c.nSend);   // the field empties, the caret goes back to the start
    tl.fromTo("#n-out", { opacity: 0, y: 24, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, c.nSend);
    // his face: tired, eyes on the phone; a blink; on the next one he closes his eyes and sighs (head drops, shoulders sink)
    gsap.set(".kh-iris", { y: 4 }); gsap.set("#kh-brows", { y: 5 });
    gsap.set("#kh-eyes", { svgOrigin: "0 4", scaleY: 0.8 });
    gsap.set("#kh-head", { svgOrigin: "540 586" });
    const up = document.querySelector("#kh-head path[stroke='#6E3E32']"), lo = document.querySelector("#kh-head path[fill='#B96F5E']");
    gsap.set(up, { attr: { d: "M-15 67 Q0 61 15 67" } }); gsap.set(lo, { attr: { d: "M-10 68 Q0 73.5 10 68 Q0 70 -10 68 Z" } });
    tl.fromTo("#kh-eyes", { scaleY: 0.8 }, { keyframes: [{ scaleY: 0.08, duration: 0.09 }, { scaleY: 0.8, duration: 0.14 }], immediateRender: false }, c.nDms[1] + 0.35);
    tl.fromTo("#kh-eyes", { scaleY: 0.8 }, { keyframes: [{ scaleY: 0.06, duration: 0.25, ease: "power2.in" }, { scaleY: 0.06, duration: 0.6 }, { scaleY: 0.55, duration: 0.35, ease: "power2.out" }], immediateRender: false }, c.sigh);
    tl.fromTo("#kh-head", { rotation: 0, y: 0 }, { rotation: -5, y: 18, duration: 0.6, ease: "power2.out", immediateRender: false }, c.sigh);
    tl.fromTo(".kh-iris", { y: 4 }, { y: 6, duration: 0.3, immediateRender: false }, c.sigh);
    tl.fromTo("#kh-brows", { y: 5 }, { y: -3, duration: 0.4, ease: "power2.out", immediateRender: false }, c.sigh);
    tl.fromTo(lo, { attr: { d: "M-10 68 Q0 73.5 10 68 Q0 70 -10 68 Z" } }, { keyframes: [{ attr: { d: "M-8 64 Q0 80 8 64 Q0 63 -8 64 Z" }, duration: 0.3, ease: "power2.out" }, { attr: { d: "M-10 68 Q0 73.5 10 68 Q0 70 -10 68 Z" }, duration: 0.5, ease: "power2.inOut", delay: 0.35 }], immediateRender: false }, c.sigh + 0.1);
    tl.fromTo("#kh-torso", { y: 0 }, { keyframes: [{ y: -6, duration: 0.35, ease: "power1.out" }, { y: 10, duration: 0.7, ease: "power2.inOut" }], immediateRender: false }, c.sigh - 0.15);
  }

  /* ================= v6 · THE PAYOFF: the bell, the door opens, Dino walks in and says it himself ================= */
  {
    let h = `<rect width="1080" height="1920" fill="#AFC4A3"/>`;
    for (let x = 0; x < 1080; x += 120) h += `<rect x="${x}" y="0" width="60" height="1920" fill="#fff" opacity=".045"/>`;
    // the street through the doorway (late afternoon): sky, the building across, the pavement
    h += `<rect x="60" y="230" width="500" height="1300" fill="#F3E4C6"/><rect x="60" y="620" width="500" height="760" fill="#D9C3A2"/>
      ${[[110, 700], [330, 700], [110, 980], [330, 980]].map(([x, y]) => `<rect x="${x}" y="${y}" width="160" height="200" rx="6" fill="#BFD6E2"/><rect x="${x}" y="${y}" width="160" height="200" rx="6" fill="none" stroke="#A88E6E" stroke-width="10"/>`).join("")}
      <rect x="60" y="1300" width="500" height="230" fill="#CBC2B4"/><rect x="60" y="1300" width="500" height="10" fill="#fff" opacity=".3"/>
      <rect x="47" y="217" width="526" height="1400" rx="6" fill="none" stroke="#7A5236" stroke-width="26"/>`;
    // the right wall: a framed print and a coat hook, so it reads as the same shop
    h += `<rect x="690" y="300" width="300" height="380" rx="8" fill="#7A5236"/><rect x="708" y="318" width="264" height="344" fill="#F2EFE6"/>
      ${chairSvg(170, "#141414", 40).replace("<svg", '<svg x="755" y="405"')}
      <rect x="760" y="820" width="160" height="16" rx="8" fill="#7A5236"/><circle cx="800" cy="846" r="10" fill="#5E3E28"/><circle cx="880" cy="846" r="10" fill="#5E3E28"/>
      <path d="M868 850 C840 900 836 1040 850 1180 L930 1180 C940 1040 920 900 892 850 Z" fill="#C8654A"/>`;
    h += `<g id="dw">${People.standing(Object.assign({ id: "dw", x: 0, y: 0, s: 1, mouth: "neutral", coat: ["#4A6C98", "#2C4466"], pants: "#2A2A30", shoes: "#EEEAE0" }, DINO))}</g>`;
    // the door (opens inward toward us on its left hinge) and the bell over it
    h += `<g id="dpanel"><rect x="60" y="230" width="500" height="1300" fill="#7A5236"/><rect x="100" y="280" width="420" height="760" rx="6" fill="#C9DCE0"/>
        <path d="M150 340 L300 300 M150 440 L420 330" stroke="#fff" stroke-opacity=".45" stroke-width="16" stroke-linecap="round"/>
        <rect x="100" y="1080" width="420" height="380" rx="6" fill="#000" opacity=".12"/><rect x="480" y="860" width="22" height="120" rx="11" fill="#D8B45A"/></g>
      <path d="M560 200 C600 200 610 230 600 244" stroke="#3A3A3A" stroke-width="8" fill="none" stroke-linecap="round"/>
      <g id="dbell"><path d="M600 244 V262" stroke="#3A3A3A" stroke-width="6"/><path d="M576 310 C576 276 586 262 600 262 C614 262 624 276 624 310 Z" fill="#D8B45A"/><circle cx="600" cy="314" r="7" fill="#A8842E"/></g>`;
    // the counter in the foreground (we stand behind it: legs never show)
    h += `<rect x="0" y="1500" width="1080" height="420" fill="#9A6B45"/><rect x="0" y="1500" width="1080" height="44" fill="#C49A6C"/><rect x="0" y="1500" width="1080" height="8" fill="#fff" opacity=".2"/>
      <rect x="0" y="1544" width="1080" height="14" fill="#000" opacity=".15"/>
      <rect x="860" y="1380" width="120" height="124" rx="14" fill="#C8654A"/><path d="M880 1384 C860 1300 880 1240 920 1210 M920 1384 C930 1300 960 1260 1000 1240 M900 1384 C880 1320 840 1300 820 1280" stroke="#5E7F57" stroke-width="26" fill="none" stroke-linecap="round"/>`;
    $("#entry-svg").innerHTML = h;
    gsap.set("#dpanel", { svgOrigin: "60 0" }); gsap.set("#dbell", { svgOrigin: "600 250" });
    // the bell swings (damped), the door swings open
    tl.fromTo("#dbell", { rotation: 0 }, { keyframes: [18, -14, 10, -6, 3, 0].map((r) => ({ rotation: r, duration: 0.14, ease: "sine.inOut" })), immediateRender: false }, c.bell);
    tl.fromTo("#dpanel", { scaleX: 1 }, { scaleX: 0.1, duration: 0.7, ease: "power2.inOut", immediateRender: false }, c.bell);
    // Dino: in the doorway behind the door, then he walks in toward us (bob + sway, his legs stay behind the counter) and stops
    const W0 = { x: 310, y: 640, s: 1.7 }, W1 = { x: 640, y: 700, s: 2.05 };
    const wpos = (t) => {
      const q = gsap.parseEase("power1.inOut")(clamp((t - c.walk) / (c.walkEnd - c.walk), 0, 1)), walking = q > 0 && q < 1;
      const step = (t - c.walk) * 3.6, qx = gsap.parseEase("power1.in")(clamp((t - c.dinoExit) / 0.45, 0, 1));
      if (qx > 0) { const st2 = (t - c.dinoExit) * 3.6; return { x: lerp(W1.x, 1420, qx), y: W1.y - 9 * Math.abs(Math.sin(st2 * Math.PI / 2)), scale: W1.s, rotation: 1.2 * Math.sin(st2 * Math.PI / 2) }; }
      return { x: lerp(W0.x, W1.x, q), y: lerp(W0.y, W1.y, q) - (walking ? 9 * Math.abs(Math.sin(step * Math.PI / 2)) : 0) + 2 * Math.sin(t * 1.7), scale: lerp(W0.s, W1.s, q), rotation: walking ? 1.2 * Math.sin(step * Math.PI / 2) : 0.4 * Math.sin(t * 1.3) };
    };
    bake("#dw", c.door, c.deskIn + c.deskD, wpos, 30);
    // he talks: the mouth opens on each vowel of his line
    {
      gsap.set("#dw-head", { svgOrigin: "0 120" });
      const dup = document.querySelector("#dw-head path[stroke='#6E3E32']"), dlo = document.querySelector("#dw-head path[fill='#B96F5E']");
      const kt = T.lines.dino.times, txt = T.lines.dino.text.toLowerCase(), MN = "M-15 63 Q0 66 15 63", LN = "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z";
      const vow = [...txt].map((ch, i) => (/[aeiou]/.test(ch) ? i : -1)).filter((i) => i >= 0).map((i) => kt[i]);
      vow.forEach((t0, i) => {
        const len = Math.max(0.1, Math.min(0.22, (vow[i + 1] ?? t0 + 0.2) - t0));
        tl.fromTo(dup, { attr: { d: MN } }, { keyframes: [{ attr: { d: "M-14 61 Q0 63 14 61" }, duration: len * 0.45, ease: "power2.out" }, { attr: { d: MN }, duration: len * 0.5, ease: "power2.in" }], immediateRender: false }, t0);
        tl.fromTo(dlo, { attr: { d: LN } }, { keyframes: [{ attr: { d: "M-11 63.5 Q0 79 11 63.5 Q0 66 -11 63.5 Z" }, duration: len * 0.45, ease: "power2.out" }, { attr: { d: LN }, duration: len * 0.5, ease: "power2.in" }], immediateRender: false }, t0);
      });
      tl.fromTo("#dw-head", { rotation: 0 }, { keyframes: [{ rotation: -2.5, duration: 0.3 }, { rotation: 1.5, duration: 0.5 }, { rotation: 0, duration: 0.4 }], ease: "sine.inOut", immediateRender: false }, c.dinoSays);
      gsap.set("#dw-eyes", { svgOrigin: "0 4" });
      tl.fromTo("#dw-eyes", { scaleY: 1 }, { keyframes: [{ scaleY: 0.08, duration: 0.08 }, { scaleY: 1, duration: 0.14 }], immediateRender: false }, c.walkEnd - 0.1);
    }
    // his line as a bubble (customer speech), up-left of his head, the tail pointing at him
    const bub = $("#dino-bub"); bub.classList.add("r"); bub.querySelector("span").textContent = Z.dinoSays;
    bub.style.maxWidth = "620px"; bub.style.fontSize = "64px";   // v10: the shorter line gets a bigger bubble
    const bpos = (t) => ({ x: 400, y: 330 + 5 * Math.sin((t - c.dinoSays) * 2.1), rotation: -2 + 0.8 * Math.sin((t - c.dinoSays) * 1.5) });
    gsap.set(bub, Object.assign({ xPercent: -50, yPercent: -50, opacity: 0 }, bpos(c.dinoSays)));
    tl.fromTo(bub, { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, c.dinoSays + 0.05);
    bake(bub, c.dinoSays + 0.05, c.dinoExit + 0.3, bpos, 30);
    tl.to(bub, { opacity: 0, scale: 0.9, duration: 0.25, ease: "power1.in" }, c.dinoExit);
    // the chair: Mirza → Dino while the shop is off screen
    gsap.set("#dn-head", { autoAlpha: 0 });
    at("#mz-head", { autoAlpha: 0 }, c.swapDino); at("#dn-head", { autoAlpha: 1 }, c.swapDino);
    gsap.set(".dn-iris", { x: -3, y: -4 });   // he looks up at Kenan in the mirror
  }

  /* ================= v6 · CALM AFTER: the phone lies quiet on the counter, Raspored fills by itself, the day goes by ================= */
  {
    let h = `<rect width="1080" height="1920" fill="#B98B5E"/>`;
    for (let y = 0; y < 1920; y += 160) h += `<rect x="0" y="${y}" width="1080" height="6" fill="#8E6440" opacity=".5"/><path d="M0 ${y + 60} C300 ${y + 50} 600 ${y + 80} 1080 ${y + 66}" stroke="#A67A50" stroke-width="4" fill="none" opacity=".6"/>`;
    // a comb and a few clippings on the counter
    h += `<g transform="translate(150 300) rotate(-28)"><rect x="-150" y="-26" width="300" height="52" rx="12" fill="#2A2A2A"/>${[...Array(18)].map((_, i) => `<rect x="${-140 + i * 15.5}" y="20" width="8" height="48" rx="3" fill="#2A2A2A"/>`).join("")}</g>
      ${[...Array(26)].map((_, i) => { const x = 60 + hash(i + 40) * 960, y = 1500 + hash(i + 70) * 380, r = hash(i + 90) * 180; return `<path d="M${x} ${y} l${(8 + hash(i) * 10).toFixed(1)} 0" stroke="#2A1D16" stroke-width="3" stroke-linecap="round" transform="rotate(${r.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})" opacity=".75"/>`; }).join("")}`;
    $("#desk-bg").innerHTML = h;
    $("#desk-fg").innerHTML = `<path id="sunpatch" d="M-200 0 L260 0 L-140 1920 L-600 1920 Z" fill="#FFE9B8" opacity=".1"/>`;
    const ph4 = IPhone.create($("#ph4-host"), { id: "ph4", time: "17:31", battery: 48 });
    ph4.root.style.left = "0"; ph4.root.style.top = "0"; ph4.root.style.margin = "0";
    ph4.content.innerHTML = `<div id="L-ras" style="position:absolute;inset:0">${DZ.raspored}</div>`;
    // Dino booked Friday 9.10. (his push): the board's day becomes Friday
    const ras = $("#L-ras"), leaf = (txt) => [...ras.querySelectorAll("*")].find((e) => e.children.length === 0 && e.textContent.trim() === txt);
    const dl = [...ras.querySelectorAll("*")].find((e) => e.children.length === 0 && /^Srijeda/.test(e.textContent.trim()));
    if (dl) dl.textContent = dl.textContent.replace(/Srijeda, 7\./, "Petak, 9.");
    const sad = leaf("SAD"); if (sad) sad.style.visibility = "hidden";   // the "now" pill sits at 12:00; this is the evening
    const pS = leaf("Sri"), pP = leaf("Pet");
    if (pS && pP) { const a = pS.parentElement, b = pP.parentElement; const sa = a.getAttribute("style"); a.setAttribute("style", b.getAttribute("style")); b.setAttribute("style", sa); }
    gsap.set("#rig4", { x: 0, y: -190, rotation: -6, scale: 1.4 });
    move("#rig4", { x: 0, y: -190, rotation: -6, scale: 1.4 }, { x: -6, y: -205, rotation: -5.2, scale: 1.43 }, c.deskIn, c.pullBack + c.pullD - c.deskIn);
    // the afternoon rows land one after another (one soft pop each, no buzz, no banner)
    const rows = [...ras.querySelectorAll(".r")].filter((r) => r.style.alignItems === "stretch");
    const names = ["Mirza", "Senad", "Adnan", "Dino"];
    names.forEach((n, i) => {
      const row = rows.find((r) => [...r.querySelectorAll("*")].some((e) => e.children.length === 0 && e.textContent.trim() === n));
      if (!row) return;
      gsap.set(row, { opacity: 0, y: 14, scale: 0.96, transformOrigin: "50% 50%" });
      tl.fromTo(row, { opacity: 0, y: 14, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: "back.out(1.5)", immediateRender: false }, c.rows[i]);
      if (n === "Dino") { const card = row.children[1]; stripe(card, c.hlDino[0], 0, { dur: c.hlDino[1] }); }   // v8: a sheen passes over Dino's booking
    });
    // the day goes by: the clock moves on with each row, the sun patch slides across the counter, the shop gets warmer
    {
      const TM = ["17:31", "17:58", "18:34", "19:05", "19:40"], tmEl = ph4.status.querySelector(".tm");
      tmEl.style.display = "grid";
      tmEl.innerHTML = TM.map((tm, i) => `<span id="t4-${i}" style="grid-area:1/1;opacity:${i ? 0 : 1}">${tm}</span>`).join("");
      TM.slice(1).forEach((_, i) => { at(`#t4-${i}`, { opacity: 0 }, c.rows[i]); at(`#t4-${i + 1}`, { opacity: 1 }, c.rows[i]); });
    }
    move("#sunpatch", { x: -300 }, { x: 1500 }, c.deskIn, c.pullBack + c.pullD - c.deskIn, "none");
    tl.to("#shop-warm", { attr: { opacity: 0.1 }, duration: 1.2, ease: "power1.inOut" }, c.deskIn + c.deskD);
  }

  /* ================= 6. the dark ground for the CTA ================= */
  tl.fromTo("#dark", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.inOut", immediateRender: false }, c.cta);

  /* v14 (owner R13: "end at 0:30, no Chairo closer"): the brand close (logo draw, "Chairo", two lines, chairo.app) is gone;
     the film ends on the FRIZER CTA at c.filmEnd */

  /* ================= 7. the call to action: a DM to Chairo (generic thread, no messenger branding) ================= */
  {
    const av = (l, col, s) => `<span class="av" style="width:${s}px;height:${s}px;background:${col};font-size:${Math.round(s * 0.42)}px">${l}</span>`;
    show("#cta", c.cta + 0.1);
    gsap.set("#k-free", { transformPerspective: 1200, transformOrigin: "50% 100%" });
    tl.fromTo("#k-free", { opacity: 0, rotationX: -80, scale: 0.7 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, c.free);
    bake("#k-free", c.free + 0.6, c.panel - 0.2, (t) => ({ y: -6 * Math.sin((t - c.free - 0.6) * 1.8) }), 30);
    tl.to("#k-free", { y: -90, opacity: 0, duration: 0.25, ease: "power2.in" }, c.panel - 0.2);   // v3: gone before the thread rises (no double exposure)
    $("#dm-av").innerHTML = chairSvg(64, "#141414", 52); $("#k-mark").innerHTML = chairSvg(150, "#F2EFE6", 45);
    $("#pill-go").innerHTML = `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    $("#pill-tx").innerHTML = "FRIZER".split("").map((ch, i) => `<span id="pk${i}" style="display:none">${ch}</span>`).join("");
    // the thread panel rises in
    tl.fromTo("#dmp", { opacity: 0, y: 120, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out", immediateRender: false }, c.panel);
    tl.fromTo("#pill-car", { opacity: 1 }, { opacity: 0, duration: 0.25, yoyo: true, repeat: 2, ease: "steps(1)", immediateRender: false }, c.panel + 0.3);
    at("#pill-ph", { opacity: 0 }, c.keys[0]);
    c.keys.forEach((t, i) => { at(`#pk${i}`, { display: "inline-block" }, t); tl.fromTo(`#pk${i}`, { y: 8 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    // send: the button presses, the composer empties, FRIZER lands in the thread as the sent message
    tl.fromTo("#pill-go", { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.post - 0.08);
    at("#pill-tx", { opacity: 0 }, c.post);
    at("#pill-ph", { opacity: 1 }, c.post);
    tl.fromTo("#dm-sent", { y: 150, scale: 0.6 }, { y: 0, scale: 1, duration: 0.42, ease: "back.out(1.5)", immediateRender: false }, c.post);
    tl.fromTo("#dm-sent", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, c.post);   // solid at once
    tl.fromTo("#dm-seen", { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, c.post + 0.35);
    // the panel lifts away as the big FRIZER comes up
    tl.to("#dmp", { y: -220, scale: 0.86, duration: 0.42, ease: "power3.in" }, c.final - 0.3);
    tl.to("#dmp", { opacity: 0, duration: 0.3, ease: "none" }, c.final - 0.3);
    {
      const N = 16; let h = "";
      for (let k = N; k >= 0; k--) { const p = k / N, col = k ? `rgb(${Math.round(lerp(220, 92, p))},${Math.round(lerp(168, 58, p))},${Math.round(lerp(78, 24, p))})` : "#F2EFE6"; h += `<div class="L" style="color:${col};transform:translateZ(${-k * 3}px)">FRIZER</div>`; }
      $("#big").innerHTML = h;
      gsap.set("#bigw", { opacity: 0 });
      // v11 (owner R10: "FRIZER glitches flat in the centre on its first frame"): #bigw fades in 0.2 s before the 3D move
      // starts, and #big sat flat (CSS pose) in that window. Its start pose is now applied before it can be seen: at build
      // time, and again as a set when the fade-in starts (seek-safe from any frame)
      gsap.set("#big", { rotationX: -75, scale: 0.6 });
      tl.set("#big", { rotationX: -75, scale: 0.6 }, c.final - 0.2);
      tl.fromTo("#bigw", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out", immediateRender: false }, c.final - 0.2); // v3: overlaps the panel's exit (no dark dip)
      tl.fromTo("#big", { rotationX: -75, scale: 0.6 }, { rotationX: 0, scale: 1, duration: 0.65, ease: "back.out(1.5)", immediateRender: false }, c.final);
      bake("#big", c.final + 0.65, c.filmEnd, (t) => ({ rotationY: 13 * Math.sin((t - c.final - 0.65) * 2.1), rotationX: 5 * Math.sin((t - c.final) * 1.3) }), 30);
      [["#k-nap", c.final + 0.05], ["#k-kom", c.final + 0.18], ["#k-chip", c.chip]].forEach(([q, t]) => tl.fromTo(q, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t));
      tl.fromTo("#k-chip span", { scale: 1 }, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, c.chip + 0.15);
      // v14: no brand close: FRIZER, the copy and the chip stay to the last frame; the chip keeps breathing after its pulse
      // (with #big's sway and the rising pills, the end is never a still frame)
      bake("#k-chip span", c.chip + 1.05, c.filmEnd, (t) => ({ scale: 1 + 0.025 * Math.sin((t - c.chip - 1.05) * 3.4) }), 30);
    }
    // v4 (owner: "floating pills of people who sent us a message, like before"): the komentar/poziv stream — many small pills
    // (avatar + handle + FRIZER) float up through the whole frame at different depths, drifting sideways, BEHIND the big FRIZER:
    // the people who DMed FRIZER. Generic invented handles (never Kenan's own salon).
    {
      const NAMES = ["salon.ena", "Studio Amar", "barber_almir", "salon.lejla", "Kod Sende", "fade.house", "Damir Barber", "salon_hana", "frizer.edo",
        "barbershop.tz", "Beauty Ajla", "Salon Lana", "berberin.sa", "cuts.by.armin", "salon.amina", "frizer_jasmin", "barber.ze", "studio.nera",
        "the.fade.mo", "salon.medina", "frizerka.selma", "adi.barber", "barbershop.bl", "salon_irma"];
      const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
      const WORDS = ["FRIZER", "FRIZER", "FRIZER!", "frizer", "FRIZER"];
      let h = "";
      NAMES.forEach((n, i) => { h += `<div class="cm" id="cm${i}" data-layout-ignore>${av(n[0].toUpperCase(), COLS[i % COLS.length], 58)}<div><div class="n">${n}</div><div class="w">${WORDS[i % WORDS.length]}</div></div></div>`; });
      $("#stream").innerHTML = h;
      const RISE = 3.6, GAPT = 0.17, END = c.filmEnd;   // v14: rise to the film end (was c.brand + 0.55)
      NAMES.forEach((_, i) => {
        const t0 = c.post + 0.05 + i * GAPT;
        if (t0 > c.filmEnd - 0.4) return;
        const el = $(`#cm${i}`), w = el.offsetWidth;
        // lanes spread across the width (seek-safe hash), alternate sides so neighbours never stack
        const lane = (i * 7) % 5, x0 = clamp(30 + lane * 215 + (hash(i + 5) - 0.5) * 90, 20, 1060 - w), z = -320 + hash(i + 11) * 320;
        const dsc = 0.82 + 0.18 * (z + 320) / 320;   // depth as scale (2D only: 3D z sorted the pills in FRONT of the big FRIZER)
        const y0 = 1990 + hash(i + 3) * 60, y1 = -140, sw = 18 + hash(i + 7) * 22, ph0 = hash(i + 9) * 6;
        const t1 = Math.min(t0 + RISE, END), op = 0.72 + 0.28 * (z + 320) / 320, ph = el.offsetHeight;
        // v4: around the big FRIZER, not over it — a pill crossing the copy block ("Pošalji nam" → chip, x 200–900,
        // y 560–1230) steps back to 18 % while it is behind the words, so the copy stays clean; fades in/out at the ends
        const zone = (x, y) => { if (t1 < c.final) return 1; const ox = Math.min(x + w * dsc, 900) - Math.max(x, 200); if (ox < 30) return 1;
          const d = Math.max(560 - (y + ph), y - 1230); return d > 70 ? 1 : d < 0 ? 0.18 : 0.18 + 0.82 * d / 70; };
        bake(el, t0, t1, (t) => {
          const q = (t - t0) / RISE, x = x0 + sw * Math.sin(ph0 + (t - t0) * 1.9), y = lerp(y0, y1, q);
          const env = Math.min(1, (t - t0) / 0.3, t0 + RISE < END ? (t0 + RISE - t) / 0.5 : 1);
          return { force3D: false, x, y, scale: dsc, rotation: 3 * Math.sin(ph0 * 2 + (t - t0) * 1.1), opacity: op * Math.max(0, env) * lerp(1, zone(x, y), clamp((t - c.final + 0.55) / 0.4, 0, 1)) };
        }, 30);
      });
    }
  }

  /* ================= subtitles (v02 + v05 only) ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a0, b, text, id], i) => {
      let a = a0;
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap cap-${id}">${text}</div>`;
      host.appendChild(w);
      if (id === "v02") { a = Math.max(a, c.capV02 - 0.05); b = Math.min(b, c.nightIn + 0.12); }
      if (id === "v02b") { a = Math.max(a, c.nightUp + 0.1); b = Math.min(b, T.lines.v02b.end + 0.3); }
      if (id === "v05") { a = Math.max(a, c.capV05); b = c.cta + 0.25; }
      tl.fromTo(w, { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 0.14, ease: "power2.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
