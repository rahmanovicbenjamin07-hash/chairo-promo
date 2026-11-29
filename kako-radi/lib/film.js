/* "Kako radi" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).

   S1 the shop (frame 0: Kenan mid-cut, the shop phone buzzing on the counter, nobody picks up)
   S2 Mirza's phone in his right hand: the chat with the shop, his question "Viđeno", no reply
   S3 the turn: the chat dissolves, the phone glides out, "Chairo" builds, a thin bar draws under it
   S4 the shop mirror: the printed QR card (a REAL QR, lib/qr.js); his phone rises, the in-app scanner reads it →
      "Je li ovo tvoj salon?" → Pridruži se → Početna ("Dobro došli u salon …"); the camera pushes into the phone
   S5–S8 match cut to the app stage (same phone, same spot): Zakaži termin → Kenan → Fade + brada → Pet 9. → 17:30 →
      Zakazano → lock screen, the reminder the evening before → Termini: Pomjeri / Otkaži
   S9 back in the shop, the same mirror: Mirza sits down in Kenan's chair, Kenan smiles
   end card: dark, the chair draws itself, "Chairo", the shop + "Zakaži za par sekundi", chairo.app

   Seek-safe (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout, no callbacks that depend
   on the previous frame. Anything computed per frame is baked into keyframes (bake()). The phone root moves with GSAP only. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ, QR = window.QR;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const TOTAL = T.total;
  const SHOP = Z.shop, A = Z.app;
  const sub = (s) => s.replaceAll("{shop}", SHOP.name).replaceAll("{address}", SHOP.address);
  const swap = (h) => h.replaceAll("Brko Barber", SHOP.name).replaceAll("Ferhadija 12", SHOP.address);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  // visible from a to b (hard cut in / out, no fade: a cut never leaves a frame of the old scene)
  const show = (sel, a, b) => {
    if (a !== null) tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a);
    if (b !== undefined) tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, b);
  };
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  // camera on a 1080×1920 world with transform-origin 0 0: world point P lands on frame point F at scale s
  const frame = (P, F, s) => ({ x: F.x - P.x * s, y: F.y - P.y * s, scale: s });

  /* ================= people ================= */
  const KENAN = { skin: ["#E3BE9E", "#BF9373"], hair: "crop", hairColor: ["#4A3628", "#21170F"], iris: "#3E2C20", beard: true };
  const MIRZA = { skin: ["#EBC7A8", "#C99B7A"], hair: "quiff", hairColor: ["#3A2B22", "#1A120D"], iris: "#4A3426" };
  const GUEST = { skin: ["#F0CFB4", "#D3A487"], hair: "buzz", hairColor: ["#8A6A4A", "#4A3423"], iris: "#5A4030" };
  const NAVY = ["#33466A", "#22304A"];
  const face = (id, look, cx, cy, s, mouth) => People.face(Object.assign({ id, cx, cy, s, mouth: mouth || "neutral", neck: 135 }, look));
  const torso = (cx, y0, w, fill) => `<path d="M${cx - w * 0.34} ${y0} C${cx - w * 0.62} ${y0 + 8} ${cx - w * 0.9} ${y0 + 30} ${cx - w * 0.97} ${y0 + 95} C${cx - w} ${y0 + 140} ${cx - w * 1.02} ${y0 + 260} ${cx - w * 1.04} 1940 L${cx + w * 1.04} 1940 C${cx + w * 1.02} ${y0 + 260} ${cx + w} ${y0 + 140} ${cx + w * 0.97} ${y0 + 95} C${cx + w * 0.9} ${y0 + 30} ${cx + w * 0.62} ${y0 + 8} ${cx + w * 0.34} ${y0} Z" fill="${fill}"/>`;
  // Kenan's body: ALWAYS the mustard shirt + the brown leather apron (stalni/lib/scenes.js kenanBody, same look in every scene)
  function kenanBody(id, cx, cy, s) {
    const y0 = cy + 112 * s, w = 182 * s;
    return `<defs><linearGradient id="${id}-shirt" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="#D6A94A"/><stop offset="1" stop-color="#A87A25"/></linearGradient>
        <linearGradient id="${id}-apron" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#5A4434"/><stop offset="1" stop-color="#33271E"/></linearGradient></defs>
      ${torso(cx, y0, w, `url(#${id}-shirt)`)}
      <path d="M${cx - 0.6 * w} ${y0 + 105 * s} L${cx + 0.6 * w} ${y0 + 105 * s} L${cx + 0.72 * w} 1940 L${cx - 0.72 * w} 1940 Z" fill="url(#${id}-apron)"/>
      <path d="M${cx - 0.54 * w} ${y0 + 116 * s} L${cx + 0.54 * w} ${y0 + 116 * s} L${cx + 0.65 * w} 1930 L${cx - 0.65 * w} 1930 Z" fill="none" stroke="#8A6E58" stroke-width="${3 * s}" stroke-dasharray="${9 * s} ${7 * s}" opacity=".7"/>
      <path d="M${cx - 0.55 * w} ${y0 + 110 * s} C${cx - 0.5 * w} ${y0 + 60 * s} ${cx - 0.36 * w} ${y0 + 20 * s} ${cx - 0.26 * w} ${y0 + 6 * s} M${cx + 0.55 * w} ${y0 + 110 * s} C${cx + 0.5 * w} ${y0 + 60 * s} ${cx + 0.36 * w} ${y0 + 20 * s} ${cx + 0.26 * w} ${y0 + 6 * s}" stroke="#2A2019" stroke-width="${14 * s}" fill="none" stroke-linecap="round"/>
      <path d="M${cx - 36 * s} ${y0} L${cx} ${y0 + 60 * s} L${cx + 36 * s} ${y0} Z" fill="#8C6420"/>
      ${pocketTools(cx, y0, s)}
      <rect x="${cx - 52 * s}" y="${y0 + 210 * s}" width="${104 * s}" height="${74 * s}" rx="${8 * s}" fill="#2E231B"/><path d="M${cx - 46 * s} ${y0 + 218 * s} H${cx + 46 * s}" stroke="#8A6E58" stroke-width="${2.5 * s}" stroke-dasharray="${6 * s} ${5 * s}" opacity=".7"/>`;
  }
  // round 2: a clear comb + scissors sticking out of the apron pocket (round 1's two rings read as "∞")
  function pocketTools(cx, y0, s) {
    const X = (v) => cx + v * s, Y = (v) => y0 + v * s;
    // comb: a cream spine with teeth, standing up, tilted a little left
    let comb = `<g transform="rotate(-8 ${X(-26)} ${Y(214)})"><rect x="${X(-40)}" y="${Y(150)}" width="${10 * s}" height="${70 * s}" rx="${3 * s}" fill="#EDE4D2"/>`;
    for (let k = 0; k < 9; k++) comb += `<rect x="${X(-30)}" y="${Y(154 + k * 7)}" width="${15 * s}" height="${3.4 * s}" rx="${1.5 * s}" fill="#EDE4D2"/>`;
    comb += `</g>`;
    // scissors: two silver blades crossing at a pivot, points up; the ring handles are inside the pocket
    const sc = `<g transform="rotate(10 ${X(26)} ${Y(214)})"><path d="M${X(14)} ${Y(214)} L${X(30)} ${Y(186)} L${X(34)} ${Y(140)} L${X(26)} ${Y(186)} Z" fill="#D9DADF"/>
      <path d="M${X(38)} ${Y(214)} L${X(24)} ${Y(186)} L${X(20)} ${Y(142)} L${X(29)} ${Y(186)} Z" fill="#B9BBC2"/><circle cx="${X(27)}" cy="${Y(188)}" r="${3.4 * s}" fill="#6E7078"/></g>`;
    return comb + sc;
  }
  const arm = (pts, sleeveTo, skin, w) => {
    // a two-segment arm: shoulder → elbow in the mustard sleeve (rolled to the elbow), elbow → hand in skin
    const [S, E, H] = pts;
    return `<path d="M${S[0]} ${S[1]} L${E[0]} ${E[1]}" stroke="#B98A2E" stroke-width="${w + 22}" stroke-linecap="round"/>
      <path d="M${S[0] + 6} ${S[1] + 10} L${E[0] + 6} ${E[1] - 4}" stroke="#000" stroke-opacity=".1" stroke-width="10" stroke-linecap="round"/>
      <path d="M${E[0]} ${E[1]} L${H[0]} ${H[1]}" stroke="${skin[1]}" stroke-width="${w}" stroke-linecap="round"/>
      <path d="M${E[0] - 4} ${E[1]} L${H[0] - 4} ${H[1]}" stroke="${skin[0]}" stroke-width="${w * 0.45}" stroke-opacity=".55" stroke-linecap="round"/>
      <path d="M${lerp(S[0], E[0], 0.86) - 32} ${lerp(S[1], E[1], 0.86)} L${lerp(S[0], E[0], 0.86) + 32} ${lerp(S[1], E[1], 0.86)}" stroke="#8E6A22" stroke-width="14" stroke-linecap="round"/>`;
  };
  // Kenan's mouth: neutral and a smile in the SAME head group (the smile cross-fades in; nothing detaches from the head)
  const MN = { lo: "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z", up: "M-15 63 Q0 66 15 63" };
  const MS = { lo: "M-12 63.5 Q0 74 12 63.5 Q0 69 -12 63.5 Z", up: "M-17 60 Q0 71 17 60" };
  const withSmile = (f, id) => f.replace(`<path d="${MN.lo}"`, `<g id="${id}-mn"><path d="${MN.lo}"`)
    .replace(new RegExp(`(<path d="${MN.up}"[^>]*/>)`), `$1</g><g id="${id}-ms" opacity="0"><path d="${MS.lo}" fill="#B96F5E" opacity=".75"/><path d="${MS.up}" fill="none" stroke="#6E3E32" stroke-width="3.6" stroke-linecap="round"/></g>`);

  /* ================= the printed QR card (a real QR: lib/qr.js, generated by tools/qr.mjs) ================= */
  function qrPath(x0, y0, m) {
    let d = "";
    QR.rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === "1") d += `M${(x0 + x * m).toFixed(2)} ${(y0 + y * m).toFixed(2)}h${m}v${m}h-${m}z`; });
    return `<path d="${d}" fill="#141414" shape-rendering="crispEdges"/>`;
  }
  const CARD = { x: 262, y: 404, rot: -3 }; // round 2: further into the mirror (the S4 framing shows glass, not the wall)
  function qrCard() {
    const m = 3.3, q = QR.size * m;
    return `<g id="qrcard" transform="translate(${CARD.x} ${CARD.y}) rotate(${CARD.rot})">
      <rect x="-70" y="-94" width="144" height="196" rx="8" fill="#000" opacity=".16"/>
      <rect x="-72" y="-98" width="144" height="196" rx="8" fill="#FBF8F1"/>
      <rect x="-60" y="-108" width="38" height="18" rx="3" fill="#F3E6B0" opacity=".85" transform="rotate(-14 -41 -99)"/>
      <rect x="22" y="-108" width="38" height="18" rx="3" fill="#F3E6B0" opacity=".85" transform="rotate(12 41 -99)"/>
      <text x="0" y="-70" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="14" fill="#141414" letter-spacing="-0.3">${esc(Z.mirrorCard.lines[0])}</text>
      <text x="0" y="-46" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="#141414" letter-spacing="-1">${esc(Z.mirrorCard.lines[1])}</text>
      ${qrPath(-q / 2, -36, m)}
      <text x="0" y="90" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="600" font-size="11" fill="#141414" opacity=".6">chairo.app</text></g>`;
  }

  /* ================= S1 / S4 / S9: the shop (one drawing, flat illustration, fresh palette) ================= */
  const COUNTER = 1120; // the reception counter in the foreground: every body behind it is cut here
  const PH0 = { x: 738, y: 904, w: 100, h: 202 }; // the shop's phone, standing on the counter (palm-sized, in front of Kenan)
  {
    const C = Z.colors;
    let s = `<g id="shopworld"><rect x="-200" y="-200" width="1480" height="2320" fill="${C.terracotta}"/>`;
    // plaster: soft lighter patches, a little warmth from the top left
    for (let i = 0; i < 16; i++) s += `<ellipse cx="${(hash(i) * 1180 - 50).toFixed(0)}" cy="${(hash(i + 40) * 1000).toFixed(0)}" rx="${(50 + hash(i + 7) * 80).toFixed(0)}" ry="${(26 + hash(i + 9) * 36).toFixed(0)}" fill="#fff" opacity="${(0.014 + hash(i + 3) * 0.018).toFixed(3)}"/>`;
    // teal-green tile wainscot (brick bond) under a brass rail
    s += `<rect x="-200" y="1040" width="1480" height="1100" fill="${C.tile}"/>`;
    for (let r = 0; r < 24; r++) {
      const y = 1040 + r * 46;
      s += `<path d="M-200 ${y} H1280" stroke="#E9E1CF" stroke-opacity=".3" stroke-width="3"/>`;
      for (let x = (r % 2) * 46 - 200; x < 1280; x += 92) s += `<path d="M${x} ${y} V${y + 46}" stroke="#E9E1CF" stroke-opacity=".3" stroke-width="3"/>`;
    }
    s += `<rect x="-200" y="1026" width="1480" height="16" fill="${C.brass}"/><rect x="-200" y="1026" width="1480" height="5" fill="#fff" opacity=".3"/>`;
    // right wall: a framed print + a shelf with bottles and a small plant
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="40" height="${h}" rx="9" fill="${col}"/><rect x="${x + 13}" y="${top - h - 22}" width="14" height="24" rx="4" fill="${col}"/><rect x="${x + 10}" y="${top - h - 32}" width="20" height="11" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="28" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    s += `<rect x="790" y="190" width="220" height="250" rx="6" fill="#7A5236"/><rect x="806" y="206" width="188" height="218" fill="#E9E1CF"/>
      <path d="M806 380 C850 330 890 340 930 366 C956 344 978 338 994 348 L994 424 L806 424 Z" fill="${C.tile}" opacity=".85"/><circle cx="950" cy="262" r="20" fill="${C.brass}"/>
      <rect x="760" y="600" width="320" height="18" rx="4" fill="#7A5236"/><rect x="760" y="618" width="320" height="8" fill="#000" opacity=".15"/>
      ${bottle(790, 600, "#2F6FA8", 104)}${bottle(846, 600, "#E8C46A", 82)}${bottle(902, 600, "#F2EFE6", 92)}
      <path d="M990 600 L1000 548 L1040 548 L1050 600 Z" fill="#B65A35"/><path d="M1020 550 C1000 500 980 470 960 462 M1020 550 C1024 496 1040 470 1062 456 M1020 550 C1012 510 1018 486 1024 470" stroke="#3E6B4C" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    // the big brass mirror (arched), the shop's recurring object; the QR card is stuck on its upper left
    s += `<defs><clipPath id="glass"><path d="M108 1122 V460 A292 292 0 0 1 692 460 V1122 Z"/></clipPath></defs>
      <path d="M86 1150 V460 A314 314 0 0 1 714 460 V1150 Z" fill="#000" opacity=".14" transform="translate(6 10)"/>
      <path d="M80 1150 V460 A320 320 0 0 1 720 460 V1150 Z" fill="${C.brass}"/>
      <path d="M92 1140 V460 A308 308 0 0 1 708 460 V1140" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4"/>
      <path d="M108 1122 V460 A292 292 0 0 1 692 460 V1122 Z" fill="#9C7A3C"/>
      <g clip-path="url(#glass)"><rect x="100" y="150" width="600" height="980" fill="#C9D7D3"/>
        <rect x="100" y="760" width="600" height="370" fill="#B9A397" opacity=".42"/><rect x="100" y="1010" width="600" height="120" fill="#5E8C84" opacity=".35"/>
        <path d="M150 760 L290 760 L640 240 L500 240 Z" fill="#fff" opacity=".2"/><path d="M330 760 L380 760 L700 290 L650 290 Z" fill="#fff" opacity=".14"/></g>
      <path d="M108 1122 V460 A292 292 0 0 1 692 460 V1122" fill="none" stroke="#7E5F2B" stroke-width="5"/>
      <rect x="60" y="1132" width="680" height="26" rx="6" fill="#9C7A3C"/><rect x="60" y="1132" width="680" height="6" rx="3" fill="#fff" opacity=".25"/>
      ${qrCard()}`;
    // the barber chair (black leather, chrome)
    // round 2: a real barber chair — padded headrest on a chrome post, tufted leather back with piping, padded arms on chrome
    {
      const tufts = [];
      for (let r = 0; r < 5; r++) for (let k = 0; k < 4 - (r % 2); k++) tufts.push([310 + (r % 2) * 30 + k * 60, 720 + r * 70]);
      s += `<g id="chair"><defs><linearGradient id="ch-lea" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A3A3C"/><stop offset=".45" stop-color="#252527"/><stop offset="1" stop-color="#141415"/></linearGradient>
          <linearGradient id="ch-chr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E9096"/><stop offset=".35" stop-color="#F1F2F4"/><stop offset=".6" stop-color="#B4B6BC"/><stop offset="1" stop-color="#6C6E74"/></linearGradient></defs>
        <rect x="372" y="612" width="16" height="44" fill="url(#ch-chr)"/>
        <rect x="318" y="552" width="124" height="72" rx="30" fill="url(#ch-lea)"/><rect x="330" y="562" width="100" height="52" rx="22" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2.5" stroke-dasharray="5 5"/>
        <path d="M252 708 C252 664 278 646 322 646 L438 646 C482 646 508 664 508 708 L512 1130 L248 1130 Z" fill="url(#ch-chr)"/>
        <path d="M262 710 C262 672 286 656 324 656 L436 656 C474 656 498 672 498 710 L502 1130 L258 1130 Z" fill="url(#ch-lea)"/>
        <path d="M274 712 C274 680 294 668 326 668 L434 668 C466 668 486 680 486 712 L490 1126 L270 1126 Z" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/>
        ${tufts.map(([x, y]) => `<path d="M${x - 30} ${y} L${x} ${y - 35} L${x + 30} ${y} L${x} ${y + 35} Z" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="5" fill="#0E0E0F"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.8" fill="#fff" opacity=".25"/>`).join("")}
        <path d="M286 690 C292 676 304 670 320 670" stroke="#fff" stroke-opacity=".22" stroke-width="5" fill="none" stroke-linecap="round"/>
        <rect x="214" y="1012" width="16" height="118" fill="url(#ch-chr)"/><rect x="530" y="1012" width="16" height="118" fill="url(#ch-chr)"/>
        <rect x="190" y="978" width="132" height="38" rx="19" fill="url(#ch-lea)"/><rect x="438" y="978" width="132" height="38" rx="19" fill="url(#ch-lea)"/>
        <rect x="200" y="983" width="112" height="6" rx="3" fill="#fff" opacity=".14"/><rect x="448" y="983" width="112" height="6" rx="3" fill="#fff" opacity=".14"/>
        <circle cx="200" cy="997" r="15" fill="url(#ch-chr)"/><circle cx="560" cy="997" r="15" fill="url(#ch-chr)"/></g>`;
    }
    // S1: the client under a cape + Kenan mid-cut (clippers at the temple)
    {
      const hx = 380, hy = 596;
      let g = `<path d="M${hx - 60} 690 C${hx - 150} 712 ${hx - 186} 760 ${hx - 196} 830 L${hx - 210} 1130 L${hx + 210} 1130 L${hx + 196} 830 C${hx + 186} 760 ${hx + 150} 712 ${hx + 60} 690 Z" fill="#2B2B2B"/>
        <path d="M${hx - 120} 760 C${hx - 140} 860 ${hx - 150} 980 ${hx - 156} 1120 M${hx + 20} 760 C${hx + 24} 880 ${hx + 22} 1000 ${hx + 24} 1120 M${hx + 130} 770 C${hx + 150} 880 ${hx + 158} 1000 ${hx + 164} 1120" stroke="#000" stroke-opacity=".45" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      g += face("gs", GUEST, hx, hy, 1.0);
      g += `<path d="M${hx - 64} 690 Q${hx} 722 ${hx + 64} 690 L${hx + 68} 712 Q${hx} 748 ${hx - 68} 712 Z" fill="#F7F4EC"/>`;
      const kx = 668, ky = 448, K = KENAN.skin;
      let k = kenanBody("kn1", kx, ky, 1.0);
      k += arm([[852, 632], [872, 880], [884, 1110]], 0, K, 44); // his left arm hangs down behind the counter
      k += face("kn1", KENAN, kx, ky, 1.0);
      // his right arm (viewer's left): elbow down, forearm up to the client's temple, the clippers in his fist
      // round 2: upper arm (sleeve) + a forearm group that pivots at the elbow, so the clippers work in small strokes (baked below)
      // round 2: sleeve rolled to just above the elbow (skin elbow), a wider V so the forearm reads; the forearm group pivots at
      // the elbow (#clip-fa, baked strokes below). The sleeve is drawn first, the forearm over it.
      const SH = [508, 650], EL = [386, 772], HA = [450, 632], RL = [lerp(SH[0], EL[0], 0.74), lerp(SH[1], EL[1], 0.74)];
      const ux = (EL[1] - SH[1]) / Math.hypot(EL[0] - SH[0], EL[1] - SH[1]), uy = -(EL[0] - SH[0]) / Math.hypot(EL[0] - SH[0], EL[1] - SH[1]);
      k += `<g id="clipper"><path d="M${RL[0]} ${RL[1]} L${EL[0]} ${EL[1]}" stroke="${K[1]}" stroke-width="44" stroke-linecap="round"/>
        <path d="M${SH[0]} ${SH[1]} L${RL[0]} ${RL[1]}" stroke="#B98A2E" stroke-width="64" stroke-linecap="round"/>
        <path d="M${SH[0] + 6} ${SH[1] + 10} L${RL[0] + 4} ${RL[1] - 4}" stroke="#000" stroke-opacity=".1" stroke-width="10" stroke-linecap="round"/>
        <path d="M${(RL[0] - ux * 34).toFixed(1)} ${(RL[1] - uy * 34).toFixed(1)} L${(RL[0] + ux * 34).toFixed(1)} ${(RL[1] + uy * 34).toFixed(1)}" stroke="#8E6A22" stroke-width="18" stroke-linecap="round"/>
        <g id="clip-fa"><path d="M${EL[0]} ${EL[1]} L${HA[0]} ${HA[1]}" stroke="${K[1]}" stroke-width="44" stroke-linecap="round"/>
        <path d="M${EL[0] - 5} ${EL[1] - 2} L${HA[0] - 5} ${HA[1]}" stroke="${K[0]}" stroke-width="18" stroke-opacity=".55" stroke-linecap="round"/>
        <g transform="translate(452 604) rotate(-24)"><rect x="-19" y="-74" width="38" height="120" rx="15" fill="#1E1E1E"/><rect x="-12" y="-68" width="8" height="104" rx="4" fill="#fff" opacity=".14"/>
          <rect x="-22" y="-92" width="44" height="20" rx="5" fill="#C9C9C9"/><path d="M-16 -92 V-100 M-8 -92 V-100 M0 -92 V-100 M8 -92 V-100 M16 -92 V-100" stroke="#9A9A9A" stroke-width="4"/></g>
        <path d="M432 630 C424 606 440 590 462 592 C484 594 492 614 488 638 C484 660 464 670 448 664 C436 658 436 644 432 630 Z" fill="${K[1]}"/>
        ${[0, 1, 2, 3].map((i) => `<path d="M${470 - i} ${598 + i * 15} C${486 - i} ${600 + i * 15} ${488 - i} ${612 + i * 15} ${474 - i} ${614 + i * 15}" stroke="${K[0]}" stroke-width="15" fill="none" stroke-linecap="round"/>`).join("")}
        <path d="M440 616 C428 604 430 588 442 584" stroke="${K[0]}" stroke-width="16" fill="none" stroke-linecap="round"/></g></g>`;
      s += `<g id="g-s1"><g id="g-guest">${g}</g><g id="g-ken1">${k}</g></g>`;
    }
    // S9: Mirza sits down in the chair (navy hoodie), Kenan stands beside it and smiles
    {
      const hx = 380, hy = 610, y0 = hy + 112, w = 168, [hl, hd] = NAVY;
      let m = `<defs><linearGradient id="mz-hood" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stop-color="${hl}"/><stop offset="1" stop-color="${hd}"/></linearGradient></defs>
        ${torso(hx, y0, w, "url(#mz-hood)")}
        <path d="M${hx - 92} ${y0 - 6} C${hx - 110} ${y0 + 40} ${hx - 60} ${y0 + 70} ${hx} ${y0 + 72} C${hx + 60} ${y0 + 70} ${hx + 110} ${y0 + 40} ${hx + 92} ${y0 - 6} C${hx + 60} ${y0 + 30} ${hx - 60} ${y0 + 30} ${hx - 92} ${y0 - 6} Z" fill="${hd}"/>
        <path d="M${hx - 16} ${y0 + 66} L${hx - 20} ${y0 + 170} M${hx + 16} ${y0 + 66} L${hx + 20} ${y0 + 170}" stroke="#E9E4D6" stroke-width="6" stroke-linecap="round"/>
        <path d="M${hx - w * 0.9} ${y0 + 80} C${hx - w * 1.06} ${y0 + 160} ${hx - w * 1.1} ${y0 + 230} ${hx - w * 1.04} 1160" stroke="${hd}" stroke-width="64" fill="none" stroke-linecap="round"/>
        <path d="M${hx + w * 0.9} ${y0 + 80} C${hx + w * 1.06} ${y0 + 160} ${hx + w * 1.1} ${y0 + 230} ${hx + w * 1.04} 1160" stroke="${hd}" stroke-width="64" fill="none" stroke-linecap="round"/>`;
      // (round 2: his hands rest in his lap, below the counter — round 1's oval "mitts" are gone)
      m += face("mz9", MIRZA, hx, hy, 1.0, "smile");
      const kx = 728, ky = 452, K = KENAN.skin;
      let k = kenanBody("kn9", kx, ky, 1.0);
      k += arm([[912, 636], [930, 880], [940, 1110]], 0, K, 44);
      k += withSmile(face("kn9", KENAN, kx, ky, 1.0), "kn9");
      // round 2: his right arm rests on Mirza's shoulder from the start: the mustard sleeve (rolled to the elbow, the same as his
      // other arm) down to the elbow, the forearm back up across, an OPEN hand lying on the shoulder, fingers draped over it
      {
        const S = [560, 650], E = [626, 856], W = [508, 748];
        const nx = (W[1] - E[1]), ny = -(W[0] - E[0]), nl = Math.hypot(nx, ny), ux = nx / nl, uy = ny / nl; // forearm normal
        const fa = `M${E[0] + ux * 25} ${E[1] + uy * 25} L${W[0] + ux * 17} ${W[1] + uy * 17} L${W[0] - ux * 17} ${W[1] - uy * 17} L${E[0] - ux * 25} ${E[1] - uy * 25} Z`;
        k += `<g id="kn9-arm"><path d="M${S[0]} ${S[1]} L${E[0]} ${E[1]}" stroke="#B98A2E" stroke-width="66" stroke-linecap="round"/>
          <path d="M${S[0] + 8} ${S[1] + 10} L${E[0] + 6} ${E[1] - 6}" stroke="#000" stroke-opacity=".1" stroke-width="10" stroke-linecap="round"/>
          <path d="${fa}" fill="${K[1]}"/><circle cx="${E[0]}" cy="${E[1]}" r="25" fill="${K[1]}"/>
          <path d="M${E[0] - ux * 8} ${E[1] - uy * 8} L${W[0] - ux * 6} ${W[1] - uy * 6}" stroke="${K[0]}" stroke-width="13" stroke-opacity=".5" stroke-linecap="round"/>
          <path d="M${lerp(S[0], E[0], 0.84) - 30} ${lerp(S[1], E[1], 0.84) + 8} L${lerp(S[0], E[0], 0.84) + 30} ${lerp(S[1], E[1], 0.84) - 8}" stroke="#8E6A22" stroke-width="16" stroke-linecap="round"/>
          <g transform="translate(${W[0]} ${W[1]}) rotate(18)">
            <path d="M14 -18 C-6 -24 -30 -22 -46 -14 C-56 -8 -58 6 -50 14 C-36 22 -8 22 14 16 Z" fill="${K[1]}"/>
            ${[[-12, 7.5, 34], [-4, 8, 40], [5, 7.5, 38], [13, 6.5, 30]].map(([oy, r, L], j) => `<path d="M-40 ${oy - 6} C${-40 - L * 0.55} ${oy - 7} ${-40 - L} ${oy - 1} ${-40 - L * 0.95} ${oy + 10}" stroke="${K[1]}" stroke-width="${2 * r}" fill="none" stroke-linecap="round"/>
              <path d="M${-40 - L * 0.5} ${oy - 7} C${-40 - L * 0.8} ${oy - 6} ${-40 - L * 0.98} ${oy - 1} ${-40 - L * 0.95} ${oy + 6}" stroke="${K[0]}" stroke-width="${r * 0.8}" fill="none" stroke-linecap="round" opacity=".7"/>
              <path d="M${-40 - L * 0.42} ${oy - 7 - r * 0.6} q2 ${r * 1.1} 0 ${r * 1.5}" stroke="#000" stroke-opacity=".14" stroke-width="2" fill="none"/>`).join("")}
            <path d="M6 -16 C-4 -28 -18 -32 -26 -28" stroke="${K[1]}" stroke-width="15" fill="none" stroke-linecap="round"/>
            <path d="M-10 -21 C-14 -16 -14 -10 -10 -6" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/></g></g>`;
      }
      s += `<g id="g-s9"><g id="g-mirza">${m}</g><g id="g-ken9">${k}</g></g>`;
    }
    // the reception counter in the foreground (wood), the shop's phone standing on it
    s += `<rect x="-200" y="${COUNTER}" width="1480" height="40" fill="#C49A6C"/><rect x="-200" y="${COUNTER}" width="1480" height="7" fill="#fff" opacity=".22"/>
      <rect x="-200" y="${COUNTER + 40}" width="1480" height="900" fill="#9A6B45"/><rect x="-200" y="${COUNTER + 40}" width="1480" height="16" fill="#000" opacity=".16"/>
      ${Array.from({ length: 60 }, (_, i) => `<rect x="${-200 + i * 26}" y="${COUNTER + 56}" width="13" height="900" fill="#000" opacity=".09"/><rect x="${-200 + i * 26 + 13}" y="${COUNTER + 56}" width="3" height="900" fill="#fff" opacity=".08"/>`).join("")}`;
    // (round 2: the brass strip low on the counter is gone: it read as a light seam across the hook frame)
    // a cup and a comb on the counter (they don't move)
    s += `<rect x="120" y="${COUNTER - 70}" width="70" height="74" rx="10" fill="#F2EFE6"/><path d="M190 ${COUNTER - 54} C216 ${COUNTER - 54} 216 ${COUNTER - 20} 190 ${COUNTER - 20}" stroke="#F2EFE6" stroke-width="10" fill="none"/>
      <rect x="250" y="${COUNTER - 14}" width="130" height="14" rx="4" fill="#2A2A2A"/>`;
    const P = PH0;
    // round 2: palm-sized next to Kenan (round 1 read as a tablet), a silver rim + a lit call screen so it reads on the apron
    const mx = P.x + P.w / 2;
    s += `<g id="shopphone"><defs><linearGradient id="sp-scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55667F"/><stop offset="1" stop-color="#283145"/></linearGradient></defs>
      <path d="M${P.x + 16} ${P.y + P.h - 4} L${P.x + P.w - 16} ${P.y + P.h - 4} L${P.x + P.w - 6} ${COUNTER + 2} L${P.x + 6} ${COUNTER + 2} Z" fill="#2E2E30"/>
      <g id="sp-body"><rect x="${P.x - 2}" y="${P.y - 2}" width="${P.w + 4}" height="${P.h + 4}" rx="17" fill="#A9ABB1"/><rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" rx="15" fill="#101012"/>
        <rect x="${P.x + 4}" y="${P.y + 4}" width="${P.w - 8}" height="${P.h - 8}" rx="11" fill="url(#sp-scr)"/>
        <rect x="${mx - 13}" y="${P.y + 9}" width="26" height="7" rx="3.5" fill="#000"/>
        <g id="sp-call"><text x="${mx}" y="${P.y + 38}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="13.5" fill="#fff" letter-spacing="-0.2">Dolazni poziv</text>
          <circle cx="${mx}" cy="${P.y + 82}" r="21" fill="#8E8E93"/><circle cx="${mx}" cy="${P.y + 76}" r="7.5" fill="#D6D6DA"/><path d="M${mx - 13} ${P.y + 96} C${mx - 12} ${P.y + 85} ${mx + 12} ${P.y + 85} ${mx + 13} ${P.y + 96} Z" fill="#D6D6DA"/>
          <circle cx="${P.x + 25}" cy="${P.y + P.h - 30}" r="13.5" fill="#FF3B30"/><circle cx="${P.x + P.w - 25}" cy="${P.y + P.h - 30}" r="13.5" fill="#34C759"/>
          <path d="M${P.x + 19} ${P.y + P.h - 30} h12 M${P.x + P.w - 31} ${P.y + P.h - 32} q6 7 12 0" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none"/></g></g>
      <g id="sp-waves" stroke="#F2EFE6" stroke-width="5" fill="none" stroke-linecap="round" opacity="0">
        <path d="M${P.x - 12} ${P.y + 70} q-10 32 0 64 M${P.x - 26} ${P.y + 56} q-15 46 0 92"/><path d="M${P.x + P.w + 12} ${P.y + 70} q10 32 0 64 M${P.x + P.w + 26} ${P.y + 56} q15 46 0 92"/></g></g></g>`;
    $("#shop-svg").innerHTML = s;
  }

  /* ================= S4 foreground: Mirza seen from behind (round 2: so we know who is at the mirror) =================
     Frame coordinates, lower left: the back of his head (quiff, skin-faded nape), ears, neck, the navy hood lying on his back,
     the shoulders; his right shoulder (viewer's right) runs off towards the raised arm that holds the phone. Soft focus. */
  {
    const [sl, sd] = MIRZA.skin, [hl, hd] = MIRZA.hairColor, [nl, nd] = NAVY;
    $("#fg-svg").innerHTML = `<defs><filter id="fg-blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2"/></filter>
        <linearGradient id="fg-hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hl}"/><stop offset=".55" stop-color="${hd}"/><stop offset=".9" stop-color="${hd}"/><stop offset="1" stop-color="${hd}" stop-opacity=".35"/></linearGradient>
        <linearGradient id="fg-hood" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="${nl}"/><stop offset="1" stop-color="${nd}"/></linearGradient></defs>
      <g filter="url(#fg-blur)">
        <path d="M-200 1920 L-200 1850 C-120 1790 40 1760 170 1764 C220 1766 250 1778 270 1790 L400 1790 C430 1772 520 1754 640 1760 C780 1768 900 1800 1100 1880 L1100 1920 Z" fill="url(#fg-hood)"/>
        <path d="M150 1790 C190 1740 260 1724 335 1726 C410 1724 480 1742 520 1790 C470 1830 400 1846 335 1846 C270 1846 200 1832 150 1790 Z" fill="${nd}"/>
        <path d="M188 1792 C230 1760 280 1752 335 1752 C390 1752 440 1760 482 1792" stroke="#000" stroke-opacity=".25" stroke-width="10" fill="none"/>
        <rect x="282" y="1660" width="106" height="120" rx="40" fill="${sd}"/>
        <ellipse cx="206" cy="1612" rx="20" ry="34" fill="${sd}"/><ellipse cx="464" cy="1612" rx="20" ry="34" fill="${sd}"/>
        <ellipse cx="335" cy="1580" rx="132" ry="150" fill="${sd}"/>
        <path d="M200 1610 C186 1500 226 1426 300 1408 C362 1394 432 1410 464 1462 C484 1500 482 1570 470 1626 C460 1680 430 1712 400 1722 C380 1704 290 1704 270 1722 C238 1710 208 1672 200 1610 Z" fill="url(#fg-hair)"/>
        <path d="M232 1650 C250 1690 290 1708 335 1708 C380 1708 420 1690 438 1650" stroke="#000" stroke-opacity=".18" stroke-width="8" fill="none"/>
        <path d="M228 1500 C262 1452 318 1430 380 1440 M246 1540 C286 1490 350 1472 420 1488" stroke="${hl}" stroke-opacity=".5" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  }

  /* ================= S2 / S3: Mirza's room (cream paper wall, a night window, a lamp, the sofa) ================= */
  {
    const C = Z.colors;
    let r = `<defs><pattern id="grain" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r="1" fill="#000" opacity=".035"/><circle cx="7" cy="7" r=".8" fill="#000" opacity=".03"/></pattern></defs>
      <rect x="-100" y="-100" width="1280" height="2120" fill="#EFE4CF"/><rect x="-100" y="-100" width="1280" height="2120" fill="url(#grain)"/>
      <rect x="40" y="200" width="380" height="640" rx="14" fill="${C.tile}"/><rect x="66" y="226" width="328" height="588" rx="6" fill="#26355A"/>
      <path d="M230 226 V814 M66 520 H394" stroke="${C.tile}" stroke-width="18"/>
      ${[[110, 290], [180, 400], [320, 300], [350, 610], [130, 660], [270, 700]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${2.5 + hash(i) * 2}" fill="#F2EFE6" opacity=".8"/>`).join("")}
      <path d="M330 340 a34 34 0 1 0 22 62 a28 28 0 1 1 -22 -62 z" fill="#F3E6B0"/>
      <rect x="20" y="832" width="420" height="26" rx="6" fill="#B98A5E"/>
      <rect x="760" y="300" width="230" height="290" rx="6" fill="#7A5236"/><rect x="776" y="316" width="198" height="258" fill="#C9D6C3"/>
      <circle cx="875" cy="420" r="60" fill="${C.terracotta}" opacity=".85"/><rect x="776" y="500" width="198" height="74" fill="${C.tile}" opacity=".7"/>
      <path d="M890 760 L1010 760 L1046 900 L854 900 Z" fill="${C.terracotta}"/><rect x="944" y="900" width="10" height="560" fill="${C.brass}"/><ellipse cx="949" cy="1460" rx="60" ry="12" fill="${C.brass}"/>
      <path d="M-40 1460 C-40 1400 0 1380 60 1380 L1020 1380 C1080 1380 1120 1400 1120 1460 L1120 2020 L-40 2020 Z" fill="${C.tile}"/>
      <path d="M-40 1460 C-40 1400 0 1380 60 1380 L1020 1380 C1080 1380 1120 1400 1120 1460" stroke="#fff" stroke-opacity=".16" stroke-width="10" fill="none"/>
      <path d="M540 1390 L540 2020" stroke="#000" stroke-opacity=".14" stroke-width="6"/>`;
    $("#room-svg").innerHTML = r;
  }

  /* ================= S5–S8: the app stage (soft sage wall, cream floor) ================= */
  {
    let g = `<rect x="-200" y="-200" width="1480" height="1530" fill="${Z.colors.sage}"/>`;
    for (let x = -180; x < 1280; x += 90) g += `<rect x="${x}" y="-200" width="3" height="1530" fill="#000" opacity=".045"/>`;
    g += `<rect x="-200" y="1330" width="1480" height="800" fill="${Z.colors.stage}"/><rect x="-200" y="1322" width="1480" height="10" fill="#B7C4B0"/>`;
    $("#stage-svg").innerHTML = g;
    $("#shadow-svg").innerHTML = `<defs><filter id="sblur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="16"/></filter></defs><ellipse cx="0" cy="0" rx="290" ry="30" fill="#2A3326" opacity=".28" filter="url(#sblur)"/>`;
  }

  /* ================= the phone (ONE for the whole film) ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const ph = IPhone.create($("#ph-host"), { id: "ph", time: A.clock, battery: 78 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  ph.status.querySelector(".tm").innerHTML = `<span style="position:relative;display:inline-block;width:60px;height:22px">
    ${[["tm-a", A.clockMsg], ["tm-b", A.clock], ["tm-c", A.clockAfter]].map(([id, t], i) => `<span id="${id}" style="position:absolute;left:0;right:0;top:0;text-align:center;opacity:${i === 1 ? 1 : 0}">${t}</span>`).join("")}</span>`;
  const STORE = (col) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6"/><path d="M3 10c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/></g></svg>`;
  const CAMI = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><g fill="none" stroke="#F2EFE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-2.5h6L17 7h3v12H4z"/><circle cx="12" cy="13" r="3.5"/></g></svg>`;
  const XI = `<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="#F2EFE6" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  const LOGO = (sz) => `<svg viewBox="232 262 560 500" width="${sz}" height="${sz}" fill="none" stroke="#F2EFE6" stroke-width="56" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${[...document.querySelectorAll("#e-logo path")].map((p) => `<path d="${p.getAttribute("d")}"/>`).join("")}</svg>`;
  const VZ = 1.42; // the viewfinder's zoom on the shop world (the card fills the scan frame)
  ph.content.innerHTML = `
    <div class="lay" id="L-chat"><div class="ch">
      <div class="hd"><svg class="bk" width="14" height="24" viewBox="0 0 14 24" aria-hidden="true"><path d="M12 2 L3 12 L12 22" fill="none" stroke="#FF5A36" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <div class="av">${esc(SHOP.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase())}</div><div class="nm">${esc(SHOP.name)}</div><div class="st">${esc(SHOP.address)}</div></div>
      <div class="day"><span>Danas</span></div>
      <div class="bb" id="bb">${esc(Z.chat.out)}<span class="tm">${Z.chat.at}</span></div>
      <div class="seen" id="seen">${esc(Z.chat.seen)}</div>
      <div class="bar"><div class="fld">Poruka</div><div class="snd"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
    </div></div>
    <div class="lay" id="L-scan"><div class="dk">
      <div class="ttl">${esc(A.join.title)}</div>
      <div class="jc glass">
        <div class="row"><span class="ic">${CAMI}</span><div style="flex:1"><div style="font-size:16px;font-weight:700">${esc(A.join.scan)}</div><div style="font-size:12px;opacity:.6">${esc(A.join.scanHint)}</div></div><span style="margin-right:4px">${XI}</span></div>
        <div class="cam" id="cam"><svg viewBox="0 0 326 326" aria-hidden="true"><g transform="translate(${163 - CARD.x * VZ} ${163 - CARD.y * VZ}) scale(${VZ})"><g id="vf"><use href="#shopworld"/></g></g></svg>
          <div id="corners" style="position:absolute;inset:40px">
            <span class="cn" style="left:0;top:0;border-right:0;border-bottom:0;border-top-left-radius:12px"></span><span class="cn" style="right:0;top:0;border-left:0;border-bottom:0;border-top-right-radius:12px"></span>
            <span class="cn" style="left:0;bottom:0;border-right:0;border-top:0;border-bottom-left-radius:12px"></span><span class="cn" style="right:0;bottom:0;border-left:0;border-top:0;border-bottom-right-radius:12px"></span></div></div>
        <div class="cap2">${esc(A.join.hint)}</div>
      </div>
      <div id="sheet-dim"></div>
      <div id="sheet"><div class="grab"></div>
        <div style="font-size:13px;opacity:.6">${esc(A.join.label)}</div>
        <div style="font-size:24px;font-weight:700;letter-spacing:-.5px;margin-top:4px">${esc(A.join.confirm)}</div>
        <div class="glass" style="margin-top:16px;border-radius:20px;padding:14px;display:flex;align-items:center;gap:12px">
          <span style="width:44px;height:44px;border-radius:14px;background:#F2EFE6;display:flex;align-items:center;justify-content:center;flex:none">${STORE("#141414")}</span>
          <div><div style="font-size:16px;font-weight:700">${esc(SHOP.name)}</div><div style="font-size:13px;opacity:.6;margin-top:1px">${esc(SHOP.address)}</div></div></div>
        <div style="margin-top:12px;font-size:13px;line-height:1.45;opacity:.6">${esc(A.join.message)}</div>
        <div style="position:absolute;left:18px;right:18px;bottom:56px;display:flex;flex-direction:column;gap:10px">
          <div class="btn" id="j-yes" style="background:#515151;color:#fff">${esc(sub(A.join.yes))}</div>
          <div class="btn" style="background:rgba(255,255,255,.08)">${esc(A.join.no)}</div></div>
      </div>
    </div></div>
    <div class="lay" id="L-home">${swap(DZ.home)}</div>
    <div class="lay" id="L-fr">${swap(DZ.frizer)}</div>
    <div class="lay" id="L-us">${swap(DZ.usluga)}</div>
    <div class="lay" id="L-vr">${swap(DZ.vrijeme)}</div>
    <div class="lay" id="L-zak">${swap(DZ.zakazano)}</div>
    <div class="lay" id="L-booked">${swap(DZ.booked)}</div>
    <div class="lay" id="L-tm">${swap(DZ.termini).replace("{UNTIL}", esc(A.until).replace(/ /g, "&nbsp;"))}</div>
    <div class="lay" id="L-lock"><div class="lk">
      <svg viewBox="0 0 390 844" width="390" height="844" style="position:absolute;inset:0" aria-hidden="true"><rect width="390" height="844" fill="#2A3350"/>
        <circle cx="300" cy="470" r="46" fill="#E8B07A" opacity=".9"/><path d="M0 560 C90 500 170 520 240 560 C300 530 350 520 390 540 V844 H0 Z" fill="#3D5A5B"/>
        <path d="M0 650 C110 600 220 640 390 610 V844 H0 Z" fill="#2E4746"/><path d="M0 740 C120 710 260 740 390 720 V844 H0 Z" fill="#22383A"/></svg>
      <div class="ld">${esc(A.lockDate)}</div><div class="lt">${esc(A.lockTime)}</div>
      <div id="nf"><span class="ch-ic">${LOGO(26)}</span><div class="tx" id="nf-tx"><div class="h"><span>${esc(A.reminder.title)}</span><span>sada</span></div><div class="m">${esc(A.reminder.body)}</div></div></div>
    </div></div>
    <div id="black"></div>`;
  const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);

  // positions inside the screen (phone points), measured before anything is transformed
  const C0 = ph.content.getBoundingClientRect();
  const P = (sel) => { const r = (typeof sel === "string" ? $(sel) : sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2, w: r.width, h: r.height }; };
  /* round 2: the booking's date comes from config (the board says "Petak, 9. oktobar"); the Termini header is laid out so its hero
     card sits at EXACTLY the same y as on Početna (round 1 jumped ~20 px on the tab switch) */
  $("#L-zak").querySelectorAll("span").forEach((e) => { if (e.textContent.trim() === "Petak, 9. oktobar") e.textContent = A.bookDate; });
  const kidsBefore = (scr, hero) => { const k = [...scr.children]; return k.slice(0, k.indexOf(hero)); };
  const HEAD_B = kidsBefore($("#L-booked .scr"), $("#dz-hero")), HEAD_T = kidsBefore($("#L-tm .scr"), $("#dz-thero"));
  {
    const top = (sel) => $(sel).getBoundingClientRect().top;
    HEAD_T[0].style.height = "36px"; HEAD_T[HEAD_T.length - 1].style.marginTop = "0px";
    const scrT = $("#L-tm .scr"), g0 = parseFloat(getComputedStyle(scrT).rowGap) || 12;
    const dy = top("#dz-thero") - top("#dz-hero");
    if (dy > 0) scrT.style.rowGap = `${Math.max(4, g0 - dy / HEAD_T.length)}px`;
    const dy2 = top("#dz-thero") - top("#dz-hero");
    if (Math.abs(dy2) > 0.5) HEAD_T[0].style.marginTop = `${-dy2}px`;
  }
  const pYes = P("#j-yes"), pZak = P("#dz-zakazi"), pKenan = P("#dz-kenan"), pKname = P("#dz-kname"), pN1 = P("#dz-n1"), pN2 = P("#dz-n2"), pBook = P("#dz-zak"), pTab = P("#dz-tab-termini");
  const pNf = P("#nf"), pDan = P("#dz-dan"), pPom = P("#dz-pomjeri"), pOtk = P("#dz-otkazi"), pSband = P("#dz-sband"), pTband = P("#dz-tband");

  /* ---------------- the hand: Mirza's RIGHT hand (navy hoodie cuff) ----------------
     Seen over his shoulder: the palm behind the phone, the forearm going down to the bottom RIGHT, the thumb up the RIGHT edge
     (tip on the bezel), four fingertips curled over the LEFT edge — drawn OVER the frame (#hand-front is above the phone).
     The geometry is poziv's left hand (lib/film.js there), mirrored (scale −1 1) about the phone's centre line. */
  {
    const [sl, sd] = MIRZA.skin, [nl, nd] = NAVY;
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    $("#hand-back").innerHTML = `<defs><linearGradient id="hb-sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm"><path id="hb-palm-p" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>
      <g transform="scale(-1 1) translate(0 395) scale(0.9) translate(0 -420)">
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -126)} L${pt(1500, -126)} L${pt(1500, 126)} L${pt(80, 126)} Z" fill="${nl}"/>
      <path d="M${pt(100, 100)} L${pt(1500, 100)}" stroke="#000" stroke-opacity=".16" stroke-width="24" fill="none"/>
      <path d="M${pt(80, -126)} L${pt(140, -126)} L${pt(140, 126)} L${pt(80, 126)} Z" fill="${nd}"/>
      ${[-96, -64, -32, 0, 32, 64, 96].map((n) => `<path d="M${pt(84, n)} L${pt(136, n)}" stroke="#000" stroke-opacity=".18" stroke-width="5"/>`).join("")}
      <use href="#hb-palm-p" fill="url(#hb-sk)"/>
      <g clip-path="url(#hb-palm)"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g></g>`;
    /* round 2: tapered fingers (thick at the knuckle, narrower rounded tips), a nail on each tip, two knuckle creases,
       the thumb tapers to a nail too; ~13 % smaller than round 1. Coordinates are pre-mirror (the group is scale(−1 1)):
       x = +195 is the phone's LEFT edge after mirroring, fingertips rest just over it (x ≈ 182) — always OVER the frame. */
    const taper = (pts, ws) => { // outline of a limb along a polyline, width ws[i] at pts[i], round tip at the end
      const n = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; });
      const L = pts.map((p, i) => [p[0] + n[i][0] * ws[i] / 2, p[1] + n[i][1] * ws[i] / 2]), R = pts.map((p, i) => [p[0] - n[i][0] * ws[i] / 2, p[1] - n[i][1] * ws[i] / 2]);
      const f = (q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`, k = pts.length - 1, r = ws[k] / 2;
      return `M${f(L[0])} ${L.slice(1).map((q) => `L${f(q)}`).join(" ")} A${r} ${r} 0 0 1 ${f(R[k])} ${R.slice(0, k).reverse().map((q) => `L${f(q)}`).join(" ")} Z`;
    };
    const F = [[150, 52, 60], [208, 54, 63], [264, 50, 59], [314, 42, 51]]; // [centre y, thickness, visible length]
    const finger = ([y, h, len], i) => {
      const xt = 183 + i * 1.5, xb = xt + len;
      return `<path d="${taper([[xb + 6, y + 1], [xt + h * 0.5, y], [xt + h * 0.42, y]], [h, h * 0.8, h * 0.78])}" fill="url(#hf-sk)" stroke="${sd}" stroke-opacity=".55" stroke-width="2"/>
        <rect x="${(xt + 3).toFixed(1)}" y="${(y - h * 0.25).toFixed(1)}" width="${(h * 0.44).toFixed(1)}" height="${(h * 0.5).toFixed(1)}" rx="${(h * 0.22).toFixed(1)}" fill="#F7DFCF" stroke="#C9967A" stroke-opacity=".55" stroke-width="1.6"/>
        <path d="M${(xt + 5).toFixed(1)} ${(y - h * 0.16).toFixed(1)} q-1 ${(h * 0.14).toFixed(1)} 1 ${(h * 0.26).toFixed(1)}" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M${(xt + len * 0.6).toFixed(1)} ${(y - h * 0.2).toFixed(1)} q-3 ${(h * 0.2).toFixed(1)} 0 ${(h * 0.4).toFixed(1)}" stroke="#8A5A44" stroke-opacity=".22" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    };
    const TH = [[-250, 532], [-243, 424], [-217, 344]];
    $("#hand-front").innerHTML = `<defs><linearGradient id="hf-sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".72" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <linearGradient id="hf-th" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sd}"/><stop offset=".4" stop-color="${sl}"/><stop offset="1" stop-color="${sl}"/></linearGradient></defs>
      <g transform="scale(-1 1)">
      <path d="${taper(TH, [60, 50, 42])}" fill="url(#hf-th)"/>
      <ellipse cx="-221" cy="352" rx="13" ry="16" transform="rotate(24 -221 352)" fill="#F7DFCF" stroke="#C9967A" stroke-opacity=".55" stroke-width="1.6"/>
      <path d="M-266 420 C-256 412 -242 412 -228 420" stroke="#8A5A44" stroke-opacity=".3" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M-276 510 C-280 476 -278 444 -270 420" stroke="#000" stroke-opacity=".1" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M${236} ${F[0][0] - 18} C${262} ${F[0][0] - 10} ${266} ${F[3][0] + 6} ${236} ${F[3][0] + 22} L${226} ${F[3][0] + 22} L${226} ${F[0][0] - 18} Z" fill="${sd}"/>
      ${F.map(finger).join("")}</g>`;
  }

  /* ---------------- taps, swipes, stripes ---------------- */
  function tap(p, t) {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.26);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", immediateRender: false }, t - 0.26);
    tl.to(touch, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
    tl.to(touch, { opacity: 0, duration: 0.14, ease: "power1.in" }, t + 0.14);
  }
  function swipe(p, t, dy, d) { // a finger flick up the drum: the dot rides up with the roll, then lifts off
    tl.set(touch, { x: p.x, y: p.y }, t - 0.18);
    tl.fromTo(touch, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power2.out", immediateRender: false }, t - 0.18);
    tl.fromTo(touch, { y: p.y }, { y: p.y - dy, duration: d * 0.7, ease: "power2.inOut", immediateRender: false }, t);
    tl.to(touch, { opacity: 0, duration: 0.14, ease: "power1.in" }, t + d * 0.7 - 0.04);
  }
  // a pushed screen comes in from the right over the old one (opaque), the old one slides a little left (iOS navigation).
  // Never a cross-fade between two screens: that reads as a double exposure.
  function push(from, to, t) {
    show(to, t, null);
    move(to, { x: 390 }, { x: 0 }, t, 0.42, "power3.out");
    move(from, { x: 0 }, { x: -110 }, t, 0.42, "power3.out");
    $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
  }
  /* the white stripe (round 2, the house stripe): a CRISP white band (hard edges, only a 6 px soft rim) BEHIND the text, as tall
     as the row, that sweeps in from the left over the WHOLE row and comes to rest on it (o.hold, ≈ 0.4 s), then dissolves.
     The text keeps its colour. Round 1's 140 px soft gradient at 36 % read as a grey smear. */
  let nWave = 0;
  function stripe(sel, t, d, o = {}) {
    const el = typeof sel === "string" ? $(sel) : sel, w = document.createElement("span");
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    const Wd = el.offsetWidth, BW = Wd + 24;
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`;
    if (o.behind) {
      /* a filled button (white type on #515151): a white band over it would leave white text on light grey. The band runs BEHIND
         the button instead, 9 px taller each side, inside a clip the size of the row, so the whole key row is framed in white
         and the button keeps its contrast */
      const P0 = el.offsetParent, clip = document.createElement("div");
      if (getComputedStyle(P0).position === "static") P0.style.position = "relative";
      clip.style.cssText = `position:absolute;left:${el.offsetLeft - 9}px;top:${el.offsetTop - 9}px;width:${Wd + 18}px;height:${el.offsetHeight + 18}px;overflow:hidden;border-radius:${(el.offsetHeight + 18) / 2}px;z-index:0;pointer-events:none`;
      w.style.cssText = `width:${BW + 18}px;top:0;bottom:0;border-radius:0;z-index:0`;
      clip.appendChild(w); P0.insertBefore(clip, el); el.style.zIndex = "1";
    } else { el.style.isolation = "isolate"; el.style.overflow = "hidden"; el.appendChild(w); }
    const hold = o.hold ?? 0.4;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: -BW - 8 }, { x: -12, duration: d, ease: o.ease || "power2.out", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d + hold);
  }

  /* ---------------- the drums (board 2 · Usluga, 3 · Vrijeme): the same rows as the board, rolled ----------------
     A row at distance d from the centre takes the board's own values: top offset, rotateX 26° per step, scaleY .9 / .62 / .21,
     opacity .42 / .16 / .06, the side rows at 80 % of the centre size. The roll is baked per frame (seek-safe). */
  function drum(host, items, o) {
    const rows = items.map((it, i) => {
      const r = document.createElement("div");
      r.style.cssText = `position:absolute;left:${o.left}px;right:${o.right}px;top:${o.tops[3]}px;transform-origin:${o.align === "right" ? "100%" : "0%"} 50%`;
      r.innerHTML = `<div class="t" style="font-size:${o.fs}px;font-weight:700;letter-spacing:${o.ls}px;line-height:1;white-space:nowrap;text-align:${o.align}">${esc(Array.isArray(it) ? it[0] : it)}</div>` +
        (o.sub && Array.isArray(it) && it[2] ? `<div class="dsub" style="font-size:14px;opacity:.7;margin-top:6px;text-align:left">${esc(it[2])}</div>` : "");
      host.appendChild(r); return r;
    });
    const TOPS = o.tops, iT = (d) => { const k = clamp(d + 3, 0, 6), i = Math.min(5, Math.floor(k)); return lerp(TOPS[i], TOPS[i + 1], k - i); };
    const iA = (arr, ad) => { const k = clamp(ad, 0, arr.length - 1), i = Math.min(arr.length - 2, Math.floor(k)); return lerp(arr[i], arr[i + 1], k - i); };
    const pose = (d) => { const ad = Math.abs(d); return { y: iT(d) - TOPS[3], rotationX: clamp(-26 * d, -84, 84), scaleY: iA([1, 0.9, 0.62, 0.21, 0], ad) * (ad < 1 ? lerp(1, 0.8, ad) : 0.8), scaleX: ad < 1 ? lerp(1, 0.8, ad) : 0.8, opacity: iA([1, 0.42, 0.16, 0.06, 0], ad), transformPerspective: 500 }; };
    const subs = rows.map((r) => r.querySelector(".dsub"));
    const set = (p) => rows.forEach((r, i) => { gsap.set(r, pose(i - p)); if (subs[i]) gsap.set(subs[i], { opacity: Math.max(0, 1 - 2 * Math.abs(i - p)) * 0.7 }); });
    const roll = (p0, p1, t0, d) => {
      const e = gsap.parseEase("power3.inOut"), P = (t) => lerp(p0, p1, e(clamp((t - t0) / d, 0, 1)));
      rows.forEach((r, i) => { bake(r, t0, t0 + d, (t) => pose(i - P(t))); if (subs[i]) bake(subs[i], t0, t0 + d, (t) => ({ opacity: Math.max(0, 1 - 2 * Math.abs(i - P(t))) * 0.7 })); });
    };
    return { set, roll, rows };
  }

  /* ================= camera + scene windows ================= */
  // the phone's framings (rig = phone centre; #rig sits at 540, 960). HAND: story framing, phone up, the subtitle below the hand.
  // round 2: the phone top sits ≥ ~160 px from the frame top (round 1: ~90), the phone ~5 % bigger, the chat type ~20 % bigger
  const HAND = { x: 0, y: -272, scale: 1.2, rotation: -2.2, rotationY: 0 }, HAND2 = { x: 0, y: -280, scale: 1.23, rotation: -1.8, rotationY: 0 };
  const HAND4 = { x: 0, y: -272, scale: 1.2, rotation: -2.2, rotationY: 0 }, HAND4b = { x: 0, y: -284, scale: 1.24, rotation: -1.8, rotationY: 0 };
  /* the app stage (round 2): framings keep the phone TOP at a fixed margin (never pushed against the frame top), the scale says how
     close we are; taps and the bottom menu stay at y ≤ ~1340 (round 1 had them at 1450–1500, under the Reels caption gradient). */
  const TOP = 118;
  const stageF = (pt, s, ry = 0) => ({ x: pt ? clamp(-(pt.x - 195) * s * 0.3, -70, 70) : 0, y: TOP + 422 * s - 960, scale: s, rotation: 0, rotationY: ry });
  const ST0 = stageF(null, 1.5);
  gsap.set("#rig", Object.assign({ transformPerspective: 2400 }, HAND, { y: 1400 }));
  gsap.set("#shopcam", { x: 0, y: 0, scale: 1 });

  // scenes
  show("#sc-shop", null, c.cutMsg); show("#sc-shop", c.mirror, c.stage); show("#sc-shop", c.shop2, c.endIn);
  show("#sc-room", c.cutMsg, c.mirror);
  // the app stage DISSOLVES in behind the phone during the push (round 1: a hard background cut under a continuous phone)
  /* round 3: the app stage SLIDES UP over the shop behind the phone (an opaque wipe, ≈ 12 frames) — only after Mirza's hand has
     left the frame. No crossfade: nothing in the film is ever seen through something else (round 2 dissolved the hand + the shop). */
  const STG = c.stage - c.stageIn;
  show(["#sc-stage", "#shadow"], STG, c.shop2);
  move("#sc-stage", { y: 1920 }, { y: 0 }, STG, c.stageIn, "power3.inOut");
  show("#rig", c.cutMsg, c.shop2);
  show(["#hand-back", "#hand-front"], null, c.stage);
  show("#sc-end", c.endIn);
  show("#fg", c.mirror, c.stage);
  // who is in the shop when: S1 Kenan mid-cut on a client · S4 Mirza (his back, foreground) at the mirror · S9 Mirza + Kenan
  show("#g-s1", null, c.cutMsg); gsap.set("#g-s9", { autoAlpha: 0 }); show("#g-s9", c.shop2);
  tl.set("#sp-call", { opacity: 0 }, c.cutMsg);
  show("#shopphone", null, c.shop2); // S9 is another day: the shop phone isn't on the counter

  /* ---- S1: the hook (round 2: tighter — the counter is ≤ 20 % of the frame, Kenan + the client + the ringing phone fill it) ---- */
  {
    const S0 = frame({ x: 580, y: COUNTER }, { x: 540, y: 1562 }, 1.35);
    const S1 = frame({ x: PH0.x + PH0.w / 2, y: PH0.y + PH0.h / 2 }, { x: 792, y: 1378 }, 1.45);
    move("#shopcam", S0, S1, 0, c.cutMsg, "sine.inOut");
    gsap.set("#shopcam", S0);
    // the shop phone buzzes on its stand (a fast, small shake while the buzz sound plays) — nobody picks up
    const b0 = c.buzzes[0], b1 = Math.min(b0 + 1.55, c.cutMsg - 0.05);
    gsap.set("#sp-body", { svgOrigin: `${PH0.x + PH0.w / 2} ${PH0.y + PH0.h}` });
    bake("#sp-body", 0, c.cutMsg, (t) => ({ rotation: t >= b0 && t <= b1 ? 1.6 * Math.sin((t - b0) * 2 * Math.PI * 7.5) * Math.min(1, (t - b0) / 0.08, (b1 - t) / 0.12) : 0 }), 30);
    bake("#sp-waves", 0, c.cutMsg, (t) => ({ opacity: t >= b0 && t <= b1 ? 0.4 + 0.5 * Math.abs(Math.sin((t - b0) * Math.PI * 2.2)) : 0 }), 30);
    // Kenan keeps cutting: the forearm works the clippers in short eased strokes up the client's temple (slow up, quicker back),
    // the whole arm sways a little from the shoulder — continuous, baked per frame
    gsap.set("#clip-fa", { svgOrigin: "386 772" }); gsap.set("#clipper", { svgOrigin: "508 650" });
    const ss = (u) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u, 0, 1));
    const strokeW = (t) => { const p = ((t + 0.12) / 0.7) % 1; return p < 0.62 ? ss(p / 0.62) : 1 - ss((p - 0.62) / 0.38); };
    bake("#clip-fa", 0, c.cutMsg, (t) => ({ rotation: 2 - 8 * strokeW(t) }));
    bake("#clipper", 0, c.cutMsg, (t) => ({ rotation: 1.4 * Math.sin(2 * Math.PI * t / 1.4) }));
    gsap.set(".kn1-iris", { x: -4, y: 3 }); gsap.set(".gs-iris", { x: 2, y: 2 });
  }

  /* ---- S2: the chat ---- */
  show("#L-chat", c.cutMsg, c.mirror);
  tl.set(ph.status, { filter: "invert(1)" }, c.cutMsg); tl.set(ph.status, { filter: "none" }, c.mirror);
  tl.set("#tm-a", { opacity: 1 }, c.cutMsg); tl.set("#tm-b", { opacity: 0 }, c.cutMsg); tl.set("#tm-a", { opacity: 0 }, c.mirror); tl.set("#tm-b", { opacity: 1 }, c.mirror);
  tl.set("#rig", HAND, c.cutMsg);
  move("#rig", HAND, HAND2, c.cutMsg, c.turn - c.cutMsg, "sine.inOut");
  move("#roomcam", { scale: 1 }, { scale: 1.08 }, c.cutMsg, c.mirror - c.cutMsg, "sine.inOut");
  fadeIn("#seen", c.seen, 0.3, 6);
  // v02: the question and "Viđeno" dissolve (no more waiting for an answer); 0.3 s later the phone glides down and away in ONE
  // accelerating move that ends on the frame it has left the picture (the whoosh peaks there: cues.whoosh)
  tl.to(["#bb", "#seen"], { opacity: 0, scale: 0.96, duration: 0.5, ease: "power2.inOut" }, c.dissolve);
  tl.fromTo("#rig", HAND2, { y: 1530, rotation: 5, duration: c.turnD, ease: "power2.in", immediateRender: false }, c.turn);

  /* ---- S3: "Chairo" builds on plain cream (the room has faded out completely first), the bar draws under it ---- */
  {
    const word = Z.endCard.word;
    $("#tw-word").innerHTML = [...word].map((ch, i) => `<span class="l" id="tw${i}">${ch}</span>`).join("");
    [...word].forEach((_, i) => tl.fromTo(`#tw${i}`, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.chairo + i * 0.055));
    tl.fromTo("#tw-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power2.inOut", immediateRender: false }, c.bar);
    move("#veil", { opacity: 0 }, { opacity: 1 }, c.turn + 0.3, c.chairo - 0.06 - (c.turn + 0.3), "sine.inOut");
    move("#turnword", { scale: 0.97 }, { scale: 1.02 }, c.chairo, c.mirror - c.chairo, "sine.out");
  }

  /* ---- S4: the mirror → scan → confirm → Početna ---- */
  {
    // round 2: tighter on the card (it sits further into the mirror), Mirza's back in the foreground says who is at the mirror
    const M0 = frame(CARD, { x: 540, y: 600 }, 2.3), M1 = frame(CARD, { x: 540, y: 588 }, 2.42), M2 = frame(CARD, { x: 540, y: 520 }, 2.9);
    move("#shopcam", M0, M1, c.mirror, c.push - c.mirror, "sine.inOut");
    move("#shopcam", M1, M2, c.push, c.pushD, "power2.inOut");
    move("#fg", { x: 0, y: 0, scale: 1 }, { x: -30, y: 18, scale: 1.03 }, c.mirror, c.push - c.mirror, "sine.inOut");
    move("#fg", { x: -30, y: 18, scale: 1.03 }, { x: -160, y: 900, scale: 1.25 }, c.push, c.handOut, "power2.in"); // foreground parallax: out of frame with the hand
    show("#L-scan", c.mirror, c.homeIn + 0.45);
    // the phone rises in front of the mirror (in his hand), the scanner already open — AFTER "Prvi put?" has left the screen
    const UP = Object.assign({}, HAND4, { y: 1500, rotation: 3 });
    tl.set("#rig", UP, c.mirror);
    move("#rig", UP, HAND4, c.phoneUp, c.phoneUpD, "power3.out");
    move("#rig", HAND4, HAND4b, c.phoneUp + c.phoneUpD, c.push - c.phoneUp - c.phoneUpD, "sine.inOut"); // a slight push-in while the sheet is up
    // the viewfinder is LIVE: what it shows is tied to the phone's height (the card comes down into it as the phone settles,
    // then it sways with the hand and steadies as the code is read). It stays dark (the camera starting) until the phone covers
    // the printed card, so two cards are never on screen at once.
    const camS = 2.36; // ≈ the S4 camera scale (world px → frame px)
    const dY = (t) => (UP.y - HAND4.y) * Math.pow(1 - clamp((t - c.phoneUp) / c.phoneUpD, 0, 1), 3);
    const t0 = c.phoneUp, t1 = c.scanLock;
    bake("#vf", t0, t1, (t) => { const k = clamp((t1 - t) / (t1 - t0), 0, 1); return { x: 12 * Math.sin((t - t0) * 3.1) * k, y: -dY(t) / camS * VZ + 9 * Math.sin((t - t0) * 2.3 + 0.6) * k }; });
    gsap.set("#vf", { opacity: 0 });
    tl.fromTo("#vf", { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, c.phoneUp + 0.34);
    tl.fromTo("#corners", { scale: 1 }, { scale: 0.93, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, c.scanLock);
    // the confirm sheet comes up on the scan and stays readable ≥ 1.5 s before the tap
    gsap.set("#sheet", { y: 470 });
    move("#sheet", { y: 470 }, { y: 0 }, c.sheet, 0.42, "power3.out");
    move("#sheet-dim", { opacity: 0 }, { opacity: 0.55 }, c.sheet, 0.35, "power1.out");
    tap(pYes, c.join);
    tl.to("#j-yes", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.join);
    // joined: Početna opens with the app's welcome on the hero card
    push("#L-scan", "#L-home", c.homeIn); show("#L-home", null, c.frIn + 0.45);
    // the push: the camera pushes into the phone (it lands on the stage framing) and the hand lets go, sliding out of frame
    // (≈ 13 frames) before the background has finished dissolving to the stage
    move("#rig", HAND4b, ST0, c.push, c.pushD, "power2.inOut");
    // round 3: the hand stays fully OPAQUE: it lets go and slides down along his forearm, out of the frame (≈ 12 frames); the stage
    // starts its wipe only once it is gone (cues.handOut < stage − stageIn)
    tl.fromTo(["#hand-back", "#hand-front"], { x: 0, y: 0, rotation: 0 }, { x: 300, y: 1250, rotation: 8, duration: c.handOut, ease: "power2.in", immediateRender: false }, c.push);
  }

  /* ---- S5–S8: the app stage — ONE baked camera: a slow eased push-in on the active area of every beat ---- */
  {
    const midY = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    // [start, duration, framing]: each move starts where the last one ended (sine.inOut)
    const SEG = [
      [c.stage + 0.12, c.zStripe - c.stage - 0.1, stageF(pZak, 1.86, -2)],          // Početna: in on "Zakaži termin"
      [c.frIn - 0.04, 0.78, stageF(midY(pKenan, pN1), 1.56, 2)],                     // 1/3: Kenan + Nastavi (tap ≤ y 1340)
      [c.n1 + 0.2, c.n2 - c.n1 - 0.25, stageF(pSband, 1.6, -1.5)],                   // 2/3: the service drum
      [c.n2 + 0.2, c.tapBook - c.n2 - 0.3, stageF(pTband, 1.6, 1.5)],                // 3/3: day + time drums, Zakaži · 20 KM
      [c.zakIn + 0.06, 0.8, stageF(pDan, 2.02, -1)],                                 // Zakazano: in on the card
      [c.sleep + 0.1, 0.85, stageF(pNf, 1.98, 1.5)],                                 // lock screen: in on the reminder
      [c.unlock + 0.05, 0.6, stageF(null, 1.55, 0)],                                 // Početna with the booking: the menu in frame
      [c.tmIn + 0.04, 0.85, stageF(midY(pPom, pOtk), 1.92, -1.5)],                   // Termini: in on Pomjeri / Upute / Otkaži (≥ 0.8 s: never a jump)
    ];
    const ease = gsap.parseEase("sine.inOut"), keys = ["x", "y", "scale", "rotationY"];
    const pose = (t) => {
      let cur = ST0;
      for (const [a, d, to] of SEG) {
        if (t <= a) break;
        const u = ease(clamp((t - a) / d, 0, 1)), nxt = {};
        keys.forEach((k) => { nxt[k] = lerp(cur[k], to[k], u); });
        cur = Object.assign({}, cur, nxt);
        if (t < a + d) break;
      }
      return cur;
    };
    bake("#rig", c.stage, c.shop2, (t) => { const p = pose(t); return { x: p.x, y: p.y, scale: p.scale, rotation: 0, rotationY: p.rotationY }; });
    // the floor shadow follows the phone's bottom edge
    bake("#shadow", c.stage, c.shop2, (t) => { const p = pose(t); return { x: p.x, y: 960 + p.y + 422 * p.scale + 70 - 1600, scale: p.scale / 1.5, opacity: clamp(1.9 - p.scale * 0.6, 0.35, 1) }; });
    const shY = 960 + ST0.y + 422 * ST0.scale + 70 - 1600;
    gsap.set("#shadow", { x: 0, y: shY, scale: 1 });
    move("#shadow", { y: shY + 1920 }, { y: shY }, STG, c.stageIn, "power3.inOut"); // the floor shadow comes up with the stage
    move("#stagecam", { scale: 1, x: 0 }, { scale: 1.04, x: -20 }, c.stage, c.zakIn - c.stage, "sine.inOut");
    move("#stagecam", { scale: 1.04, x: -20 }, { scale: 1.08, x: 16 }, c.zakIn, c.shop2 - c.zakIn, "sine.inOut");
    // (round 2: no sage → tan colour change; one stage colour, the lock screen's wallpaper says "evening")
  }

  /* ---- v04: Početna → the hero dims → stripe over Zakaži termin (on the spoken words) → tap ---- */
  {
    const dim = document.createElement("div");
    dim.style.cssText = "position:absolute;inset:0;background:#0b0b0b;opacity:0;z-index:5;pointer-events:none";
    $("#dz-homehero").appendChild(dim);
    move(dim, { opacity: 0 }, { opacity: 0.5 }, c.zStripe - 0.5, 0.5, "power1.inOut");
  }
  stripe("#dz-zakazi", c.zStripe, 0.55, { hold: 0.4, behind: true });
  tap(pZak, c.tapZ);
  tl.to("#dz-zakazi", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapZ);
  push("#L-home", "#L-fr", c.frIn); show("#L-fr", null, c.usIn + 0.45);

  /* ---- v05: Kenan (the tap lands on his name, not his face) → Nastavi → the service drum → Nastavi → day + time drums ---- */
  tap(pKname, c.tapKenan);
  tl.to("#dz-kenan", { scale: 0.96, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.tapKenan);
  tap(pN1, c.n1);
  push("#L-fr", "#L-us", c.usIn); show("#L-us", null, c.vrIn + 0.45);
  {
    const sv = A.services;
    const D = drum($("#dz-sdrum"), sv, { left: 34, right: 120, align: "left", fs: 32, ls: -1.4, sub: true, tops: [254, 279, 325, 379, 439, 485, 510] });
    D.set(0); D.roll(0, 1, c.swipeS, 0.55);
    // the price on the right: the centred service's price
    const pr = (k, txt) => `<div id="dz-price${k}" style="position:absolute;right:36px;top:377px"><span class="t" style="font-size:24px;font-weight:700">${txt}</span></div>`;
    $("#dz-sdrum").insertAdjacentHTML("beforeend", pr(0, sv[0][1]) + pr(1, sv[1][1]));
    gsap.set("#dz-price1", { opacity: 0 });
    tl.to("#dz-price0", { opacity: 0, duration: 0.2, ease: "power1.in" }, c.swipeS + 0.12);
    tl.fromTo("#dz-price1", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out", immediateRender: false }, c.swipeS + 0.3);
    swipe({ x: 160, y: pSband.y + 40 }, c.swipeS, 54, 0.55);
  }
  tap(pN2, c.n2);
  push("#L-us", "#L-vr", c.vrIn); show("#L-vr", null, c.zakIn + 0.45);
  {
    const DD = drum($("#dz-ddrum"), A.days, { left: 32, right: 230, align: "left", fs: 24, ls: -1.1, tops: [345, 368, 409, 458, 512, 553, 580] });
    const TD = drum($("#dz-tdrum"), A.times, { left: 150, right: 34, align: "right", fs: 62, ls: -2.8, tops: [290, 323, 377, 439, 513, 568, 600] });
    DD.set(0); TD.set(0);
    DD.roll(0, 2, c.swipeD, 0.6); TD.roll(0, 2, c.swipeT, 0.6);
    const band = pTband;
    swipe({ x: 90, y: band.y + 40 }, c.swipeD, 70, 0.6);
    swipe({ x: 290, y: band.y + 40 }, c.swipeT, 70, 0.6);
    // the title sentence fills in as the picks are made: "Kenan, fade + brada," → "u petak" → "u 17:30"
    const cap = [...$("#L-vr").querySelectorAll("div")].find((d) => d.textContent.trim().startsWith("17:30 –"));
    gsap.set(["#dz-vday", "#dz-vat", cap], { opacity: 0 });
    tl.fromTo("#dz-vday", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: false }, c.swipeD + 0.4);
    tl.fromTo(["#dz-vat", cap], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: false }, c.swipeT + 0.4);
  }

  /* ---- v06: Zakaži · 20 KM → Zakazano → stripes: the headline (on "Zakazano"), Dan, Vrijeme ---- */
  tap(pBook, c.tapBook);
  tl.to("#dz-zak", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapBook);
  push("#L-vr", "#L-zak", c.zakIn); show("#L-zak", null, c.sleep + 0.3);
  tl.fromTo("#dz-check", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, c.check);
  {
    const head = [...$("#L-zak").querySelectorAll("div")].find((d) => d.textContent.trim().startsWith("Vidimo se") && d.children.length <= 3);
    stripe(head, c.zhStripe, 0.5, { hold: 0.2 });
  }
  stripe("#dz-dan", c.danStripe, 0.45, { hold: 0.12 });
  stripe("#dz-vrijeme", c.vrStripe, 0.45, { hold: 0.22 }); // gone before the screen sleeps

  /* ---- v07: the screen sleeps → lock screen, Thursday 18:00 → the reminder ---- */
  move("#black", { opacity: 0 }, { opacity: 1 }, c.sleep, 0.2, "power1.in");
  show("#L-lock", c.sleep + 0.2, c.unlock + 0.6);
  move("#black", { opacity: 1 }, { opacity: 0 }, c.sleep + 0.25, 0.35, "power1.out");
  tl.set(ph.status.querySelector(".tm"), { opacity: 0 }, c.sleep + 0.2);
  gsap.set("#nf", { y: -40, opacity: 0 });
  move("#nf", { y: -40, opacity: 0 }, { y: 0, opacity: 1 }, c.notif, 0.45, "power3.out");
  stripe("#nf-tx", c.nStripe, 0.6, { hold: 0.4 });

  /* ---- v08: unlock → Početna with the booking → the Termini tab → Pomjeri / Otkaži ---- */
  // round 2: the lock clock + the reminder fade first, THEN the wallpaper slides up (round 1: "18:00" ran into the status bar's
  // "18:01" and the notification slid under the Dynamic Island); the status-bar time comes back after the slide
  tl.to(["#L-lock .ld", "#L-lock .lt", "#nf"], { opacity: 0, duration: 0.16, ease: "power1.in" }, c.unlock);
  show("#L-booked", c.unlock + 0.12, c.tmIn + 0.15);
  move("#L-lock", { y: 0 }, { y: -844 }, c.unlock + 0.12, 0.42, "power2.in");
  tl.set("#tm-b", { opacity: 0 }, c.unlock); tl.set("#tm-c", { opacity: 1 }, c.unlock);
  tl.fromTo(ph.status.querySelector(".tm"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.unlock + 0.56);
  tap(pTab, c.tapTab);
  // the tab switch: the hero card stays exactly where it is (aligned above), Početna's header slides out, Termini's slides in
  tl.to(HEAD_B, { opacity: 0, x: -24, duration: 0.15, ease: "power1.in" }, c.tmIn);
  show("#L-tm", c.tmIn + 0.15, null);
  tl.fromTo(HEAD_T, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, c.tmIn + 0.15);
  tl.fromTo("#dz-until", { opacity: 0 }, { opacity: 0.7, duration: 0.3, ease: "power1.out", immediateRender: false }, c.tmIn + 0.3);
  stripe("#dz-pomjeri", c.pStripe, 0.45, { hold: 0.3 });
  stripe("#dz-otkazi", c.oStripe, 0.45, { hold: 0.45 });

  /* ---- S9: back in the shop, the same mirror (round 2: tighter, the counter ≤ 20 % of the frame) ---- */
  {
    const V0 = frame({ x: 580, y: 760 }, { x: 540, y: 1052 }, 1.35), V1 = frame({ x: 574, y: 752 }, { x: 540, y: 1052 }, 1.4);
    move("#shopcam", V0, V1, c.shop2, c.endIn - c.shop2, "sine.inOut");
    // Mirza is already in the chair (round 1 dropped him in in 8 frames: a sped-up character); he looks up to Kenan, Kenan smiles
    gsap.set(".kn9-iris", { x: -5, y: 2 }); gsap.set(".mz9-iris", { x: 2, y: -1 });
    tl.fromTo(".mz9-iris", { x: 2, y: -1 }, { x: 5, y: -3, duration: 0.5, ease: "sine.inOut", immediateRender: false }, c.shop2 + 0.5);
    tl.fromTo("#kn9-ms", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.inOut", immediateRender: false }, c.smile);
    tl.fromTo("#kn9-mn", { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "power1.inOut", immediateRender: false }, c.smile);
    gsap.set("#kn9-eyes", { svgOrigin: "0 4" });
    tl.fromTo("#kn9-eyes", { scaleY: 1 }, { scaleY: 0.1, duration: 0.07, ease: "power1.in", yoyo: true, repeat: 1, immediateRender: false }, c.shop2 + 0.9);
  }

  /* ================= end card: the chair draws itself, "Chairo", two lines, chairo.app ================= */
  {
    const E = Z.endCard;
    $("#e-word").textContent = E.word; $("#e-l0").textContent = sub(E.lines[0]); $("#e-l1").textContent = sub(E.lines[1]); $("#e-url").textContent = E.url;
    const strokes = [...document.querySelectorAll("#e-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const t0 = c.logoDraw, span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    const ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005; // never a loose round-cap dot: visible once ≥ 60 units long
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo("#e-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
    fadeIn("#e-word", c.endWord, 0.45, 28);
    fadeIn("#e-l0", c.endLines, 0.45, 28);
    fadeIn("#e-l1", c.endLine2, 0.45, 28);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
    move("#e-wrap", { scale: 1 }, { scale: 1.035 }, c.endIn, TOTAL - c.endIn, "sine.inOut"); // the card never sits still
  }

  /* ================= subtitles (story only: v01–v03, v09) ================= */
  {
    const host = $("#caps");
    /* round 2: (1) the first chunk is up from frame 0 (the thumbnail carries the line); (2) a chunk never crosses a hard cut: its
       fade has FINISHED one frame before the cut; (3) y per scene: in the hook it sits over the people (the ringing phone is lower,
       on the counter), wherever the hand-held phone is in the shot it sits below the hand (y 1392, above the 420 px Reels band) */
    const CUTS = [c.cutMsg, c.mirror, c.shop2, c.endIn], F = 1 / 30;
    T.caps.forEach(([a, b, text], i) => {
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.style.top = `${a < c.cutMsg - 0.2 ? 1150 : 1396}px`;
      w.innerHTML = `<div class="cap">${esc(text)}</div>`;
      host.appendChild(w);
      for (const h of CUTS) { if (h > a + 0.2 && h < b + 0.1) b = Math.min(b, h - F); if (h >= a - 0.001 && h < a + 0.2) a = h; } // never a frame in the old scene
      // back-to-back chunks (same line, no cut between) swap in ONE frame: no fade dip, no empty frame between them
      const prev = T.caps[i - 1], next = T.caps[i + 1];
      const joinPrev = prev && a - prev[1] < 0.12 && !CUTS.some((h) => h > prev[1] - 0.2 && h <= a + 0.01);
      const joinNext = next && next[0] - b < 0.12 && !CUTS.some((h) => h > b - 0.2 && h <= next[0] + 0.01);
      if (a < 0.25) gsap.set(w, { autoAlpha: 1 });
      else if (joinPrev) tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a);
      else tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: "power1.out", immediateRender: false }, a);
      if (joinNext) tl.fromTo(w, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, next[0]);
      else tl.to(w, { autoAlpha: 0, duration: 0.1, ease: "power1.in" }, Math.max(a + 0.2, b - 0.1));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
