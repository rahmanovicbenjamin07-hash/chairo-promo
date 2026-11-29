/* "Koliko je fade?" v2 — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   Same flat illustrated shop as poziv/. Ten client voices pile up over each other (bubbles in the room, DMs stacking on Kenan's
   lock screen, the camera pushes in and shakes, Kenan's face in the mirror gets stressed) → the narrator cuts through, hard
   release → push into Kenan's phone: Raspored, every question bubble flies into its real price and pops → whip to a CLIENT's
   phone (another hand, another case, another room): "Usluge i cijene", service step with the KM price, "Zakazano" → whip back
   to Kenan's lock screen: "Novi termin" → pull back, the shop is calm, Kenan smiles → DM CTA (FRIZER) → brand close last.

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
  ph.content.innerHTML = `<div id="L-ras" style="position:absolute;inset:0">${DZ.raspored}</div>` + lay("L-lock", lockHTML) + lay("L-dms", dmsHTML, 12);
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
  /* the white stripe: soft-edged white band BEHIND the text (z −1 inside an isolated card), the text keeps its colour */
  /* v4 (owner: "too sharp, a rectangle band on a rounded button"): the band lives in a HOST with a corner radius and
     overflow hidden, so it always follows the element's rounding (o.host = the rounded card around a square row; an element with
     no radius of its own gets one). Its top/bottom are feathered with a mask, its ends with the gradient: no hard edge anywhere. */
  let nWave = 0;
  function stripe(sel, t, d, o = {}) {
    const el = typeof sel === "string" ? $(sel) : sel, host = o.host || el, w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    if (!parseFloat(getComputedStyle(host).borderTopLeftRadius)) host.style.borderRadius = `${o.r || 16}px`;
    host.style.isolation = "isolate"; host.style.overflow = "hidden";
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`; host.appendChild(w);
    if (host !== el) { const H = host.getBoundingClientRect(), E = el.getBoundingClientRect(), k = H.height / host.offsetHeight; w.style.top = `${(E.top - H.top) / k - 4}px`; w.style.bottom = "auto"; w.style.height = `${E.height / k + 8}px`; }
    if (o.solid) w.style.background = "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.3) 7%, rgba(255,255,255,.3) 93%, rgba(255,255,255,0))"; // v3: a held full-row band
    const W = host.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW / 2) - BW / 2, hold = o.hold || 0;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d + hold - 0.22);
  }

  /* ================= camera: never stops ================= */
  // Kenan's rig framings (from poziv): medium shot → full phone → pull back
  const MED0 = { x: 40, y: 470, rotation: -2, scale: 1.22 }, MED1 = { x: 36, y: 456, rotation: -2.3, scale: 1.25 },
    FULL = { x: -27, y: -86, rotation: -3.2, scale: 1.571 }, FULL2 = { x: -27, y: -74, rotation: -3.7, scale: 1.55 },
    PULL = { x: 120, y: 1750, rotation: -9, scale: 1.12 }; // v3: on the pull-back he lowers the phone out of frame (pocketed): the payoff is him cutting
  move("#rig", MED0, MED1, 0, c.phoneIn);
  move("#rig", MED1, FULL, c.phoneIn, c.pushD, "power2.inOut");
  move("#rig", FULL, FULL2, c.phoneIn + c.pushD, c.pullBack - c.phoneIn - c.pushD);
  move("#rig", FULL2, PULL, c.pullBack, c.pullD * 0.8, "power2.in");
  // #cam (transform-origin 540 900): the hook pushes in on Kenan + Mirza (keeps ≈ (420, 520) still) and shakes harder and harder
  // with the pile-up; the narrator's line is the hard release (shake gone in 0.3 s); then the push into the phone.
  const hookCam = (t) => {
    const p = clamp(t / c.release, 0, 1), s = 1 + 0.15 * Math.pow(p, 1.5), a = Math.pow(p, 2.2);
    return { scale: s, x: -120 * (1 - s) + 9 * a * wob(t, 1), y: -380 * (1 - s) + 9 * a * wob(t, 2), rotation: 0.7 * a * wob(t, 3) };
  };
  bake("#cam", 0, c.release, hookCam, 30);
  const REL = { scale: 1.11, x: -120 * -0.11, y: -380 * -0.11, rotation: 0 };
  move("#cam", hookCam(c.release), REL, c.release, 0.32, "power3.out");
  move("#cam", REL, { scale: 1.115, x: 13.8, y: 43.7, rotation: 0 }, c.release + 0.32, c.phoneIn - c.release - 0.32);
  move("#cam", { scale: 1.115, x: 13.8, y: 43.7, rotation: 0 }, { scale: 1.12, x: 0, y: 0, rotation: 0 }, c.phoneIn, c.pushD, "power2.inOut");
  // whip to the client's phone and back: the shop pans out left as the client's room comes in from the right (and the reverse)
  const WX = 760;
  move("#cam", { x: 0 }, { x: -WX }, c.whipIn, c.whipD, "power3.in");
  move("#client", { x: 1080 }, { x: 0 }, c.whipIn, c.whipD, "power3.inOut");
  show("#client", c.whipIn, c.whipBack + c.whipD + 0.02);
  move("#client", { x: 0 }, { x: -1080 }, c.whipBack, c.whipD, "power3.inOut");
  move("#cam", { x: WX }, { x: 0 }, c.whipBack + 0.06, c.whipD, "power3.out");
  // v3: "Novi termin" — the camera pushes onto the banner (≈ 80 % of the frame width), then pulls back to the shop
  let NP = { scale: 1.12, x: 0, y: 0 };
  {
    // geometry, no seek: the banner centre (195, 342 in phone points) through the rig (≈ FULL2) and the camera (scale 1.12)
    const q = gsap.parseEase("sine.inOut")((c.notifStripe - c.phoneIn - c.pushD) / (c.pullBack - c.phoneIn - c.pushD));
    const RG = { x: lerp(FULL.x, FULL2.x, q), y: lerp(FULL.y, FULL2.y, q), r: lerp(FULL.rotation, FULL2.rotation, q) * Math.PI / 180, s: lerp(FULL.scale, FULL2.scale, q) };
    const lx = 195 - 195, ly = 342 - 422, P = { x: 540 + RG.x + RG.s * (lx * Math.cos(RG.r) - ly * Math.sin(RG.r)), y: 960 + RG.y + RG.s * (lx * Math.sin(RG.r) + ly * Math.cos(RG.r)) };
    const B = { x: 540 + 1.12 * (P.x - 540), y: 900 + 1.12 * (P.y - 900) }, S = 1.12 * 1.6;
    NP = { scale: S, x: -S * (B.x - 540) / 1.12, y: 880 - 900 - S * (B.y - 900) / 1.12 };
    move("#cam", { scale: 1.12, x: 0, y: 0 }, NP, c.whipBack + 0.46, 0.42, "power2.out");
  }
  // pull back to the shop, then a slow push toward Kenan's smile in the mirror + Mirza (keeps ≈ (360, 520) still)
  const PAY = { scale: 1.04, x: (360 - 540) * (1 - 1.04), y: (520 - 900) * (1 - 1.04) }, PAY2 = { scale: 1.16, x: (360 - 540) * (1 - 1.16), y: (520 - 900) * (1 - 1.16) };
  move("#cam", NP, PAY, c.pullBack, c.pullD, "power2.inOut");
  move("#cam", PAY, PAY2, c.pullBack + c.pullD, c.cta + 0.4 - c.pullBack - c.pullD, "sine.out");
  // the client's rig drifts the whole time it is on screen
  // v3: it punches in on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" (≥ 24 px at 720p, row centred), holds still while
  // it is read, punches out before the tap
  const CF0 = { x: -18, y: -40, rotation: 3.2, scale: 1.5 }, CF0b = { x: -16, y: -44, rotation: 3.0, scale: 1.52 }, CF1 = { x: -14, y: -48, rotation: 3.4, scale: 1.52 }, CF2 = { x: -10, y: -58, rotation: 4.0, scale: 1.56 };
  const uslRow = $("#dz-usl-sub").closest(".r"), pU = ptIn(ph2, "#dz-usl-sub");
  const pR = (() => { const C0 = ph2.content.getBoundingClientRect(), H0 = $("#ph2-host").getBoundingClientRect(), r = uslRow.getBoundingClientRect(); return { x: r.left - H0.left + r.width / 2, y: r.top - H0.top + r.height / 2, cx: C0.left - H0.left }; })();
  const PS = 3.1, PU = { x: -PS * (pR.x - 195), y: 900 - 960 - PS * (pR.y - 422), rotation: 0, scale: PS };
  move("#rig2", CF0, CF0b, c.whipIn, c.punch - c.whipIn);
  move("#rig2", CF0b, PU, c.punch, c.punchD, "power2.inOut");
  move("#rig2", PU, CF1, c.punchOut, 0.45, "power2.inOut");
  move("#rig2", CF1, CF2, c.punchOut + 0.45, c.whipBack + c.whipD - c.punchOut - 0.45);

  // the clippers keep working (mid-cut): through the hook, again after the pull-back
  const buzz = (a, b) => { const n = Math.max(1, Math.floor((b - a) / 0.26)); tl.fromTo("#clip-arm", { x: 0, y: 0 }, { x: -6, y: 10, duration: (b - a) / n, ease: "sine.inOut", yoyo: true, repeat: n - 1, immediateRender: false }, a); };
  buzz(0, c.release); buzz(c.pullBack + 0.3, c.snip - 0.05); buzz(c.snip + 0.45, c.cta + 0.6);
  // v3: on "šišaš" one clean clipper pass up the side of Mirza's head
  tl.fromTo("#clip-arm", { x: 0, y: 0 }, { keyframes: [{ x: 26, y: 34, duration: 0.16, ease: "power2.out" }, { x: -10, y: -26, duration: 0.24, ease: "power2.inOut" }, { x: 0, y: 0, duration: 0.12, ease: "power1.out" }], immediateRender: false }, c.snip - 0.05);
  // Mirza's eyes dart after the voices, then settle
  // v4: they flick up-left to the mirror when Kenan answers, then to the voice that asks again
  const lastDart = [[0.95, 6, -2], [1.7, -5, -3], [2.35, 6, 0], [2.95, -6, -2], [3.45, 5, -3], [3.9, -4, 1], [c.kenan + 0.05, -7, -5], [c.qs[7] + 0.05, 6, -2], [c.qs[9] + 0.05, -5, 0]]
    .reduce((prev, [t, x, y]) => { move(".mz-iris", prev, { x, y }, t, 0.16, "power2.out"); return { x, y }; }, { x: 0, y: 0 });
  move(".mz-iris", lastDart, { x: 0, y: 0 }, c.release + 0.1, 0.4, "power2.inOut");

  /* ================= Kenan's face in the mirror: stress builds, release, calm smile ================= */
  {
    const up = document.querySelector("#kn-head path[stroke='#6E3E32']"), lo = document.querySelector("#kn-head path[fill='#B96F5E']");
    const MU = { n: "M-15 63 Q0 66 15 63", f: "M-15 68 Q0 58 15 68", s: "M-17 60 Q0 71 17 60" };
    const ML = { n: "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z", f: "M-10 68 Q0 73.5 10 68 Q0 70 -10 68 Z", s: "M-12 63.5 Q0 74 12 63.5 Q0 69 -12 63.5 Z" };
    const mouth = (from, to, t, d) => { tl.fromTo(up, { attr: { d: MU[from] } }, { attr: { d: MU[to] }, duration: d, ease: "power2.inOut", immediateRender: false }, t); tl.fromTo(lo, { attr: { d: ML[from] } }, { attr: { d: ML[to] }, duration: d, ease: "power2.inOut", immediateRender: false }, t); };
    mouth("n", "f", 1.5, 0.6);
    move("#kn-brows", { y: 0 }, { y: 8 }, 1.4, 1.2, "power2.inOut");
    gsap.set("#kn-eyes", { svgOrigin: "0 4" }); // local coords (the eyes sit inside the translate+scale group)
    move("#kn-eyes", { scaleY: 1 }, { scaleY: 0.78 }, 2.2, 0.8, "power2.inOut");
    move("#kn-sweat", { opacity: 0, y: -6 }, { opacity: 1, y: 0 }, 3.1, 0.35, "power2.out");
    move("#kn-sweat", { y: 0 }, { y: 12 }, 3.45, c.release - 3.45, "power1.in");
    // he shakes his head a little as it piles up
    gsap.set("#kn-head", { svgOrigin: "262 440" });
    // v4: he holds still while he answers ("Petnaest."), then shakes harder when they ask again
    const still = (t) => { const a = clamp((t - (c.kenan - 0.2)) / 0.2, 0, 1), b = clamp((c.kenanEnd - 0.05 - t) / 0.2, 0, 1); return 1 - Math.min(a, b); };
    bake("#kn-head", 2.6, c.release, (t) => ({ rotation: (3.2 + 1.6 * clamp((t - c.kenanEnd) / 0.6, 0, 1)) * clamp((t - 2.6) / 1.5, 0, 1) * still(t) * Math.sin((t - 2.6) * 11) }), 30);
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
    tl.fromTo("#kn-eyes", { scaleY: 0.78 }, { scaleY: 0.08, duration: 0.12, ease: "power2.in", immediateRender: false }, c.release + 0.05);
    tl.fromTo("#kn-eyes", { scaleY: 0.08 }, { scaleY: 0.85, duration: 0.3, ease: "power2.out", immediateRender: false }, c.release + 0.45);
    // calm at the payoff: smiling, brows back, no sweat
    move("#kn-sweat", { opacity: 1 }, { opacity: 0 }, c.pullBack - 0.4, 0.3, "power1.out");
    mouth("f", "s", c.pullBack + 0.5, 0.5);
    move("#kn-brows", { y: 8 }, { y: -2 }, c.pullBack + 0.5, 0.5, "power2.inOut");
    move("#kn-eyes", { scaleY: 0.85 }, { scaleY: 1 }, c.pullBack + 0.5, 0.4, "power2.inOut");
  }

  /* ================= 1. the question bubbles: one per voice, they pile up and shake ================= */
  const nQ = Math.min(c.qs.length, Z.bubbles.length);
  {
    // [centre x, centre y, rotation, dark?, tail right?, hero?] — Kenan's face (≈ 160–360 × 220–450) and Mirza's eyes stay clear
    const SLOTS = [[560, 850, -2, 0, 0, 1], [835, 245, 3, 1, 1], [195, 640, -4, 1, 0], [855, 560, -2, 0, 1], [215, 1050, 3, 0, 0],
      [865, 1000, -3, 1, 1], [600, 120, 2, 0, 0], [205, 1340, -3, 1, 0], [875, 1330, 3, 0, 1], [210, 1610, -2, 0, 0]];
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
    // unlock: the DM lock screen slides up, Raspored is underneath
    tl.fromTo("#L-dms", { y: 0 }, { y: -844, duration: 0.45, ease: "power3.in", immediateRender: false }, c.unlock);
    tl.to("#L-dms .lockclock", { opacity: 0, duration: 0.2, ease: "power1.in" }, c.unlock);
  }

  /* ================= 3. every bubble flies into its price on Raspored and pops ================= */
  {
    const { SLOTS } = window.__BUB;
    // the price element of a Raspored row, by the client's name (Adnan 15 KM, Mirza 20 KM, Senad 12 KM, Dino 20 KM)
    const ras = $("#L-ras");
    const priceOf = (name) => {
      const leafs = [...ras.querySelectorAll("*")].filter((e) => e.children.length === 0 && /^\d+ KM$/.test(e.textContent.trim()));
      // v3: start from the name and walk up to the smallest block that holds a price (v2 could hit Mirza's row for "Adnan")
      const nameEl = [...ras.querySelectorAll("*")].find((e) => e.children.length === 0 && e.textContent.trim() === name);
      let hit = null;
      for (let p = nameEl && nameEl.parentElement; p && !hit; p = p.parentElement) hit = leafs.find((e) => p.contains(e)) || null;
      if (hit && getComputedStyle(hit).display === "inline") hit.style.display = "inline-block";
      return hit;
    };
    // measure the targets on screen at their landing time (seek once at setup, then back to 0)
    const root = $("#root"), RR = root.getBoundingClientRect(), k = RR.width / 1080;
    const targets = [], landIdx = [];
    for (let i = 0; i < nQ; i++) if (Z.bubbles[i][1]) landIdx.push(i);
    for (let j = 0; j < landIdx.length; j++) {
      const el = priceOf(Z.bubbles[landIdx[j]][1]);
      tl.seek(c.answers[j], false);
      const r = el.getBoundingClientRect();
      targets.push({ el, x: (r.left - RR.left + r.width / 2) / k, y: (r.top - RR.top + r.height / 2) / k });
    }
    tl.seek(0, false);
    const pulsed = new Set();
    // v3: four bubbles land (one per row), the other six dissolve during the push. At the release they all dim so the narrator reads.
    // During the push the landers park at the left edge (small) so they don't sit on the rows/prices; then each flies into its price.
    const PARK = [[175, 520], [175, 700], [175, 880], [175, 1060]];
    for (let i = 0; i < nQ; i++) {
      const el = $(`#bub${i}`), [x, y, r] = SLOTS[i], t0 = c.qs[i], j = landIdx.indexOf(i), lands = j >= 0;
      const shake = (t) => 7 * Math.pow(clamp(t / c.release, 0, 1), 2) * (t < c.release ? 1 : 0);
      const pos = (t) => ({ x: x + shake(t) * wob(t, 10 + i), y: y + 6 * Math.sin((t - t0) * 2.4 + i) + shake(t) * wob(t, 20 + i), rotation: r + 1.2 * Math.sin((t - t0) * 1.7 + i * 2) });
      gsap.set(el, Object.assign({ xPercent: -50, yPercent: -50, opacity: t0 <= 0.01 ? 1 : 0 }, pos(t0)));
      if (t0 <= 0.01) tl.fromTo(el, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, 0);   // frame 0: mid-pop
      else tl.fromTo(el, { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, t0);
      bake(el, t0, c.phoneIn, pos, 30);
      // the release: everything dims and steps back
      // v4: the bubbles around the "Deseti put danas." caption (y ≈ 1010–1140) step right back so the caption stands alone
      const dimTo = y > 760 && y < 1200 ? 0.14 : 0.42;
      tl.to(el, { opacity: dimTo, scale: 0.86, duration: 0.3, ease: "power2.out" }, c.release);
      if (!lands) { tl.to(el, { opacity: 0, scale: 0.7, duration: 0.35, ease: "power1.in" }, c.phoneIn); continue; }
      const tL = c.answers[j], FL = 0.36, tA = tL - FL, pk = PARK[j], ps = clamp(250 / el.offsetWidth, 0.3, 0.8), tg = targets[j];
      tl.fromTo(el, pos(c.phoneIn), { x: pk[0], y: pk[1], rotation: 0, duration: c.pushD * 0.8, ease: "power2.inOut", immediateRender: false }, c.phoneIn);
      tl.fromTo(el, { opacity: dimTo, scale: 0.86 }, { opacity: 1, scale: ps, duration: c.pushD * 0.8, ease: "power2.inOut", immediateRender: false }, c.phoneIn);
      // the flight: into the price, never below 40 %; it dissolves on arrival (never a 1-frame pop)
      tl.fromTo(el, { x: pk[0], y: pk[1] }, { x: tg.x, y: tg.y, duration: FL, ease: "power2.in", immediateRender: false }, tA);
      tl.fromTo(el, { scale: ps }, { scale: Math.max(0.4, ps * 0.7), duration: FL, ease: "power1.in", immediateRender: false }, tA);
      tl.to(el, { opacity: 0, duration: 0.12, ease: "power1.in" }, tL - 0.08);
      // the price answers: a big pulse (one pop per landing, config sfxLists "answers")
      gsap.set(tg.el, { transformOrigin: "100% 50%" });   // v4: grows leftwards, inside its rounded row (×1.95 from the centre was clipped)
      tl.fromTo(tg.el, { scale: 1 }, { keyframes: [{ scale: 1.95, duration: 0.12, ease: "power2.out" }, { scale: 1, duration: 0.4, ease: "power2.inOut" }], immediateRender: false }, tL - 0.02);
      if (!pulsed.has(tg.el)) { pulsed.add(tg.el); const row = tg.el.closest(".r") || tg.el.parentElement; stripe(row, tL - 0.05, 0.55, { w: 170, hold: 0.25 }); }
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
    bake(el, c.kenan + 0.08, c.phoneIn, pos, 30);
    tl.to(el, { opacity: 0.42, scale: 0.86, duration: 0.3, ease: "power2.out" }, c.release);
    tl.to(el, { opacity: 0, scale: 0.7, duration: 0.35, ease: "power1.in" }, c.phoneIn);
  }

  /* ================= 4. the client's phone: what the client sees (home → service step → "Zakazano") ================= */
  const slideIn = (id, t, d) => tl.fromTo(id, { x: 390 }, { x: 0, duration: d || 0.42, ease: "power3.out", immediateRender: false }, t);
  { const card = uslRow.parentElement, W = card.offsetWidth; stripe(uslRow, c.homeStripe, 0.45, { host: card, w: W * 1.15, from: -W * 0.6, to: W / 2, hold: c.punchOut - c.homeStripe - 0.3, ease: "power2.out", solid: true }); } // v4: the whole row, held, clipped to the card's 22 px radius
  tap(touch2, pZakazi, c.tapZakazi, 0.4);
  tl.to("#dz-zakazi-btn", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapZakazi);
  slideIn("#L-svc", c.service);
  {
    const card = [...$("#L-svc").querySelectorAll("div")].find((d) => d.style.top === "341px" && d.style.height === "108px");
    stripe(card, c.svcStripe, 0.75, { w: 170 });                       // Fade + brada · 20 KM
  }
  tap(touch2, pNastavi, c.tapNastavi, 0.4);
  tl.to("#dz-nastavi", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapNastavi);
  slideIn("#L-done", c.done);
  stripe("#dz-dhead", c.doneStripe, 0.65, { w: 150 });                 // "Zakazano · Vidimo se u petak u 17:30"

  /* ================= 5. back on Kenan's phone: his lock screen, "Novi termin" drops in ================= */
  at("#L-lock", { opacity: 1 }, c.whipIn + c.whipD + 0.1);              // swapped while the client's room covers the shop
  tl.fromTo("#nf-card", { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.notif);
  stripe("#nf-card", c.notifStripe, 0.7, { w: 150 });

  /* ================= 6. the dark ground for the CTA ================= */
  tl.fromTo("#dark", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.inOut", immediateRender: false }, c.cta);

  /* ================= 7. brand close, LAST: the chair draws itself, "Chairo", two lines, chairo.app ================= */
  {
    const E = Z.endCard;
    show("#brand", c.logoDraw - 0.05);
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    const strokes = [...document.querySelectorAll("#e-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const t0 = c.logoDraw, span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    // v8: a zero-length dash with round caps shows as a dot, so each stroke stays invisible until its dash is ≥ 60 units long
    // (then a quick 0.07 s fade-in): the first visible frame is already a short stroke, never a loose dot
    const ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo("#e-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
    fadeIn("#e-word", c.endWord, 0.45, 28);
    fadeIn("#e-l0", c.endLines, 0.45, 28);
    fadeIn("#e-l1", c.endLine2, 0.45, 28);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
  }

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
      tl.fromTo("#bigw", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out", immediateRender: false }, c.final - 0.2); // v3: overlaps the panel's exit (no dark dip)
      tl.fromTo("#big", { rotationX: -75, scale: 0.6 }, { rotationX: 0, scale: 1, duration: 0.65, ease: "back.out(1.5)", immediateRender: false }, c.final);
      bake("#big", c.final + 0.65, c.brand + 0.5, (t) => ({ rotationY: 13 * Math.sin((t - c.final - 0.65) * 2.1), rotationX: 5 * Math.sin((t - c.final) * 1.3) }), 30);
      [["#k-nap", c.final + 0.05], ["#k-kom", c.final + 0.18], ["#k-chip", c.chip]].forEach(([q, t]) => tl.fromTo(q, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t));
      tl.fromTo("#k-chip span", { scale: 1 }, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, c.chip + 0.15);
      // v3: no black gap — FRIZER clears just before the chair starts drawing, the salon cards (lower band) stay into the draw
      tl.to(["#big", "#k-nap", "#k-kom", "#k-chip"], { y: 60, duration: 0.28, ease: "power2.in" }, c.logoDraw - 0.3);
      tl.to(["#bigw", "#k-nap", "#k-kom", "#k-chip"], { opacity: 0, duration: 0.24, ease: "power1.in" }, c.logoDraw - 0.3);
      tl.to("#stream", { opacity: 0, duration: 0.45, ease: "power1.out" }, c.logoDraw - 0.1);   // v4: gone as the chair draws (no clutter under it)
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
      const RISE = 3.6, GAPT = 0.17, END = c.brand + 0.55;
      NAMES.forEach((_, i) => {
        const t0 = c.post + 0.05 + i * GAPT;
        if (t0 > c.brand - 0.4) return;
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
      if (id === "v02") { a = Math.max(a, c.capV02 - 0.05); b = Math.min(b, c.phoneIn + 0.2); }
      if (id === "v05") { a = Math.max(a, c.capV05); b = c.cta + 0.25; }
      tl.fromTo(w, { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 0.14, ease: "power2.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
