/* "Kako radi" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).

   S1 the shop (frame 0: Kenan mid-cut, the shop phone buzzing on the counter, nobody picks up)
   S2 Mirza's phone, floating in the centre over his (out of focus) room: the chat with the shop, his question "Viđeno", no reply
   S3 the turn: the chat dissolves, the phone glides out, "Chairo" builds, a thin bar draws under it
   S4 the shop mirror: the printed code card ("Kod salona" + the shop's code); his phone rises on "Pronađi svoj salon", the code is
      typed into "Kod salona" → Nastavi → "Je li ovo tvoj salon?" → Pridruži se → Početna ("Dobro došli u salon …"); the camera pushes in
   S5–S8 match cut to the app stage (same phone, same spot): Zakaži termin → Kenan → Fade + brada → Pet 9. → 17:30 →
      Zakazano → lock screen, the reminder the evening before → Termini: Pomjeri / Otkaži
   S8b (round 13) web booking: app switch to a generic browser → chairo.app/book/<code> typed → the booking page (frizer → usluga →
      dan i vrijeme → "Termin je zakazan")
   S9 back in the shop, the same mirror: Mirza sits down in Kenan's chair, Kenan smiles
   end card (round 5): a collaboration lockup "{shop} × Chairo" (the two marks meet and lock, the chair draws itself), then
      "Kod salona: {code}", "Termine sad zakazuješ u aplikaciji Chairo", chairo.app (round 6: the shop's sign plate × the mark)

   Seek-safe (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout, no callbacks that depend
   on the previous frame. Anything computed per frame is baked into keyframes (bake()). The phone root moves with GSAP only. */
(function () {
  const Z = window.Z;
  // 2026-12-08: a shop with lang (e.g. "en") swaps the copy (config.js Z.applyLang; the build did the same for the voice + cues)
  if (Z.shop && Z.shop.lang && Z.applyLang) Z.applyLang(Z.shop.lang);
  const T = Z.T, c = T.cues, DZ = window.DZ, Fit = window.Fit;
  // tr("Bosnian text") → the active language's text (identity in Bosnian); translateDom does every text node under a root
  const I18N = Z.i18n || {}, I18P = Z.i18nPrefix || [];
  const tr = (s) => { if (Z.lang !== "en" && Z.lang !== "sl") return s; if (I18N[s] != null) return I18N[s]; for (const [a, b] of I18P) if (s.startsWith(a)) return b + s.slice(a.length); return s; };
  const translateDom = (root) => {
    if (Z.lang !== "en") return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    for (const n of nodes) {
      const raw = n.nodeValue, t = raw.trim(); if (!t) continue;
      // "Vidimo se<br>u <span>petak</span> u 17:30": the "u" before the day is "on", the one before the time "at"
      let e = t === "u" && n.nextSibling && n.nextSibling.textContent.trim() === "petak" ? "on" : tr(t);
      for (const [bs, en] of Object.entries(Z.names || {})) e = e.replace(new RegExp("(^|[^\\p{L}])" + bs + "(?![\\p{L}])", "gu"), "$1" + en); // round 21: English names
      if (e !== t) n.nodeValue = raw.replace(t, e);
    }
  };
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const TOTAL = T.total;
  /* round 5: one version per shop (config.shops, picked at build time → timing.js sets Z.shop). The address is optional: without
     it the app hides the "Upute do salona" row and "Gdje" shows the shop name (booking-flow-modal.tsx: businessAddress ?? businessName) */
  const SHOP = Z.shop, A = Z.app, CODE = String(SHOP.code).toUpperCase(), WHERE = SHOP.address || SHOP.name;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const sub = (s) => s.replaceAll("{shop}", SHOP.name).replaceAll("{address}", WHERE).replaceAll("{code}", CODE);
  // the app's no-photo shop mark (shop-photo.tsx: a black tile with the cream StoreIcon) instead of the board's invented "BRKO" badge
  const STORE = (col, sz = 20) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6"/><path d="M3 10c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/></g></svg>`;
  const TILE = `<span class="shoptile" style="width:28px;height:28px;border-radius:9px;background:#0b0b0b;box-shadow:inset 0 0 0 1px rgba(242,239,230,.16);display:flex;align-items:center;justify-content:center;flex-shrink:0">${STORE("#F2EFE6", 16)}</span>`;
  const swap = (h) => h.replace(/<svg viewBox="0 0 100 100" width="28" height="28" aria-label="Brko Barber logo"[\s\S]*?<\/svg>/g, TILE)
    .replaceAll("Brko Barber", esc(SHOP.name)).replaceAll("Ferhadija 12", esc(WHERE));
  // the largest font size ≤ max at which `text` fits `w` px (lib/fit.js: measured glyph widths, no font-load race)
  const fit = (text, font, max, w, lsEm) => Fit.px(text, font, max, w, lsEm);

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

  /* ================= the printed code card on the mirror (round 5: the shop's CODE, no QR anywhere) =================
     "Kod salona" + the code big (Plus Jakarta Sans 800, tracked, auto-fitted to the card for 4–10+ characters) + "Zakaži preko Chairo" */
  const CARD = { x: 345, y: 420, rot: -3, w: 196, h: 150 }; // round 5: a wider card (long codes), moved so the hook / closing frames keep it whole
  function codeCard() {
    const W2 = CARD.w / 2, H2 = CARD.h / 2, M = Z.mirrorCard, LS = 0.06;
    const fs = fit(CODE, "Plus Jakarta Sans|800", 40, CARD.w - 26, LS);
    const logo = [...document.querySelectorAll("#e-logo path")].map((p) => `<path d="${p.getAttribute("d")}"/>`).join("");
    // round 6: the foot is the brand itself (the chair mark + "Chairo"), no verb ("preko Chairo" was ungrammatical)
    const footW = Fit.w(M.foot, "Plus Jakarta Sans|800", 16, -0.4), lx = -(footW + 23) / 2;
    return `<g id="codecard" transform="translate(${CARD.x} ${CARD.y}) rotate(${CARD.rot})">
      <rect x="${-W2 + 2}" y="${-H2 + 4}" width="${CARD.w}" height="${CARD.h}" rx="8" fill="#000" opacity=".16"/>
      <rect x="${-W2}" y="${-H2}" width="${CARD.w}" height="${CARD.h}" rx="8" fill="#FBF8F1"/>
      <rect x="${-W2 + 14}" y="${-H2 - 10}" width="38" height="18" rx="3" fill="#F3E6B0" opacity=".85" transform="rotate(-14 ${-W2 + 33} ${-H2 - 1})"/>
      <rect x="${W2 - 52}" y="${-H2 - 10}" width="38" height="18" rx="3" fill="#F3E6B0" opacity=".85" transform="rotate(12 ${W2 - 33} ${-H2 - 1})"/>
      <text x="0" y="-35" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="15" fill="#141414" fill-opacity=".62" letter-spacing="-0.2">${esc(M.label)}</text>
      <text x="${(fs * LS) / 2}" y="${(10 + fs * 0.36).toFixed(1)}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="${fs}" fill="#141414" letter-spacing="${(fs * LS).toFixed(2)}">${esc(CODE)}</text>
      <path d="M${-W2 + 16} 38 H${W2 - 16}" stroke="#141414" stroke-opacity=".14" stroke-width="1.5"/>
      <svg x="${lx}" y="46" width="18" height="16" viewBox="232 262 560 500" fill="none" stroke="#141414" stroke-width="58" stroke-linecap="round" stroke-linejoin="round">${logo}</svg>
      <text x="${lx + 23}" y="60" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#141414" letter-spacing="-0.4">${esc(M.foot)}</text></g>`;
  }
  /* the shop's sign over the mirror (round 5: "show the barbershop's name"): a painted wooden lettering board, the name in cream
     capitals (auto-fitted; a long name goes on two lines), a thin brass inlay. Seen in the hook and the closing shot. */
  const SIGN = { x: 520, y: 104, w: 440, h: 92 };
  /* round 6: the sign plate is the shop's MARK (the wall sign and the end card's lockup use the same drawing): dark green, a
     brass inlay, the name in cream capitals. k = scale (the wall sign = 1). lines/fs: the name's layout (signLayout). */
  const SIGN_F = "Plus Jakarta Sans|800", SIGN_LS = 0.07;
  function signLayout(inner, maxOne, minOne, maxTwo) {
    const name = SHOP.name.toUpperCase();
    let lines = [name], fs = fit(name, SIGN_F, maxOne, inner, SIGN_LS);
    if (fs < minOne && /\s/.test(name.trim())) { lines = Fit.split(name); fs = Math.min(...lines.map((l) => fit(l, SIGN_F, maxTwo, inner, SIGN_LS))); }
    return { lines, fs };
  }
  function plate(x, y, w, h, k, { lines, fs }) {
    const lh = fs * 1.04, y0 = y - (lines.length - 1) * lh / 2 + fs * 0.36;
    const txt = lines.map((l, i) => `<text x="${x + (fs * SIGN_LS) / 2}" y="${(y0 + i * lh).toFixed(1)}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="${fs}" letter-spacing="${(fs * SIGN_LS).toFixed(2)}" fill="#F3E9D2">${esc(l)}</text>`).join("");
    return `<rect x="${x - w / 2 + 6 * k}" y="${y - h / 2 + 10 * k}" width="${w}" height="${h}" rx="${10 * k}" fill="#000" opacity=".18"/>
      <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${10 * k}" fill="#22302B"/>
      <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${6 * k}" rx="${3 * k}" fill="#fff" opacity=".1"/>
      <rect x="${x - w / 2 + 9 * k}" y="${y - h / 2 + 9 * k}" width="${w - 18 * k}" height="${h - 18 * k}" rx="${6 * k}" fill="none" stroke="${Z.colors.brass}" stroke-width="${2.5 * k}" opacity=".9"/>
      ${txt}`;
  }
  function shopSign() {
    const { x, y, w, h } = SIGN;
    return `<g id="shopsign">
      <path d="M${x - w * 0.32} ${y - h / 2} L${x - w * 0.36} ${y - h / 2 - 40} M${x + w * 0.32} ${y - h / 2} L${x + w * 0.36} ${y - h / 2 - 40}" stroke="#3A2A1E" stroke-width="4" stroke-linecap="round"/>
      <circle cx="${x - w * 0.36}" cy="${y - h / 2 - 40}" r="6" fill="${Z.colors.brass}"/><circle cx="${x + w * 0.36}" cy="${y - h / 2 - 40}" r="6" fill="${Z.colors.brass}"/>
      ${plate(x, y, w, h, 1, signLayout(w - 56, 50, 34, 34))}</g>`;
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
    // the big brass mirror (arched), the shop's recurring object; the code card is stuck on its upper left, the shop's sign above it
    s += `<defs><clipPath id="glass"><path d="M108 1122 V460 A292 292 0 0 1 692 460 V1122 Z"/></clipPath></defs>
      <path d="M86 1150 V460 A314 314 0 0 1 714 460 V1150 Z" fill="#000" opacity=".14" transform="translate(6 10)"/>
      <path d="M80 1150 V460 A320 320 0 0 1 720 460 V1150 Z" fill="${C.brass}"/>
      <path d="M92 1140 V460 A308 308 0 0 1 708 460 V1140" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4"/>
      <path d="M108 1122 V460 A292 292 0 0 1 692 460 V1122 Z" fill="#9C7A3C"/>
      <g clip-path="url(#glass)"><rect x="100" y="150" width="600" height="980" fill="#C9D7D3"/>
        <rect x="100" y="760" width="600" height="370" fill="#B9A397" opacity=".42"/>
        ${(() => { /* round 7: the room behind the camera, reflected: the same brass rail + tile wainscot, smaller (further away) and
           washed out by the glass — it fills the mirror's lower part now that the chair is not in the S4 frames */
          let r = `<rect x="100" y="930" width="600" height="200" fill="#5E8C84" opacity=".34"/><rect x="100" y="922" width="600" height="9" fill="${C.brass}" opacity=".5"/>`;
          for (let k = 0; k < 7; k++) { const y = 931 + k * 30; r += `<path d="M100 ${y} H700" stroke="#E9E1CF" stroke-opacity=".22" stroke-width="2"/>`;
            for (let x = 100 + (k % 2) * 30; x < 700; x += 60) r += `<path d="M${x} ${y} V${y + 30}" stroke="#E9E1CF" stroke-opacity=".22" stroke-width="2"/>`; }
          return r; })()}
        <path d="M150 760 L290 760 L640 240 L500 240 Z" fill="#fff" opacity=".2"/><path d="M330 760 L380 760 L700 290 L650 290 Z" fill="#fff" opacity=".14"/></g>
      <path d="M108 1122 V460 A292 292 0 0 1 692 460 V1122" fill="none" stroke="#7E5F2B" stroke-width="5"/>
      <rect x="60" y="1132" width="680" height="26" rx="6" fill="#9C7A3C"/><rect x="60" y="1132" width="680" height="6" rx="3" fill="#fff" opacity=".25"/>
      ${codeCard()}${shopSign()}`;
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
      /* v4: no hand on Mirza's shoulder (round 2–3's sleeve floated off the body and the hand read as a clump). Kenan stands
         just behind the chair, to Mirza's left, both arms down along his sides (hands below the counter, like his other arm);
         Mirza sits in front of him, so Kenan's right arm passes behind Mirza's shoulder. */
      k = k.replace(arm([[912, 636], [930, 880], [940, 1110]], 0, K, 44), arm([[912, 636], [930, 880], [940, 1110]], 0, K, 44) + arm([[548, 640], [532, 880], [526, 1110]], 0, K, 44));
      s += `<g id="g-s9"><g id="g-ken9">${k}</g><g id="g-mirza">${m}</g></g>`;
    }
    // the reception counter in the foreground (wood), the shop's phone standing on it
    s += `<rect x="-200" y="${COUNTER}" width="1480" height="40" fill="#C49A6C"/><rect x="-200" y="${COUNTER}" width="1480" height="7" fill="#fff" opacity=".22"/>
      <rect x="-200" y="${COUNTER + 40}" width="1480" height="900" fill="#9A6B45"/><rect x="-200" y="${COUNTER + 40}" width="1480" height="16" fill="#000" opacity=".16"/>
      ${Array.from({ length: 60 }, (_, i) => `<rect x="${-200 + i * 26}" y="${COUNTER + 56}" width="13" height="900" fill="#000" opacity=".09"/><rect x="${-200 + i * 26 + 13}" y="${COUNTER + 56}" width="3" height="900" fill="#fff" opacity=".08"/>`).join("")}`;
    // (round 2: the brass strip low on the counter is gone: it read as a light seam across the hook frame)
    // a cup and a comb on the counter (they don't move)
    // v4: moved right (+100): at x 120 only the cup's handle was in the hook / closing frames, a cropped "P" at the left edge
    s += `<rect x="220" y="${COUNTER - 70}" width="70" height="74" rx="10" fill="#F2EFE6"/><path d="M290 ${COUNTER - 54} C316 ${COUNTER - 54} 316 ${COUNTER - 20} 290 ${COUNTER - 20}" stroke="#F2EFE6" stroke-width="10" fill="none"/>
      <rect x="340" y="${COUNTER - 14}" width="130" height="14" rx="4" fill="#2A2A2A"/>`;
    const P = PH0;
    // round 2: palm-sized next to Kenan (round 1 read as a tablet), a silver rim + a lit call screen so it reads on the apron
    const mx = P.x + P.w / 2;
    s += `<g id="shopphone"><defs><linearGradient id="sp-scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55667F"/><stop offset="1" stop-color="#283145"/></linearGradient></defs>
      <path d="M${P.x + 16} ${P.y + P.h - 4} L${P.x + P.w - 16} ${P.y + P.h - 4} L${P.x + P.w - 6} ${COUNTER + 2} L${P.x + 6} ${COUNTER + 2} Z" fill="#2E2E30"/>
      <g id="sp-body"><rect x="${P.x - 2}" y="${P.y - 2}" width="${P.w + 4}" height="${P.h + 4}" rx="17" fill="#A9ABB1"/><rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" rx="15" fill="#101012"/>
        <rect x="${P.x + 4}" y="${P.y + 4}" width="${P.w - 8}" height="${P.h - 8}" rx="11" fill="url(#sp-scr)"/>
        <rect x="${mx - 13}" y="${P.y + 9}" width="26" height="7" rx="3.5" fill="#000"/>
        <g id="sp-call"><text x="${mx}" y="${P.y + 38}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="13.5" fill="#fff" letter-spacing="-0.2">${tr("Dolazni poziv")}</text>
          <circle cx="${mx}" cy="${P.y + 82}" r="21" fill="#8E8E93"/><circle cx="${mx}" cy="${P.y + 76}" r="7.5" fill="#D6D6DA"/><path d="M${mx - 13} ${P.y + 96} C${mx - 12} ${P.y + 85} ${mx + 12} ${P.y + 85} ${mx + 13} ${P.y + 96} Z" fill="#D6D6DA"/>
          <circle cx="${P.x + 25}" cy="${P.y + P.h - 30}" r="13.5" fill="#FF3B30"/><circle cx="${P.x + P.w - 25}" cy="${P.y + P.h - 30}" r="13.5" fill="#34C759"/>
          <path d="M${P.x + 19} ${P.y + P.h - 30} h12 M${P.x + P.w - 31} ${P.y + P.h - 32} q6 7 12 0" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none"/></g></g>
      <g id="sp-waves" stroke="#F2EFE6" stroke-width="5" fill="none" stroke-linecap="round" opacity="0">
        <path d="M${P.x - 12} ${P.y + 70} q-10 32 0 64 M${P.x - 26} ${P.y + 56} q-15 46 0 92"/><path d="M${P.x + P.w + 12} ${P.y + 70} q10 32 0 64 M${P.x + P.w + 26} ${P.y + 56} q15 46 0 92"/></g></g></g>`;
    $("#shop-svg").innerHTML = s;
  }

  /* (v4: no hands and no Mirza-from-behind in the phone shots: the phone floats in the centre over a blurred scene) */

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
    // round 6: the wall reaches up to y −700: the stage rides up to 420 px lower during the push (its line follows the shop's horizon)
    let g = `<rect x="-200" y="-700" width="1480" height="2030" fill="${Z.colors.sage}"/>`;
    for (let x = -180; x < 1280; x += 90) g += `<rect x="${x}" y="-700" width="3" height="2030" fill="#000" opacity=".045"/>`;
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
  const HELP = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="flex:none;margin-top:1px"><g fill="none" stroke="#F2EFE6" stroke-opacity=".7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7"/><circle cx="12" cy="17.2" r=".6" fill="#F2EFE6"/></g></svg>`;
  const LOGO = (sz) => `<svg viewBox="232 262 560 500" width="${sz}" height="${sz}" fill="none" stroke="#F2EFE6" stroke-width="56" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${[...document.querySelectorAll("#e-logo path")].map((p) => `<path d="${p.getAttribute("d")}"/>`).join("")}</svg>`;
  /* round 5: the iOS keyboard (dark, capitals: the field is autoCapitalize "characters") under "Pronađi svoj salon". Built at fixed
     positions so every key's spot is known: KEYS[letter] = { x, y, w, h } in screen points. */
  const KB = { top: 553, h: 291, pitch: 38.2, kw: 33, kh: 42 };
  const KEYS = {};
  const keyboard = () => {
    let h = "";
    const row = (letters, x0, y) => [...letters].forEach((ch, i) => { const x = x0 + i * KB.pitch; KEYS[ch] = { x, y, w: KB.kw, h: KB.kh }; h += `<div class="k" id="k-${ch}" style="left:${x}px;top:${y - KB.top}px;width:${KB.kw}px">${ch}</div>`; });
    row("QWERTYUIOP", 5, KB.top + 8); row("ASDFGHJKL", 5 + KB.pitch / 2, KB.top + 62); row("ZXCVBNM", (390 - (7 * KB.pitch - 5.2)) / 2, KB.top + 116);
    h += `<div class="k fn" style="left:5px;top:116px;width:42px"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 4 L20 12 H15.5 V20 H8.5 V12 H4 Z" fill="#fff"/></svg></div>`;
    h += `<div class="k fn" style="left:343px;top:116px;width:42px"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5 H20 V19 H8 L2 12 Z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 9 L16 15 M16 9 L11 15" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg></div>`;
    h += `<div class="k fn" id="k-123" style="left:5px;top:170px;width:88px">123</div><div class="k" style="left:99px;top:170px;width:192px;font-size:16px">${tr("razmak")}</div><div class="k fn" style="left:297px;top:170px;width:88px">${tr("Idi")}</div>`;
    // the digits a code may carry (4–20 letters, digits or dashes): on iOS they are one layer away; here they light the "123" key
    for (const ch of "0123456789-") KEYS[ch] = { x: 5, y: KB.top + 170, w: 88, h: KB.kh, alt: true };
    return h;
  };
  const kbHTML = keyboard();
  const vfs = fit(CODE, "Inter|600", 30, 300, 0.04); // the typed code (the app: Inter semibold 17 px; 30 px here so it reads in the frame)
  const nameAv = SHOP.name.replace(/[“”"'‘’„]/g, "").trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  ph.content.innerHTML = `
    <div class="lay" id="L-chat"><div class="ch">
      <div class="hd"><svg class="bk" width="14" height="24" viewBox="0 0 14 24" aria-hidden="true"><path d="M12 2 L3 12 L12 22" fill="none" stroke="#FF5A36" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <div class="av">${esc(nameAv)}</div><div class="nm" style="font-size:${fit(SHOP.name, "Inter|700", 20, 270, -0.015)}px${SHOP.address ? "" : ";top:73px"}">${esc(SHOP.name)}</div>${SHOP.address ? `<div class="st">${esc(SHOP.address)}</div>` : ""}</div>
      <div class="day"><span>${tr("Danas")}</span></div>
      <div class="bb" id="bb">${esc(Z.chat.out)}<span class="tm">${Z.chat.at}</span></div>
      <div class="bb" id="bb2" style="opacity:0">${esc(Z.chat.out2)}<span class="tm">${Z.chat.at2}</span></div>
      <div class="seen" id="seen">${esc(Z.chat.seen)}</div>
      <div class="bar"><div class="fld">${tr("Poruka")}</div><div class="snd"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
    </div></div>
    <div class="lay" id="L-join"><div class="dk">
      <div class="ttl">${esc(A.join.title)}</div>
      <div class="jintro">${esc(A.join.intro)}</div>
      <div class="jfield"><div class="jlab">${esc(A.join.codeLabel)}</div>
        <div class="jval" style="font-size:${vfs}px"><span id="jph">${esc(A.join.placeholder)}</span>${[...CODE].map((ch, i) => `<span class="jch" id="jch${i}" style="display:none">${esc(ch)}</span>`).join("")}<span id="caret"></span></div></div>
      <div class="jnote">${HELP}<span>${esc(A.join.noCode)}</span></div>
      <div class="btn" id="j-next">${esc(A.join.next)}</div>
      <div id="kb">${kbHTML}</div>
      <div id="sheet-dim"></div>
      <div id="sheet"><div class="grab"></div>
        <div style="font-size:13px;opacity:.6">${esc(A.join.label)}</div>
        <div style="font-size:24px;font-weight:700;letter-spacing:-.5px;margin-top:4px">${esc(A.join.confirm)}</div>
        <div class="glass" style="margin-top:16px;border-radius:20px;padding:14px;display:flex;align-items:center;gap:12px">
          <span style="width:44px;height:44px;border-radius:14px;background:#F2EFE6;display:flex;align-items:center;justify-content:center;flex:none">${STORE("#141414")}</span>
          <div style="min-width:0"><div style="font-size:${fit(SHOP.name, "Inter|700", 16, 262)}px;font-weight:700;white-space:nowrap">${esc(SHOP.name)}</div>${SHOP.address ? `<div style="font-size:13px;opacity:.6;margin-top:1px">${esc(SHOP.address)}</div>` : ""}</div></div>
        <div style="margin-top:12px;font-size:13px;line-height:1.45;opacity:.6">${esc(A.join.message)}</div>
        <div style="position:absolute;left:18px;right:18px;bottom:56px;display:flex;flex-direction:column;gap:10px">
          <div class="btn" id="j-yes" style="background:#515151;color:#fff;white-space:nowrap;font-size:${fit(sub(A.join.yes), "Inter|600", 17, 322, -0.012)}px">${esc(sub(A.join.yes))}</div>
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
      <div id="nf"><span class="ch-ic">${LOGO(26)}</span><div class="tx" id="nf-tx"><div class="h"><span>${esc(A.reminder.title)}</span><span>${tr("sada")}</span></div><div class="m">${esc(A.reminder.body)}</div></div></div>
    </div></div>
    <div id="black"></div>`;
  translateDom(ph.content);
  const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);
  /* round 5: the selected shop in the board screens. (1) the header: the shop's name next to the no-photo tile, fitted to the space
     left by the right-hand cluster; (2) the welcome chip "Dobro došli u salon <shop>" fitted to the hero card; (3) no address →
     the "<address> / Upute do salona" row goes (home.tsx renders it only `if (address)`). */
  document.querySelectorAll(".shoptile").forEach((t) => { const s = t.parentElement; s.style.fontSize = `${fit(SHOP.name, "Plus Jakarta Sans|700", 16, 206)}px`; s.style.whiteSpace = "nowrap"; });
  ph.content.querySelectorAll("span").forEach((s) => { if (s.children.length === 0 && s.textContent.startsWith(tr("Dobro došli u salon ").trim())) { s.style.fontSize = `${fit(s.textContent, "Plus Jakarta Sans|600", 13, 300)}px`; s.style.whiteSpace = "nowrap"; } });
  if (!SHOP.address) ph.content.querySelectorAll("div").forEach((d) => { if (d.children.length === 0 && d.textContent.trim() === tr("Upute do salona")) { const row = d.parentElement.parentElement; if (row && row.classList.contains("r")) row.remove(); } });
  // "Gdje" on Zakazano shows the address, or the shop's name when there is none (fitted next to the "Upute" chip)
  ph.content.querySelectorAll("#L-zak div").forEach((d) => { if (d.children.length === 0 && d.textContent === WHERE && d.previousElementSibling && d.previousElementSibling.textContent === tr("Gdje")) d.style.fontSize = `${fit(WHERE, "Plus Jakarta Sans|700", 16, 214)}px`; });

  // positions inside the screen (phone points), measured before anything is transformed
  const C0 = ph.content.getBoundingClientRect();
  const P = (sel) => { const r = (typeof sel === "string" ? $(sel) : sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2, w: r.width, h: r.height }; };
  /* round 2: the booking's date comes from config (the board says "Petak, 9. oktobar"); the Termini header is laid out so its hero
     card sits at EXACTLY the same y as on Početna (round 1 jumped ~20 px on the tab switch) */
  $("#L-zak").querySelectorAll("span").forEach((e) => { if (e.textContent.trim() === "Petak, 9. oktobar") e.textContent = A.bookDate; }); // (a date: not in the i18n table → config app.bookDate)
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
  const pYes = P("#j-yes"), pNext = P("#j-next"), pZak = P("#dz-zakazi"), pKenan = P("#dz-kenan"), pKname = P("#dz-kname"), pN1 = P("#dz-n1"), pN2 = P("#dz-n2"), pBook = P("#dz-zak"), pTab = P("#dz-tab-termini");
  const pNf = P("#nf"), pDan = P("#dz-dan"), pPom = P("#dz-pomjeri"), pOtk = P("#dz-otkazi"), pSband = P("#dz-sband"), pTband = P("#dz-tband");

  /* ---------------- taps, swipes, stripes ---------------- */
  function tap(p, t, out = 0.04, outD = 0.08) { // round 17: 0.1 / 0.1 → 0.04 / 0.08: the screen now moves at once, the dot must not ride along; // out / outD: when (after the press) and how fast the dot lifts off
    tl.set(touch, { x: p.x, y: p.y }, t - 0.1); // round 17: the finger lands 0.1 s before the press (was 0.2: with the late screen it read as a pause)
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.08, ease: "power2.out", immediateRender: false }, t - 0.1);
    tl.to(touch, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
    tl.to(touch, { opacity: 0, duration: outD, ease: "power1.in" }, t + out);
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
    move(to, { x: 390 }, { x: 0 }, t, 0.34, "power3.out"); // round 8: 0.42 → 0.34 s
    move(from, { x: 0 }, { x: -110 }, t, 0.34, "power3.out");
    $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
  }
  /* the white stripe (round 6, the house stripe): a bright, soft-edged, slightly skewed white band (≈ 55 %) that PASSES across the
     row from left to right and leaves on the right — it never rests on the text (round 5's resting band read as a grey selection
     box). It is drawn BEHIND the text (z −1 inside the isolated, clipped row), so the text keeps its full colour. o.alpha: the band's
     peak opacity (a filled button gets a lighter band so its white label keeps its contrast while the band passes). */
  let nWave = 0;
  function stripe(sel, t, d, o = {}) {
    const el = typeof sel === "string" ? $(sel) : sel, w = document.createElement("span");
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    const Wd = el.offsetWidth, Hd = el.offsetHeight, BW = clamp(Math.round(Hd * 1.6 + 40), 70, 120);
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`;
    if (o.alpha) w.style.setProperty("--wo", String(o.alpha));
    const PADY = o.pad ? 12 : 0, PADX = o.pad ? 26 : 0;
    if (o.pad) {
      /* a row without its own fill (a label, the headline, a table row): the band runs in a clip a little BIGGER than the row
         (soft top / bottom edges via a mask), behind the row's text — a sheen passing, not a box the size of the text */
      const P0 = el.offsetParent, clip = document.createElement("div");
      let ox = 0, oy = 0; for (let e = el; e && e !== P0; e = e.offsetParent) { ox += e.offsetLeft; oy += e.offsetTop; }
      P0.style.isolation = "isolate"; if (getComputedStyle(P0).position === "static") P0.style.position = "relative";
      clip.style.cssText = `position:absolute;left:${ox - PADX}px;top:${oy - PADY}px;width:${Wd + 2 * PADX}px;height:${Hd + 2 * PADY}px;overflow:hidden;z-index:-1;pointer-events:none;` +
        (() => { const v = `linear-gradient(180deg,transparent,#000 ${PADY + 2}px,#000 calc(100% - ${PADY + 2}px),transparent)`, h = `linear-gradient(90deg,transparent,#000 ${PADX}px,#000 calc(100% - ${PADX}px),transparent)`;
          return `-webkit-mask-image:${v},${h};-webkit-mask-composite:source-in;mask-image:${v},${h};mask-composite:intersect`; })();
      w.style.top = "0px"; w.style.bottom = "0px";
      clip.appendChild(w); P0.appendChild(clip);
    } else { el.style.isolation = "isolate"; el.style.overflow = "hidden"; el.appendChild(w); }
    const skew = (Hd + 24) * Math.tan(18 * Math.PI / 180) + PADX; // the skewed band's lean: start / end fully outside the row
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none", immediateRender: false }, t);
    tl.fromTo(w, { x: -BW - skew - 4 }, { x: Wd + 2 * PADX + skew + 4, duration: d, ease: o.ease || "sine.inOut", immediateRender: false }, t);
    tl.set(w, { opacity: 0 }, t + d + 0.01);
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
  // the phone's framings (rig = phone centre; #rig sits at 540, 960).
  /* v4: no hand. In the story shots the phone FLOATS in the centre of the frame (full phone with margin: top ≈ 380, bottom ≈ 1330,
     the subtitle box below it at y 1396), a slight 3D turn, a soft shadow behind it, the scene behind it out of focus. */
  /* round 6: the messenger is pushed in: the phone ≈ 58–60 % of the frame width (scale 1.56 → 1.62; top 198 → 180, the whole
     phone in frame); the subtitle box (y 1396) sits over the phone's empty input bar, the bubbles end above it */
  const FLOAT = { x: 0, y: -104, scale: 1.56, rotation: -1.2, rotationY: -5 }, FLOAT2 = { x: 0, y: -96, scale: 1.62, rotation: -0.6, rotationY: -3 };
  const FLOAT4 = { x: 0, y: -104, scale: 1.1, rotation: 1.0, rotationY: 5 }, FLOAT4b = { x: 0, y: -112, scale: 1.14, rotation: 0.4, rotationY: 3 };
  // round 5: the phone comes up closer than in the messenger (the typed code must read): 1.26, then creeps to 1.3 while he types
  // (top ≈ 288, bottom ≈ 1385: the subtitle box at 1396 stays clear of the turned phone's lower corner)
  // round 6: the phone comes up RIGHT of centre (x +150) so the code card stays readable beside it, left, at the field's height
  // round 7: a little smaller and lower (1.26 → 1.18, creeping to 1.21; centre y 836 → 860): top ≈ 336, bottom ≈ 1384, the code field
  // ≈ y 590 (beside the card), the keyboard ≈ 900–1190 around the frame centre
  const FLOATR = { x: 150, y: -100, scale: 1.18, rotation: 1.0, rotationY: 4.5 }, FLOATT = { x: 150, y: -100, scale: 1.21, rotation: 0.3, rotationY: 2.5 };
  // depth of field on the scene behind the phone (the .focus wrappers): sharp → out of focus, a touch darker and less saturated
  // (MID, round 6: the mirror while he types — only a little soft, so the card's code still reads next to the typed one)
  const SHARP = { filter: "blur(0px) brightness(1) saturate(1)" }, SOFT = { filter: "blur(18px) brightness(0.84) saturate(0.78)" };
  const MID = { filter: "blur(2.5px) brightness(0.93) saturate(0.9)" };
  /* the app stage (round 2): framings keep the phone TOP at a fixed margin (never pushed against the frame top), the scale says how
     close we are; taps and the bottom menu stay at y ≤ ~1340 (round 1 had them at 1450–1500, under the Reels caption gradient). */
  const TOP = 118;
  const stageF = (pt, s, ry = 0) => ({ x: pt ? clamp(-(pt.x - 195) * s * 0.3, -70, 70) : 0, y: TOP + 422 * s - 960, scale: s, rotation: 0, rotationY: ry });
  const ST0 = stageF(null, 1.5);
  gsap.set("#rig", Object.assign({ transformPerspective: 2400 }, FLOAT, { y: 1400 }));
  gsap.set(["#shopfocus", "#roomfocus"], SHARP);
  gsap.set("#shopcam", { x: 0, y: 0, scale: 1 });

  // scenes
  show("#sc-shop", null, c.cutMsg); show("#sc-shop", c.mirror, c.stage); show("#sc-shop", c.shop2, c.endIn);
  show("#sc-room", c.cutMsg, c.mirror);
  // the app stage DISSOLVES in behind the phone during the push (round 1: a hard background cut under a continuous phone)
  /* the app stage SLIDES UP over the (blurred) shop behind the phone — an opaque wipe, never a crossfade. v4: there is no hand to
     wait for, so the wipe runs DURING the camera's push into the phone, in step with it (one continuous eased move). */
  const STG = c.stage - c.stageIn;
  show(["#sc-stage", "#shadow"], STG, c.shop2);
  /* round 6: no wipe (its top edge read as the wall line jumping up): the stage CROSS-BLURS in over the blurred shop — it fades up
     already soft (the shop's blur), its wall/floor line riding on the shop's horizon (S4 block), then comes into focus */
  gsap.set("#stagefocus", Object.assign({ opacity: 0 }, SOFT));
  move("#stagefocus", { opacity: 0 }, { opacity: 1 }, STG, c.stageIn, "sine.inOut");
  move("#stagefocus", SOFT, SHARP, c.stage - 0.12, 0.45, "power2.inOut");
  show("#rig", c.cutMsg, c.shop2);
  show("#sc-end", c.endIn);
  // who is in the shop when: S1 Kenan mid-cut on a client · S4 Mirza (his back, foreground) at the mirror · S9 Mirza + Kenan
  show("#g-s1", null, c.cutMsg); gsap.set("#g-s9", { autoAlpha: 0 }); show("#g-s9", c.shop2);
  tl.set("#sp-call", { opacity: 0 }, c.cutMsg);
  show("#shopphone", null, c.mirror); // round 6: only in the hook (S4 / S9 are other moments; in S4 it peeked out beside his phone)

  /* ---- S1: the hook (round 2: tighter — the counter is ≤ 20 % of the frame, Kenan + the client + the ringing phone fill it) ---- */
  {
    const S0 = frame({ x: 580, y: COUNTER }, { x: 540, y: 1562 }, 1.35);
    // round 5: the push ends 62 px lower (1378 → 1440) so the new shop sign over the mirror stays whole at the top of the frame
    const S1 = frame({ x: PH0.x + PH0.w / 2, y: PH0.y + PH0.h / 2 }, { x: 792, y: 1440 }, 1.45);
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
  // v4: the cut lands on the phone floating in front of his room; the room racks out of focus (0.55 s) as the phone drifts closer
  tl.set("#rig", FLOAT, c.cutMsg);
  move("#rig", FLOAT, FLOAT2, c.cutMsg, c.turn - c.cutMsg, "sine.inOut");
  move("#roomfocus", SHARP, SOFT, c.cutMsg + 0.06, 0.45, "power2.inOut");
  move("#fshadow", { opacity: 0 }, { opacity: 1 }, c.cutMsg + 0.06, 0.45, "power2.inOut");
  move("#roomcam", { scale: 1 }, { scale: 1.08 }, c.cutMsg, c.mirror - c.cutMsg, "sine.inOut");
  fadeIn("#seen", c.seen, 0.3, 6);
  /* round 6: a second unanswered bubble: "Halo?" rises in at the bottom, the first bubble moves up by its height (+ the gap),
     "Viđeno" leaves the first one and comes back under "Halo?" (seen too, still no reply). Heights are fixed by the CSS
     (Inter 30 px × 1.2 + the time line + padding = 82.4 px): nothing is measured before the fonts load. */
  {
    const H2 = 15 + 36 + 4 + 14.4 + 13, GAPB = 10;
    tl.to("#seen", { opacity: 0, duration: 0.1, ease: "power1.in" }, c.halo - 0.12); // gone before "Halo?" rises over its spot
    move("#bb", { y: 0 }, { y: -(H2 + GAPB) }, c.halo, 0.3, "power3.out");
    tl.fromTo("#bb2", { opacity: 0, y: 12, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: false }, c.halo);
    tl.fromTo("#seen", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.seen2);
  }
  // v02: the bubbles and "Viđeno" dissolve (no more waiting for an answer); 0.3 s later the phone glides down and away in ONE
  // accelerating move that ends on the frame it has left the picture (the whoosh peaks there: cues.whoosh)
  tl.to(["#bb", "#bb2", "#seen"], { opacity: 0, scale: 0.96, duration: 0.35, ease: "power2.inOut" }, c.dissolve);
  tl.fromTo("#rig", FLOAT2, { y: 1740, rotation: 5, duration: c.turnD, ease: "power2.in", immediateRender: false }, c.turn); // round 6: y 1740 (the bigger phone must clear the frame)
  // (the room stays soft while the veil fades it to plain paper: nothing is sharpened on its way out)
  tl.set("#fshadow", { opacity: 0 }, c.mirror);

  /* ---- S3: "Chairo" builds on plain cream (the room has faded out completely first), the bar draws under it ---- */
  {
    const word = Z.endCard.word;
    $("#tw-word").innerHTML = [...word].map((ch, i) => `<span class="l" id="tw${i}">${ch}</span>`).join("");
    [...word].forEach((_, i) => tl.fromTo(`#tw${i}`, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.42, ease: "power3.out", immediateRender: false }, c.chairo + i * 0.045));
    tl.fromTo("#tw-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.inOut", immediateRender: false }, c.bar);
    move("#veil", { opacity: 0 }, { opacity: 1 }, c.turn + 0.3, c.chairo - 0.06 - (c.turn + 0.3), "sine.inOut");
    /* round 6: the chair mark (the end card's mark) draws itself above the word, stroke by stroke, landing with the last letter;
       the whole lockup pushes in slowly and continuously until the cut (no 2 s still) */
    const tlogo = $("#tw-logo");
    tlogo.innerHTML = [...document.querySelectorAll("#e-logo path")].map((p) => `<path d="${p.getAttribute("d")}"/>`).join("");
    const tps = [...tlogo.querySelectorAll("path")], tlen = tps.map((p) => p.getTotalLength()), tmax = Math.max(...tlen);
    tps.forEach((p, i) => {
      const d = 0.5 * (0.55 + 0.45 * tlen[i] / tmax), ts = c.turnLogo + i * 0.04;
      let u = 0; while (u < 1 && tlen[i] * gsap.parseEase("power3.inOut")(u) < 60) u += 0.005; // no loose round-cap dot
      gsap.set(p, { strokeDasharray: `${tlen[i]} ${tlen[i] + 50}`, strokeDashoffset: tlen[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo(tlogo, { y: 30 }, { y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.turnLogo);
    gsap.set("#turnword", { scale: 0.95 });
    move("#turnword", { scale: 0.95 }, { scale: 1.05 }, c.turnLogo - 0.1, c.mirror - c.turnLogo + 0.1, "none");
  }

  /* ---- S4 (round 5): the code card on the mirror → the phone comes up on "Pronađi svoj salon" → the shop's code is TYPED into
     "Kod salona" → Nastavi → "Je li ovo tvoj salon?" → Pridruži se → Početna ---- */
  {
    /* round 6 camera: M0 → M1 the card, sharp, the frame light (round 7: no chair in these shots, the mirror's reflection fills it)
       → MB as the phone comes up the camera eases back + left so the card sits LEFT of the phone at the code field's height, only a
       little soft (MID), readable while the code is typed → MP the push: the camera moves in and down so the counter's top edge
       (the shop's horizon) lands on the stage's wall/floor line (y 1322); the stage cross-blurs in on that same line. */
    const M0 = frame(CARD, { x: 540, y: 600 }, 2.3), M1 = frame(CARD, { x: 540, y: 592 }, 2.36);
    const MB = frame(CARD, { x: 200, y: 584 }, 1.55), MB2 = frame(CARD, { x: 200, y: 576 }, 1.6);
    const HZ = 1322, MP = frame({ x: 600, y: COUNTER }, { x: 540, y: HZ }, 1.9);
    move("#shopcam", M0, M1, c.mirror, c.phoneUp - c.mirror, "sine.inOut");
    move("#shopcam", M1, MB, c.phoneUp - 0.1, 0.78, "power2.inOut"); // round 8: 1.0 → 0.78 s (the rise is 0.62 s)
    move("#shopcam", MB, MB2, c.phoneUp + 0.68, c.push - c.phoneUp - 0.68, "sine.inOut");
    move("#shopcam", MB2, MP, c.push, c.pushD, "power2.inOut");
    /* round 7: no chair in the mirror / typing shots (scaled down it read as a toy): the mirror glass, its reflected rail + tiles,
       the counter edge and the card fill the frame; the chair is back (full size) for S9, where Mirza sits in it */
    show("#chair", c.stage);
    tl.set("#chair", { autoAlpha: 0 }, c.mirror);
    // the stage's wall/floor line follows the shop's horizon during the push (same ease, same timing): one continuous line
    const hz0 = MB2.y + COUNTER * MB2.scale - HZ;
    gsap.set("#stagecam", { y: 0 });
    tl.fromTo("#stagecam", { y: hz0 }, { y: 0, duration: c.pushD, ease: "power2.inOut", immediateRender: false }, c.push);
    show("#L-join", c.mirror, c.homeIn + 0.45);
    // the code card is sharp and readable first (≈ 1.3 s); then the phone rises into the centre of the frame (after "Prvi put?" has
    // left the screen) and the mirror racks out of focus behind it. The field is focused, the keyboard up (the app's FormField).
    const UP = Object.assign({}, FLOATR, { y: 1560, rotation: 3 });
    tl.set("#rig", UP, c.mirror);
    /* round 7: ONE continuous move, baked per frame: the rise (an out-ease, 1 − (1 − u)^2.5, a touch calmer than power3 over
       phoneUpD + 0.12 s) plus the slow push-in while he types (sine.inOut over the whole window) added on top of it — no settle-and-
       start-again at the join (round 6 chained two tweens there) */
    {
      const T0 = c.phoneUp, T1 = c.push, RD = c.phoneUpD + 0.12, keys = ["x", "y", "scale", "rotation", "rotationY"];
      const rise = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 2.5), creep = (u) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u, 0, 1));
      bake("#rig", T0, T1, (t) => { const a = rise((t - T0) / RD), b = creep((t - T0) / (T1 - T0)), o = {};
        keys.forEach((k) => { o[k] = UP[k] + (FLOATR[k] - UP[k]) * a + (FLOATT[k] - FLOATR[k]) * b; }); return o; }, 60);
    }
    move("#shopfocus", SHARP, MID, c.phoneUp + 0.04, 0.55, "power2.inOut");
    move("#shopfocus", MID, SOFT, c.push, 0.5, "power2.inOut");
    move("#fshadow", { opacity: 0 }, { opacity: 1 }, c.phoneUp + 0.04, 0.55, "power2.inOut");
    // typing: one key per letter (c.keys), the key lights + its iOS pop-up, the letter lands in the field on the same frame
    const kb = $("#kb");
    gsap.set("#j-next", { opacity: 0.4 });
    [...CODE].forEach((ch, i) => {
      const t = c.keys[i], k = KEYS[ch];
      tl.set(`#jch${i}`, { display: "inline" }, t);
      if (!k) return;
      const el = $(k.alt ? "#k-123" : `#k-${ch}`);
      tl.fromTo(el, { backgroundColor: k.alt ? "#3C3C3F" : "#5B5B5E" }, { backgroundColor: "#8C8C91", duration: 0.03, ease: "none", immediateRender: false }, t - 0.03);
      tl.to(el, { backgroundColor: k.alt ? "#3C3C3F" : "#5B5B5E", duration: 0.06, ease: "power1.in" }, t + 0.09);
      if (k.alt) return;
      const pop = document.createElement("div"); pop.className = "kpop"; pop.textContent = ch;
      const pw = k.w + 20, px = clamp(k.x - 10, 2, 388 - pw);
      pop.style.cssText = `left:${px}px;top:${k.y - KB.top - 60}px;width:${pw}px`; kb.appendChild(pop);
      // like iOS: the pop-up is there or not (a 1-frame fade showed a ghost letter over the row above)
      tl.fromTo(pop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, t - 0.03);
      tl.fromTo(pop, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, t + 0.1);
    });
    tl.set("#jph", { opacity: 0 }, c.keys[0]);
    tl.fromTo("#j-next", { opacity: 0.4 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, c.keys[0]);
    // the caret: solid while typing, blinking (soft, ≈ 1 Hz) otherwise; baked per frame (seek-safe)
    bake("#caret", c.mirror, c.sheet + 0.45, (t) => { const last = [c.mirror, ...c.keys].filter((k) => k <= t + 1e-6).pop(), u = t - last; return { opacity: u < 0.45 ? 1 : clamp(0.5 + 3 * Math.cos(2 * Math.PI * (u - 0.45) / 1.05), 0, 1) }; }, 15);
    // Nastavi → the keyboard goes down as the confirm sheet comes up (it stays readable 1.25 s before the tap)
    tap({ x: pNext.x + 92, y: pNext.y + 4 }, c.tapNext); // round 6: right of the label, so "Nastavi" stays readable under the finger
    tl.to("#j-next", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapNext);
    move(["#kb", "#j-next"], { y: 0 }, { y: KB.h + 12 }, c.sheet - 0.04, 0.26, "power2.in");
    gsap.set("#sheet", { y: 470 });
    move("#sheet", { y: 470 }, { y: 0 }, c.sheet, 0.34, "power3.out");
    move("#sheet-dim", { opacity: 0 }, { opacity: 0.55 }, c.sheet, 0.28, "power1.out");
    tap(pYes, c.join);
    tl.to("#j-yes", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.join);
    // joined: Početna opens with the app's welcome on the hero card
    push("#L-join", "#L-home", c.homeIn); show("#L-home", null, c.frIn + 0.45);
    // the push: the camera pushes into the phone (it lands on the stage framing); the stage wipes up behind it in the same move,
    // the floating shadow hands over to the stage's floor shadow
    move("#rig", FLOATT, ST0, c.push, c.pushD, "power2.inOut");
    move("#fshadow", { opacity: 1 }, { opacity: 0 }, STG, c.stageIn, "power2.inOut");
    tl.set("#shopfocus", SHARP, c.stage); // the shop is hidden from here; S9 comes back to it in focus
  }

  /* ---- S5–S8: the app stage — ONE baked camera: a slow eased push-in on the active area of every beat ---- */
  {
    const midY = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    // [start, duration, framing]: each move starts where the last one ended (sine.inOut)
    const SEG = [
      [c.stage + 0.12, c.zStripe - c.stage - 0.1, stageF(pZak, 1.86, -2)],          // Početna: in on "Zakaži termin"
      [c.frIn - 0.04, 0.6, stageF(midY(pKenan, pN1), 1.56, 2)],                      // 1/3: Kenan + Nastavi (tap ≤ y 1340)
      [c.n1 + 0.12, c.n2 - c.n1 - 0.16, stageF(pSband, 1.6, -1.5)],                   // 2/3: the service drum
      [c.n2 + 0.12, c.tapBook - c.n2 - 0.22, stageF(pTband, 1.6, 1.5)],                // 3/3: day + time drums, Zakaži · 20 KM
      [c.zakIn + 0.04, 0.6, stageF(pDan, 2.02, -1)],                                  // Zakazano: in on the card
      [c.sleep + 0.08, 0.65, stageF(pNf, 1.98, 1.5)],                                 // lock screen: in on the reminder
      [c.unlock + 0.05, 0.5, stageF(null, 1.55, 0)],                                  // Početna with the booking: the menu in frame
      [c.tmIn + 0.04, 0.68, stageF(midY(pPom, pOtk), 1.92, -1.5)],                   // Termini: in on Pomjeri / Upute / Otkaži (round 8: 0.85 → 0.68 s, one eased move)
      // round 13 (web booking): back out a little with the app switch, the focused address bar + keyboard around the frame centre ·
      // the page: the card's steps in the middle of the frame, the link bar at the bottom of the phone (≤ y 1450, above the Reels band; the slow creep adds ≈ 2 %) · done: a turn to face the camera
      ...(c.webIn != null ? [
      [c.webIn, c.webInD + 0.1, stageF({ x: 195 }, 1.7, 1.5)],
      [c.webLoad - 0.02, 0.6, stageF({ x: 195 }, 1.6, -1.2)],
      [c.wDone - 0.04, 0.7, stageF({ x: 195 }, 1.62, 0)]] : []),
    ];
    const ease = gsap.parseEase("sine.inOut"), keys = ["x", "y", "scale", "rotationY"];
    /* v4: between two moves the camera never stops dead (the audit found 0.6 s still holds on the lock screen and at the end of
       Termini): it keeps creeping in at 1.2 % of scale per second (phone top fixed), and the next move starts from there */
    const CREEP = 0.012;
    const pose = (t) => {
      let cur = ST0;
      for (let i = 0; i < SEG.length; i++) {
        const [a, d, to] = SEG[i];
        if (t <= a) break;
        const u = ease(clamp((t - a) / d, 0, 1)), nxt = {};
        keys.forEach((k) => { nxt[k] = lerp(cur[k], to[k], u); });
        cur = Object.assign({}, cur, nxt);
        if (t < a + d) break;
        const until = i + 1 < SEG.length ? SEG[i + 1][0] : c.shop2, dt = Math.min(t, until) - (a + d);
        if (dt > 0) { const s2 = cur.scale * (1 + CREEP * dt); cur = Object.assign({}, cur, { x: cur.x * s2 / cur.scale, y: TOP + 422 * s2 - 960, scale: s2 }); }
      }
      return cur;
    };
    bake("#rig", c.stage, c.shop2, (t) => { const p = pose(t); return { x: p.x, y: p.y, scale: p.scale, rotation: 0, rotationY: p.rotationY }; });
    // the floor shadow follows the phone's bottom edge
    bake("#shadow", c.stage, c.shop2, (t) => { const p = pose(t); return { x: p.x, y: 960 + p.y + 422 * p.scale + 70 - 1600, scale: p.scale / 1.5, opacity: clamp(1.9 - p.scale * 0.6, 0.35, 1) }; });
    const shY = 960 + ST0.y + 422 * ST0.scale + 70 - 1600;
    gsap.set("#shadow", { x: 0, y: shY, scale: 1 });
    // round 6: the floor shadow fades up with the stage, riding on the same line
    tl.fromTo("#shadow", { opacity: 0 }, { opacity: 1, duration: c.stageIn, ease: "sine.inOut", immediateRender: false }, STG);
    move("#stagecam", { scale: 1, x: 0 }, { scale: 1.04, x: -20 }, c.stage, c.zakIn - c.stage, "sine.inOut");
    move("#stagecam", { scale: 1.04, x: -20 }, { scale: 1.08, x: 16 }, c.zakIn, c.shop2 - c.zakIn, "sine.inOut");
    // (round 2: no sage → tan colour change; one stage colour, the lock screen's wallpaper says "evening")
  }

  /* ---- v04: Početna → the hero dims → stripe over Zakaži termin (on the spoken words) → tap ---- */
  {
    const dim = document.createElement("div");
    dim.style.cssText = "position:absolute;inset:0;background:#0b0b0b;opacity:0;z-index:5;pointer-events:none";
    $("#dz-homehero").appendChild(dim);
    move(dim, { opacity: 0 }, { opacity: 0.5 }, c.zStripe - 0.35, 0.35, "power1.inOut");
  }
  stripe("#dz-zakazi", c.zStripe, 0.45, { alpha: 0.42 }); // round 6: the same sweep, inside the button behind its label (no ring)
  tap(pZak, c.tapZ);
  tl.to("#dz-zakazi", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapZ);
  push("#L-home", "#L-fr", c.frIn); show("#L-fr", null, c.usIn + 0.45);

  /* ---- v05: Kenan (the tap lands on his name, not his face) → Nastavi → the service drum → Nastavi → day + time drums ---- */
  tap(pKname, c.tapKenan, 0.06, 0.08); // round 10: quick lifts, his "frizera, uslugu i vrijeme" runs on without a pause
  tl.to("#dz-kenan", { scale: 0.96, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.tapKenan);
  tap(pN1, c.n1, 0.06, 0.08);
  push("#L-fr", "#L-us", c.usIn); show("#L-us", null, c.vrIn + 0.45);
  {
    const sv = A.services;
    const D = drum($("#dz-sdrum"), sv, { left: 34, right: 120, align: "left", fs: 32, ls: -1.4, sub: true, tops: [254, 279, 325, 379, 439, 485, 510] });
    D.set(0); D.roll(0, 1, c.swipeS, c.rollS);
    // the price on the right: the centred service's price
    const pr = (k, txt) => `<div id="dz-price${k}" style="position:absolute;right:36px;top:377px"><span class="t" style="font-size:24px;font-weight:700">${txt}</span></div>`;
    $("#dz-sdrum").insertAdjacentHTML("beforeend", pr(0, sv[0][1]) + pr(1, sv[1][1]));
    gsap.set("#dz-price1", { opacity: 0 });
    tl.to("#dz-price0", { opacity: 0, duration: 0.16, ease: "power1.in" }, c.swipeS + 0.09);
    tl.fromTo("#dz-price1", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.swipeS + 0.23);
    swipe({ x: 160, y: pSband.y + 40 }, c.swipeS, 54, c.rollS);
  }
  tap(pN2, c.n2, 0.06, 0.08);
  push("#L-us", "#L-vr", c.vrIn); show("#L-vr", null, c.zakIn + 0.45);
  {
    const DD = drum($("#dz-ddrum"), A.days, { left: 32, right: 230, align: "left", fs: 24, ls: -1.1, tops: [345, 368, 409, 458, 512, 553, 580] });
    const TD = drum($("#dz-tdrum"), A.times, { left: 150, right: 34, align: "right", fs: 62, ls: -2.8, tops: [290, 323, 377, 439, 513, 568, 600] });
    DD.set(0); TD.set(0);
    DD.roll(0, 2, c.swipeD, c.rollD); TD.roll(0, 2, c.swipeT, c.rollD);
    const band = pTband;
    swipe({ x: 90, y: band.y + 40 }, c.swipeD, 70, c.rollD);
    swipe({ x: 290, y: band.y + 40 }, c.swipeT, 70, c.rollD);
    // the title sentence fills in as the picks are made: "Kenan, fade + brada," → "u petak" → "u 17:30"
    const cap = [...$("#L-vr").querySelectorAll("div")].find((d) => d.textContent.trim().startsWith("17:30 –"));
    gsap.set(["#dz-vday", "#dz-vat", cap], { opacity: 0 });
    tl.fromTo("#dz-vday", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out", immediateRender: false }, c.swipeD + 0.32);
    tl.fromTo(["#dz-vat", cap], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out", immediateRender: false }, c.swipeT + 0.32);
  }

  /* ---- v06: Zakaži · 20 KM → Zakazano → stripes: the headline (on "Zakazano"), Dan, Vrijeme ---- */
  tap(pBook, c.tapBook);
  tl.to("#dz-zak", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapBook);
  push("#L-vr", "#L-zak", c.zakIn); show("#L-zak", null, c.sleep + 0.2);
  tl.fromTo("#dz-check", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, c.check);
  {
    /* v4: Sarah says "Zakazano!" as the check pops: the "Zakazano" label comes up to full white and the stripe runs over IT on the
       spoken word, then over the headline (the day + time), then over Dan. (Round 3's Vrijeme stripe is gone: 17:30 is in the headline.) */
    const zl = [...$("#L-zak").querySelectorAll("div")].find((d) => d.textContent.trim() === tr("Zakazano"));
    const head = [...$("#L-zak").querySelectorAll("div")].find((d) => d.textContent.trim().startsWith(tr("Vidimo se")) && d.children.length <= 3);
    zl.style.display = "inline-block"; zl.style.alignSelf = "flex-start"; zl.style.fontWeight = "600";
    tl.fromTo(zl, { opacity: 0.6 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, c.zlStripe - 0.1);
    stripe(zl, c.zlStripe, 0.36, { pad: true });
    stripe(head, c.zhStripe, 0.45, { pad: true });
  }
  // (round 8: the Dan stripe is cut: the headline already says "u petak u 17:30")

  /* ---- v07: the screen sleeps → lock screen, Thursday 18:00 → the reminder ---- */
  move("#black", { opacity: 0 }, { opacity: 1 }, c.sleep, 0.16, "power1.in"); // round 8: 0.2 / 0.05 / 0.35 → 0.16 / 0.03 / 0.28 s
  show("#L-lock", c.sleep + 0.16, null); // (hidden once the app has opened over it: v08 block)
  move("#black", { opacity: 1 }, { opacity: 0 }, c.sleep + 0.19, 0.28, "power1.out");
  tl.set(ph.status.querySelector(".tm"), { opacity: 0 }, c.sleep + 0.16);
  // round 6: the status bar sleeps with the screen (its icons stayed bright over the black) and wakes with the lock screen
  move(ph.status, { opacity: 1 }, { opacity: 0 }, c.sleep, 0.16, "power1.in");
  move(ph.status, { opacity: 0 }, { opacity: 1 }, c.sleep + 0.19, 0.28, "power1.out");
  gsap.set("#nf", { y: -40, opacity: 0 });
  move("#nf", { y: -40, opacity: 0 }, { y: 0, opacity: 1 }, c.notif, 0.36, "power3.out");
  stripe("#nf", c.nStripe, 0.5); // round 6: across the whole notification

  /* ---- v08: unlock → Početna with the booking → the Termini tab → Pomjeri / Otkaži ---- */
  /* round 6: he TAPS the reminder (dot + soft click, cues.taps) and the app opens OUT OF the notification: Početna with the booking
     grows from the notification's rectangle to the full screen (an opaque, clipped window, like iOS), the lock clock fades as it
     goes. (Round 5: the reminder just faded away and left the bare wallpaper before the lock screen slid up.) */
  /* round 7: like iOS opening an app from a notification. The card keeps its own frosted look while it presses (0.97), the tap dot
     fades out at the press; then the APP (its real screen, scaled down to the card's width) grows out of the card's rectangle to the
     full screen in one eased move (0.42 s, after a 2-frame dissolve on the card): the window scales 0.949 → 1 about the card's centre while its crop opens from the card's
     rect to the whole screen and its corners grow from the card's 24 px to the screen's 55 px. The app's content is there from the
     first frame (it cross-dissolves over the card in 3 frames), so the card never turns into an empty dark slab (round 6). */
  tap({ x: pNf.x + 138, y: pNf.y + 2 }, c.tapNf, 0.02, 0.1);
  gsap.set("#nf", { transformOrigin: "50% 50%" });
  tl.to("#nf", { scale: 0.97, duration: 0.1, ease: "power2.out" }, c.tapNf);
  tl.to(["#L-lock .ld", "#L-lock .lt"], { opacity: 0, duration: 0.2, ease: "power1.in" }, c.tapNf);
  {
    const OD = 0.34, s0 = (pNf.w * 0.97) / 390, cx = pNf.x, cy = pNf.y, hh = (pNf.h * 0.97) / 2;
    // in the window's own (unscaled) coordinates, the crop that lands exactly on the pressed card once scaled by s0 about (cx, cy)
    const ct = cy - hh / s0, cb = 844 - (cy + hh / s0), cl = cx - (pNf.w * 0.97 / 2) / s0, cr = 390 - (cx + (pNf.w * 0.97 / 2) / s0);
    const e = gsap.parseEase("power3.out"), T = c.openApp;
    gsap.set("#L-booked", { transformOrigin: `${cx}px ${cy}px` });
    show("#L-booked", T, c.tmIn + 0.15);
    tl.set("#L-booked", { zIndex: 5 }, T); tl.set("#L-booked", { zIndex: 0 }, T + 0.05 + OD + 0.04); // over the lock screen while it grows
    // the crop holds on the card for the 2-frame dissolve, then opens (power3.out: the quick launch + soft landing of iOS)
    const TE = T + 0.05;
    bake("#L-booked", T, TE + OD, (t) => { const u = e(clamp((t - TE) / OD, 0, 1)), k = (a, b) => a + (b - a) * u, sc = k(s0, 1);
      return { scale: sc, clipPath: `inset(${k(ct, 0).toFixed(2)}px ${k(cr, 0).toFixed(2)}px ${k(cb, 0).toFixed(2)}px ${k(cl, 0).toFixed(2)}px round ${(k(24, 55) / sc).toFixed(2)}px)` }; }, 60);
    tl.fromTo("#L-booked", { opacity: 0 }, { opacity: 1, duration: 0.067, ease: "none", immediateRender: false }, T); // a 2-frame dissolve from the card into the app
    tl.set("#L-lock", { autoAlpha: 0 }, TE + OD);
  }
  tl.set("#tm-b", { opacity: 0 }, c.unlock); tl.set("#tm-c", { opacity: 1 }, c.unlock);
  tl.fromTo(ph.status.querySelector(".tm"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.unlock + 0.46);
  tap(pTab, c.tapTab);
  // the tab switch: the hero card stays exactly where it is (aligned above), Početna's header slides out, Termini's slides in
  tl.to(HEAD_B, { opacity: 0, x: -24, duration: 0.15, ease: "power1.in" }, c.tmIn);
  show("#L-tm", c.tmIn + 0.15, null);
  tl.fromTo(HEAD_T, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, c.tmIn + 0.15);
  tl.fromTo("#dz-until", { opacity: 0 }, { opacity: 0.7, duration: 0.3, ease: "power1.out", immediateRender: false }, c.tmIn + 0.3);
  stripe("#dz-pomjeri", c.pStripe, 0.42);
  stripe("#dz-otkazi", c.oStripe, 0.42);

  /* ---- round 13 (w01): WEB BOOKING — "Nemaš aplikaciju? Zakaži preko našeg linka." ----
     The phone switches from Termini to a GENERIC mobile browser (no Safari / Chrome marks): a new tab, its one rounded address bar
     (a lock + the URL) focused above the keyboard, empty, caret blinking → chairo.app/book/<code> typed letter by letter over "Zakaži
     preko našeg" (key light + pop-up + one soft click each) → "Idi" ON "linka" → the keyboard drops, the bar settles at the bottom (the
     link stays readable there the whole beat), the booking page fades up like the site (animate-fade-up: 6 px, 0.4 s) → the real steps
     (bsaas-landing: AuthCard, StepHeader with the 5-step bar, StepTitle, OptionRow…, the `bs` copy word for word): Izaberi frizera →
     Kenan · Izaberi uslugu → Fade + brada · Izaberi dan i vrijeme → pet 11 → 17:30 · ("Tvoji podaci" + the email code skipped) →
     "Termin je zakazan" + the summary card, the white stripe over the title. Every box is placed here in screen points (390 × 844). */
  if (c.webIn != null) {
    const W = A.web, url = window.Z.bookUrl();   // the language is in the path (chairo.app/sl/book/<code>)
    const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const ab = (x, y, w, h, cls, html, st = "") => `<div class="ab ${cls}" style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
    const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
    const ARROW_L = '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', CHEV_R = '<path d="m9 18 6-6-6-6"/>', CHEV_L = '<path d="m15 18-6-6 6-6"/>';
    const LOCK = '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
    // the card's content box: AuthCard (main px-4, card px-6 py-10) → x 40, y 206, 310 wide; StepHeader (h-9 row, mt-3 bar, mb-7) → panes at y 286
    const X0 = 40, CW = 310, PY = 286;
    const title = (t) => ab(X0, PY, CW, 31, "h1", esc(t));
    // pane 1 · Izaberi frizera: one OptionRow per barber (avatar initial, name bold, chevron)
    const ROW1 = PY + 31 + 24;
    const p1 = title(W.barberTitle) + W.barbers.map((b, i) => ab(X0, ROW1 + i * 88, CW, 76, "row", `<span class="avt">${esc(b.charAt(0).toUpperCase())}</span><span class="b16" style="flex:1">${esc(b)}</span>${ico(CHEV_R, 20, "rgba(242,239,230,.4)")}`, "", ) ).join("").replace('class="ab row"', 'class="ab row" id="wb-kenan"');
    // pane 2 · Izaberi uslugu (body = the barber): name bold + "45 min" at 60 % + the price right
    const ROW2 = PY + 31 + 12 + 24 + 24;
    const p2 = title(W.serviceTitle) + ab(X0, PY + 43, CW, 24, "bd", esc(W.barbers[0])) +
      W.services.map(([n, m, p], i) => ab(X0, ROW2 + i * 86, CW, 74, "row", `<span style="flex:1;display:flex;flex-direction:column;gap:2px"><span class="b16">${esc(n)}</span><span class="s14">${esc(m)}</span></span><span class="b16">${esc(p)}</span>`).replace('class="ab row"', `class="ab row" id="wb-sv${i}"`)).join("");
    // pane 3 · Izaberi dan i vrijeme: month + ‹ ›, the day strip (w-14, gap 2, rounded-2xl), the long day, a 3-column grid of times
    const MY = PY + 31 + 12 + 24 + 24, SY = MY + 32 + 8, LY = SY + 64 + 8 + 20, GY = LY + 20 + 8;
    const p3 = title(W.timeTitle) + ab(X0, PY + 43, CW, 24, "bd", `${esc(W.barbers[0])} · ${esc(W.services[W.pickService][0])}`) +
      ab(X0, MY + 6, 200, 20, "sn", esc(cap1(W.month))) +
      ab(X0 + CW - 68, MY, 32, 32, "circ", ico(CHEV_L, 16, "#F2EFE6"), "opacity:.3") + ab(X0 + CW - 32, MY, 32, 32, "circ", ico(CHEV_R, 16, "#F2EFE6")) +
      W.days.map(([wd, dn], i) => ab(X0 + i * 64, SY, 56, 64, `day${i === 0 ? " on" : ""}`, `<span class="wd">${esc(wd)}</span><span class="dn">${esc(dn)}</span>`).replace('class="ab day', `id="wb-d${i}" class="ab day`)).join("") +
      ab(X0, LY, CW, 20, "sn", esc(cap1(W.days[0][2])), "font-weight:400").replace('class="ab sn"', 'id="wb-ld0" class="ab sn"') +
      ab(X0, LY, CW, 20, "sn", esc(cap1(W.days[W.pickDay][2])), "font-weight:400;opacity:0").replace('class="ab sn"', 'id="wb-ld1" class="ab sn"') +
      A.times.map((t, i) => ab(X0 + (i % 3) * 106, GY + Math.floor(i / 3) * 56, 98, 48, "slot", esc(t)).replace('class="ab slot"', `id="wb-t${i}" class="ab slot"`)).join("");
    // pane 4 · done: "Termin je zakazan" + the email line (2 lines) + BookingSummaryCard (reference, Kada, Frizer, Usluga, Salon)
    const bodyLines = Math.ceil(Fit.w(sub(W.doneBody).replace("{email}", W.email), "Inter|400", 16, 0) / (CW * 0.97));
    const SC = PY + 31 + 12 + bodyLines * 24 + 24;
    const rowsS = [[W.when, W.whenValue], [W.barber, W.barbers[0]], [W.service, `${W.services[W.pickService][0]} · ${W.services[W.pickService][2]}`], [W.shop, SHOP.name]];
    const p4 = ab(X0, PY, CW, 31, "h1", esc(W.doneTitle)).replace('class="ab h1"', 'id="wb-done" class="ab h1"') +
      ab(X0, PY + 43, CW, bodyLines * 24, "bd", esc(W.doneBody.replace("{email}", W.email))) +
      ab(X0, SC, CW, 16 + 20 + 2 + 32 + 16 + 1 + 16 + rowsS.length * 46 + (rowsS.length - 1) * 12 + 16, "sum", "") +
      ab(X0 + 20, SC + 16, 270, 20, "sn", esc(W.reference), "font-weight:400") +
      ab(X0 + 20, SC + 38, 270, 32, "", esc(W.ref), "font-size:24px;line-height:32px;font-weight:800;letter-spacing:.12em") +
      ab(X0 + 20, SC + 86, CW - 40, 1, "", "", "background:rgba(255,255,255,.08)") +
      rowsS.map(([k, v], i) => { const y = SC + 103 + i * 58; return ab(X0 + 20, y, CW - 40, 20, "s14", esc(k), "color:rgba(242,239,230,.5)") + ab(X0 + 20, y + 22, CW - 40, 24, "", esc(v), `font-size:${Math.min(16, fit(v, "Inter|400", 16, CW - 40))}px;line-height:24px`); }).join("");
    // the toolbar: rest = at the bottom (y 772); focused = right above the keyboard (y 491)
    const TB_REST = 772, TB_UP = KB.top - 62;
    const ufs = Math.min(19, fit(url, "Inter|500", 19, 300, -0.01));
    // the keyboard: the film's own (v03b) layout in lower case; the bottom row carries the URL keys "/" and "." beside the space bar
    const WK = {};
    let wk = "";
    const row = (letters, x0, y) => [...letters].forEach((ch, i) => { const x = x0 + i * KB.pitch; WK[ch] = { x, y, w: KB.kw, el: `wk-${ch}` }; wk += `<div class="k" id="wk-${ch}" style="left:${x}px;top:${y - KB.top}px;width:${KB.kw}px">${ch}</div>`; });
    row("qwertyuiop", 5, KB.top + 8); row("asdfghjkl", 5 + KB.pitch / 2, KB.top + 62); row("zxcvbnm", (390 - (7 * KB.pitch - 5.2)) / 2, KB.top + 116);
    wk += `<div class="k fn" style="left:5px;top:116px;width:42px"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 4 L20 12 H15.5 V20 H8.5 V12 H4 Z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></div>`;
    wk += `<div class="k fn" style="left:343px;top:116px;width:42px"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5 H20 V19 H8 L2 12 Z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 9 L16 15 M16 9 L11 15" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg></div>`;
    wk += `<div class="k fn" id="wk-123" style="left:5px;top:170px;width:52px">123</div><div class="k" id="wk-sl" style="left:63px;top:170px;width:42px">/</div>` +
      `<div class="k" style="left:111px;top:170px;width:132px;font-size:16px">${tr("razmak")}</div><div class="k" id="wk-dot" style="left:249px;top:170px;width:42px">.</div><div class="k fn" id="wk-go" style="left:297px;top:170px;width:88px">${tr("Idi")}</div>`;
    WK["/"] = { x: 63, y: KB.top + 170, w: 42, el: "wk-sl" }; WK["."] = { x: 249, y: KB.top + 170, w: 42, el: "wk-dot" };
    for (const ch of "0123456789-") WK[ch] = { x: 5, y: KB.top + 170, w: 52, el: "wk-123", alt: true };
    const hdr = `<div class="ab" id="wb-back" style="left:${X0 - 8}px;top:206px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;opacity:0">${ico(ARROW_L, 20, "rgba(242,239,230,.7)")}</div>` +
      `<div class="ab sn" id="wb-name" style="left:${X0}px;top:214px;width:${CW}px;font-size:${Math.min(14, fit(SHOP.name, "Inter|700", 14, CW - 44))}px">${esc(SHOP.name)}</div>` +
      `<div class="ab trk" style="left:${X0}px;top:254px;width:${CW}px"><div class="fill" id="wb-fill"></div></div>`;
    ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="L-web"><div class="wb">
      <div class="pg" id="wb-pg"><div class="wm">chairo<i></i></div><div class="cd"></div>${hdr}
        <div class="ab" id="wb-p1" style="left:0;top:0;width:390px;height:844px">${p1}</div>
        <div class="ab" id="wb-p2" style="left:0;top:0;width:390px;height:844px;opacity:0">${p2}</div>
        <div class="ab" id="wb-p3" style="left:0;top:0;width:390px;height:844px;opacity:0">${p3}</div>
        <div class="ab" id="wb-p4" style="left:0;top:0;width:390px;height:844px;opacity:0">${p4}</div></div>
      <div class="tb" id="wb-tb" style="top:${TB_REST}px;z-index:2"><div class="pill">${ico(LOCK, 15, "rgba(242,239,230,.7)", 2.2)}<span id="wb-url" style="font-size:${ufs}px">${[...url].map((ch, i) => `<span id="wu${i}" style="display:none">${esc(ch)}</span>`).join("")}<span id="wcaret"></span></span></div></div>
      <div id="wkb" style="z-index:1">${wk}</div></div></div>`);
    $("#black").parentNode.appendChild($("#black")); // the sleep veil stays on top
    gsap.set("#wb-fill", { scaleX: 1 / 5 });
    gsap.set("#wb-tb", { y: TB_UP - TB_REST });

    // the app switch: Termini slides out left, the browser in from the right (opaque, side by side, one eased move)
    show("#L-web", c.webIn, null);
    $("#L-web").style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
    move("#L-web", { x: 390 }, { x: 0 }, c.webIn, c.webInD, "power3.inOut");
    move("#L-tm", { x: 0 }, { x: -390 }, c.webIn, c.webInD, "power3.inOut");
    tl.set("#L-tm", { autoAlpha: 0 }, c.webIn + c.webInD + 0.02);
    // typing (like v03b): the key lights + its pop-up, the character lands in the bar on the same frame; one pop-up at a time
    const K = c.urlKeys;
    [...url].forEach((ch, i) => {
      const t = K[i], k = WK[ch];
      tl.set(`#wu${i}`, { display: "inline" }, t);
      if (!k) return;
      const el = $(`#${k.el}`), base = k.alt ? "#3C3C3F" : "#5B5B5E";
      tl.fromTo(el, { backgroundColor: base }, { backgroundColor: "#8C8C91", duration: 0.02, ease: "none", immediateRender: false }, t - 0.02);
      tl.to(el, { backgroundColor: base, duration: 0.05, ease: "power1.in" }, t + Math.min(0.06, (K[i + 1] ?? t + 0.2) - t - 0.02));
      if (k.alt) return;
      const pop = document.createElement("div"); pop.className = "kpop"; pop.textContent = ch;
      const pw = k.w + 20, px = clamp(k.x - 10, 2, 388 - pw);
      pop.style.cssText = `left:${px}px;top:${k.y - KB.top - 60}px;width:${pw}px`; $("#wkb").appendChild(pop);
      const off = Math.min(t + 0.1, (K[i + 1] ?? Infinity) - 0.025);
      tl.fromTo(pop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, t - 0.02);
      tl.fromTo(pop, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, off);
    });
    tl.fromTo("#wk-go", { backgroundColor: "#3C3C3F" }, { backgroundColor: "#8C8C91", duration: 0.03, ease: "none", immediateRender: false }, c.webGo - 0.03);
    tl.to("#wk-go", { backgroundColor: "#3C3C3F", duration: 0.08, ease: "power1.in" }, c.webGo + 0.07);
    // the caret: blinking while the bar is empty, solid while typing, gone once the page opens
    bake("#wcaret", c.webIn, c.webGo + 0.1, (t) => { if (t >= c.webGo + 0.04) return { opacity: 0 };
      const last = [c.webIn, ...K].filter((k) => k <= t + 1e-6).pop(), u = t - last; return { opacity: u < 0.45 ? 1 : clamp(0.5 + 3 * Math.cos(2 * Math.PI * (u - 0.45) / 1.05), 0, 1) }; }, 15);
    // "Idi": the keyboard goes down, the bar settles at the bottom with the link, the page fades up (animate-fade-up: 6 px, 0.4 s)
    // round 13 audit: the bar rides DOWN ON the keyboard's top edge (drawn over it, same ease + duration), never behind it
    move("#wkb", { y: 0 }, { y: KB.h + 2 }, c.webGo + 0.05, 0.34, "power2.inOut");
    tl.set("#wkb", { autoAlpha: 0 }, c.webGo + 0.42); // (it has left the screen; hidden so nothing of it stays in the layout)
    move("#wb-tb", { y: TB_UP - TB_REST }, { y: 0 }, c.webGo + 0.05, 0.34, "power2.inOut");
    tl.fromTo("#wb-pg", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, c.webLoad);
    // a step: the pressed row lightens, the old step goes (2 frames), the next fades up 6 px; the progress bar fills (ease-smooth 0.5 s)
    const press = (sel, t) => tl.to(sel, { backgroundColor: "rgba(255,255,255,0.15)", scale: 0.985, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
    const next = (from, to, t, fill) => {
      // (audit: the old step is gone exactly as the next one starts at 25 %: never an empty card frame, never both at once)
      tl.to(from, { opacity: 0, duration: 0.05, ease: "power1.in" }, t - 0.05);
      tl.fromTo(to, { opacity: 0.25, y: 6 }, { opacity: 1, y: 0, duration: 0.36, ease: "power3.out", immediateRender: false }, t);
      tl.to("#wb-fill", { scaleX: fill, duration: 0.5, ease: "power3.out" }, t);
    };
    tap({ x: 262, y: ROW1 + 38 }, c.wKenan, 0.06, 0.08); press("#wb-kenan", c.wKenan);
    next("#wb-p1", "#wb-p2", c.wUs, 2 / 5);
    // the back arrow comes with step 2 (StepHeader onBack): it fades in, the shop's name makes room for it
    tl.fromTo("#wb-back", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.wUs);
    tl.fromTo("#wb-name", { x: 0 }, { x: 40, duration: 0.28, ease: "power3.out", immediateRender: false }, c.wUs);
    tap({ x: 262, y: ROW2 + 86 * W.pickService + 37 }, c.wService, 0.06, 0.08); press(`#wb-sv${W.pickService}`, c.wService);
    next("#wb-p2", "#wb-p3", c.wVr, 3 / 5);
    // the day: the cream fill moves from the first bookable day to "pet 11" (duration-200), the long day swaps, then 17:30 fills
    const dx = X0 + W.pickDay * 64 + 28;
    tap({ x: dx, y: SY + 32 }, c.wDay, 0.06, 0.08);
    tl.to("#wb-d0", { backgroundColor: "rgba(255,255,255,0.08)", color: "#F2EFE6", duration: 0.2, ease: "power1.inOut" }, c.wDay);
    tl.to(`#wb-d${W.pickDay}`, { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.2, ease: "power1.inOut" }, c.wDay);
    tl.to("#wb-ld0", { opacity: 0, duration: 0.07, ease: "power1.in" }, c.wDay + 0.04);
    tl.fromTo("#wb-ld1", { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "power1.out", immediateRender: false }, c.wDay + 0.09);
    const ti = A.times.indexOf(W.pickTime);
    tap({ x: X0 + (ti % 3) * 106 + 49, y: GY + Math.floor(ti / 3) * 56 + 24 }, c.wTime, 0.06, 0.08);
    tl.to(`#wb-t${ti}`, { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.2, ease: "power1.inOut" }, c.wTime);
    // done (the steps "Tvoji podaci" / the email code are skipped): no back arrow, the bar full, the title + the summary card
    next("#wb-p3", "#wb-p4", c.wDone, 1);
    tl.to("#wb-back", { opacity: 0, duration: 0.05, ease: "power1.in" }, c.wDone - 0.05);
    tl.to("#wb-name", { x: 0, duration: 0.28, ease: "power3.out" }, c.wDone);
    stripe("#wb-done", c.wStripe, 0.45, { pad: true });
  }

  /* ---- S9: back in the shop, the same mirror (round 2: tighter, the counter ≤ 20 % of the frame) ---- */
  {
    const V0 = frame({ x: 580, y: 760 }, { x: 540, y: 1052 }, 1.35), V1 = frame({ x: 574, y: 752 }, { x: 540, y: 1052 }, 1.4);
    move("#shopcam", V0, V1, c.shop2, c.endIn - c.shop2, "sine.inOut");
    // Mirza is already in the chair (round 1 dropped him in in 8 frames: a sped-up character); he looks up to Kenan, Kenan smiles
    gsap.set(".kn9-iris", { x: -5, y: 2 }); gsap.set(".mz9-iris", { x: 2, y: -1 });
    tl.fromTo(".mz9-iris", { x: 2, y: -1 }, { x: 5, y: -3, duration: 0.5, ease: "sine.inOut", immediateRender: false }, c.shop2 + 0.3);
    tl.fromTo("#kn9-ms", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.inOut", immediateRender: false }, c.smile);
    tl.fromTo("#kn9-mn", { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "power1.inOut", immediateRender: false }, c.smile);
    gsap.set("#kn9-eyes", { svgOrigin: "0 4" });
    tl.fromTo("#kn9-eyes", { scaleY: 1 }, { scaleY: 0.1, duration: 0.07, ease: "power1.in", yoyo: true, repeat: 1, immediateRender: false }, c.shop2 + 0.7);
  }

  /* ================= end card (round 5): a collaboration lockup "{shop} × Chairo" =================
     The shop has no logo file yet, so its mark is type: its name as a wordmark (Plus Jakarta Sans 800 capitals, tracked; two lines
     when it is long). The shop's wordmark comes DOWN, the Chairo mark comes UP (the chair drawing itself stroke by stroke on the
     way), both accelerate into each other and LOCK on one frame (c.lock): the × snaps in between them, both marks give a small
     recoil, and the music's one clean hit lands there (cues.drawn = cues.lock). Then the two lines + chairo.app. */
  {
    /* round 6 layout: the whole cluster is centred around y ≈ 1050 (≈ 640–1460, nothing below 1500). Hierarchy: the lockup
       (the shop's sign plate × the Chairo mark) first, "Kod salona: <code>" second (the call to action), the slogan smaller,
       chairo.app smallest. */
    const E = Z.endCard, FX = "Plus Jakarta Sans|800", MAXW = 780, F7 = "Plus Jakarta Sans|700";
    // the shop's mark = its green sign plate with the brass inlay (the one over the mirror), the name in cream capitals
    const PW = 720, PK = 1.9, lay = signLayout(PW - 26 * PK - 50, 66, 56, 78);
    const PH = Math.round(lay.lines.length * lay.fs * 1.04 + 64 + (lay.lines.length - 1) * 6);
    const shopEl = $("#e-shop");
    shopEl.innerHTML = `<svg width="${PW + 20}" height="${PH + 24}" viewBox="${-PW / 2 - 4} ${-PH / 2 - 4} ${PW + 20} ${PH + 24}" aria-hidden="true" style="overflow:visible">${plate(0, 0, PW, PH, PK, lay)}</svg>`;
    const XH = 108, GAP = 30, BH = 134;
    // the slogan: one line if it stays ≥ 34 px, else two lines at ≤ 40 px
    const L0 = sub(E.lines[0]);
    let l0 = [L0], l0fs = fit(L0, F7, 40, MAXW, -0.03);
    if (l0fs < 34) { l0 = Fit.split(L0); l0fs = Math.min(...l0.map((l) => fit(l, F7, 40, MAXW, -0.03))); }
    // "Kod salona: <code>": the code biggest after the lockup (800, tracked); the pair fitted as one line
    const [lab, codeTxt] = sub(E.lines[1]).split(/:\s*/), kL = 0.6;
    const wl = Fit.w(`${lab}: `, F7, 1, -0.03), wc = Fit.w(codeTxt, FX, 1, 0.06);
    const cfs = Math.min(68, Math.floor((MAXW * 0.96) / (wl * kL + wc) * 2) / 2);
    const H0 = l0.length * l0fs * 1.15, H1 = cfs * 1.15, HU = 40;
    const stack = [PH + 24, GAP, XH, GAP, BH, 74, H1, 30, H0, 34, HU];
    const total = stack.reduce((a, b) => a + b, 0);
    let y = Math.round(Math.min(1050 - total / 2, 1490 - total));
    const at = [];
    for (const h of stack) { at.push(y); y += h; }
    shopEl.style.top = `${at[0]}px`;
    const ex = $("#e-x"); ex.style.top = `${at[2]}px`;
    $("#e-brand").style.top = `${at[4] - 8}px`;
    $("#e-word").textContent = E.word;
    const e1 = $("#e-l1"); e1.innerHTML = `<span class="lab" style="font-size:${(cfs * kL).toFixed(1)}px">${esc(lab)}: </span><span class="code" style="font-size:${cfs}px">${esc(codeTxt)}</span>`;
    e1.style.top = `${at[6]}px`;
    const e0 = $("#e-l0"); e0.style.fontSize = `${l0fs}px`; e0.innerHTML = l0.map((l) => `<div>${esc(l)}</div>`).join(""); e0.style.top = `${at[8]}px`;
    // round 13: the small line is the shop's web booking link chairo.app/book/<code> (lower case, as the user wrote it)
    const eu = $("#e-url"); eu.textContent = window.Z.bookUrl(); eu.style.top = `${at[10]}px`; eu.style.fontSize = "34px"; // round 23: a shop may give its own link (shops[id].url)
    // the chair draws itself stroke by stroke while the Chairo mark travels up; the last stroke lands on the lock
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
    // the two marks meet: they come in from above / below, accelerate into each other and stop dead on the lock
    const IN = c.lock - c.endIn, TRAVEL = 250;
    tl.fromTo("#e-shop", { y: -TRAVEL }, { y: 0, duration: IN, ease: "power2.in", immediateRender: false }, c.endIn);
    tl.fromTo("#e-brand", { y: TRAVEL }, { y: 0, duration: IN - 0.06, ease: "power2.in", immediateRender: false }, c.endIn + 0.06);
    gsap.set("#e-shop", { y: -TRAVEL }); gsap.set("#e-brand", { y: TRAVEL });
    tl.fromTo("#e-shop", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.endIn);
    tl.fromTo("#e-brand", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.endIn + 0.06);
    // the hit: the × snaps in (scale + a quarter turn), both marks recoil a few px and settle
    gsap.set("#e-x", { svgOrigin: "25 25" });
    tl.fromTo("#e-x", { opacity: 0, scale: 0.2, rotation: -90 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2.6)", immediateRender: false }, c.lock);
    tl.to("#e-shop", { y: -9, duration: 0.1, ease: "power2.out" }, c.lock); tl.to("#e-shop", { y: 0, duration: 0.3, ease: "power2.inOut" }, c.lock + 0.1);
    tl.to("#e-brand", { y: 9, duration: 0.1, ease: "power2.out" }, c.lock); tl.to("#e-brand", { y: 0, duration: 0.3, ease: "power2.inOut" }, c.lock + 0.1);
    fadeIn("#e-l1", c.endLines, 0.35, 28); // the code (the call to action) first, under the lockup
    fadeIn("#e-l0", c.endLine2, 0.35, 28);
    fadeIn("#e-url", c.endUrl, 0.35, 20);
    move("#e-wrap", { scale: 1 }, { scale: 1.035 }, c.endIn, TOTAL - c.endIn, "sine.inOut"); // the card never sits still
  }

  /* ================= subtitles (story only: v01–v03, v09) ================= */
  {
    const host = $("#caps");
    /* round 2: (1) the first chunk is up from frame 0 (the thumbnail carries the line); (2) a chunk never crosses a hard cut: its
       fade has FINISHED one frame before the cut; (3) y per scene: in the hook it sits over the people (the ringing phone is lower,
       on the counter), wherever the floating phone is in the shot it sits below it (y 1396, above the 420 px Reels band) */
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
