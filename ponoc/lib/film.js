/* "Ponoć" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   The bedroom at night (moonlit, both asleep) → the phone rings on the nightstand (00:12, "Mirza") → the wife's lamp clicks on
   (RE-HOOK, full warm light, she glares) → split: Mirza on top, the bed below → the tape rewind (00:12 → 23:59) → Mirza books
   himself in Chairo (Kenan → Fade → sutra → 17:00 → Zakazano) → the bedroom again, asleep, the wife pulls the blanket over him
   → morning: "Novi termin" on his lock screen → Raspored, Mirza at 17:00 → FRIZER CTA → logo draw (lib/cta.js).

   Seek-safe rules (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout,
   nothing that depends on the previous frame. Use hash(n) for "random" and tl.* for everything that moves. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const TOTAL = T.total;
  const IR = { immediateRender: false };

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a, b) => { tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, ...IR }, a); if (b !== undefined) tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, ...IR }, b); };
  const flip = (target, prop, from, to, t) => tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, ...IR }, t);
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", ...IR }), t); }
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", ...IR }, t); }
  /* round 12: a calm scene change = a short eased dissolve through a background colour (#xf). The veil rises over the first half,
     is fully opaque ON the cue (where the picture swaps, so no frame of either scene is ever double-exposed), and clears over the
     second half. clip: limit it to a part of the frame (the split's top half). */
  const XF_TOP = "inset(0px 0px 1060px 0px)", XF_ALL = "inset(0px 0px 0px 0px)";
  function dip(T, color, clip) {
    const h = c.xfD / 2;
    tl.set("#xf", { backgroundColor: color || "#0b0b0b", clipPath: clip || XF_ALL }, T - h - 0.002);
    tl.fromTo("#xf", { opacity: 0 }, { opacity: 1, duration: h - 0.01, ease: "sine.inOut", ...IR }, T - h);
    tl.fromTo("#xf", { opacity: 1 }, { opacity: 0, duration: h - 0.01, ease: "sine.inOut", ...IR }, T + 0.01);
  }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function driver(keys) {
    const ks = keys.map(([t, v, e]) => [t, v, e ? gsap.parseEase(e) : (p) => p]);
    return (t) => {
      if (t <= ks[0][0]) return ks[0][1];
      for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const p = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](p)); }
      return ks[ks.length - 1][1];
    };
  }
  // a mouth that moves only on its own voice lines (letter timing; pauses closed)
  function talker(ids) {
    const lns = ids.map((id) => T.lines[id]);
    return (t) => lns.some((l) => { const tt = l.times; if (t < l.start || t > l.end - 0.12) return false; for (let i = 1; i < tt.length; i++) if (t >= tt[i - 1] && t < tt[i]) return tt[i] - tt[i - 1] < 0.35; return t < tt[tt.length - 1] + 0.1; });
  }
  function mouth(sel, ids, t0, t1) {
    const talk = talker(ids), a = T.lines[ids[0]].start;
    gsap.set(sel, { scaleY: 0.08, transformOrigin: "50% 30%" });
    bake(sel, t0, t1, (t) => ({ scaleY: talk(t) ? 0.35 + 0.65 * Math.abs(Math.sin((t - a) * 13.5)) : 0.08 }), 30);
  }

  /* ---------------- people (lib/people.js faces + this film's extras, all INSIDE the head group so they move as one) ---------------- */
  const KEN = { skin: ["#E3BE9E", "#BF9373"], hair: "crop", hairColor: ["#4A3628", "#21170F"], iris: "#3E2C20", beard: true }; // stalni / pomjeranje Kenan
  const WIFE = { skin: ["#EDC8AA", "#C99A7B"], hair: "none", hairColor: ["#4A3226", "#22160F"], iris: "#4A3426" };
  const MIRZA = { skin: ["#E8C09E", "#C2926F"], hair: "quiff", hairColor: ["#2E2119", "#140D09"], iris: "#3A2A1E" };
  // extras in head space (face centred at 0,0): closed lids, angry brows, a talking mouth; `back` goes behind the head, `front` over the face.
  // Round 3: every mouth shape is drawn ON TOP of the face and the beard and never covers them (the old smile had a skin patch that
  // erased Kenan's beard round his mouth); a smile swaps with the face's own lips (#<id>-lips) instead.
  function head(o, extra) {
    extra = extra || {};
    const f = People.face(o), id = o.id, tr = `translate(${o.cx} ${o.cy}) scale(${o.s})`;
    const lid = (ex) => `<path d="M${ex - 13} 3 Q${ex} 11 ${ex + 13} 3" fill="none" stroke="#2A1E17" stroke-width="3.4" stroke-linecap="round"/>`;
    const ang = (k) => `<path transform="scale(${k} 1)" d="M-44 -30 C-34 -30 -18 -24 -9 -16 L-11 -10 C-20 -16 -32 -21 -43 -23 Z" fill="${o.hairColor[1]}"/>`;
    const add = `<g transform="${tr}">
        <g id="${id}-shut" opacity="0">${lid(-25)}${lid(25)}</g>
        <g id="${id}-angry" opacity="0">${ang(1)}${ang(-1)}</g>
        <ellipse id="${id}-mo" cx="0" cy="65" rx="11" ry="8" fill="#5A2A22"/>
        <g id="${id}-smile" opacity="0"><path d="M-12 63.5 Q0 74 12 63.5 Q0 69 -12 63.5 Z" fill="#B96F5E" opacity=".75"/><path d="M-17 60 Q0 71 17 60" fill="none" stroke="#6E3E32" stroke-width="3.6" stroke-linecap="round"/></g>
        ${extra.front || ""}</g>`;
    const back = extra.back ? `<g transform="${tr}">${extra.back}</g>` : "";
    return `<g id="${id}-all">${back}${f.slice(0, f.lastIndexOf("</g>"))}${add}</g></g>`;
  }
  // the wife's hair: long, dark, behind the head (on the pillow when she lies), a soft side-swept fringe over the forehead
  const WIFE_HAIR = (long) => ({
    back: `<path d="M-94 -16 C-104 -102 -44 -126 0 -126 C44 -126 104 -102 94 -16 C98 ${long ? 70 : 40} 112 ${long ? 150 : 100} 86 ${long ? 176 : 124} L-86 ${long ? 176 : 124} C-112 ${long ? 150 : 100} -98 ${long ? 70 : 40} -94 -16 Z" fill="url(#${long ? "zs" : "zl"}-hairG)"/>`,
    front: `<path d="M-78 -10 C-84 -74 -40 -104 8 -103 C54 -102 84 -72 78 -12 C68 -46 44 -62 14 -61 C-12 -60 -40 -50 -58 -32 C-66 -24 -72 -16 -78 -10 Z" fill="url(#${long ? "zs" : "zl"}-hairG)"/>
      <path d="M-50 -56 C-30 -84 10 -96 50 -82" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>
      <path d="M-24 -96 C0 -104 30 -100 52 -86" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="6" stroke-linecap="round"/>`,
  });
  // round 11: the phone at the ear = ne-dodje-b's night-call hand (round 2 there, "fix the hand", approved), ported as is:
  // drawn along the forearm (wrist at the origin, local x = toward the fingers): the back of the hand, the thumb on its top edge,
  // the phone's back in the grip behind it, three fingers curled over the lower edge. Here the forearm comes up from below, so the
  // ne-dodje-b drawing is turned −90° (fingers up; the thumb on the outer side, the curled fingers on the face side) and scaled to
  // these heads (ne-dodje-b head 1.22 ↔ hand ≈ 0.3 head width). `cuff` = the sleeve colour band at the wrist (null: bare wrist).
  // `phoneId` lets the phone be hidden while the hand is still reaching (Kenan).
  function earHand(skin, phoneId, cuff) {
    const [sl, sd] = skin;
    return `<g transform="rotate(-90) scale(1.62)">
        <g ${phoneId ? `id="${phoneId}"` : ""}><rect x="9" y="-24.5" width="92" height="40" rx="9" fill="#1B1B1D"/><rect x="9" y="-24.5" width="92" height="40" rx="9" fill="none" stroke="#55555B" stroke-width="3"/>
          <rect x="80" y="-19" width="15" height="15" rx="5" fill="#2E2E33"/><circle cx="85" cy="-14" r="3" fill="#0B0B0D"/></g>
        ${cuff ? `<path d="M-2 -14 L-2 14" stroke="${cuff}" stroke-width="10" stroke-linecap="round"/>` : ""}
        <rect x="-4" y="-21" width="58" height="42" rx="19" fill="${sl}"/><rect x="-4" y="-21" width="58" height="42" rx="19" fill="none" stroke="${sd}" stroke-width="2.5" opacity=".6"/>
        <path d="M40 -15 C46 -5 46 5 40 15" stroke="${sd}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/>
        <ellipse cx="30" cy="-20" rx="16" ry="8.5" fill="${sl}" stroke="${sd}" stroke-width="2.5" stroke-opacity=".6"/>
        ${[14, 29, 44].map((x) => `<rect x="${x}" y="1" width="14" height="21" rx="7" fill="${sl}" stroke="${sd}" stroke-width="2.2" stroke-opacity=".7"/>`).join("")}</g>`;
  }
  /* round 11: the phone HELD in a hand, ne-dodje-b's rig ported as is (poziv v11 geometry; rig units = phone points: screen ±195 × ±422,
     rim ±206 × ±433, origin = the phone centre). A LEFT hand: sleeve + forearm from the bottom left → wrist under the phone's
     lower-left → palm behind the phone; front layer: the thumb up the LEFT edge, four fingertips curled over the RIGHT edge.
     mirror = a RIGHT hand. sleeve null = a bare forearm (t-shirt): the same forearm band in skin, no cuff. */
  function rigHand(back, front, id, skin, sleeve, mirror) {
    const [sl, sd] = skin, M = (x) => mirror ? `<g transform="scale(-1 1)">${x}</g>` : x;
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    const arm = sleeve
      ? `<path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="${sleeve[0]}"/>
      <path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${sleeve[1]}" stroke-width="12" fill="none" stroke-linecap="round"/>`
      : `<path d="M${pt(40, -86)} L${pt(1500, -110)} L${pt(1500, 110)} L${pt(40, 86)} Z" fill="url(#${back}-sk)"/>
      <path d="M${pt(120, 70)} L${pt(1500, 84)}" stroke="#000" stroke-opacity=".08" stroke-width="22" fill="none"/>`;
    $(`#${back}`).innerHTML = `<defs><linearGradient id="${back}-sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="${back}-palm"><path id="${back}-palm-p" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>` + M(`
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      ${arm}
      <use href="#${back}-palm-p" fill="url(#${back}-sk)"/>
      <g clip-path="url(#${back}-palm)"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`);
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    $(`#${front}`).innerHTML = `<defs><linearGradient id="${front}-sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>` + M(`
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, hh, w], i) => `<rect x="${182 + i * 1.5}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${hh / 2}" fill="url(#${front}-sk)"/><path d="M${190 + i} ${y - hh / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + hh / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + hh / 2 - 2} L${178 + w - i * 2} ${y + hh / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`);
  }

  /* ================= the bedroom (one drawing in true colours; the light is overlays) ================= */
  const WH = { x: 370, y: 965, s: 1.15 }, KH = { x: 712, y: 965, s: 1.15 }; // wife / Kenan heads lying on the pillows
  const WS = { x: 372, y: 790, s: 1.15 };                                    // the wife sitting up
  const KS = { x: 712, y: 800, s: 1.15 };                                    // Kenan sitting up (morning)
  {
    let s = `<defs><linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EADCC4"/><stop offset="1" stop-color="#DCC9AC"/></linearGradient></defs>
      <rect width="1400" height="1920" fill="url(#wallG)"/>`;   // round 5: wall, floor and his nightstand run 320 px past the right edge (the ring drift)
    for (let x = 0; x < 1400; x += 120) s += `<rect x="${x}" y="0" width="60" height="1920" fill="#fff" opacity=".05"/>`;
    // window (upper left): the glass lives in #win-* groups (night sky + moon, or the morning sky + sun)
    s += `<rect x="96" y="150" width="330" height="440" rx="12" fill="#7A5236"/>
      <g id="win-night"><rect x="114" y="168" width="294" height="404" rx="4" fill="#3B4F86"/><circle cx="316" cy="262" r="46" fill="#F6F2E2"/><circle cx="300" cy="250" r="9" fill="#E4DDC5"/><circle cx="330" cy="282" r="6" fill="#E4DDC5"/>
        ${[[150, 210], [200, 330], [370, 380], [160, 440], [250, 200], [380, 190], [300, 470]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 2)}" fill="#F6F2E2" opacity=".85"/>`).join("")}</g>
      <g id="win-day" opacity="0"><rect x="114" y="168" width="294" height="404" rx="4" fill="#CFE6F2"/><circle cx="330" cy="250" r="44" fill="#FFE39A"/>
        <path d="M114 520 C170 480 230 490 280 515 C330 490 380 486 408 500 L408 572 L114 572 Z" fill="#AFC4A3"/></g>
      <rect x="255" y="168" width="12" height="404" fill="#7A5236"/><rect x="114" y="360" width="294" height="12" fill="#7A5236"/>
      <rect x="80" y="136" width="362" height="18" rx="9" fill="#5E3E28"/>
      <path d="M84 146 C104 300 92 480 112 640 L64 640 C54 480 66 300 84 146 Z" fill="#AFC4A3"/><path d="M438 146 C418 300 430 480 410 640 L458 640 C468 480 456 300 438 146 Z" fill="#AFC4A3"/>
      <path d="M92 170 C100 320 96 480 104 620" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none"/>`;
    // a framed print (upper right): sage hills
    s += `<rect x="640" y="250" width="270" height="210" rx="6" fill="#7A5236"/><rect x="656" y="266" width="238" height="178" fill="#F1E9DA"/>
      <path d="M656 396 C710 340 760 350 800 384 C830 360 860 352 894 366 L894 444 L656 444 Z" fill="#AFC4A3"/><circle cx="830" cy="318" r="20" fill="#B98A2E"/>`;
    // the floor at the sides, the headboard
    s += `<rect x="0" y="1300" width="1400" height="620" fill="#9C7356"/><rect x="0" y="1300" width="1400" height="10" fill="#000" opacity=".12"/>
      <rect x="150" y="720" width="780" height="420" rx="46" fill="#7E5A41"/><rect x="176" y="746" width="728" height="360" rx="32" fill="#94694C"/>
      <rect x="176" y="746" width="728" height="16" rx="8" fill="#fff" opacity=".1"/>`;
    // the left nightstand + her lamp (shade = #lampShade: pale when off, warm when on; no glow sprite)
    s += `<rect x="-20" y="1100" width="164" height="820" fill="#9A6B45"/><rect x="-20" y="1088" width="170" height="24" rx="4" fill="#7A5236"/>
      <rect x="0" y="1180" width="124" height="10" rx="5" fill="#000" opacity=".15"/><circle cx="62" cy="1240" r="8" fill="#5E3E28"/>
      <rect x="40" y="1060" width="44" height="30" rx="8" fill="#5E3E28"/><rect x="58" y="960" width="8" height="104" fill="#5E3E28"/>
      <path id="lampShade" d="M10 980 L30 870 L94 870 L114 980 Z" fill="#E9DFC9"/><path d="M10 980 L30 870 L40 870 L24 980 Z" fill="#000" opacity=".08"/>`;
    // the right nightstand + Kenan's phone lying on it (screen down to the ceiling: we see its edge; it lights up)
    s += `<rect x="936" y="1100" width="464" height="820" fill="#9A6B45"/><rect x="930" y="1088" width="470" height="24" rx="4" fill="#7A5236"/>
      <rect x="956" y="1180" width="124" height="10" rx="5" fill="#000" opacity=".15"/><circle cx="1018" cy="1240" r="8" fill="#5E3E28"/>
      <radialGradient id="nsGlowG"><stop offset="0" stop-color="#CFE2FF" stop-opacity=".85"/><stop offset="1" stop-color="#CFE2FF" stop-opacity="0"/></radialGradient><g id="nsPhone"><ellipse id="nsGlow" cx="1013" cy="1068" rx="120" ry="60" fill="url(#nsGlowG)" opacity="0"/><rect x="958" y="1072" width="110" height="16" rx="7" fill="#1B1B1E"/><rect id="nsLit" x="962" y="1072" width="102" height="5" rx="2.5" fill="#D8E8FF" opacity="0"/></g>`;
    // pillows
    s += `<rect x="${WH.x - 150}" y="${WH.y - 40}" width="300" height="150" rx="60" fill="#F4F0E7"/><rect x="${KH.x - 150}" y="${KH.y - 40}" width="300" height="150" rx="60" fill="#F4F0E7"/>
      <path d="M${WH.x - 130} ${WH.y + 96} Q${WH.x} ${WH.y + 110} ${WH.x + 130} ${WH.y + 96}" stroke="#000" stroke-opacity=".08" stroke-width="10" fill="none"/>
      <path d="M${KH.x - 130} ${KH.y + 96} Q${KH.x} ${KH.y + 110} ${KH.x + 130} ${KH.y + 96}" stroke="#000" stroke-opacity=".08" stroke-width="10" fill="none"/>`;
    // the wife LYING (head on the pillow, sage long-sleeve pyjamas, shoulders above the blanket)
    // Kenan LYING (mustard t-shirt)
    s += `<g id="knLie"><path d="M${KH.x - 124} 1190 C${KH.x - 120} 1110 ${KH.x - 74} 1080 ${KH.x} 1078 C${KH.x + 74} 1080 ${KH.x + 120} 1110 ${KH.x + 124} 1190 Z" fill="#B98A2E"/>
        <path d="M${KH.x - 40} 1082 Q${KH.x} 1104 ${KH.x + 40} 1082" stroke="#8E6A22" stroke-width="8" fill="none" stroke-linecap="round"/>
        ${head(Object.assign({ id: "kl", cx: KH.x, cy: KH.y, s: KH.s, mouth: "neutral", neck: 110 }, KEN))}</g>`;
    // the wife LYING (head on the pillow, sage long-sleeve pyjamas, shoulders above the blanket). Round 10: drawn after Kenan, so
    // when she leans her head onto his shoulder (#znLean, the "U ponoć" shot) her head is in front of his shoulder.
    s += `<g id="znLie"><g id="znLean"><path d="M${WH.x - 120} 1300 L${WH.x - 120} 1190 C${WH.x - 116} 1110 ${WH.x - 70} 1080 ${WH.x} 1078 C${WH.x + 70} 1080 ${WH.x + 116} 1110 ${WH.x + 120} 1190 L${WH.x + 120} 1300 Z" fill="#8FAE96"/>
        ${head(Object.assign({ id: "zl", cx: WH.x, cy: WH.y, s: WH.s, mouth: "neutral", neck: 110 }, WIFE), WIFE_HAIR(false))}
        <g id="zlSmile" opacity="0" transform="translate(${WH.x} ${WH.y}) scale(${WH.s})"><path d="M-15 61 Q0 71 15 61" stroke="#6E3E32" stroke-width="3.6" fill="none" stroke-linecap="round"/></g></g></g>`;
    // the wife SITTING UP (the lamp is on): upright torso, arms down by her sides, long hair over the shoulders
    // her long hair hangs BEHIND her shoulders (drawn before the torso, never over the pyjamas like a bib)
    s += `<g id="znSit" opacity="0"><g transform="translate(${WS.x} ${WS.y}) scale(${WS.s})">${WIFE_HAIR(true).back}</g><path d="M${WS.x - 150} 1200 C${WS.x - 150} 990 ${WS.x - 120} 910 ${WS.x} 905 C${WS.x + 120} 910 ${WS.x + 150} 990 ${WS.x + 150} 1200 Z" fill="#8FAE96"/>
        <path d="M${WS.x - 128} 960 C${WS.x - 150} 1040 ${WS.x - 150} 1120 ${WS.x - 146} 1200" stroke="#7C9A83" stroke-width="16" fill="none"/><path d="M${WS.x + 128} 960 C${WS.x + 150} 1040 ${WS.x + 150} 1120 ${WS.x + 146} 1200" stroke="#7C9A83" stroke-width="16" fill="none"/>
        <path d="M${WS.x - 36} 912 Q${WS.x} 940 ${WS.x + 36} 912" stroke="#7C9A83" stroke-width="8" fill="none" stroke-linecap="round"/>
        ${head(Object.assign({ id: "zs", cx: WS.x, cy: WS.y, s: WS.s, mouth: "frown", neck: 120 }, WIFE), { front: WIFE_HAIR(true).front })}
        <g id="zsCup" opacity="0"></g></g>`;
    // Kenan SITTING UP in the morning (round 10b: no arms raised; he rises a little, rested, and smiles)
    s += `<g id="knSit" opacity="0"><g id="ksBody"><path d="M${KS.x - 150} 1200 C${KS.x - 150} 990 ${KS.x - 120} 915 ${KS.x} 910 C${KS.x + 120} 915 ${KS.x + 150} 990 ${KS.x + 150} 1200 Z" fill="#B98A2E"/>
        <path d="M${KS.x - 40} 916 Q${KS.x} 940 ${KS.x + 40} 916" stroke="#8E6A22" stroke-width="8" fill="none" stroke-linecap="round"/>
        ${head(Object.assign({ id: "ks", cx: KS.x, cy: KS.y, s: KS.s, mouth: "neutral", neck: 120 }, KEN))}</g></g>`;
    $("#bed-svg").innerHTML = s;
  }
  // the blanket + everything in front of it (his arm with the phone, her arm pulling the blanket) in a second svg above the overlays' z?
  // No: the light overlays must light the blanket too, so the blanket is in #bed-svg's sibling #bed-front BELOW the overlays.
  {
    let f = `<g id="blanket"><path d="M130 1160 C300 1140 500 1150 700 1146 C820 1144 900 1150 950 1160 L990 1920 L90 1920 Z" fill="#6F8FB8"/>
        <path d="M130 1160 C300 1140 500 1150 700 1146 C820 1144 900 1150 950 1160 L954 1214 C820 1204 700 1206 540 1210 C380 1212 260 1206 126 1214 Z" fill="#F4F0E7"/>
        <path d="M126 1214 C260 1206 380 1212 540 1210 C700 1206 820 1204 954 1214" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none"/>
        ${[300, 470, 640, 810].map((x, i) => `<path d="M${x} 1240 C${x - 20} 1450 ${x + 20} 1650 ${x - 10} 1920" stroke="#000" stroke-opacity=".07" stroke-width="14" fill="none"/>`).join("")}
        <path d="M150 1300 C400 1330 700 1320 940 1300" stroke="#fff" stroke-opacity=".08" stroke-width="20" fill="none"/></g>
      <g id="kArm" opacity="0"><path id="kArmF" d="" stroke="#CC9060" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="kArmU" d="" stroke="#B97A21" stroke-width="58" fill="none" stroke-linecap="butt"/><circle cx="812" cy="1128" r="29" fill="#B97A21"/>
        <g id="kHand"><g transform="scale(-0.86 0.86)">${earHand(["#D49865", "#B07C4E"], "kPhE")}</g></g></g>
`;
    $("#bed-front").innerHTML = f;
  }
  // the morning: her cup (two hands round a mug) and his stretching arms are built below with the morning beat

  /* ================= Mirza's room (round 2: his completely normal night — gaming on the couch, TV, headset, energy drink, LED strip) =================
     #m-svg: facing him (the top of the split during the call). #m-pov: the same room over his shoulder at 23:59 (TV in front, the
     controller set aside on the couch arm, the phone in his hand). No real game: flat generic shapes, no text anywhere. */
  const MH = { x: 700, y: 380, s: 1.35 };
  const hd = ["#4B5563", "#363E4A"];
  const ROOM = { wall: "#27324A", wall2: "#2E3B57", led: "#C4B5FD", couch: ["#9C5B45", "#7E4736"], floor: "#3A3348", cab: "#1F2433" };
  // the game on the TV: sky, a scrolling world (hills, blocks, coins), the player, a HUD (bars only, no text). w×h at x,y; #id-world scrolls
  const GAME = { speed: 60, hop: 1.4, hopH: 16, coinT: 1.1, coinA: 3 };   // round 12: world units/s; the player's hop period/height; coin bob
  function game(id, x, y, w, h) {
    const k = h / 200;
    // round 12 (owner: the game "glitches/resets every 0.5 s"): ONE long world, scrolled linearly on the film clock (GAME.speed
    // units/s from t = 0, no modulo, so it never jumps back), long enough for the whole film plus the screen width
    let wd = "", cn = "";
    const nT = Math.ceil((TOTAL * GAME.speed + w / k) / 160) + 2;
    for (let i = 0; i < nT; i++) {
      const X = i * 160;
      wd += `<path d="M${X} 160 C${X + 30} ${110 - 20 * hash(i)} ${X + 90} ${110 - 20 * hash(i + 2)} ${X + 160} 160 Z" fill="#4C9A5B"/>
        <rect x="${X + 40}" y="${92 - 18 * hash(i + 5)}" width="26" height="26" rx="3" fill="#E0A43A"/><rect x="${X + 40}" y="${92 - 18 * hash(i + 5)}" width="26" height="6" fill="#fff" opacity=".25"/>`;
      cn += `<circle cx="${X + 110}" cy="${84 - 10 * hash(i + 9)}" r="7" fill="#FCD34D"/>`;
    }
    return `<defs><clipPath id="${id}-c"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${4 * k}"/></clipPath>
        <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F8DF5"/><stop offset="1" stop-color="#A7D3F7"/></linearGradient></defs>
      <g clip-path="url(#${id}-c)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}-sky)"/>
        <g transform="translate(${x} ${y}) scale(${k})">
          <circle cx="${w / k - 50}" cy="40" r="16" fill="#FFF3C4"/>
          <g id="${id}-world">${wd}</g><g id="${id}-coins">${cn}</g>
          <rect x="0" y="160" width="${w / k}" height="40" fill="#8B5A2B"/><rect x="0" y="160" width="${w / k}" height="8" fill="#5FB36D"/>
          <g transform="translate(${0.36 * w / k} 128)"><g id="${id}-pl"><rect x="-11" y="0" width="22" height="32" rx="5" fill="#E2483D"/><circle cx="0" cy="-6" r="10" fill="#F2C9A0"/><rect x="-11" y="-16" width="22" height="7" rx="3" fill="#E2483D"/></g></g>
          <rect x="10" y="10" width="64" height="10" rx="5" fill="#fff" opacity=".85"/><rect x="12" y="12" width="44" height="6" rx="3" fill="#E2483D"/>
          <rect x="${w / k - 54}" y="10" width="44" height="10" rx="5" fill="#fff" opacity=".85"/>
        </g></g>`;
  }
  const tvSet = (id, x, y, w, h) => `<rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" rx="10" fill="#0E0F14"/>${game(id, x, y, w, h)}
      <rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" rx="10" fill="none" stroke="#2A2D36" stroke-width="3"/>`;
  const led = `<rect x="0" y="0" width="1080" height="16" fill="${ROOM.led}"/><rect x="0" y="16" width="1080" height="240" fill="url(#ledW)"/>`;
  const ledDefs = `<defs><linearGradient id="ledW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A78BFA" stop-opacity=".38"/><stop offset="1" stop-color="#A78BFA" stop-opacity="0"/></linearGradient></defs>`;
  const can = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-17" y="-62" width="34" height="62" rx="5" fill="#1F9D55"/><rect x="-17" y="-44" width="34" height="18" fill="#111"/><path d="M-3 -42 L4 -36 L-1 -36 L3 -28" stroke="#A3E635" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="-14" y="-66" width="28" height="6" rx="3" fill="#C9CED6"/></g>`;
  const pad = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-80 -18 C-80 -38 -58 -42 -40 -38 L40 -38 C58 -42 80 -38 80 -18 C84 10 96 40 74 46 C58 50 44 34 30 22 L-30 22 C-44 34 -58 50 -74 46 C-96 40 -84 10 -80 -18 Z" fill="#E9EAEE"/>
      <circle cx="-44" cy="-12" r="11" fill="#2A2D36"/><circle cx="20" cy="8" r="10" fill="#2A2D36"/>${[[44, -22], [58, -10], [44, 2], [30, -10]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#9AA3B2"/>`).join("")}<path d="M-60 -2 L-60 6 M-64 2 L-56 2" stroke="#9AA3B2" stroke-width="4"/></g>`;
  {
    // ---- facing him (the split): wall + LED, TV on the left playing, the couch, Mirza on it with the headset round his neck ----
    let m = ledDefs + `<rect width="1080" height="1920" fill="${ROOM.wall}"/>`;
    for (let x = 0; x < 1080; x += 90) m += `<rect x="${x}" y="0" width="45" height="1920" fill="#fff" opacity=".025"/>`;
    m += led;
    // a poster (abstract mountains, no text) over the couch, right
    m += `<rect x="830" y="110" width="190" height="250" rx="6" fill="#F2EFE6"/><rect x="842" y="122" width="166" height="226" fill="#F59E8B"/><path d="M842 348 L900 250 L940 300 L975 240 L1008 300 L1008 348 Z" fill="#6D4C9A"/><circle cx="960" cy="180" r="22" fill="#FDE68A"/>`;
    // the TV on the wall (left) + the low cabinet with the console and his energy drink
    m += tvSet("g1", 40, 240, 370, 208);
    m += `<rect x="0" y="600" width="440" height="260" fill="${ROOM.cab}"/><rect x="0" y="600" width="440" height="12" fill="#fff" opacity=".06"/>
      <rect x="40" y="560" width="150" height="40" rx="8" fill="#ECEDF1"/><rect x="40" y="590" width="150" height="10" fill="#C9CED6"/><circle cx="170" cy="580" r="5" fill="#60A5FA"/>
      ${can(330, 600, 1.0)}<rect x="0" y="860" width="1080" height="1060" fill="${ROOM.floor}"/>`;
    // the couch behind him (rust), cushions, the right arm
    m += `<rect x="430" y="470" width="660" height="420" rx="50" fill="${ROOM.couch[1]}"/><rect x="460" y="500" width="600" height="250" rx="40" fill="${ROOM.couch[0]}"/>
      <path d="M760 510 L760 740" stroke="#000" stroke-opacity=".12" stroke-width="8"/>
      <rect x="980" y="620" width="120" height="270" rx="40" fill="${ROOM.couch[0]}"/><rect x="430" y="760" width="660" height="140" rx="30" fill="${ROOM.couch[0]}"/>`;
    // the chips bag on the couch next to him (no text)
    m += `<g id="chips"><path d="M905 640 L1000 630 L1010 790 L900 798 Z" fill="#D8442F"/><path d="M905 640 L1000 630 L1002 652 L906 662 Z" fill="#B53624"/><ellipse cx="955" cy="720" rx="30" ry="24" fill="#F2C14E"/></g>`;
    // torso: charcoal hoodie, hood behind the neck, drawstrings
    m += `<path d="M${MH.x - 215} 900 C${MH.x - 215} 640 ${MH.x - 160} 545 ${MH.x} 538 C${MH.x + 160} 545 ${MH.x + 215} 640 ${MH.x + 215} 900 Z" fill="${hd[0]}"/>
      <path d="M${MH.x - 94} 546 C${MH.x - 112} 600 ${MH.x - 46} 636 ${MH.x} 638 C${MH.x + 46} 636 ${MH.x + 112} 600 ${MH.x + 94} 546 C${MH.x + 56} 582 ${MH.x - 56} 582 ${MH.x - 94} 546 Z" fill="${hd[1]}"/>
      <path d="M${MH.x - 20} 628 L${MH.x - 24} 720 M${MH.x + 20} 628 L${MH.x + 24} 720" stroke="#E9E4D6" stroke-width="7" stroke-linecap="round"/>
      ${head(Object.assign({ id: "mz", cx: MH.x, cy: MH.y, s: MH.s, mouth: "smile", neck: 120 }, MIRZA))}`;
    // the headset round his neck (band behind, cups on the collarbones)
    m += `<g id="mzPhones"><path d="M${MH.x - 98} 560 C${MH.x - 104} 624 ${MH.x + 104} 624 ${MH.x + 98} 560" stroke="#1C1D22" stroke-width="16" fill="none" stroke-linecap="round"/>
      ${[-1, 1].map((k) => `<ellipse cx="${MH.x + k * 104}" cy="590" rx="36" ry="42" fill="#1C1D22"/><ellipse cx="${MH.x + k * 104}" cy="590" rx="24" ry="30" fill="#33353D"/><ellipse cx="${MH.x + k * 104}" cy="590" rx="10" ry="12" fill="#A78BFA" opacity=".9"/>`).join("")}</g>`;
    // round 10b ("fewer hands"): the controller lies on the couch cushion beside him; his LEFT arm (viewer right) hangs relaxed by his
    // side, the hoodie sleeve going out of the bottom of the frame (no hand in shot)
    m += `<g id="mzPad">${pad(1012, 792, -10, 0.64)}</g>
      <g id="mzArmL"><path d="M${MH.x + 186} 598 C${MH.x + 228} 660 ${MH.x + 240} 760 ${MH.x + 232} 940" stroke="${hd[0]}" stroke-width="76" fill="none" stroke-linecap="round"/>
        <path d="M${MH.x + 168} 668 C${MH.x + 190} 740 ${MH.x + 198} 820 ${MH.x + 194} 940" stroke="${hd[1]}" stroke-opacity=".55" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
    // the call pose: his RIGHT hand (viewer left) holding his phone to his ear (Senad's hand, scaled to this head)
    // round 10: shoulder → ONE bend at the elbow (down by his ribs, a little forward) → the wrist under his ear; one sleeve width
    // all the way, a darker ribbed cuff at the wrist; the fist + phone beside his face (the phone's top at his ear, clear of the eye)
    const K = 0.95, SH = { x: MH.x - 170, y: 600 }, EL = { x: MH.x - 238, y: 745 }, wr = { x: MH.x - 128, y: 512 };
    const cf = (k) => `${(EL.x + (wr.x - EL.x) * k).toFixed(1)} ${(EL.y + (wr.y - EL.y) * k).toFixed(1)}`;
    m += `<g id="mzEar"><path d="M${SH.x} ${SH.y} L${EL.x} ${EL.y} L${cf(0.97)}" stroke="${hd[0]}" stroke-width="74" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(${wr.x} ${wr.y}) rotate(10) scale(${K})">${earHand(MIRZA.skin, null, hd[1])}</g></g>`;
    $("#m-svg").innerHTML = m;
  }
  {
    // ---- over his shoulder at 23:59: the same room, the TV in front of him (still playing), the controller set aside on the couch arm ----
    let p = ledDefs + `<rect width="1080" height="1920" fill="${ROOM.wall2}"/>`;
    for (let x = 0; x < 1080; x += 90) p += `<rect x="${x}" y="0" width="45" height="1920" fill="#fff" opacity=".025"/>`;
    p += led;
    p += tvSet("g2", 230, 80, 620, 349);
    p += `<rect x="120" y="470" width="840" height="200" rx="10" fill="${ROOM.cab}"/><rect x="120" y="470" width="840" height="12" fill="#fff" opacity=".06"/>
      <rect x="170" y="420" width="170" height="50" rx="8" fill="#ECEDF1"/><rect x="170" y="456" width="170" height="14" fill="#C9CED6"/>${can(880, 470, 1.3)}
      <rect x="0" y="670" width="1080" height="1250" fill="${ROOM.floor}"/><ellipse cx="540" cy="900" rx="520" ry="120" fill="#463E57"/>`;
    // the couch: his seat across the bottom, the left arm in front with the controller lying on it
    p += `<rect x="-60" y="1560" width="1200" height="420" rx="60" fill="${ROOM.couch[1]}"/><rect x="-40" y="1600" width="1160" height="360" rx="50" fill="${ROOM.couch[0]}"/>
      <path d="M-60 1060 C-60 1000 0 970 80 970 C160 970 220 1000 230 1060 L250 1920 L-60 1920 Z" fill="${ROOM.couch[0]}"/><path d="M-60 1060 C-60 1000 0 970 80 970 C160 970 220 1000 230 1060" stroke="#fff" stroke-opacity=".08" stroke-width="14" fill="none"/>
      ${pad(110, 1040, -18, 0.95)}
      <g id="chips2"><path d="M880 1520 L1010 1500 L1030 1700 L870 1712 Z" fill="#D8442F"/><path d="M880 1520 L1010 1500 L1013 1526 L882 1546 Z" fill="#B53624"/><ellipse cx="950" cy="1610" rx="38" ry="30" fill="#F2C14E"/></g>`;
    $("#m-pov").innerHTML = p;
  }
  // round 11: his RIGHT hand holding the phone over his shoulder: ne-dodje-b's rig (rigHand, mirrored), hoodie sleeve + cuff
  rigHand("mhb", "mhf", "m", MIRZA.skin, hd, true);

  /* ================= Kenan's phone on the nightstand, top-down ================= */
  {
    let k = `<rect width="1080" height="1920" fill="#8A5A3C"/>`;
    for (let i = 0; i < 26; i++) { const y = i * 78 + hash(i) * 30; k += `<path d="M-20 ${y} C300 ${y + 18 * hash(i + 3)} 700 ${y - 16 * hash(i + 7)} 1100 ${y + 10}" stroke="#6E4630" stroke-opacity="${0.25 + 0.3 * hash(i + 11)}" stroke-width="${3 + 5 * hash(i + 13)}" fill="none"/>`; }
    k += `<rect x="0" y="1700" width="1080" height="220" fill="#000" opacity=".12"/>`;
    $("#k-svg").innerHTML = k;
    // round 3: the morning POV behind his phone: sitting up in bed, the blanket over his legs, the wall and the sunny window
    // (the same bedroom colours), softly blurred (a static CSS blur on #k-am, never animated)
    $("#k-am").innerHTML = `<defs><linearGradient id="kamW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFE3CD"/><stop offset="1" stop-color="#DCC9AC"/></linearGradient></defs>
      <rect width="1080" height="1920" fill="url(#kamW)"/>
      <rect x="-40" y="60" width="420" height="560" rx="14" fill="#7A5236"/><rect x="-20" y="80" width="380" height="520" fill="#CFE6F2"/>
      <circle cx="250" cy="200" r="58" fill="#FFE39A"/><path d="M-20 520 C60 470 160 480 220 510 C280 480 330 476 360 490 L360 600 L-20 600 Z" fill="#AFC4A3"/>
      <rect x="160" y="80" width="14" height="520" fill="#7A5236"/><rect x="-20" y="330" width="380" height="14" fill="#7A5236"/>
      <path d="M390 40 C372 240 384 440 362 660 L420 660 C440 440 428 240 446 40 Z" fill="#AFC4A3"/>
      <rect x="700" y="230" width="300" height="230" rx="8" fill="#7A5236"/><rect x="718" y="248" width="264" height="194" fill="#F1E9DA"/>
      <path d="M718 380 C780 320 830 330 870 364 C910 340 950 334 982 348 L982 442 L718 442 Z" fill="#AFC4A3"/>
      <rect x="0" y="820" width="1080" height="1100" fill="#94694C"/>
      <path d="M-40 1000 C200 940 520 930 760 950 C900 960 1020 980 1120 1010 L1120 1920 L-40 1920 Z" fill="#6F8FB8"/>
      <path d="M-40 1000 C200 940 520 930 760 950 C900 960 1020 980 1120 1010 L1120 1070 C900 1040 600 1020 300 1030 C140 1036 40 1050 -40 1066 Z" fill="#F4F0E7"/>
      ${[200, 460, 720, 960].map((x) => `<path d="M${x} 1120 C${x - 40} 1400 ${x + 40} 1650 ${x - 20} 1920" stroke="#000" stroke-opacity=".08" stroke-width="30" fill="none"/>`).join("")}
      <rect width="1080" height="1920" fill="#FFECBE" opacity=".12"/>`;
  }
  const PHONE_SVG = (fill) => `<svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path ${fill || ""} d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`;
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  Screens.injectCss();
  ChairoNotif.inject();
  const N = Z.night, MO = Z.morning, RP = Z.rasp;
  const kph = IPhone.create($("#kHost"), { id: "kp", time: RP.clock, battery: 72 });
  const KS_ = 1.55, KY = -90, KROT = 0;   // round 2: upright, centred, the whole phone in frame with margin
  gsap.set(kph.root, { scale: KS_, y: KY, rotation: KROT });
  // round 3: in the morning the phone is in HIS hand (round 11: rigHand, ne-dodje-b's rig, Kenan's skin, bare forearm: t-shirt). The hand lives inside the
  // phone's own element (origin = the phone centre), so it follows every scale / move of the phone.
  const KAM = { scale: 1.4, y: -40, rScale: 1.45, rY: -50 };   // round 11: ne-dodje-b's size relation (MAPP 1.4), the room around it
  {
    const mk = (id, z, html) => { const e = document.createElementNS("http://www.w3.org/2000/svg", "svg"); e.id = id; e.setAttribute("width", "1"); e.setAttribute("height", "1");
      e.style.cssText = `position:absolute;left:195px;top:422px;overflow:visible;z-index:${z};visibility:hidden`; e.innerHTML = html; return e; };
    kph.root.prepend(mk("khb", -1, "")); kph.root.append(mk("khf", 60, ""));
    rigHand("khb", "khf", "k", KEN.skin, null, false);   // round 11: ne-dodje-b's rig, his LEFT hand, bare forearm (t-shirt)
  }
  const kRim = kph.root.querySelector(".iph-rim");
  // the Raspored (the board's own, dated Thursday 10.12; Dino's 17:30 row becomes Mirza's 17:00 Fade booking; the 13:00 Mirza is Tarik)
  let R = DZ.raspored;
  const once = (a, b) => { if (R.split(a).length !== 2) throw new Error("raspored edit: " + a); R = R.replace(a, b); };
  once("Srijeda, 7. oktobar", RP.date);
  once('<span id="dz-c0">6 termina · 96 KM</span><span id="dz-c1" style="position:absolute;right:0;top:0;opacity:0">7 termina · 108 KM</span>', `<span id="dz-c0">${RP.count}</span>`);
  once(">Mirza</div>", ">Tarik</div>");
  once(">17:30</span>", ">17:00</span>");
  once(">Dino</div>", ">Mirza</div>");
  once("Fade + brada · do 18:15", "Fade · do 17:30");
  R = R.replace(/(id="dz-dino"[\s\S]*?)20 KM/, "$1" + "15 KM");
  R = R.split("padding:3px 0;opacity:.42").join("padding:3px 0;");
  kph.content.innerHTML = `<div id="kRasp" style="position:absolute;inset:0">${R}</div>
    <div class="scr" id="kLockN"><div class="wpk"></div><div class="ld">${N.date}</div><div class="lt">${N.time}</div>
      <div class="callb" id="kCall"><span class="av">${N.caller[0]}</span><span class="nm">${N.caller}<small>mobitel</small></span>
        <span class="bt" style="background:#FF3B30">${PHONE_SVG('transform="rotate(135 12 12)"')}</span><span class="bt" id="kYes" style="background:#34C759">${PHONE_SVG()}</span></div></div>
    <div class="scr" id="kLockD"><div class="wpd"></div><div class="ld">${MO.date}</div><div class="lt">${MO.time}</div>
      ${ChairoNotif.html({ id: "kPush", title: Z.push.title, body: Z.push.body, top: 268 })}</div>`;
  {
    // the day strip: Pon 7 … Sub 12, Thursday picked; the past ticks off the morning rows; the now-line off (it is 07:31)
    const dayRow = [...kph.content.querySelectorAll("#kRasp .r")].find((r) => r.children.length === 6 && r.textContent.includes("Pon"));
    [...dayRow.children].forEach((d, i) => {
      d.children[0].textContent = RP.days[i][0]; d.children[1].textContent = RP.days[i][1];
      const on = i === RP.day;
      d.style.background = on ? "#F2EFE6" : "rgba(255,255,255,.08)"; d.style.color = on ? "#141414" : "";
    });
    const nl = [...kph.content.querySelectorAll("#kRasp div")].find((d) => d.style.top === "431px"); if (nl) nl.style.display = "none";
    $("#dz-slot").style.display = "none";
    // the morning: nothing done yet — no ticks on the early rows
    ["Haris", "Emir", "Faruk"].forEach((n) => { const nm = [...kph.content.querySelectorAll("#kRasp div")].find((d) => d.textContent === n); const card = nm && nm.parentElement.parentElement; if (card && card.lastElementChild.tagName.toLowerCase() === "svg") card.lastElementChild.remove(); });
  }
  const kStatusTm = kph.status.querySelector(".tm");
  gsap.set(kStatusTm, { opacity: 0 });
  gsap.set(["#kRasp", "#kLockD"], { autoAlpha: 0 });
  const kTouch = document.createElement("div"); kTouch.className = "tch"; kph.screen.append(kTouch); gsap.set(kTouch, { xPercent: -50, yPercent: -50 });

  /* ================= Mirza's phone (screen space, centred, the room blurred behind): the booking flow ================= */
  const mph = IPhone.create($("#mHost"), { id: "mp", time: Z.booking.statusTime, battery: 41 });
  mph.root.style.left = "0"; mph.root.style.top = "0"; mph.root.style.margin = "0";
  mph.home.style.display = "none";
  mph.content.innerHTML = `${Screens.flow()}${Screens.done()}`;
  const mTouch = document.createElement("div"); mTouch.className = "tch";
  const mRip = document.createElement("div"); mRip.className = "rpl";
  const mDrag = document.createElement("div"); mDrag.className = "tch";
  mph.screen.append(mTouch, mRip, mDrag);
  gsap.set([mTouch, mRip, mDrag], { xPercent: -50, yPercent: -50 });
  // the rig: phone centre at (540 + x, 960 + y); upright (one small natural hand tilt), the whole phone in frame with margin
  const RIG = { x: -20, y: -40, scale: 1.4, rotation: 2 };   // round 11: ne-dodje-b's MAPP framing (the room around the phone)

  /* ======================================================================================
     1. HOOK — moonlit bedroom, both asleep; the hook box lands word by word (word 1 on frame 0)
     ====================================================================================== */
  gsap.set("#ovNight", { opacity: 1 });
  const sleep = (id, on, t) => { const fn = t == null ? (s, v) => gsap.set(s, v) : (s, v) => tl.set(s, v, t); fn(`#${id}-eyes`, { opacity: on ? 0 : 1 }); fn(`#${id}-shut`, { opacity: on ? 1 : 0 }); };
  ["zl", "kl", "ks"].forEach((id) => sleep(id, true));
  ["zl", "kl", "zs", "ks", "mz"].forEach((id) => gsap.set(`#${id}-mo`, { scaleY: 0.08, transformOrigin: "50% 30%" }));
  // breathing: the sleepers' shoulders + heads rise and fall a little (slow, out of phase)
  const breathe = (sel, a, b, ph, amp) => bake(sel, a, b, (t) => ({ y: amp * Math.sin((t + ph) * 1.6) }), 15);
  breathe("#znLie", 0, c.hit, 0, 2.5); breathe("#knLie", 0, c.hit, 1.2, 2.5);
  /* round 5 (owner: drift toward his nightstand on "A opet"): ONE baked camera path from frame 0 to the split. The slow push-in
     (sine.inOut, whole hook) + from the ring a drift right toward the nightstand (x −130, +0.02 zoom): a front-loaded ease (velocity 30u(1−u)⁴), so
     it starts from rest on "A opet", is ~2/3 there on the lamp click, and settles into the split. No snap, no hold, no linear segment. */
  const CAM1 = { x: -130, scale: 1.04, y: -10 };
  {
    const sIO = gsap.parseEase("sine.inOut"), fl = (u) => 1 - Math.pow(1 - u, 5) * (1 + 5 * u);   // velocity 30u(1−u)⁴: 0 at both ends, peak at u 0.2
    bake("#bcam", 0, c.split, (t) => {
      const p = sIO(clamp(t / c.split, 0, 1)), d = fl(clamp((t - c.ring) / (c.split - c.ring), 0, 1));
      return { x: CAM1.x * d, scale: 1 + 0.02 * p + 0.02 * d, y: CAM1.y * p };
    }, 30);
  }
  {
    const lines = Z.hook.lines; let k = 0;
    $("#hook-bx").innerHTML = lines.map((ln) => `<div class="ln">${ln.split(" ").map((w) => `<span class="w" id="hw${k++}">${w}</span>`).join(" ")}</div>`).join("");
    for (let i = 0; i < k; i++) (i ? fadeIn(`#hw${i}`, c.hookWords[Math.min(i, c.hookWords.length - 1)], 0.3, 18) : tl.set("#hw0", { opacity: 1 }, 0));
    tl.to("#hookbox", { opacity: 0, duration: 0.12, ease: "power1.out" }, c.hookOut);
  }

  /* ---- the ring (round 4, owner: "just the ringtone, then the barber answering. No scene in between"): NO cut to the phone.
     The ringtone starts on "A opet" over the bed shot; the nightstand phone glows and buzzes; the lamp click on "telefon!" ---- */
  gsap.set("#kNight", { opacity: 1 });
  gsap.set("#kCall", { y: 0 });
  // on the bed the phone's edge is lit and buzzes until he takes it
  tl.set("#nsLit", { opacity: 1 }, c.ring);
  tl.fromTo("#nsGlow", { opacity: 0 }, { opacity: 1, duration: 0.08, ...IR }, c.ring);   // round 4: the screen lights the nightstand while it rings
  tl.fromTo("#nsPhone", { x: 0 }, { x: 4, duration: 0.05, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, c.ring);
  tl.fromTo("#nsPhone", { x: 0 }, { x: 4, duration: 0.05, yoyo: true, repeat: 5, ease: "sine.inOut", ...IR }, c.hit + c.freeze);
  tl.set("#kl-angry", { opacity: 1 }, c.stir); tl.set("#kl-brows", { opacity: 0 }, c.stir);              // ONE set of brows (round 2)
  tl.set("#zl-angry", { opacity: 1 }, c.stir); tl.set("#zl-brows", { opacity: 0 }, c.stir);

  /* ======================================================================================
     RE-HOOK — the lamp clicks: hard cut to full warm light, the wife sits up glaring; 3-frame freeze; music drops in
     ====================================================================================== */
  tl.set("#ovNight", { opacity: 0 }, c.hit);
  tl.set("#ovPhone", { opacity: 0 }, c.hit);
  tl.set("#ovLamp", { opacity: 1 }, c.hit);
  tl.set("#lampShade", { attr: { fill: "#FFD27A" } }, c.hit);
  tl.set("#znLie", { opacity: 0 }, c.hit);
  tl.set("#znSit", { opacity: 1 }, c.hit);
  tl.set("#zs-angry", { opacity: 1 }, c.hit);
  tl.set("#zs-brows", { opacity: 0 }, c.hit);
  gsap.set("#zs-eyes", { svgOrigin: "0 4" });
  tl.set("#zs-eyes", { scaleY: 0.62 }, c.hit);
  tl.set(".zs-iris", { x: 6, y: 1 }, c.hit);
  // round 5: no snap-wide on the click any more; the ring drift (above) runs through it
  // Kenan wakes: eyes half open (sleepy), the frown stays
  gsap.set("#kl-eyes", { svgOrigin: "0 4" });
  tl.set("#kl-shut", { opacity: 0 }, c.grab - 0.1); tl.set("#kl-eyes", { opacity: 1, scaleY: 0.4 }, c.grab - 0.1);

  // round 10: the arm lives in #bed-front, which the lamp overlay does not tint, so its colours are the lamp-lit ones (his face
  // and t-shirt measured on a frame: skin ≈ #D49865, t-shirt #B97A21); the arm is only seen in lamp light
  /* ---- his arm: out from under the blanket to the phone on the nightstand, then the phone to his ear (two-bone arm) ---- */
  const S0 = { x: 812, y: 1128 }, L1 = 120, L2 = 112;
  const HA = { x: 958, y: 1092, r: 90 }, HB = { x: 848, y: 1076, r: -6 };   // round 10: the fist at his cheek, the phone's top at his ear
  function armAt(h) {
    const dx = h.x - S0.x, dy = h.y - S0.y, d = clamp(Math.hypot(dx, dy), 20, L1 + L2 - 0.5);
    const a = Math.atan2(dy, dx), cb = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1), e = a + Math.acos(cb); // elbow out to the right, on the mattress (never up at his chin)
    const E = { x: S0.x + L1 * Math.cos(e), y: S0.y + L1 * Math.sin(e) };
    const M = { x: S0.x + 0.55 * (E.x - S0.x), y: S0.y + 0.55 * (E.y - S0.y) }; // the t-shirt sleeve ends here (a straight hem)
    // the sleeve: from his shoulder (a round cap, #kShoulder) to a straight hem
    return { u: `M${S0.x} ${S0.y} L${M.x.toFixed(1)} ${M.y.toFixed(1)}`, f: `M${S0.x} ${S0.y} L${E.x.toFixed(1)} ${E.y.toFixed(1)} L${h.x.toFixed(1)} ${h.y.toFixed(1)}`, tr: `translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) rotate(${h.r.toFixed(1)})` };
  }
  const H0 = { x: S0.x + 40, y: S0.y + 10, r: 70 };
  const armPose = (p) => { const h = p < 1 ? { x: lerp(H0.x, HA.x, p), y: lerp(H0.y, HA.y, p), r: lerp(H0.r, HA.r, p) } : { x: lerp(HA.x, HB.x, p - 1), y: lerp(HA.y, HB.y, p - 1) - 40 * Math.sin(Math.PI * (p - 1)), r: lerp(HA.r, HB.r, p - 1) }; const A = armAt(h); return A; };
  function armTween(p0, p1, t0, t1, ease) {
    const e = gsap.parseEase(ease || "power2.inOut");
    bake("#kArmU", t0, t1, (t) => ({ attr: { d: armPose(lerp(p0, p1, e((t - t0) / (t1 - t0)))).u } }), 30);
    bake("#kArmF", t0, t1, (t) => ({ attr: { d: armPose(lerp(p0, p1, e((t - t0) / (t1 - t0)))).f } }), 30);
    bake("#kHand", t0, t1, (t) => ({ attr: { transform: armPose(lerp(p0, p1, e((t - t0) / (t1 - t0)))).tr } }), 30);
  }
  { const A = armPose(0); gsap.set("#kArmU", { attr: { d: A.u } }); gsap.set("#kArmF", { attr: { d: A.f } }); gsap.set("#kHand", { attr: { transform: A.tr } }); }
  const grabAt = c.grab + 0.32;
  tl.set("#kArm", { opacity: 1 }, c.grab);
  // round 10: the same fist reaches out (no phone in it yet) and closes on the phone: one arm, one continuous motion
  gsap.set("#kPhE", { opacity: 0 });
  armTween(0, 1, c.grab, grabAt, "power2.out");
  tl.set("#nsPhone", { opacity: 0 }, grabAt); tl.set("#nsGlow", { opacity: 0 }, grabAt);
  tl.set("#kPhE", { opacity: 1 }, grabAt);
  armTween(1, 2, grabAt, c.ear, "power2.inOut");

  /* ======================================================================================
     2. THE CALL — split: Mirza on top (his room, wide awake, chips), the bed below
     ====================================================================================== */
  const SPL = { y: 330, scale: 1.0 };
  tl.set("#mroom", { visibility: "inherit" }, c.split);
  gsap.set("#mroom", { clipPath: "inset(0px 0px 1060px 0px)" });
  gsap.set("#mroom-in", { y: 0 });
  // round 12: no slide-down any more: the top half dissolves through dark (dip), Mirza's room is in place ON the cue
  gsap.set("#mroom", { y: 0 });
  dip(c.xfSplit, "#0b0b0b", XF_TOP);
  move("#bcam", CAM1, Object.assign({ x: 0 }, SPL), c.split, c.splitDur, "power2.inOut");   // round 5: the drift's x comes home in the split
  move("#bcam", SPL, { y: 320, scale: 1.02 }, c.split + c.splitDur, c.rewind - c.split - c.splitDur);
  tl.set("#caps", { y: -180 }, c.capUp);
  // mouths on their own lines; small head moves
  mouth("#kl-mo", ["v03", "v06"], c.split, c.rewind);
  mouth("#mz-mo", ["v04a", "v04b", "v07"], c.split, c.rewind);
  mouth("#zs-mo", ["v05"], c.split, c.rewind);
  gsap.set("#mz-all", { svgOrigin: `${MH.x} ${MH.y + 180}` });
  bake("#mz-all", c.split, c.rewind, (t) => ({ rotation: 2.2 * Math.sin((t - c.split) * 2.6) }), 30);
  // the game keeps playing on the TV (the world scrolls left), on both views of the room
  // round 12: ONE clock for both TVs (film time t): a linear world scroll + smooth sines for the player's hop and the coins' bob,
  // baked at 30 fps, so there is no reset anywhere and nothing jumps at the rewind → 23:59 cut
  const gameAt = (t) => ({
    world: { x: -GAME.speed * t },
    coins: { x: -GAME.speed * t, y: GAME.coinA * Math.sin(2 * Math.PI * t / GAME.coinT) },
    pl: { y: -GAME.hopH * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / GAME.hop)) },
  });
  [["g1", c.split - 0.5, c.rewind + 0.5], ["g2", c.mroom - 0.5, c.bed2 + 0.5]].forEach(([g, a, b]) => {
    ["world", "coins", "pl"].forEach((part) => bake(`#${g}-${part}`, a, b, (t) => gameAt(t)[part], 30));
  });
  // the wife: "Reci mu da spavaš." — not looking at him (eyes shut, chin up, turned away), then the glare comes back on "Dobro"
  gsap.set("#zs-all", { svgOrigin: `${WS.x} ${WS.y + 160}` });
  tl.to("#zs-all", { rotation: -7, duration: 0.25, ease: "power2.out" }, c.turnAway);
  tl.set("#zs-eyes", { opacity: 0 }, c.turnAway + 0.05); tl.set("#zs-shut", { opacity: 1 }, c.turnAway + 0.05);
  tl.to("#zs-all", { rotation: 0, duration: 0.25, ease: "power2.out" }, c.glare2);
  tl.set("#zs-eyes", { opacity: 1 }, c.glare2 + 0.05); tl.set("#zs-shut", { opacity: 0 }, c.glare2 + 0.05);
  // Kenan: "Spavam, Mirza." — eyes close as he says it
  tl.set("#kl-eyes", { opacity: 0 }, T.lines.v06.start); tl.set("#kl-shut", { opacity: 1 }, T.lines.v06.start);

  /* ======================================================================================
     2nd PATTERN BREAK — the tape rewind: everything flies backwards, 00:12 → 23:59
     ====================================================================================== */
  const RW = c.rewind, RD = c.rewindD, RM = RW + RD * 0.5;
  tl.set("#caps", { y: 0 }, c.mroom);
  tl.to("#caps", { opacity: 0, duration: 0.15, ease: "sine.inOut" }, RW - c.xfD / 2);   // round 12: gone with the veil, never over the clock tl.set("#caps", { opacity: 1 }, c.mroom);   // v07's subtitle leaves as the tape starts
  // round 12: Mirza's half no longer flies up: the whole frame dissolves through dark, and the bed is back full frame ON the cue
  // (the camera is set home under the veil, so no slide of the bed into an empty dark band)
  dip(c.xfRwIn, "#0b0b0b");
  tl.set("#mroom", { visibility: "hidden" }, c.xfRwIn);
  tl.set("#bcam", { y: 0, scale: 1.05 }, RW);   // 1.05: the shudder never shows the frame edge
  armTween(2, 1, RW, RW + RD * 0.45, "power1.inOut");   // round 10: back to the nightstand only (no folded-elbow pose); gone on the rewind swap
  tl.set("#nsPhone", { opacity: 1 }, RW + RD * 0.45); tl.set("#kPhE", { opacity: 0 }, RW + RD * 0.45);
  tl.set("#nsLit", { opacity: 0 }, RW + RD * 0.45);   // round 10: back on the nightstand it stays dark
  tl.set("#kArm", { opacity: 0 }, RW + RD * 0.5);
  // the light goes back to the moon, she lies back down, both asleep again (hard swaps at the middle: it's a rewind)
  tl.fromTo("#ovLamp", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "sine.inOut", ...IR }, RM - 0.1);
  tl.fromTo("#ovNight", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "sine.inOut", ...IR }, RM - 0.1);
  tl.set("#lampShade", { attr: { fill: "#E9DFC9" } }, RM);
  tl.set("#znSit", { opacity: 0 }, RM); tl.set("#znLie", { opacity: 1 }, RM);
  // round 12: the light goes back in 0.2 s (eased), not one hard frame; the poses still swap under the shudder (it's a rewind)
  tl.set(["#kl-angry", "#zl-angry"], { opacity: 0 }, RM); tl.set(["#kl-brows", "#zl-brows"], { opacity: 1 }, RM);
  tl.set("#kl-eyes", { opacity: 0, scaleY: 1 }, RM); tl.set("#kl-shut", { opacity: 1 }, RM);
  // the tape: a shudder sideways, a few frames of skew
  // round 12: the shudder eases in and out (a sine envelope), so the rewind starts and ends calm
  { const n = Math.round(RD * 30); for (let i = 0; i < n; i++) { const env = Math.sin(Math.PI * (i + 0.5) / n); tl.set("#bcam", { x: env * (hash(i + 40) - 0.5) * 16, skewX: env * (hash(i + 90) - 0.5) * 2 }, RW + i / 30); } }
  tl.set("#bcam", { x: 0, skewX: 0 }, RW + RD);
  // the clock rolls back: 00:12 → 00:11 → … → 00:00 → 23:59 (one per frame-pair), held, then it dissolves
  {
    const from = N.rewindFrom.split(":").map(Number), to = N.rewindTo.split(":").map(Number);
    let m = from[0] * 60 + from[1]; const end = to[0] * 60 + to[1], seq = [];
    for (let guard = 0; guard < 1440; guard++) { seq.push(m); if (m === end) break; m = (m + 1439) % 1440; }
    const fmt = (v) => `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
    $("#rw-stk").innerHTML = seq.map((v, i) => `<span id="rwt${i}">${fmt(v)}</span>`).join("");
    $("#rw-ic").innerHTML = `<svg width="120" height="56" viewBox="0 0 120 56" aria-hidden="true"><path d="M58 4 L8 28 L58 52 Z M112 4 L62 28 L112 52 Z" fill="#F2EFE6"/></svg>`;
    tl.fromTo("#rw", { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.25, ease: "sine.out", ...IR }, RW);
    const step = (RD - 0.25) / seq.length;
    seq.forEach((_, i) => { tl.set(`#rwt${i}`, { opacity: 1 }, RW + i * step); if (i < seq.length - 1) tl.set(`#rwt${i}`, { opacity: 0 }, RW + (i + 1) * step); });
    tl.to("#rw", { opacity: 0, duration: 0.25, ease: "sine.inOut" }, c.mroom);
  }

  /* ======================================================================================
     3. 23:59, Mirza in his bed: "A mogao je zakazati sam." — he opens Chairo and books himself
     ====================================================================================== */
  dip(c.xfRwOut, "#0b0b0b");   // round 12: rewind → 23:59 through dark (the clock stays over the veil and fades as the room comes in)
  tl.set("#mroom", { y: 0, clipPath: "inset(0px 0px 0px 0px)", visibility: "inherit" }, c.mroom);
  tl.set("#seam", { opacity: 0 }, c.mroom);
  // over his shoulder: the same room, the TV in front of him; his phone comes up in his hand (the controller is already set aside)
  tl.set("#m-svg", { visibility: "hidden" }, c.mroom); tl.set("#m-pov", { visibility: "inherit" }, c.mroom);
  gsap.set("#mroom-in", { transformOrigin: "540px 600px" });
  move("#mroom-in", { scale: 1.0 }, { scale: 1.04 }, c.mroom, c.bed2 - c.mroom);
  // round 11: the room stays sharp around the phone (ne-dodje-b #mpov): no blur, no dim
  show("#mrig", c.phoneUp, c.bed2);
  gsap.set("#mrig", RIG);
  tl.fromTo("#mrig", { y: RIG.y + 1250, rotation: -8 }, { y: RIG.y, rotation: RIG.rotation, duration: 0.5, ease: "power3.out", ...IR }, c.phoneUp);
  bake("#mrig", c.phoneUp + 0.5, c.bed2, (t) => ({ x: RIG.x + 3 * Math.sin((t - c.phoneUp) * 1.3), y: RIG.y + 4 * Math.sin((t - c.phoneUp) * 1.7) }), 15);  // a hand is never dead still
  {
    const B = Z.booking, G = Screens.GEO;
    function touchTap(t, x, y, btn) {
      tl.set(mTouch, { x, y }, t - 0.2);
      tl.fromTo(mTouch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power2.out", ...IR }, t - 0.2);
      tl.to(mTouch, { scale: 0.82, duration: 0.08, ease: "power2.out" }, t - 0.06);
      if (btn) tl.to(btn, { scale: 0.965, duration: 0.08, ease: "power2.out" }, t - 0.06);
      tl.to(mTouch, { scale: 1.1, opacity: 0, duration: 0.22, ease: "power2.out" }, t + 0.06);
      tl.set(mRip, { x, y }, t + 0.04);
      tl.fromTo(mRip, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", ...IR }, t + 0.04);
      if (btn) tl.to(btn, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.06);
    }
    function drag(t, dur, x0, y0, x1, y1) {
      tl.set(mDrag, { x: x0, y: y0 }, t - 0.14);
      tl.fromTo(mDrag, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.12, ease: "power2.out", ...IR }, t - 0.14);
      tl.fromTo(mDrag, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
      tl.fromTo(mDrag, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.16, ease: "power2.out", ...IR }, t + dur);
    }
    const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
    const title1 = line("#tl0", ["Kod koga ćeš?"]);
    const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const s = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, rotationY: clamp(off, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
    B.barbers.forEach((_, i) => { gsap.set(`#bc${i}`, cardPose(i, 0)); gsap.set(`#bi${i}`, { opacity: 1 }); gsap.set(`#bd${i}`, { width: 18, opacity: 1 }); });
    gsap.set("#done", { autoAlpha: 0 });
    const OUT = 0.14, IN = 0.26;
    function stepChange(t, fromSel, toSel, n) {
      const S2 = t + OUT;
      tl.fromTo("#stepview", { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
      flip(fromSel, "visibility", "inherit", "hidden", S2);
      flip(toSel, "visibility", "hidden", "inherit", S2);
      flip(`#cnt${n - 1}`, "opacity", 0.55, 0, S2);
      flip(`#cnt${n}`, "opacity", 0, 0.55, S2);
      tl.to(`#bar${n}`, { backgroundColor: Z.colors.cream, duration: 0.28, ease: "power2.out" }, S2);
      tl.fromTo("#stepview", { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
      return S2;
    }
    // 1/3 Kenan → Nastavi
    touchTap(c.tapB, 195, 785, "#cta");
    const S2 = stepChange(c.tapB + 0.04, "#b-barber", "#b-service", 2);
    flip(title1, "visibility", "inherit", "hidden", S2);
    const mk = (sel, parts) => { const d = document.createElement("div"); d.innerHTML = Screens.titleHTML(parts, 28); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(d); return d; };
    const t2a = mk("#tl0", [{ mark: B.title[0] }, B.title[1]]);
    const t2b = mk("#tl1", [{ mark: B.title[2] }, B.title[3]]);
    const t3 = mk("#tl2", [B.days[0].phrase[1], " u ", { mark: B.timesPick[B.timePick] }]);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    // 2/3 the service drum rolls Klasično → Fade
    const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
    const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
    function rowPose(row, pos, h) {
      const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
      const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
      return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
    }
    function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
    function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
    const sv = { at: c.svc, duration: 0.16, settle: 0.2 }, svEnd = sv.at + sv.duration;
    const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + 1.35, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    drag(sv.at, sv.duration, 200, 520, 200, 440);
    rollDrum("sv", B.services.length, spos, S2, svEnd + sv.settle, G.service.row);
    flip(t2b, "visibility", "hidden", "inherit", svEnd + sv.settle);
    // 3/3 sutra; the time drum rolls to 17:00; the stripe passes over it; Zakaži · 15 KM
    touchTap(c.tapS, 195, 785, "#cta");
    const S3 = stepChange(c.tapS + 0.04, "#b-service", "#b-time", 3);
    flip("#cta0", "opacity", 1, 0, S3);
    flip("#cta1", "opacity", 0, 1, S3);
    poseDrum("dw", B.days.length, 0, G.day.row);
    poseDrum("ta", B.timesStart.length, 0, G.time.row);
    poseDrum("tb", B.timesPick.length, 0, G.time.row);
    gsap.set("#ta", { autoAlpha: 0 });
    const tr = { at: c.tRoll, duration: 0.2, settle: 0.25 }, trEnd = tr.at + tr.duration;
    const tpos = driver([[tr.at, 0], [trEnd, B.timePick + 0.4, "power1.in"], [trEnd + tr.settle, B.timePick, "power2.out"]]);
    drag(tr.at, tr.duration, 285, 560, 285, 430);
    rollDrum("tb", B.timesPick.length, tpos, S3, trEnd + tr.settle, G.time.row);
    flip(t3, "visibility", "hidden", "inherit", trEnd + tr.settle * 0.5);
    const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
    $("#fn0").textContent = `${B.days[0].long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
    tl.fromTo("#fn0", { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, trEnd + tr.settle);
    {
      const band = document.createElement("div");
      band.style.cssText = `position:absolute;left:14px;right:14px;top:${G.time.top + (G.time.h - G.timeBand) / 2}px;height:${G.timeBand}px;border-radius:30px;overflow:hidden;pointer-events:none`;
      band.innerHTML = `<span class="stripe" id="stripeT"></span>`;
      $("#b-time").appendChild(band);
      tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.5, ease: "power2.inOut", ...IR }, c.free);
      tl.set("#stripeT", { opacity: 0 }, c.free + 0.52);
    }
    // Zakaži → "Zakazano" (the stamp: the check draws, the phone gives one small press)
    touchTap(c.tapZ, 195, 785, "#cta");
    const tb = c.done - 0.02;
    tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
    tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, tb);
    [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", ...IR }, tb + d));
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut" }, tb + 0.24);
    tl.fromTo("#dn-check", { scale: 1.5 }, { scale: 1, duration: 0.3, ease: "back.out(2.2)", ...IR }, tb + 0.06);
    tl.fromTo("#mrig", { scale: RIG.scale }, { scale: RIG.scale * 1.02, duration: 0.09, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, tb + 0.08);
    // the stripe over "sutra u 17:00"
    {
      const ttl = $("#done .rise2").children[2];
      ttl.style.position = "relative"; ttl.style.overflow = "hidden"; ttl.style.borderRadius = "10px";
      const sp = document.createElement("span"); sp.className = "stripe"; sp.id = "stripeD"; ttl.appendChild(sp);
      tl.fromTo("#stripeD", { opacity: 1, x: -100 }, { x: 330, duration: 0.55, ease: "power2.inOut", ...IR }, c.doneStripe);
      tl.set("#stripeD", { opacity: 0 }, c.doneStripe + 0.57);
    }
    // Mirza in the background: a grin as it lands
    tl.set("#mz-mo", { scaleY: 0.08 }, 0);
  }

  /* ======================================================================================
     4. Back in the bedroom: asleep, his phone dark; "U ponoć, za deset sekundi, dok ti spavaš." — she pulls the blanket over him
     ====================================================================================== */
  dip(c.xfBed2, "#0b0b0b");    // round 12: Mirza's room → the bedroom at night, through dark
  tl.set("#mroom", { visibility: "hidden" }, c.bed2);
  tl.set("#bcam", { scale: 1.12, y: -30, x: 0 }, c.bed2);
  move("#bcam", { scale: 1.12, y: -30 }, { scale: 1.06, y: -12 }, c.bed2, c.morning - c.bed2);
  breathe("#znLie", c.bed2, c.morning, 0.5, 2.5); breathe("#knLie", c.bed2, c.morning, 1.7, 2.5);
  {
    // round 10 ("fewer hands"): no arm, no hand, no blanket pull. She leans her head and shoulders onto his shoulder in ONE slow
    // eased motion across the whole line (blanket → blanketEnd = the morning cut), both asleep; a small smile comes in as she settles.
    // His blanket stays put; his phone on the nightstand stays dark. Nothing changes size.
    const t0 = c.blanket, t2 = c.blanketEnd, LEAN = { x: 32, y: 40, rotation: 18 };
    gsap.set("#znLean", { x: 0, y: 0, rotation: 0, svgOrigin: `${WH.x} 1260` });
    tl.fromTo("#znLean", { x: 0, y: 0, rotation: 0 }, { ...LEAN, duration: t2 - t0, ease: "sine.inOut", ...IR }, t0);
    gsap.set("#kl-all", { rotation: 0, svgOrigin: `${KH.x} ${KH.y + 110}` });
    tl.fromTo("#kl-all", { rotation: 0 }, { rotation: -4, duration: t2 - t0, ease: "sine.inOut", ...IR }, t0);   // he tilts a little toward her
    const sm = t0 + (t2 - t0) * 0.55;
    tl.fromTo("#zl-lips", { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "sine.inOut", ...IR }, sm);
    tl.fromTo("#zlSmile", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "sine.inOut", ...IR }, sm);
    // round 7: the two-line v09 subtitle box sat right over her hand and his blanket edge (y ≈1070–1230): it sits lower on the
    // blanket for this shot (≈1270–1430, above the bottom 20 %), so the whole pull is seen
    tl.set("#caps", { y: 200 }, c.bed2);
    // he smiles in his sleep
    tl.set("#kl-mo", { scaleY: 0.08 }, c.bed2);
  }

  /* ======================================================================================
     5. MORNING — sun; Kenan sits up and stretches, she brings him a coffee; then his lock screen: "Novi termin"
     ====================================================================================== */
  dip(c.xfMorning, "#0b0b0b"); // round 12: night → morning, through dark (time passes)
  tl.set("#ovNight", { opacity: 0 }, c.morning);
  tl.set("#ovSun", { opacity: 1 }, c.morning);
  tl.set("#win-night", { opacity: 0 }, c.morning); tl.set("#win-day", { opacity: 1 }, c.morning);
  tl.set("#knLie", { opacity: 0 }, c.morning);
  tl.set("#knSit", { opacity: 1 }, c.morning);
  tl.set("#znLie", { opacity: 0 }, c.morning); tl.set("#znSit", { opacity: 1 }, c.morning);
  tl.set(["#zs-angry", "#zs-shut"], { opacity: 0 }, c.morning); tl.set("#zs-brows", { opacity: 1 }, c.morning);
  tl.set("#zs-eyes", { opacity: 1, scaleY: 1 }, c.morning); tl.set(".zs-iris", { x: 6, y: 0 }, c.morning);
  tl.set("#zs-all", { rotation: 0 }, c.morning);
  tl.set("#bcam", { scale: 1.0, y: 0 }, c.morning);
  move("#bcam", { scale: 1.0, y: 0 }, { scale: 1.04, y: -8 }, c.morning, c.lockAM - c.morning);
  {
    // round 10b: no stretch (no raised arms). He sits up a little, slow and eased: the body rises, the head lifts back to level,
    // eyes shut → open, then a rested smile. Same window as the old stretch (c.stretch → t3), so the coffee + phone cues are unchanged.
    const ease = gsap.parseEase("power2.inOut"), t0 = c.stretch, t2 = t0 + 0.67, t3 = t0 + 1.07;
    gsap.set("#ks-all", { svgOrigin: `${KS.x} ${KS.y + 130}`, rotation: -5 }); gsap.set("#ksBody", { y: 44 });
    tl.fromTo("#ksBody", { y: 44 }, { y: 0, duration: t3 - t0, ease: "sine.inOut", ...IR }, t0);
    tl.fromTo("#ks-all", { rotation: -5 }, { rotation: 2, duration: t3 - t0, ease: "sine.inOut", ...IR }, t0);
    tl.set("#ks-eyes", { opacity: 0 }, c.morning); tl.set("#ks-shut", { opacity: 1 }, c.morning);
    // round 3: no yawn: his mouth stays shut while the narrator speaks (a mouth moves only on its own line)
    tl.set("#ks-shut", { opacity: 0 }, t2); tl.set("#ks-eyes", { opacity: 1 }, t2);
    gsap.set(".ks-iris", { x: 0 }); tl.set(".ks-iris", { x: -6 }, t2);
    // her coffee: a mug held in both hands at her chest, then out to him (halal: coffee)
    $("#zsCup").innerHTML = `<path id="zsArmL" d="" stroke="#8FAE96" stroke-width="44" fill="none" stroke-linecap="round"/><path id="zsArmR" d="" stroke="#8FAE96" stroke-width="44" fill="none" stroke-linecap="round"/>
      <g id="zsMug"><rect x="-34" y="-40" width="68" height="80" rx="12" fill="#F2EFE6"/><path d="M34 -18 C58 -18 58 22 34 22" stroke="#F2EFE6" stroke-width="12" fill="none"/>
        <ellipse cx="0" cy="-38" rx="30" ry="7" fill="#6B4226"/><path d="M-10 -58 C-18 -74 -2 -84 -10 -100 M10 -58 C2 -74 18 -84 10 -100" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>
        ${[-1, 1].map((k) => `<g transform="scale(${k} 1)"><path d="M-62 -14 C-62 -30 -46 -34 -30 -30 C-20 -28 -16 -18 -18 -6 C-20 8 -16 22 -22 32 C-30 42 -52 40 -60 28 C-66 18 -62 2 -62 -14 Z" fill="#8FAE96"/>
          <path d="M-56 -26 C-60 -6 -60 16 -54 34" stroke="#7C9A83" stroke-width="7" fill="none" stroke-linecap="round"/>
          <path d="M-26 -18 C-30 -8 -30 4 -27 12 M-26 18 C-29 24 -30 28 -32 32" stroke="#7C9A83" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`).join("")}</g>`;
    const C0 = { x: WS.x, y: 1060 }, C1 = { x: 540, y: 1010 };
    const cp = (t) => { const p = ease(clamp((t - c.coffee) / 0.6, 0, 1)); return { x: lerp(C0.x, C1.x, p), y: lerp(C0.y, C1.y, p) }; };
    const shL = { x: WS.x - 120, y: 970 }, shR = { x: WS.x + 120, y: 970 };
    tl.set("#zsCup", { opacity: 1 }, c.morning);
    bake("#zsMug", c.morning, c.lockAM, (t) => { const p = cp(t); return { attr: { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})` } }; }, 30);
    bake("#zsArmL", c.morning, c.lockAM, (t) => { const p = cp(t); return { attr: { d: `M${shL.x} ${shL.y} Q${shL.x - 20} ${p.y + 40} ${p.x - 40} ${p.y + 8}` } }; }, 30);
    bake("#zsArmR", c.morning, c.lockAM, (t) => { const p = cp(t); return { attr: { d: `M${shR.x} ${shR.y} Q${shR.x + 10} ${p.y + 50} ${p.x + 40} ${p.y + 12}` } }; }, 30);
    tl.set("#zs-mo", { scaleY: 0.08 }, c.morning);
    tl.set("#zs-smile", { opacity: 1 }, c.morning); tl.set("#zs-lips", { opacity: 0 }, c.morning);
    tl.fromTo("#ks-smile", { opacity: 0 }, { opacity: 1, duration: 0.3, ...IR }, t2 + 0.05); tl.fromTo("#ks-lips", { opacity: 1 }, { opacity: 0, duration: 0.3, ...IR }, t2 + 0.05);
  }
  // round 3: his lock screen IN HIS HAND (his POV, sitting up in bed, the morning room blurred behind): "Novi termin" — Mirza: Fade, čet 10.12. u 17:00
  dip(c.xfLockAM, "#E8D9BE");  // round 12: the morning wide → his phone POV, through the warm wall colour (same room, no ghost)
  show("#kshot", c.lockAM);
  tl.set("#kNight", { opacity: 0 }, c.lockAM);
  tl.set("#k-svg", { visibility: "hidden" }, c.lockAM); tl.set("#k-am", { visibility: "inherit" }, c.lockAM);
  tl.set(["#khb", "#khf"], { visibility: "inherit" }, c.lockAM);
  tl.set(kRim, { boxShadow: "0 0 0 .75px #8b8b90, inset 0 0 0 1px rgba(255,255,255,.22), inset 0 0 0 2.5px #1a1a1c, 0 6px 14px rgba(0,0,0,.28)" }, c.lockAM);   // no floor shadow over his hand
  tl.set("#kLockN", { autoAlpha: 0 }, c.lockAM); tl.set("#kLockD", { autoAlpha: 1 }, c.lockAM);
  tl.fromTo(kph.root, { scale: KAM.scale, y: KAM.y + 160, rotation: 3 }, { y: KAM.y, rotation: KROT, duration: 0.35, ease: "power3.out", ...IR }, c.lockAM);   // he lifts it into view
  bake("#kHost", c.lockAM + 0.35, c.ban - 0.02, (t) => ({ x: 3 * Math.sin((t - c.lockAM) * 1.3) }), 15);                 // a hand is never dead still
  bake("#kHost", c.ban + 0.6, c.filmEnd, (t) => ({ x: 3 * Math.sin((t - c.lockAM) * 1.3) }), 15);
  ChairoNotif.arrive(tl, "#kPush", c.ban, { shake: "#kHost" });

  /* ======================================================================================
     6. Raspored: unlock onto Thursday; Mirza's 17:00 row gets the white stripe; then the rows booked in the app
     ====================================================================================== */
  tl.to("#kLockD", { y: -880, duration: 0.3, ease: "power2.in" }, c.rasp); tl.set("#kLockD", { autoAlpha: 0 }, c.rasp + 0.31);   // round 2: an opaque swipe-up unlock (no cross-fade ghost)
  tl.set("#kRasp", { autoAlpha: 1 }, c.rasp);
  tl.set(kStatusTm, { opacity: 1 }, c.rasp + 0.3);
  // the screen content arrives element by element: the header first
  {
    const blocks = [...kph.content.querySelectorAll("#kRasp .scr > *")];
    void blocks;   // round 2: the whole Raspored is already there under the lock screen; the swipe-up reveals it (no stagger, no half-empty screen)
  }
  let nWave = 0;
  function stripe(sel, t, d, o = {}) {
    const el = typeof sel === "string" ? $(sel) : sel, w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = el.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW / 2) - BW / 2, hold = o.hold || 0;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", ...IR }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", ...IR }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d + hold - 0.22);
  }
  stripe("#dz-dino", c.rowStripe, 0.85, { hold: 0.1 });
  // a slow push on the phone while the rows are read; the active rows sit near the frame centre
  tl.to(kph.root, { y: KAM.rY, scale: KAM.rScale, duration: 0.5, ease: "power2.inOut" }, c.rasp);
  tl.to(kph.root, { y: KAM.rY - 4, scale: KAM.rScale * 1.012, duration: c.filmEnd - c.rasp - 0.5, ease: "sine.inOut" }, c.rasp + 0.5);   // round 4: keeps moving behind the glass CTA
  tl.set("#caps", { y: 560 }, c.lockAM);   // v11's subtitle sits under the phone (over his wrist), never over the rows

  /* ================= the end: CTA + brand close (lib/cta.js) ================= */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  /* ================= subtitles (from timing.js; lines with noCap have none) ================= */
  {
    const host = $("#caps");
    // a subtitle never shows on the shot before its own (round 2b): if a cut comes within 0.45 s after its start, it starts on the cut
    const CUTS = [c.split, c.mroom, c.bed2, c.morning, c.lockAM].filter(Number.isFinite);
    T.caps.forEach(([a, b, text], i) => {
      { const cut = CUTS.find((k) => k > a && k - a <= 0.45); if (cut) a = cut; }
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", ...IR }, a);
      // round 7b: a subtitle never carries over a cut into the next shot either: it is fully gone ON the first cut after it starts
      { const cut = CUTS.find((k) => k > a + 0.2 && k < b); if (cut) b = cut; }
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
