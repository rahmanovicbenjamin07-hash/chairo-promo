/* "Pola fadea" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   ne-dodje-b's flat shop (poziv look, people.js faces, Kenan identical), three layers on one camera:
     #shop-svg  back: the room, the wall clock, the barber chair, the counter
     #mz-svg    Mirza in the chair under the cape: the only one who stays in colour in the freeze
     #front-svg Kenan (body, head, arms, trimmer, phone), the phone on the counter, Mirza's caped arm, the hair clippings
   Story: Kenan mid-cut on Mirza's half fade → the phone rings, he picks up → record scratch: the shop greys out and stops, Mirza
   turns to camera ("Ja sam čovjek sa pola fadea." / "Dvadeset minuta." / "Pričaju o terminu za utorak.") → colour back, he grabs
   the phone ("Brate, Kenan ima Chairo…") → soft dissolve to Adnan on his sofa (over his shoulder, the approved phone-in-hand rig):
   Kenan → Fade → Utorak, 15. decembar → 17:00 → Zakaži → Zakazano → back: the phone back, the trimmer onto the long side,
   four strokes → "Šišaš, a telefon zvoni?" "Ma nek zakažu sami." → the glass quick CTA over Mirza admiring his full fade.

   Seek-safe (HyperFrames renders frames out of order): no Math.random / Date.now / timers; only tl.* and baked keyframes. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const TOTAL = T.total, IR = { immediateRender: false };

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers (ne-dodje-b) ---------------- */
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", ...IR }), t); }
  function flip(target, prop, from, to, t) { tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, ...IR }, t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  // a CSS filter is never tweened (README §5 render glitches): one tl.set per frame
  function filterRamp(sel, t0, d, fn) { const n = Math.max(1, Math.round(d * 30)); for (let i = 0; i <= n; i++) tl.set(sel, { filter: fn(i / n) }, t0 + (i / n) * d); }
  function driver(keys) {
    const ks = keys.map(([t, v, e]) => [t, v, e ? gsap.parseEase(e) : (p) => p]);
    return (t) => {
      if (t <= ks[0][0]) return ks[0][1];
      for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const p = (t - ks[i - 1][0]) / Math.max(1e-6, ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](p)); }
      return ks[ks.length - 1][1];
    };
  }
  const P2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  // pose keys [[t, {E, H}, ease], …] → the pose at t (elbow + hand eased together)
  const poseAt = (keys, t) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
      const [t0, a] = keys[i - 1], [t1, b, e] = keys[i], p = (e ? gsap.parseEase(e) : (x) => x)((t - t0) / Math.max(1e-6, t1 - t0));
      return { E: P2(a.E, b.E, p), H: P2(a.H, b.H, p) };
    }
    return keys[keys.length - 1][1];
  };

  /* ================= people (ne-dodje-b) ================= */
  function legsSVG(o) {
    const leg = (k) => `<g id="${o.id}-leg${k < 0 ? "L" : "R"}">
        <path d="M${k * 8} 450 L${k * 62} 450 L${k * 58} 806 L${k * 12} 806 Z" fill="${o.pants}"/>
        <path d="M${k * 36} 480 L${k * 35} 800" stroke="#000" stroke-opacity=".14" stroke-width="5"/>
        <path d="M${k * 6} 800 L${k * 62} 800 C${k * 76} 806 ${k * 80} 828 ${k * 64} 832 L${k * 4} 832 C${k * 0} 820 ${k * 0} 806 ${k * 6} 800 Z" fill="${o.shoes}"/></g>`;
    return `<g id="${o.id}-legs">${leg(-1)}${leg(1)}</g>`;
  }
  function torsoSVG(o) {
    const [tl0, td] = o.top;
    return `<defs><linearGradient id="${o.id}-topG" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="${tl0}"/><stop offset="1" stop-color="${td}"/></linearGradient></defs>
      <path d="M-112 196 C-112 150 -72 132 0 130 C72 132 112 150 112 196 L104 476 L-104 476 Z" fill="url(#${o.id}-topG)"/>
      <path d="M62 170 C84 260 90 380 86 476 L104 476 L112 196 C112 180 104 168 92 160 Z" fill="#000" opacity=".1"/>
      <path d="M-40 132 L0 178 L40 132" fill="none" stroke="${td}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const armPath = (S, E, H) => `M${S[0]} ${S[1]} L${E[0]} ${E[1]} L${H[0]} ${H[1]}`;
  function armSVG(o, id, S, E, H) {
    return `<path id="${id}" d="${armPath(S, E, H)}" stroke="${o.top[0]}" stroke-width="52" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g id="${id}-h" transform="translate(${H[0]} ${H[1]})"><circle r="25" fill="${o.skin[1]}"/><circle cx="-5" cy="-6" r="17" fill="${o.skin[0]}" opacity=".7"/></g>`;
  }
  const mouthO = (id) => `<ellipse id="${id}-mo" cx="0" cy="66" rx="11" ry="7" fill="#5A2A22"/>`;
  function headSVG(o) {
    const f = People.face(Object.assign({ cx: 0, cy: 0, s: 1, neck: 128 }, o));
    return f.slice(0, f.lastIndexOf("</g>")) + `<g>${o.talk ? mouthO(o.id) : ""}${o.extraHead || ""}</g></g>`;
  }
  const wrap = (id, x, y, s, inner) => `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})">${inner}</g></g>`;
  const spline = (P) => { // closed Catmull-Rom → cubic Béziers
    const n = P.length; let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
      d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + "Z";
  };

  /* ================= geometry ================= */
  const FLOOR = 1400;
  const KEN = { id: "kn", skin: ["#E3BE9E", "#BF9373"], hair: "quiff", hairColor: ["#4A3428", "#22160F"], iris: "#3B2A20", top: ["#B98A2E", "#8E6A22"], pants: "#2F2F35", shoes: "#1A1A1A", talk: true };
  const KX = 870, KS = 0.95, KY = FLOOR - 830 * KS;            // Kenan, right of the chair (never behind it)
  const MZ = { id: "mz", skin: ["#EBC7A8", "#C99B7A"], hair: "", hairColor: ["#6B4A32", "#33231A"], iris: "#3E2C20", beard: true, top: ["#5C7A99", "#46607C"], pants: "#3B4350", shoes: "#2A2A2A", talk: true };
  const AX = 620, AS = 0.9, AYS = FLOOR - 680 * AS;            // Mirza seated: head centre (620, 788)
  const CX = AX;                                                // the barber chair
  const CAPE = "#23707F", CAPE2 = "#2E8293";                     // teal: Mirza in colour in the freeze; the arm under it a shade lighter
  const toS = (p) => [KX + p[0] * KS, KY + p[1] * KS];          // Kenan local → screen
  const toK = (p) => [(p[0] - KX) / KS, (p[1] - KY) / KS];      // screen → Kenan local
  const hd = (x, y) => [AX + x * AS, AYS + y * AS];             // Mirza head local → screen
  const SH = { R: [-104, 186], L: [104, 186] };
  const DOWN = { R: { E: [-124, 330], H: [-118, 452] }, L: { E: [124, 330], H: [118, 452] } };
  const EARL = { E: [150, 255], H: [80, 28] };                  // phone at his LEFT ear (screen-right)
  const CHEST = { E: [150, 335], H: [40, 300] };                // the phone in front of his chest (checking the date)
  const CTR = [1030, 1003];                                     // the phone on the counter (screen)
  const GRAB = { E: [158, 300], H: toK([CTR[0], CTR[1]]) };
  /* the trimmer (cordless, blade up-left, rotate −25 in his right hand): blade = hand + (−32, −68) on screen.
     A stroke (pljacka v5): up the long side against the grain, flick out, back down */
  const BLADE = [-32 * KS / 0.95, -68 * KS / 0.95];
  const LONG_X = hd(92, 0)[0];                                  // the long side's outer edge
  const handAtBlade = (bx, by) => [bx - BLADE[0], by - BLADE[1]];
  const armFor = (Hs) => ({ E: toK([Hs[0] + 56, Hs[1] + 62]), H: toK(Hs) });
  const STROKE_A = armFor(handAtBlade(LONG_X + 6, hd(0, 58)[1]));
  const strokeB = (lvl) => armFor(handAtBlade(LONG_X - 2, hd(0, lvl)[1]));
  const strokeC = (lvl) => { const h = handAtBlade(LONG_X - 2, hd(0, lvl)[1]); return armFor([h[0] + 40, h[1] - 8]); };

  /* ================= the shop: back layer ================= */
  {
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    let s = `<rect x="-480" y="-200" width="2040" height="2320" fill="#AFC4A3"/>`;
    for (let x = -480; x < 1560; x += 120) s += `<rect x="${x}" y="-200" width="60" height="${FLOOR + 200}" fill="#fff" opacity=".045"/>`;
    s += `<rect x="-480" y="${FLOOR - 10}" width="2040" height="${2120 - FLOOR + 10}" fill="#CDB58F"/><rect x="-480" y="${FLOOR - 16}" width="2040" height="14" fill="#8E7A5C"/>
      <rect x="-480" y="${FLOOR}" width="2040" height="10" fill="#000" opacity=".08"/>`;
    // the door (left, closed), as ne-dodje-b
    s += `<rect x="0" y="560" width="250" height="${FLOOR - 560}" fill="#6E4A30"/><rect x="10" y="574" width="226" height="${FLOOR - 574}" fill="#8A5E3C"/>
      <rect x="46" y="600" width="168" height="460" rx="8" fill="#CFE0E3"/><path d="M64 660 L170 620 M64 740 L200 690" stroke="#fff" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>
      <rect x="40" y="1090" width="18" height="70" rx="9" fill="#C9C9C9"/>`;
    // the analog wall clock (minutes of the day), left of the mirror: in the freeze framing with Mirza
    s += `<g transform="translate(360 500)"><circle r="96" fill="#5E4330"/><circle r="84" fill="#FAF7EF"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-78" width="6" height="${i % 3 ? 10 : 18}" rx="3" fill="#2A2A2A" transform="rotate(${i * 30})"/>`).join("")}
      <rect id="hHour" x="-6" y="-46" width="12" height="54" rx="6" fill="#1E1E1E"/><rect id="hMin" x="-4" y="-70" width="8" height="78" rx="4" fill="#1E1E1E"/>
      <circle r="9" fill="#B98A2E"/></g>`;
    // a floor plant left of the chair
    s += `<g transform="translate(355 ${FLOOR})"><path d="M-6 -150 C-60 -260 -90 -300 -110 -330 C-60 -320 -20 -260 -2 -170 Z" fill="#4F7A4A"/><path d="M6 -150 C40 -280 70 -330 100 -360 C90 -300 50 -230 14 -160 Z" fill="#5E8C55"/>
      <path d="M0 -150 C-10 -260 0 -340 10 -400 C30 -330 20 -250 8 -150 Z" fill="#46703F"/><path d="M-4 -140 C-70 -190 -120 -200 -150 -210 C-110 -170 -60 -140 -6 -128 Z" fill="#5E8C55"/>
      <path d="M-62 -150 L62 -150 L50 0 L-50 0 Z" fill="#E7DCC8"/><rect x="-66" y="-158" width="132" height="16" rx="6" fill="#D8CBB3"/></g>`;
    // the arch mirror behind the chair, the shelf with three bottles (above Kenan)
    s += `<rect x="460" y="250" width="320" height="900" rx="160" fill="#7A5236"/><rect x="476" y="266" width="288" height="868" rx="144" fill="#C9D6CC"/>
      <path d="M530 420 L650 330 M530 510 L720 370" stroke="#fff" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>
      <rect x="850" y="360" width="240" height="18" rx="4" fill="#7A5236"/><rect x="850" y="378" width="240" height="8" fill="#000" opacity=".15"/>
      ${bottle(872, 360, "#2F6FA8", 104)}${bottle(932, 360, "#C8403F", 80)}${bottle(1000, 360, "#E8C46A", 92)}`;
    // the counter (right, beside Kenan): a low cabinet, a comb + spray on it; his phone lies there (front layer)
    s += `<rect x="980" y="1010" width="200" height="${FLOOR - 1010}" rx="10" fill="#7A5236"/><rect x="980" y="1004" width="200" height="16" rx="6" fill="#5E3E28"/>
      <rect x="980" y="1004" width="200" height="5" rx="2" fill="#fff" opacity=".18"/><rect x="996" y="1080" width="170" height="10" rx="5" fill="#000" opacity=".15"/>
      <rect x="1062" y="936" width="26" height="68" rx="8" fill="#2F6FA8"/><rect x="1068" y="920" width="14" height="18" rx="3" fill="#2A2A2A"/>`;
    // the barber chair, front view (Mirza sits in it: the backrest shows round him, the base under the cape)
    s += `<rect x="${CX - 50}" y="758" width="100" height="68" rx="26" fill="#2A2A2A"/><rect x="${CX - 8}" y="824" width="16" height="40" fill="#B9B9B9"/>
      <rect x="${CX - 125}" y="858" width="250" height="300" rx="44" fill="#262626"/><rect x="${CX - 125}" y="858" width="250" height="20" rx="10" fill="#fff" opacity=".1"/>
      <rect x="${CX - 152}" y="1072" width="62" height="40" rx="20" fill="#2A2A2A"/><rect x="${CX + 90}" y="1072" width="62" height="40" rx="20" fill="#2A2A2A"/>
      <rect x="${CX - 140}" y="1110" width="14" height="60" fill="#B9B9B9"/><rect x="${CX + 126}" y="1110" width="14" height="60" fill="#B9B9B9"/>
      <rect x="${CX - 150}" y="1150" width="300" height="66" rx="30" fill="#2A2A2A"/><rect x="${CX - 150}" y="1150" width="300" height="14" rx="7" fill="#fff" opacity=".12"/>
      <rect x="${CX - 22}" y="1214" width="44" height="160" fill="#BDBDBD"/><rect x="${CX - 22}" y="1214" width="12" height="160" fill="#fff" opacity=".35"/>
      <rect x="${CX - 110}" y="1300" width="220" height="16" rx="8" fill="#A8A8A8"/>
      <ellipse cx="${CX}" cy="${FLOOR - 12}" rx="140" ry="22" fill="#8C8C8C"/><ellipse cx="${CX}" cy="${FLOOR - 18}" rx="140" ry="16" fill="#A9A9A9"/>`;
    $("#shop-svg").innerHTML = s;
  }

  /* ================= Mirza (his own layer): seated, the cape, the half fade ================= */
  // Hair (head local: face ±74, skull top ≈ −67, hairline ≈ −58), ONE mass on the scalp, parented to the head:
  // the top; both sides cut to a skin fade (hair → skin, upwards); the screen-right side still LONG over it, clipped from below
  // (#mzLongR: everything below its bottom edge is gone; each stroke moves it up), so the fade appears where the trimmer passes
  const LONG0 = 52;
  const hairHTML = (() => {
    const [hl, hdk] = MZ.hairColor;
    const both = (d, fill) => `<path d="${d}" fill="${fill}"/><path transform="scale(-1 1)" d="${d}" fill="${fill}"/>`;
    const top = "M-72 -38 C-78 -80 -48 -106 0 -108 C48 -106 78 -80 72 -38 C68 -50 58 -57 44 -60 C22 -64 -22 -64 -44 -60 C-58 -57 -68 -50 -72 -38 Z";
    const line = "M72 -38 C68 -50 58 -57 44 -60 C22 -64 -22 -64 -44 -60 C-58 -57 -68 -50 -72 -38";
    const fade = "M-74 -44 C-79 -30 -79 -14 -77 -2 L-69 -4 C-69 -22 -68 -34 -64 -50 Z";
    const long = "M36 -76 C78 -80 112 -58 120 -24 C126 6 122 30 112 50 C106 42 102 46 97 54 C91 44 87 42 81 50 C79 36 76 22 73 8 C71 -16 69 -36 61 -52 C55 -62 46 -70 36 -76 Z";
    const strands = (list, w, col, op) => list.map((d) => `<path d="${d}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${w}" stroke-linecap="round"/>`).join("");
    return `<defs><linearGradient id="mz-fadeSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hdk}" stop-opacity=".75"/><stop offset=".45" stop-color="${hdk}" stop-opacity=".22"/><stop offset="1" stop-color="${hdk}" stop-opacity="0"/></linearGradient>
        <linearGradient id="mz-longG" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="${hl}"/><stop offset="1" stop-color="${hdk}"/></linearGradient>
        <clipPath id="mzLongC"><rect id="mzLongR" x="30" y="-150" width="110" height="${150 + LONG0}"/></clipPath></defs>
      <path fill-rule="evenodd" d="M-79 -10 C-82 -62 -50 -104 0 -104 C50 -104 82 -62 79 -10 Z M-74 -10 L-74 -16 C-74 -84 74 -84 74 -16 L74 -10 Z" fill="${MZ.skin[1]}"/>
      ${both(fade, "url(#mz-fadeSide)")}
      <path d="${top}" fill="url(#mz-hairG)"/>
      <path d="${line}" fill="none" stroke="${hdk}" stroke-opacity=".55" stroke-width="3"/>
      ${strands(["M-44 -62 C-46 -78 -38 -92 -24 -100", "M-20 -64 C-18 -82 -8 -96 8 -102", "M4 -64 C8 -82 20 -94 36 -98", "M26 -62 C36 -76 48 -86 60 -86", "M-62 -52 C-68 -66 -62 -80 -50 -92"], 3.2, hl, 0.6)}
      <path d="M-36 -98 C-12 -108 18 -108 40 -98 C18 -102 -10 -102 -36 -92 Z" fill="#fff" opacity=".13"/>
      <g clip-path="url(#mzLongC)"><path d="${long}" fill="url(#mz-longG)"/>
        ${strands(["M50 -68 C82 -64 104 -44 110 -14", "M62 -54 C86 -44 100 -20 102 12", "M72 -36 C88 -20 94 6 92 36", "M56 -62 C76 -54 92 -36 98 -16", "M84 -50 C104 -34 114 -8 112 24"], 3.4, hl, 0.6)}
        ${strands(["M66 -46 C80 -30 86 -6 86 22", "M78 -58 C98 -44 108 -18 106 14", "M90 -30 C102 -10 104 14 100 40"], 2.6, hdk, 0.5)}</g>`;
  })();
  {
    let s = "";
    // legs (seated: folded, the shins below the cape), torso (under the cape)
    s += wrap("mz-b", AX, AYS, AS, `<g transform="translate(0 -150) translate(0 830) scale(1 .605) translate(0 -830)">${legsSVG(MZ)}</g>${torsoSVG(MZ)}`);
    // the cape: ONE clean drape from the neck to his knees, no outlines (napravio-si-chairo v4)
    const N = [AX, AYS + 128 * AS], BOT = 1262;
    const worn = [[N[0] - 34, N[1] - 6], [N[0] - 17, N[1] + 2], [N[0], N[1] + 4], [N[0] + 17, N[1] + 2], [N[0] + 34, N[1] - 6], [N[0] + 116, N[1] + 66], [N[0] + 150, BOT - 8],
      [N[0] + 66, BOT + 4], [N[0], BOT - 4], [N[0] - 74, BOT + 6], [N[0] - 150, BOT - 8], [N[0] - 116, N[1] + 66]];
    s += `<path id="mz-cape" d="${spline(worn)}" fill="${CAPE}"/>
      <path d="M${N[0] - 66} 905 Q${N[0]} 940 ${N[0] + 66} 905 L${N[0] + 70} 930 Q${N[0]} 972 ${N[0] - 70} 930 Z" fill="#F7F4EC"/>`;
    s += `<g id="mz-hw">${wrap("mz-hp", AX, AYS, AS, headSVG(Object.assign({}, MZ, { extraHead: hairHTML })))}</g>`;
    $("#mz-svg").innerHTML = s;
  }

  /* ================= front layer: Kenan, the phones, Mirza's caped arm, hair clippings ================= */
  const HOLD0 = STROKE_A;
  {
    let s = "";
    s += `<g id="ctr-ph"><g transform="translate(${CTR[0]} ${CTR[1]}) rotate(-4)"><rect x="-36" y="-6" width="72" height="13" rx="5" fill="#1B1B1D"/>
      <rect id="ctr-lit" x="-32" y="-8" width="64" height="4" rx="2" fill="#BFE3FF" opacity="0"/></g></g>`;
    s += wrap("kn-b", KX, KY, KS, `${legsSVG(KEN)}${torsoSVG(KEN)}`);
    s += wrap("kn-hw", KX, KY, KS, headSVG(KEN));
    s += wrap("kn-a", KX, KY, KS, `${armSVG(KEN, "kn-aR", SH.R, HOLD0.E, HOLD0.H)}${armSVG(KEN, "kn-aL", SH.L, DOWN.L.E, DOWN.L.H)}`);
    // Mirza's caped arm (only after the unfreeze): the cape fabric over his arm, his hand out of it; the phone in that hand
    s += `<g id="ma" opacity="0"><path id="ma-arm" d="" stroke="${MZ.top[0]}" stroke-width="47" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g id="ma-h"><g id="ma-ph" opacity="0" transform="rotate(-8)"><rect x="-16" y="-46" width="32" height="70" rx="8" fill="#1B1B1D"/><rect x="-16" y="-46" width="32" height="70" rx="8" fill="none" stroke="#55555B" stroke-width="3"/></g>
        <circle r="23" fill="${MZ.skin[1]}"/><circle cx="-4" cy="-5" r="15" fill="${MZ.skin[0]}" opacity=".7"/></g></g>`;
    s += `<g id="clips"></g>`;
    $("#front-svg").innerHTML = s;
    // the trimmer in his right hand (screen-left), the phone in his left (screen-right), drawn over the hands
    $("#kn-aR-h").insertAdjacentHTML("afterbegin", `<g id="kn-cl" transform="rotate(-25) scale(.62)"><rect x="-34" y="-104" width="68" height="196" rx="30" fill="#1E1E1E"/><rect x="-24" y="-96" width="14" height="176" rx="7" fill="#fff" opacity=".13"/>
      <rect x="-38" y="-128" width="76" height="30" rx="8" fill="#C9C9C9"/><path d="M-30 -128 V-138 M-18 -128 V-138 M-6 -128 V-138 M6 -128 V-138 M18 -128 V-138 M30 -128 V-138" stroke="#9A9A9A" stroke-width="5"/>
      <circle id="kn-led" cx="0" cy="40" r="6" fill="#7CF2C4" opacity=".9"/></g>`);
    $("#kn-aL-h").insertAdjacentHTML("beforeend", `<g id="kn-ph" opacity="0" transform="rotate(8)"><rect x="-17" y="-40" width="34" height="74" rx="8" fill="#1B1B1D"/><rect x="-13" y="-36" width="26" height="66" rx="6" fill="#2C3E50"/></g>`);
  }
  ["kn", "mz"].forEach((id) => { gsap.set(`#${id}-eyes`, { svgOrigin: "0 4" }); gsap.set(`#${id}-mo`, { scaleY: 0.08, transformOrigin: "50% 30%" }); gsap.set(`#${id}-head`, { svgOrigin: "0 120" }); });

  /* ================= the camera (one camera on the shop) ================= */
  const H0 = { x: -110, y: 40, scale: 1.12 }, H1 = { x: -118, y: 50, scale: 1.17 },
    FZ = { x: -156, y: 75, scale: 1.95 }, FZc = { x: -60, y: 38, scale: 1.5 }, FZ2 = { x: -150, y: 70, scale: 1.9 }; // the freeze: close on Mirza; out to the clock on "Dvadeset minuta"; back in
    const M2 = { x: -70, y: 40, scale: 1.28 }, M3 = { x: -76, y: 46, scale: 1.3 },
    F1 = { x: -70, y: 40, scale: 1.3 }, F2 = { x: -86, y: 52, scale: 1.4 };
  move("#cam", H0, H1, 0, c.freeze);
  move("#cam", H1, FZ, c.push, 0.7, "power2.inOut");
  move("#cam", FZ, FZc, c.clock - 0.3, 0.6, "power2.inOut");
  move("#cam", FZc, FZ2, c.eKenan - 0.45, 0.6, "power2.inOut");
  move("#cam", FZ2, M2, c.unfreeze, 0.5, "power2.inOut");
  move("#cam", M2, M3, c.unfreeze + 0.5, c.ots + c.otsD - c.unfreeze - 0.5);
  tl.set("#cam", F1, c.back - 0.01);
  move("#cam", F1, F2, c.back, c.cta - c.back);
  move("#cam", F2, H0, c.cta, 0.9, "power2.inOut");   // the CTA: back out to the opening framing, the shop plays on behind the glass

  /* ================= 1. hook boxes: the spoken words, word by word ================= */
  {
    const hb = $("#hookbox"); hb.innerHTML = "";
    let k = 0;
    const box = (id, lines) => { const b = document.createElement("div"); b.className = "bx"; b.id = id;
      b.innerHTML = lines.map((ln) => `<div class="ln">${ln.split(" ").map((w) => `<span class="w" id="hw${k++}">${w}</span>`).join(" ")}</div>`).join(""); return b; };
    const a = box("hbA", Z.hookA), n0 = k, b = box("hbB", Z.hookB), n1 = k;
    b.style.cssText = "position:absolute;top:0;left:50%;transform:translateX(-50%);visibility:hidden";
    hb.append(a, b);
    for (let i = 0; i < n0; i++) {
      if (!i) tl.set("#hw0", { opacity: 1 }, 0);
      else tl.fromTo(`#hw${i}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", ...IR }, c.hookA[Math.min(i, c.hookA.length - 1)]);
    }
    // the second sentence replaces the first in the same place, word by word with the voice ("i opet" = two words, one cue each)
    tl.set("#hbA", { visibility: "hidden" }, c.hookB[0]);
    tl.set("#hbB", { visibility: "inherit" }, c.hookB[0]);
    const tB = [c.hookB[0], c.hookB[1], c.hookB[2], c.hookB[3], c.hookB[4]];
    for (let i = n0; i < n1; i++) tl.fromTo(`#hw${i}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", ...IR }, tB[i - n0]);
    tl.to("#hookbox", { opacity: 0, duration: 0.12, ease: "power1.out" }, c.hookOut);
  }

  /* ================= the wall clock ================= */
  const hands = (m) => [["#hMin", m * 6], ["#hHour", m * 0.5]];
  hands(Z.clockFrom).forEach(([h, r]) => gsap.set(h, { rotation: r, svgOrigin: "0 0" }));
  tl.set("#hMin", { rotation: Z.clockFrom * 6, svgOrigin: "0 0" }, 0); tl.set("#hHour", { rotation: Z.clockFrom * 0.5, svgOrigin: "0 0" }, 0);
  hands(Z.clockFrom).forEach(([h, r], i) => tl.fromTo(h, { rotation: r }, { rotation: hands(Z.clockTo)[i][1], svgOrigin: "0 0", duration: c.clockD, ease: "power1.inOut", ...IR }, c.clock));

  /* ================= Kenan's arms ================= */
  // right arm (screen-left): the trimmer. Hook strokes on the long side (frame 0 mid-stroke), down for the call, lifted back by
  // Mirza onto the long side, four finishing strokes, down
  const HOOK_LV = [LONG0, 49, 46, 43, 40, 37, 34], FIN_LV = [34, 4, -24, -50, -84];
  const hookS = []; for (let k = 0, s = -0.3; s + 0.6 < c.trimStop; k++, s += 0.55) hookS.push(s);
  const keysR = [];
  const pushStroke = (s, lvlTo) => { keysR.push([s, STROKE_A], [s + 0.3, strokeB(lvlTo), "power1.inOut"], [s + 0.42, strokeC(lvlTo), "power2.out"], [s + 0.6, STROKE_A, "sine.inOut"]); };
  keysR.push([-1, STROKE_A]);
  hookS.forEach((s, k) => pushStroke(s, HOOK_LV[Math.min(k + 1, HOOK_LV.length - 1)]));
  keysR.push([c.trimStop, STROKE_A], [c.trimStop + 0.4, DOWN.R, "power2.inOut"]);
  keysR.push([c.lift, DOWN.R], [c.lift + c.liftD, STROKE_A, "power2.inOut"]);
  c.fin.forEach((s, k) => pushStroke(s, FIN_LV[k + 1]));
  keysR.push([c.finDone, STROKE_A], [c.finDone + 0.45, DOWN.R, "power2.inOut"]);
  // left arm (screen-right): rest → the counter → the phone to his ear → frozen → down to his chest (the date) → empty (Mirza took
  // it) → down → up to take it back → down to his pocket
  const keysL = [[-1, DOWN.L], [c.reach, DOWN.L], [c.pick, GRAB, "power2.out"], [c.ear, EARL, "power2.inOut"],
    [c.kLower, EARL], [c.kLower + 0.3, CHEST, "power2.inOut"], [c.mTake + 0.35, CHEST], [c.mTake + 0.75, DOWN.L, "power2.inOut"],
    [c.mGive, DOWN.L], [c.mGive + 0.3, CHEST, "power2.out"], [c.mGiven + 0.1, CHEST], [c.mGiven + 0.45, DOWN.L, "power2.inOut"]];
  function driveArm(id, side, keys, t0, t1) {
    bake(`#${id}`, t0, t1, (t) => { const p = poseAt(keys, t); return { attr: { d: armPath(SH[side], p.E.map((v) => +v.toFixed(1)), p.H.map((v) => +v.toFixed(1))) } }; }, 30);
    bake(`#${id}-h`, t0, t1, (t) => { const p = poseAt(keys, t); return { attr: { transform: `translate(${p.H[0].toFixed(1)} ${p.H[1].toFixed(1)})` } }; }, 30);
  }
  driveArm("kn-aR", "R", keysR, 0, TOTAL);
  driveArm("kn-aL", "L", keysL, 0, TOTAL);
  // the trimmer's light: on while it runs
  tl.set("#kn-led", { opacity: 0.15 }, c.trimStop); tl.set("#kn-led", { opacity: 0.9 }, c.lift + c.liftD); tl.set("#kn-led", { opacity: 0.15 }, c.finDone);
  // the phone: buzzing on the counter, into his hand, at his ear, to his chest, taken by Mirza, given back, into his pocket
  tl.fromTo("#ctr-ph", { x: 0 }, { x: 3, duration: 0.04, repeat: Math.max(1, Math.round((c.pick - c.ring) / 0.04)) - 1, yoyo: true, ease: "sine.inOut", ...IR }, c.ring);
  tl.set("#ctr-ph", { x: 0 }, c.pick);
  tl.fromTo("#ctr-lit", { opacity: 0 }, { opacity: 0.9, duration: 0.06, ...IR }, c.ring);
  tl.set("#ctr-ph", { opacity: 0 }, c.pick);
  tl.set("#kn-ph", { opacity: 1 }, c.pick);
  tl.to("#kn-ph", { attr: { transform: "rotate(-12)" }, duration: 0.3 }, c.pick + 0.05);
  tl.to("#kn-ph", { attr: { transform: "rotate(-70)" }, duration: 0.3 }, c.kLower);   // turned to look at the screen
  tl.set("#kn-ph", { opacity: 0 }, c.mTake);
  tl.set("#kn-ph", { opacity: 1, attr: { transform: "rotate(-40)" } }, c.mGiven);
  tl.set("#kn-ph", { opacity: 0 }, c.mGiven + 0.45);                                  // in his pocket

  /* ================= hair: the long side goes as the trimmer passes; clippings fall ================= */
  {
    const lv = [[-1, LONG0]];
    hookS.forEach((s, k) => lv.push([s + 0.12, lv[lv.length - 1][1]], [s + 0.3, HOOK_LV[Math.min(k + 1, HOOK_LV.length - 1)], "power1.in"]));
    c.fin.forEach((s, k) => lv.push([s + 0.12, lv[lv.length - 1][1]], [s + 0.3, FIN_LV[k + 1], "power1.in"]));
    const lvl = driver(lv);
    gsap.set("#mzLongR", { attr: { height: 150 + LONG0 } });
    const win = (t0, t1) => bake("#mzLongR", t0, t1, (t) => ({ attr: { height: +(150 + lvl(t)).toFixed(2) } }), 30);
    win(0, c.trimStop); win(c.fin[0], c.finDone);
    // clippings: a few small dark bits flick off the blade at the top of each stroke and fall onto the cape
    const host = $("#clips");
    let n = 0;
    const strokes = [...hookS.map((s, k) => [s, HOOK_LV[Math.min(k + 1, HOOK_LV.length - 1)]]), ...c.fin.map((s, k) => [s, FIN_LV[k + 1]])];
    strokes.forEach(([s, L]) => {
      if (s + 0.3 < 0) return;
      const bx = LONG_X + 6, by = hd(0, L)[1];
      [[10, 120, 0.55], [22, 150, 0.62], [4, 175, 0.7], [30, 135, 0.6]].forEach(([dx, dy, d], j) => {
        const id = `cl${n++}`;
        host.insertAdjacentHTML("beforeend", `<rect id="${id}" x="${bx + j * 3}" y="${by}" width="${5 + (j % 2) * 2}" height="${3 + (j % 3)}" rx="1.5" fill="${MZ.hairColor[1]}" opacity="0" transform="rotate(${j * 37} ${bx} ${by})"/>`);
        const t0 = s + 0.3 + j * 0.03;
        tl.fromTo(`#${id}`, { opacity: 0, x: 0, y: 0 }, { opacity: 0.95, x: dx * 0.3, y: dy * 0.08, duration: 0.06, ...IR }, t0);
        tl.fromTo(`#${id}`, { x: dx * 0.3, y: dy * 0.08 }, { x: dx, y: dy, duration: d, ease: "power2.in", ...IR }, t0 + 0.06);
        tl.to(`#${id}`, { opacity: 0, duration: 0.15 }, t0 + 0.06 + d - 0.12);
      });
    });
  }

  /* ================= Mirza's arm: out from under the cape (the cape's edge lifts over it), grabs the phone, at his ear, gives it
     back, lifts Kenan's trimmer hand onto the long side, back under the cape. Same arm style as everyone (sleeve + hand) ================= */
  {
    const ROOT = [AX + 128, 1084];                       // under the cape's right edge, by the armrest
    const kChest = toS(CHEST.H), kDown = toS(DOWN.R.H), kA = toS(STROKE_A.H);
    const P = {
      rest: { H: [ROOT[0] + 4, ROOT[1] + 14], E: [ROOT[0] + 2, ROOT[1] + 6] },
      give: { H: [kChest[0] - 10, kChest[1] + 8], E: [ROOT[0] + 74, ROOT[1] - 50] },
      ear: { H: hd(92, 24), E: [ROOT[0] + 58, ROOT[1] - 128] },
      wristD: { H: [kDown[0] + 8, kDown[1] + 26], E: [ROOT[0] + 40, ROOT[1] + 20] },
      wristA: { H: [kA[0] + 8, kA[1] + 26], E: [ROOT[0] + 62, ROOT[1] - 40] },
    };
    const keys = [[c.mReach - 0.01, P.rest], [c.mReach + 0.3, P.give, "power2.out"], [c.mTake + 0.02, P.give], [c.mEar, P.ear, "power2.inOut"],
      [c.mGive, P.ear], [c.mGiven, P.give, "power2.inOut"], [c.mGiven + 0.05, P.give], [c.mWrist, P.wristD, "power2.inOut"],
      [c.lift, P.wristD], [c.lift + c.liftD, P.wristA, "power2.inOut"], [c.mLet, P.wristA], [c.mLet + 0.28, P.rest, "power2.in"]];
    const f2 = (v) => v.toFixed(1);
    const fr = (t) => { const p = poseAt(keys, t); return { attr: { d: `M${ROOT[0]} ${ROOT[1]} L${f2(p.E[0])} ${f2(p.E[1])} L${f2(p.H[0])} ${f2(p.H[1])}` } }; };
    const hr = (t) => { const p = poseAt(keys, t); return { attr: { transform: `translate(${f2(p.H[0])} ${f2(p.H[1])})` } }; };
    gsap.set("#ma-arm", fr(0)); gsap.set("#ma-h", hr(0));
    bake("#ma-arm", c.mReach - 0.02, c.mLet + 0.3, fr, 30); bake("#ma-h", c.mReach - 0.02, c.mLet + 0.3, hr, 30);
    $("#ma").insertAdjacentHTML("beforeend", `<ellipse id="ma-flap" cx="${ROOT[0] - 4}" cy="${ROOT[1] + 4}" rx="40" ry="26" fill="${CAPE}" transform="rotate(-30 ${ROOT[0]} ${ROOT[1]})"/>`);
    tl.fromTo("#ma", { opacity: 0 }, { opacity: 1, duration: 0.08, ...IR }, c.mReach);
    tl.to("#ma", { opacity: 0, duration: 0.1 }, c.mLet + 0.2);
    tl.set("#ma-ph", { opacity: 1 }, c.mTake);
    tl.to("#ma-ph", { attr: { transform: "rotate(18)" }, duration: 0.3 }, c.mTake + 0.05);
    tl.set("#ma-ph", { opacity: 0 }, c.mGiven);
  }

  /* ================= faces ================= */
  const iris = (id, x, y, t, d) => tl.to(`.${id}-iris`, { x, y, duration: d ?? 0.16, ease: "power2.out" }, t);
  const head = (id, r, t, d, e) => tl.to(`#${id}-head`, { rotation: r, duration: d ?? 0.3, ease: e || "power2.inOut" }, t);
  const lids = (id, a, b, t, d) => tl.fromTo(`#${id}-eyes`, { scaleY: a }, { scaleY: b, duration: d ?? 0.12, ...IR }, t);
  const blink = (id, t, base = 1) => { lids(id, base, 0.08, t, 0.067); lids(id, 0.08, base, t + 0.1, 0.1); };
  const brows = (id, a, b, t, d) => move(`#${id}-brows`, { y: a }, { y: b }, t, d ?? 0.25, "power2.out");
  // Kenan: focused on the cut; looks at the phone; on the call; FROZEN mid-word; checks the date; surprised; cuts; a smile
  iris("kn", -6, 3, 0, 0.01); head("kn", -3, 0, 0.01);
  iris("kn", 6, 3, c.look); head("kn", 4, c.look);
  iris("kn", 3, 1, c.ear); head("kn", 2, c.ear);
  iris("kn", 2, 7, c.kLower + 0.05); head("kn", -2, c.kLower + 0.05);
  iris("kn", -6, 1, c.mTake + 0.05); brows("kn", 0, -6, c.mTake + 0.05, 0.2); lids("kn", 1, 1.15, c.mTake + 0.05, 0.15);
  lids("kn", 1.15, 1, c.mGive + 0.3, 0.2); brows("kn", -6, 0, c.mGive + 0.3, 0.3);
  iris("kn", -6, 3, c.lift + 0.2); head("kn", -3, c.lift + 0.2);
  {
    const up = document.querySelector("#kn-head path[stroke='#6E3E32']"), lo = document.querySelector("#kn-head path[fill='#B96F5E']");
    const MU = { n: "M-15 63 Q0 66 15 63", s: "M-17 60 Q0 71 17 60" }, ML = { n: "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z", s: "M-12 63.5 Q0 74 12 63.5 Q0 69 -12 63.5 Z" };
    tl.fromTo(up, { attr: { d: MU.n } }, { attr: { d: MU.s }, duration: 0.3, ...IR }, c.finDone); tl.fromTo(lo, { attr: { d: ML.n } }, { attr: { d: ML.s }, duration: 0.3, ...IR }, c.finDone);
  }
  [1.3, 4.6, 6.4, 13.9, c.back + 0.5, c.finDone + 0.6, c.cta + 1.6, c.cta + 4.1].forEach((t) => t < TOTAL - 0.2 && !(t > c.freeze - 0.2 && t < c.unfreeze) && blink("kn", t));
  // Mirza: still under the trimmer, eyes forward; a side look at the ringing phone; unimpressed at Kenan on the call
  iris("mz", 0, 1, 0, 0.01); head("mz", -3, 0, 0.01);
  iris("mz", 6, 2, c.look + 0.1); lids("mz", 1, 0.72, c.pick, 0.2); brows("mz", 0, 3, c.pick, 0.3);
  // the freeze: he slowly turns to camera (head straightens, eyes into the lens), deadpan lids
  head("mz", 0, c.turn, 0.75, "sine.inOut"); iris("mz", 0, 0, c.turn + 0.2, 0.5);
  iris("mz", 6, 0, c.ePola, 0.14); iris("mz", 0, 0, c.eBack, 0.18);                   // "pola fadea": a look at his long side
  iris("mz", -5, -5, c.clock, 0.16); iris("mz", 0, 0, c.clock + c.clockD + 0.1, 0.18);   // "Dvadeset minuta": at the clock
  iris("mz", 6, 1, c.eKenan, 0.14); iris("mz", 0, 0, c.eBack2, 0.18);                 // "o terminu": at frozen Kenan
  [10.9].forEach((t) => t > c.freeze && t < c.unfreeze - 0.3 && blink("mz", t, 0.72));
  // colour back: brows up, he grabs the phone, talks into it looking at Kenan
  brows("mz", 3, -3, c.unfreeze, 0.2); lids("mz", 0.72, 0.95, c.unfreeze, 0.15); iris("mz", 6, 1, c.mReach, 0.14); head("mz", 3, c.mEar, 0.3);
  // back: "A sad šišaj." to Kenan; eyes shut, pleased, through the strokes; then he admires his fade (mirror = camera), a smile
  head("mz", 0, c.back + 0.1, 0.01); iris("mz", 6, 1, c.back + 0.1, 0.01);
  lids("mz", 0.95, 0.75, c.fin[0], 0.2); iris("mz", 0, 0, c.fin[1], 0.2); brows("mz", -3, 0, c.fin[0], 0.3);
  lids("mz", 0.75, 1, c.admire, 0.2);
  head("mz", -6, c.admire, 0.5, "sine.inOut"); head("mz", 5, c.admire + 0.7, 0.7, "sine.inOut"); head("mz", 0, c.admire + 1.6, 0.5, "sine.inOut");
  {
    const up = document.querySelector("#mz-head path[stroke='#6E3E32']"), lo = document.querySelector("#mz-head path[fill='#B96F5E']");
    const MU = { n: "M-15 63 Q0 66 15 63", s: "M-17 60 Q0 71 17 60" }, ML = { n: "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z", s: "M-12 63.5 Q0 74 12 63.5 Q0 69 -12 63.5 Z" };
    if (up && lo) { tl.fromTo(up, { attr: { d: MU.n } }, { attr: { d: MU.s }, duration: 0.3, ...IR }, c.admire + 0.2); tl.fromTo(lo, { attr: { d: ML.n } }, { attr: { d: ML.s }, duration: 0.3, ...IR }, c.admire + 0.2); }
  }
  // under the CTA: a slow head tilt each way, admiring both sides (seek-safe baked sine)
  bake("#mz-head", Math.max(c.cta + 0.6, c.admire + 2.15), TOTAL, (t) => ({ rotation: 4 * Math.sin((t - Math.max(c.cta + 0.6, c.admire + 2.15)) * 2 * Math.PI / 3.2) }), 30);
  [0.9, 3.9, 5.9, c.back + 0.9, c.cta + 1.1, c.cta + 3.4].forEach((t) => t < TOTAL - 0.2 && !(t > c.freeze - 0.2 && t < c.unfreeze) && blink("mz", t, t < c.freeze ? (t > c.pick ? 0.72 : 1) : 1));
  // under the CTA Kenan breathes (a slow 2–3 px rise and fall), so the shop stays alive
  bake(["#kn-b", "#kn-hw", "#kn-a"], c.cta, TOTAL, (t) => ({ y: -2.4 * Math.sin((t - c.cta) * 2 * Math.PI / 3.4) * Math.min(1, (t - c.cta) / 0.6) }), 30);

  // talking mouths: open on the speaker's own letter timing (closed in the pauses); Kenan's FREEZES open mid-word
  function talk(sel, ids, cutAt, pre) {
    const lns = ids.map((id) => T.lines[id]);
    // r4: pre = the line opens with a laugh before its first letter (Kenan's v08b): the mouth moves through it too
    const on = (t) => lns.some((l) => { const tt = l.times; if (t < l.start || t > l.end - 0.12) return false; if (pre && t < tt[0] - 0.05) return true; for (let i = 1; i < tt.length; i++) if (t >= tt[i - 1] && t < tt[i]) return tt[i] - tt[i - 1] < 0.35; return t < tt[tt.length - 1] + 0.1; });
    lns.forEach((l) => bake(sel, l.start, Math.min(l.end + 0.05, cutAt ?? Infinity), (t) => ({ scaleY: on(t) ? 0.3 + 0.7 * Math.abs(Math.sin((t - l.start) * 13.5)) : 0.08 }), 30));
  }
  talk("#kn-mo", ["v02"], c.freeze);
  tl.set("#kn-mo", { scaleY: 0.62 }, c.freeze + 0.001);
  tl.set("#kn-mo", { scaleY: 0.08 }, c.unfreeze);
  talk("#mz-mo", ["v03", "v04", "v05", "v06a", "v07"]);
  // r4: Kenan now says "Ma, nek zakažu sami." himself (owner): his mouth talks on that line, over his finish smile
  talk("#kn-mo", ["v08b"], undefined, true);

  /* ================= THE FREEZE: the shop drains to grey and stops; only Mirza in colour ================= */
  {
    const g = (p) => (p <= 0.001 ? "none" : `grayscale(${p.toFixed(3)}) brightness(${(1 - 0.1 * p).toFixed(3)}) contrast(${(1 - 0.08 * p).toFixed(3)})`);
    ["#shop-svg", "#front-svg"].forEach((sel) => { filterRamp(sel, c.freeze, 0.22, (p) => g(p)); filterRamp(sel, c.unfreeze, 0.2, (p) => g(1 - p)); });
  }

  /* ================= the caller: Adnan's living room, over his shoulder; the phone in his right hand (approved rig) ================= */
  const ADN = { skin: ["#E6BC98", "#B98C68"], top: ["#6E7B45", "#4E5A2E"] };
  {
    let v = `<rect width="1080" height="1920" fill="#CBD2D9"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 90}" y="0" width="45" height="1920" fill="#fff" opacity=".05"/>`).join("")}
      <rect x="0" y="1240" width="1080" height="680" fill="#B48E6A"/>${Array.from({ length: 6 }, (_, i) => `<rect x="0" y="${1250 + i * 110}" width="1080" height="4" fill="#000" opacity=".06"/>`).join("")}
      <rect x="0" y="1240" width="1080" height="12" fill="#000" opacity=".07"/>
      <ellipse cx="540" cy="1520" rx="520" ry="150" fill="#7C8FA6" opacity=".55"/>`;
    // the TV on the wall, a football game on (a match frame; only the ball moves, once across, no loop)
    v += `<rect x="270" y="70" width="540" height="310" rx="12" fill="#121316"/><g transform="translate(286 86)"><rect width="508" height="278" fill="#3F8A4A"/>
        ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 64}" y="0" width="32" height="278" fill="#fff" opacity=".05"/>`).join("")}
        <rect x="14" y="14" width="480" height="250" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/><path d="M254 14 V264" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>
        <circle cx="254" cy="139" r="40" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>
        ${[[150, 100, "#D64545"], [200, 180, "#D64545"], [310, 90, "#2E5BD6"], [360, 170, "#2E5BD6"], [240, 130, "#D64545"], [420, 140, "#2E5BD6"]].map(([x, y, col], i) => `<g id="tvP${i}"><circle cx="${x}" cy="${y}" r="9" fill="${col}"/><circle cx="${x}" cy="${y - 13}" r="5" fill="#E8C4A0"/></g>`).join("")}
        <circle id="tvBall" cx="230" cy="140" r="5" fill="#fff"/>
        <rect x="200" y="8" width="108" height="24" rx="4" fill="#141414" opacity=".8"/><text x="254" y="26" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#fff">1 : 0</text></g>
      <rect x="512" y="380" width="56" height="20" fill="#121316"/>`;
    // the media console, a game console + a second controller; a shelf right with headphones on a hook; a plant left; a poster
    v += `<rect x="190" y="1010" width="700" height="190" rx="12" fill="#8A6142"/><rect x="190" y="1010" width="700" height="14" rx="7" fill="#fff" opacity=".14"/>
      <rect x="230" y="1060" width="290" height="10" rx="5" fill="#000" opacity=".15"/><rect x="560" y="1060" width="290" height="10" rx="5" fill="#000" opacity=".15"/>
      <rect x="250" y="960" width="150" height="50" rx="10" fill="#F2F2F4"/><rect x="250" y="992" width="150" height="6" fill="#111" opacity=".6"/>
      <path d="M690 990 C690 970 740 966 760 980 C780 966 830 970 830 990 C832 1006 810 1012 796 1004 L724 1004 C710 1012 688 1006 690 990 Z" fill="#2B2D33"/>
      <rect x="880" y="560" width="200" height="16" rx="5" fill="#7A5236"/><path d="M930 576 C930 520 1010 520 1010 576" fill="none" stroke="#1F1F22" stroke-width="12" stroke-linecap="round"/>
      <rect x="915" y="576" width="26" height="44" rx="10" fill="#1F1F22"/><rect x="999" y="576" width="26" height="44" rx="10" fill="#1F1F22"/>
      <rect x="40" y="430" width="180" height="250" rx="8" fill="#E9DFC9"/><rect x="56" y="446" width="148" height="218" rx="4" fill="#D9774A"/><circle cx="130" cy="540" r="46" fill="#F2C14E"/>
      <g transform="translate(110 1240)"><path d="M-6 -150 C-60 -260 -90 -300 -110 -330 C-60 -320 -20 -260 -2 -170 Z" fill="#4F7A4A"/><path d="M6 -150 C40 -280 70 -330 100 -360 C90 -300 50 -230 14 -160 Z" fill="#5E8C55"/>
        <path d="M0 -150 C-10 -260 0 -340 10 -400 C30 -330 20 -250 8 -150 Z" fill="#46703F"/><path d="M-62 -150 L62 -150 L50 0 L-50 0 Z" fill="#3E4A5C"/></g>`;
    // the coffee table (a bowl of sunflower seeds, a soda can, his controller), his knees (joggers), the sofa cushion at the sides
    v += `<rect x="90" y="1440" width="900" height="40" rx="14" fill="#6E4A30"/><rect x="120" y="1480" width="26" height="160" fill="#5E3E28"/><rect x="934" y="1480" width="26" height="160" fill="#5E3E28"/>
      <ellipse cx="230" cy="1430" rx="70" ry="22" fill="#E8DCC2"/><ellipse cx="230" cy="1422" rx="58" ry="14" fill="#3A3A3A"/>${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${190 + (i * 11) % 80}" cy="${1418 + (i % 3) * 3}" rx="5" ry="3" fill="#EDEDED"/>`).join("")}
      <rect x="830" y="1360" width="40" height="76" rx="10" fill="#C8403F"/><rect x="830" y="1374" width="40" height="18" fill="#fff" opacity=".8"/>
      <path d="M80 1930 C70 1820 120 1740 260 1730 C400 1722 480 1780 500 1930 Z" fill="#5A5F6A"/><path d="M110 1780 C170 1750 260 1744 330 1760" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <path d="M560 1930 C580 1790 660 1736 800 1742 C930 1750 990 1830 990 1930 Z" fill="#5A5F6A"/><path d="M600 1800 C660 1766 760 1756 840 1770" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <path d="M-20 1700 C40 1690 70 1760 70 1930 L-20 1930 Z" fill="#8C6A9E"/><path d="M1100 1700 C1040 1690 1010 1760 1010 1930 L1100 1930 Z" fill="#8C6A9E"/>`;
    $("#adn-svg").innerHTML = v;
  }

  /* ================= the phone, HELD in Adnan's right hand (ne-dodje-b / poziv rig, reused as is) ================= */
  Screens.injectCss();
  const ph = IPhone.create($("#ph-host"), { id: "pp", time: "", battery: 72 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  if (ph.home) ph.home.style.display = "none";
  const B = Z.booking;
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  // still on the call with Mirza: the iOS green call pill round the status-bar time. r2: true iOS size, a small capsule hugging
  // "10:41" (≈ 6.5 px side padding, 22 px tall on this 390 px phone), not the whole 132 px time slot
  sbTime.innerHTML = `<span id="pp-callpill" style="display:inline-block;background:#30C254;color:#fff;border-radius:11px;padding:0 6.5px;height:22px;line-height:22px;margin-top:-1px;vertical-align:top">${B.statusTime}</span>`;
  function hand(id, skin, sleeve, mirror) {
    const [sl, sd] = skin, [s0, s1] = sleeve, M = (x) => mirror ? `<g transform="scale(-1 1)">${x}</g>` : x;
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    $(`#hb-${id}`).innerHTML = `<defs><linearGradient id="hb-sk-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm-${id}"><path id="hb-palm-p-${id}" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>` + M(`
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="${s0}"/>
      <path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${s1}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <use href="#hb-palm-p-${id}" fill="url(#hb-sk-${id})"/>
      <g clip-path="url(#hb-palm-${id})"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`);
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    $(`#hf-${id}`).innerHTML = `<defs><linearGradient id="hf-sk-${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>` + M(`
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, hh, w], i) => `<rect x="${182 + i * 1.5}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${hh / 2}" fill="url(#hf-sk-${id})"/><path d="M${190 + i} ${y - hh / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + hh / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + hh / 2 - 2} L${178 + w - i * 2} ${y + hh / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`);
  }
  hand("a", ADN.skin, ADN.top, true);    // Adnan: right hand (thumb on the right edge, fingers round the left), olive sleeve
  ph.content.innerHTML = `${Screens.flow()}${Screens.done()}`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  gsap.set("#done", { autoAlpha: 0 });
  const AP = { x: -24, y: 40, scale: 1.38, rotation: 2 }, AP1 = { x: -26, y: 30, scale: 1.4, rotation: 2.6 };
  gsap.set("#rig", AP);
  function touchTap(t, x, y, btn) {
    tl.set(touch, { x, y }, t - 0.12);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", ...IR }, t - 0.12);
    tl.to(touch, { scale: 0.82, duration: 0.06, ease: "power2.out" }, t - 0.03);
    if (btn) tl.to(btn, { scale: 0.965, duration: 0.06, ease: "power2.out" }, t - 0.03);
    tl.to(touch, { scale: 1.1, opacity: 0, duration: 0.2, ease: "power2.out" }, t + 0.05);
    tl.set(ripple, { x, y }, t + 0.02);
    tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", ...IR }, t + 0.02);
    if (btn) tl.to(btn, { scale: 1, duration: 0.25, ease: "back.out(2)" }, t + 0.05);
  }
  function drag(t, dur, x0, y0, x1, y1) {
    tl.set(touchD, { x: x0, y: y0 }, t - 0.14);
    tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.12, ease: "power2.out", ...IR }, t - 0.14);
    tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
    tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.16, ease: "power2.out", ...IR }, t + dur);
  }
  // the soft dissolve in (calm transitions): the room + his phone in his hand fade up over the shop, a slight settle
  tl.set(["#adn", "#rig"], { visibility: "inherit" }, c.ots);
  tl.fromTo(["#adn", "#rig"], { opacity: 0 }, { opacity: 1, duration: c.otsD, ease: "sine.inOut", ...IR }, c.ots);
  move("#adn-svg", { scale: 1.04, transformOrigin: "540px 900px" }, { scale: 1, transformOrigin: "540px 900px" }, c.ots, c.otsD + 0.4, "power2.out");
  move("#rig", AP, AP1, c.ots, c.back + c.backD - c.ots);
  bake("#tvBall", c.ots, c.back + c.backD, (t) => ({ x: (t - c.ots) * 26, y: -Math.abs(Math.sin((t - c.ots) * 2.4)) * 6 }), 15);
  tl.fromTo(["#tvP0", "#tvP2"], { x: 0 }, { x: 22, duration: c.back + c.backD - c.ots, ease: "none", ...IR }, c.ots);
  // the dissolve out, back to the shop
  tl.to(["#adn", "#rig"], { opacity: 0, duration: c.backD, ease: "sine.inOut" }, c.back);
  tl.set(["#adn", "#rig"], { visibility: "hidden" }, c.back + c.backD);

  // the flow (decembar-31's chain, copy from the app): Kod koga ćeš? Kenan → Nastavi → the service drum to Fade → Nastavi → the day
  // drum to Utorak, 15. decembar (its free times) → the time drum 16:30 → 17:00 → "Zakaži · 15 KM" → Zakazano
  const G = Screens.GEO;
  const line = (sel, parts) => { $(sel).innerHTML = ""; const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); $(sel).appendChild(el); return el; };
  const title1 = line("#tl0", ["Kod koga ćeš?"]);
  B.barbers.forEach((_, i) => { gsap.set(`#bi${i}`, { opacity: 1 }); gsap.set(`#bd${i}`, { width: 18, opacity: 1 }); });
  // reveal (owner 2026-12-11): nothing on the screen shows before its own fade-in starts
  Screens.reveal(tl, "#flow", c.ots + 0.08, { items: [["#title", 0.0], ["#bc0", 0.06], ["#bi0", 0.12]], y: 14, dur: 0.3 });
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
  touchTap(c.tapB, 195, 785, "#cta");
  const S2 = stepChange(c.tapB + 0.04, "#b-barber", "#b-service", 2);
  flip(title1, "visibility", "inherit", "hidden", S2);
  const mk = (sel, parts) => { const d = document.createElement("div"); d.innerHTML = Screens.titleHTML(parts, 28); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(d); return d; };
  const t2a = mk("#tl0", [{ mark: B.title[0] }, B.title[1]]);
  const t2b = mk("#tl1", [{ mark: B.title[2] }, B.title[3]]);
  const t3a = mk("#tl2", [B.days[0].phrase[0] + B.days[0].phrase[1], " u ", { mark: B.timesStart[0] }]);
  const t3b = mk("#tl2", [B.days[B.dayPick].phrase[0] + B.days[B.dayPick].phrase[1], " u ", { mark: B.timesPick[B.timePick] }]);
  flip(t2a, "visibility", "hidden", "inherit", S2);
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
  touchTap(c.tapS, 195, 785, "#cta");
  const S3 = stepChange(c.tapS + 0.04, "#b-service", "#b-time", 3);
  flip("#cta0", "opacity", 1, 0, S3);
  flip("#cta1", "opacity", 0, 1, S3);
  flip(t3a, "visibility", "hidden", "inherit", S3 + 0.1);
  const ND = B.days.length;
  poseDrum("dw", ND, 0, G.day.row);
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  gsap.set("#tb", { autoAlpha: 0 });
  const dEnd = c.day7 + 0.42;
  const dpos = driver([[c.day7, 0], [c.day7 + 0.3, ND - 1 + 0.4, "power1.in"], [dEnd, ND - 1, "power3.out"]]);
  drag(c.day7, 0.3, 90, 560, 90, 420);
  rollDrum("dw", ND, dpos, S3, dEnd, G.day.row);
  // that day's free times replace today's (the drum lists free times only)
  tl.to("#ta", { autoAlpha: 0, duration: 0.12 }, dEnd - 0.05);
  tl.fromTo("#tb", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, ...IR }, dEnd + 0.04);
  flip(t3a, "visibility", "inherit", "hidden", dEnd + 0.04);
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  $("#fn0").textContent = `${B.days[0].long} · ${B.timesStart[0]} – ${plus(B.timesStart[0], B.durationMin)}`;
  $("#fn1").textContent = `${B.days[B.dayPick].long} · ${B.timesPick[0]} – ${plus(B.timesPick[0], B.durationMin)}`;
  $("#fn2").textContent = `${B.days[B.dayPick].long} · ${B.timesPick[1]} – ${plus(B.timesPick[1], B.durationMin)}`;
  gsap.set("#fn0", { opacity: 1 });
  flip("#fn0", "opacity", 1, 0, dEnd + 0.04);
  flip("#fn1", "opacity", 0, 1, dEnd + 0.04);
  const t3c = mk("#tl2", [B.days[B.dayPick].phrase[0] + B.days[B.dayPick].phrase[1], " u ", { mark: B.timesPick[0] }]);
  flip(t3c, "visibility", "hidden", "inherit", dEnd + 0.04);
  {
    const band = document.createElement("div");
    band.style.cssText = `position:absolute;left:14px;right:14px;top:${G.time.top + (G.time.h - G.timeBand) / 2}px;height:${G.timeBand}px;border-radius:30px;overflow:hidden;pointer-events:none`;
    band.innerHTML = `<span class="stripe" id="stripeT"></span>`;
    $("#b-time").appendChild(band);
    const a = c.pick8, e = a + 0.36;
    const tpos = driver([[a, 0], [a + 0.18, 1.25, "power1.in"], [e, 1, "power3.out"]]);
    drag(a, 0.18, 300, 520, 300, 450);
    rollDrum("tb", B.timesPick.length, tpos, a - 0.01, e, G.time.row);
    flip("#fn1", "opacity", 1, 0, e);
    flip("#fn2", "opacity", 0, 1, e);
    flip(t3c, "visibility", "inherit", "hidden", e);
    flip(t3b, "visibility", "hidden", "inherit", e);
    tl.fromTo("#stripeT", { opacity: 1, x: -100 }, { x: 420, duration: 0.4, ease: "power2.inOut", ...IR }, e - 0.02);
    tl.set("#stripeT", { opacity: 0 }, e + 0.4);
  }
  touchTap(c.tapZ, 195, 785, "#cta");
  {
    const tb = c.done8;
    tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
    Screens.reveal(tl, "#done", tb, { items: [[".rise", 0.04], [".rise2", 0.09], [".rise3", 0.15], [".rise4", 0.2]], dur: 0.3 });
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, tb + 0.15);
  }

  /* ================= subtitles (story lines only; the app talks for itself) ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a0, b0, text, id], i) => {
      let a = a0, b = b0;
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      if (id === "v02") { a = Math.max(a, c.hookOut + 0.12); b = Math.min(b, c.freeze - 0.1); }   // r2: gone as Mirza's caption comes in (he talks over Kenan)
      if (id === "v06a") b = Math.min(b, c.ots + 0.05);            // gone as the dissolve to Adnan's phone starts
      if (id === "v07") a = Math.max(a, c.back + c.backD - 0.1);    // once we are back in the shop
      if (id === "v08" || id === "v08b") b = Math.min(b, c.cta + 0.05);              // gone as the glass starts
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", ...IR }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  /* ================= the shared CTA: quick + glass over the continuing shop (lib/cta.js), held to the last frame ================= */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
