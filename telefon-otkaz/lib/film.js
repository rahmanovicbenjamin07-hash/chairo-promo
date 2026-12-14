/* "Telefon daje otkaz" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   ne-dodje-b's flat shop (direction A, people.js faces, Kenan identical), the poziv hook:
   Kenan mid-cut on Mirza, the phone buzzing on the counter → it stops, sits up, a tired face, stands on tiny legs →
   "Brate. Četrdeset sedmi poziv danas. Ja dajem otkaz." (bag on, sunglasses on) → Kenan: "A ko će mi zakazivat'?" →
   over Kenan's shoulder its screen shows the real client booking flow (Kenan → Fade → Utorak 15. dec → 17:00 → Zakazano) →
   "Ja idem na more." it hops off and walks out of the door → the beach: on a tiny lounger, juice, "Novi termin" banners land →
   the shared glass quick CTA over the beach (lib/cta.js, as ne-dodje-b r7).

   Seek-safe (HyperFrames renders frames out of order): no Math.random / Date.now / timers; only tl.* and baked keyframes. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const sstep = (p) => { p = clamp(p, 0, 1); return p * p * (3 - 2 * p); };
  const E = (name) => gsap.parseEase(name);
  const seg = (t, t0, d, ease) => (ease ? E(ease) : (x) => x)(clamp((t - t0) / d, 0, 1));
  const TOTAL = T.total, IR = { immediateRender: false };
  const f1 = (v) => (Math.round(v * 10) / 10).toString();

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers (ne-dodje-b) ---------------- */
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", ...IR }), t); }
  // samples on the 30 fps frame grid, so every rendered frame IS a sample (a switch never shows a half-way in-between frame)
  function bake(target, t0, t1, fn, fps) {
    const F = fps || 30; t0 = Math.floor(t0 * F + 1e-6) / F;
    const n = Math.max(1, Math.ceil((t1 - t0) * F - 1e-6)), dt = 1 / F;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function driver(keys) {
    const ks = keys.map(([t, v, e]) => [t, v, e ? E(e) : (p) => p]);
    return (t) => {
      if (t <= ks[0][0]) return ks[0][1];
      for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const p = (t - ks[i - 1][0]) / Math.max(1e-6, ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](p)); }
      return ks[ks.length - 1][1];
    };
  }
  const P2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];

  /* ================= people (flat, people.js faces; poziv look) ================= */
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
      <path d="M-40 132 L0 178 L40 132" fill="none" stroke="${td}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      ${o.lap ? `<rect x="-104" y="440" width="208" height="70" rx="30" fill="${o.pants}"/><rect x="-104" y="440" width="208" height="14" rx="7" fill="#fff" opacity=".08"/>` : ""}`;
  }
  const armPath = (S, E, H) => `M${S[0]} ${S[1]} L${E[0]} ${E[1]} L${H[0]} ${H[1]}`;
  function armSVG(o, id, S, E, H) {
    return `<path id="${id}" d="${armPath(S, E, H)}" stroke="${o.top[0]}" stroke-width="52" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g id="${id}-h" transform="translate(${H[0]} ${H[1]})"><circle r="25" fill="${o.skin[1]}"/><circle cx="-5" cy="-6" r="17" fill="${o.skin[0]}" opacity=".7"/></g>`;
  }
  const mouthO = (id) => `<ellipse id="${id}-mo" cx="0" cy="66" rx="11" ry="7" fill="#5A2A22"/>`;
  function headSVG(o) {
    const f = People.face(Object.assign({ cx: 0, cy: 0, s: 1, neck: 128 }, o));
    return o.talk ? f.slice(0, f.lastIndexOf("</g>")) + `<g>${mouthO(o.id)}${o.extraHead || ""}</g></g>` : f.slice(0, f.lastIndexOf("</g>")) + `<g>${o.extraHead || ""}</g></g>`;
  }
  const wrap = (id, x, y, s, inner) => `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})">${inner}</g></g>`;

  /* ================= the shop (ne-dodje-b; the bench → a modern counter left of the chair, door hinged on the LEFT) ================= */
  const FLOOR = 1400;
  const KEN = { id: "kn", skin: ["#E3BE9E", "#BF9373"], hair: "quiff", hairColor: ["#4A3428", "#22160F"], iris: "#3B2A20", top: ["#B98A2E", "#8E6A22"], pants: "#2F2F35", shoes: "#1A1A1A", talk: true };
  const KX = 905, KS = 0.95, KY = FLOOR - 830 * KS;
  // Mirza in the chair (ne-dodje-b's seated client geometry, Mirza's look from ne-dodje-b: crop, beard)
  const MZ = { id: "mz", skin: ["#EBC7A8", "#C99B7A"], hair: "crop", hairColor: ["#3A2B22", "#1A120D"], iris: "#3E2C20", beard: true, top: ["#5C7A99", "#4A6683"], pants: "#3B4350", shoes: "#2A2A2A", lap: true };
  const AS = 0.9, AX = 660, AYS = FLOOR - 680 * AS;
  const JAMB = 34, CX = 660;
  const CT = 1036, CL = 238, CR = 500;      // the counter: top face y, left / right x
  const DOWN = { R: { E: [-124, 330], H: [-118, 452] }, L: { E: [124, 330], H: [118, 452] } };
  const toS = (p) => [KX + p[0] * KS, KY + p[1] * KS];
  const toK = (p) => [(p[0] - KX) / KS, (p[1] - KY) / KS];
  const TEMPLE = [AX + 64 * AS, AYS - 18 * AS];
  const SH = { R: [-104, 186], L: [104, 186] };
  const BS = 0.2;                            // the phone character's scale in the shop (points → world px)
  const PIV = [418.5, CT];                   // the lying phone's right end: it pushes itself up about it
  const BAGW = [470, CT - 9.5];              // the bag on the counter (world, its centre), right of where it stands
  const STRAP0 = 70;                         // pt: the strap held short (hand just above the bag) while it lifts it
  // the door leaf's content (drawn twice: in the shop behind the phone, and its hinge strip in #wallL in front of it, v4 note 1)
  const LEAF = `<rect x="10" y="574" width="226" height="${FLOOR - 574}" fill="#8A5E3C"/><rect x="${JAMB + 12}" y="600" width="${214 - JAMB - 12}" height="460" rx="8" fill="#CFE0E3"/>
        <path d="M${JAMB + 30} 660 L170 620 M${JAMB + 30} 740 L200 690" stroke="#fff" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>
        <rect x="206" y="1090" width="18" height="70" rx="9" fill="#C9C9C9"/><rect x="${JAMB + 12}" y="1100" width="${214 - JAMB - 12}" height="${FLOOR - 1130}" rx="6" fill="#000" opacity=".08"/>`;
  const LEAF_OPEN = 0.16, HINGE = 10, HINGE_EDGE = HINGE + 226 * LEAF_OPEN;   // the open leaf folds to x 10–46: its free edge = the occlusion line
  {
    let s = `<rect x="-480" y="-200" width="2040" height="2320" fill="#AFC4A3"/>`;
    for (let x = -480; x < 1560; x += 120) s += `<rect x="${x}" y="-200" width="60" height="${FLOOR + 200}" fill="#fff" opacity=".045"/>`;
    s += `<rect x="-480" y="${FLOOR - 10}" width="2040" height="${2120 - FLOOR + 10}" fill="#CDB58F"/><rect x="-480" y="${FLOOR - 16}" width="2040" height="14" fill="#8E7A5C"/>
      <rect x="-480" y="${FLOOR}" width="2040" height="10" fill="#000" opacity=".08"/>`;
    // the door (left): street light behind it; the leaf is hinged on the LEFT (x 10) and folds toward the jamb when pushed
    s += `<rect x="0" y="560" width="250" height="${FLOOR - 560}" fill="#6E4A30"/><rect x="10" y="574" width="226" height="${FLOOR - 574}" fill="#F4E9CF"/>
      <rect x="10" y="${FLOOR - 120}" width="226" height="120" fill="#D8CDB2"/><path d="M60 640 L220 600" stroke="#fff" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>
      <g id="door-leaf">${LEAF}</g>
      <rect x="0" y="560" width="${JAMB}" height="${FLOOR - 560}" fill="#6E4A30"/>`;
    // the wall clock (analog), 14:32
    s += `<g transform="translate(360 420)"><circle r="96" fill="#5E4330"/><circle r="84" fill="#FAF7EF"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-78" width="6" height="${i % 3 ? 10 : 18}" rx="3" fill="#2A2A2A" transform="rotate(${i * 30})"/>`).join("")}
      <rect id="hHour" x="-6" y="-46" width="12" height="54" rx="6" fill="#1E1E1E" transform="rotate(${(14 * 60 + 32) * 0.5})"/><rect id="hMin" x="-4" y="-70" width="8" height="78" rx="4" fill="#1E1E1E" transform="rotate(${32 * 6})"/>
      <circle r="9" fill="#B98A2E"/></g>`;
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    s += `<rect x="500" y="250" width="320" height="900" rx="160" fill="#7A5236"/><rect x="516" y="266" width="288" height="868" rx="144" fill="#C9D6CC"/>
      <path d="M570 420 L690 330 M570 510 L760 370" stroke="#fff" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>
      <rect x="850" y="360" width="240" height="18" rx="4" fill="#7A5236"/><rect x="850" y="378" width="240" height="8" fill="#000" opacity=".15"/>
      ${bottle(872, 360, "#2F6FA8", 104)}${bottle(932, 360, "#C8403F", 80)}${bottle(1000, 360, "#E8C46A", 92)}`;
    // the counter (oak top, dark cabinet, one drawer), a small plant at its back-left corner
    s += `<rect x="${CL + 8}" y="${CT + 14}" width="${CR - CL - 16}" height="${FLOOR - CT - 14}" fill="#6B4A31"/>
      <rect x="${CL + 8}" y="${CT + 14}" width="${CR - CL - 16}" height="12" fill="#000" opacity=".18"/>
      <rect x="${CL + 22}" y="${CT + 48}" width="${CR - CL - 44}" height="110" rx="8" fill="#7A5638"/><rect x="${(CL + CR) / 2 - 30}" y="${CT + 96}" width="60" height="12" rx="6" fill="#C9C9C9"/>
      <rect x="${CL + 22}" y="${CT + 178}" width="${CR - CL - 44}" height="${FLOOR - CT - 200}" rx="8" fill="#7A5638"/>
      <rect x="${CL}" y="${CT}" width="${CR - CL}" height="16" rx="5" fill="#B98A5E"/><rect x="${CL}" y="${CT}" width="${CR - CL}" height="5" rx="2.5" fill="#fff" opacity=".22"/>`;
    // the barber chair (empty of nobody: Mirza sits in it)
    s += `<rect x="${CX - 50}" y="758" width="100" height="68" rx="26" fill="#2A2A2A"/><rect x="${CX - 8}" y="824" width="16" height="40" fill="#B9B9B9"/>
      <rect x="${CX - 125}" y="858" width="250" height="300" rx="44" fill="#262626"/><rect x="${CX - 125}" y="858" width="250" height="20" rx="10" fill="#fff" opacity=".1"/>
      <rect x="${CX - 152}" y="1072" width="62" height="40" rx="20" fill="#2A2A2A"/><rect x="${CX + 90}" y="1072" width="62" height="40" rx="20" fill="#2A2A2A"/>
      <rect x="${CX - 140}" y="1110" width="14" height="60" fill="#B9B9B9"/><rect x="${CX + 126}" y="1110" width="14" height="60" fill="#B9B9B9"/>
      <rect x="${CX - 150}" y="1150" width="300" height="66" rx="30" fill="#2A2A2A"/><rect x="${CX - 150}" y="1150" width="300" height="14" rx="7" fill="#fff" opacity=".12"/>
      <rect x="${CX - 22}" y="1214" width="44" height="160" fill="#BDBDBD"/><rect x="${CX - 22}" y="1214" width="12" height="160" fill="#fff" opacity=".35"/>
      <rect x="${CX - 110}" y="1300" width="220" height="16" rx="8" fill="#A8A8A8"/>
      <ellipse cx="${CX}" cy="${FLOOR - 12}" rx="140" ry="22" fill="#8C8C8C"/><ellipse cx="${CX}" cy="${FLOOR - 18}" rx="140" ry="16" fill="#A9A9A9"/>`;
    // Mirza seated (body under the cape), the cape (one clean drape, no outlines), the neck strip
    const lapH = { R: [-62, 455], L: [62, 455] };
    s += wrap("mz-b", AX, AYS, AS, `<g transform="translate(0 ${-150}) translate(0 830) scale(1 .605) translate(0 -830)">${legsSVG(MZ)}</g>${torsoSVG(MZ)}
      ${armSVG(MZ, "mz-aR", SH.R, [-122, 330], lapH.R)}${armSVG(MZ, "mz-aL", SH.L, [122, 330], lapH.L)}`);
    {
      const N = [AX, AYS + 128 * AS], BOT = 1262;
      const worn = [[N[0] - 34, N[1] - 6], [N[0] - 17, N[1] + 2], [N[0], N[1] + 4], [N[0] + 17, N[1] + 2], [N[0] + 34, N[1] - 6], [N[0] + 122, N[1] + 66], [N[0] + 168, BOT - 8],
        [N[0] + 70, BOT + 4], [N[0], BOT - 4], [N[0] - 80, BOT + 6], [N[0] - 168, BOT - 8], [N[0] - 122, N[1] + 66]];
      const n = worn.length; let d = `M${worn[0][0].toFixed(1)} ${worn[0][1].toFixed(1)}`;
      for (let i = 0; i < n; i++) {
        const p0 = worn[(i - 1 + n) % n], p1 = worn[i], p2 = worn[(i + 1) % n], p3 = worn[(i + 2) % n];
        d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
      }
      s += `<path id="cape" d="${d}Z" fill="#1E2A33"/>`;
    }
    s += wrap("kn-b", KX, KY, KS, `${legsSVG(KEN)}${torsoSVG(KEN)}`);
    s += wrap("kn-hw", KX, KY, KS, headSVG(KEN));
    s += `<path id="strip" d="M${AX - 66} 905 Q${AX} 940 ${AX + 66} 905 L${AX + 70} 930 Q${AX} 972 ${AX - 70} 930 Z" fill="#F7F4EC"/>`;
    s += `<g id="mz-hw"><g transform="translate(${AX} ${AYS}) scale(${AS})">${headSVG(MZ)}</g></g>`;
    // the phone lying on the counter, seen edge-on (a thin slab, its screen glowing up); it rotates up about its right end.
    // The vibrate marks either side while it buzzes.
    s += `<g id="slab"><rect x="${PIV[0] - 173}" y="${CT - 9}" width="173" height="9" rx="4" fill="#1B1B1D"/><rect x="${PIV[0] - 168}" y="${CT - 10}" width="163" height="3" rx="1.5" fill="#BFE3FF" opacity=".75"/></g>
      <g id="vib" opacity="0" stroke="#2A2A2A" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M${PIV[0] - 186} ${CT - 22} Q${PIV[0] - 196} ${CT - 12} ${PIV[0] - 186} ${CT - 2}"/><path d="M${PIV[0] - 200} ${CT - 30} Q${PIV[0] - 214} ${CT - 12} ${PIV[0] - 200} ${CT + 4}"/>
        <path d="M${PIV[0] + 13} ${CT - 22} Q${PIV[0] + 23} ${CT - 12} ${PIV[0] + 13} ${CT - 2}"/><path d="M${PIV[0] + 27} ${CT - 30} Q${PIV[0] + 41} ${CT - 12} ${PIV[0] + 27} ${CT + 4}"/></g>`;
    // the bag on the counter, its charger-cable strap lying in a loose loop on top (the phone's hand takes the loop: v2 note 7)
    s += `<g id="bagW" transform="translate(${BAGW[0]} ${BAGW[1]}) scale(${BS})"><path d="M-50 -46 C-60 -110 -10 -${STRAP0 + 46} 0 -${STRAP0 + 46} C10 -${STRAP0 + 46} 60 -110 50 -46" stroke="#F7F7F5" stroke-width="7" fill="none" stroke-linecap="round"/>${bagSVG()}</g>`;
    // Kenan's arms + hands LAST (props in front of everything): the cordless trimmer in his right hand (screen-left)
    const clip = `<g id="kn-cl" transform="rotate(-45) scale(.62)"><rect x="-34" y="-104" width="68" height="196" rx="30" fill="#1E1E1E"/><rect x="-24" y="-96" width="14" height="176" rx="7" fill="#fff" opacity=".13"/>
      <rect x="-38" y="-128" width="76" height="30" rx="8" fill="#C9C9C9"/><path d="M-30 -128 V-138 M-18 -128 V-138 M-6 -128 V-138 M6 -128 V-138 M18 -128 V-138 M30 -128 V-138" stroke="#9A9A9A" stroke-width="5"/></g>`;
    s += wrap("kn-a", KX, KY, KS, `${armSVG(KEN, "kn-aR", SH.R, DOWN.R.E, DOWN.R.H)}${armSVG(KEN, "kn-aL", SH.L, DOWN.L.E, DOWN.L.H)}`);
    $("#shop-svg").innerHTML = s;
    $("#kn-aR-h").insertAdjacentHTML("afterbegin", clip);
    // v2 note 5: the wall left of the doorway (x < JAMB) repainted IN FRONT of the phone (same wall, stripes, baseboard, jamb),
    // so once it walks past the left jamb it is behind the wall, gone through the door (no free-standing pillar)
    let w = `<rect x="-480" y="-200" width="${480 + JAMB}" height="${FLOOR + 200}" fill="#AFC4A3"/>`;
    for (let x = -480; x < JAMB; x += 120) w += `<rect x="${x}" y="-200" width="${Math.min(60, JAMB - x)}" height="${FLOOR + 200}" fill="#fff" opacity=".045"/>`;
    w += `<rect x="-480" y="${FLOOR - 10}" width="${480 + JAMB}" height="20" fill="#CDB58F"/><rect x="-480" y="${FLOOR - 16}" width="480" height="14" fill="#8E7A5C"/>
      <rect x="-480" y="${FLOOR}" width="${480 + JAMB}" height="10" fill="#000" opacity=".08"/><rect x="0" y="560" width="${JAMB}" height="${FLOOR - 560}" fill="#6E4A30"/>`;
    // v4 note 1: the occlusion line moves from the jamb (x 34) to the open door at its hinge (x 46 = the open leaf's free edge):
    // the hinge strip of the leaf (x ≤ 46, the same leaf, same swing) is drawn in front of the phone too, so it is gone as it
    // passes the open door and is never seen in the gap between the jamb and the leaf. Pixel-identical to the leaf behind it
    // whenever nothing walks there (the phone is right of x 200 until the door is open), so nothing pops.
    w += `<defs><clipPath id="hingeClip"><rect x="${HINGE}" y="560" width="${HINGE_EDGE - HINGE}" height="${FLOOR - 560}"/></clipPath></defs>
      <g clip-path="url(#hingeClip)"><g id="door-leaf-f">${LEAF}</g></g><rect x="0" y="560" width="${JAMB}" height="${FLOOR - 560}" fill="#6E4A30"/>`;
    $("#wallL").innerHTML = w;
  }
  ["kn", "mz"].forEach((id) => { gsap.set(`#${id}-eyes`, { svgOrigin: "0 4" }); });
  gsap.set("#kn-mo", { scaleY: 0.08, transformOrigin: "50% 30%" });

  /* the tiny bag (a small terracotta pouch; its strap is a white charger cable), drawn about its centre in points */
  function bagSVG() {
    return `<path d="M-58 -30 Q-58 -46 -42 -46 L42 -46 Q58 -46 58 -30 L56 38 Q55 50 42 50 L-42 50 Q-55 50 -56 38 Z" fill="#C8603F"/>
      <path d="M-58 -30 Q-58 -46 -42 -46 L42 -46 Q58 -46 58 -30 L58 -4 Q0 14 -58 -4 Z" fill="#A9472C"/>
      <path d="M-44 -20 L44 -20" stroke="#E8C46A" stroke-width="5" stroke-linecap="round"/><rect x="-6" y="-26" width="12" height="16" rx="4" fill="#E8C46A"/>
      <path d="M-40 34 L40 34" stroke="#000" stroke-opacity=".12" stroke-width="6" stroke-linecap="round"/>`;
  }
  /* the orange juice glass (beach, held in its hand), about the grip point, in points (world size 68×120 at the beach scale 0.9) */
  const JUICE = `<path d="M-38 -86 L38 -86 L29 48 L-29 48 Z" fill="#fff" opacity=".6"/>
    <path d="M-35 -60 L35 -60 L29 44 L-29 44 Z" fill="#F5A623"/><path d="M-35 -60 L35 -60" stroke="#FCD46B" stroke-width="5"/>
    <path d="M6 -66 L28 -142 L50 -142" stroke="#E36B4F" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-34" cy="-84" r="24" fill="#F7B733"/><circle cx="-34" cy="-84" r="16" fill="#FCD46B"/>`;
  /* the sunglasses (front view), about the bridge, in points */
  const GLASSES = `<path d="M-150 -36 L150 -36" stroke="#E8C46A" stroke-width="10" stroke-linecap="round"/>
    <rect x="-146" y="-40" width="128" height="86" rx="34" fill="#141414" stroke="#E8C46A" stroke-width="9"/><rect x="18" y="-40" width="128" height="86" rx="34" fill="#141414" stroke="#E8C46A" stroke-width="9"/>
    <path d="M-18 -10 Q0 -22 18 -10" stroke="#E8C46A" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M-120 -18 L-92 -18 M44 -18 L72 -18" stroke="#fff" stroke-opacity=".35" stroke-width="10" stroke-linecap="round"/>`;

  /* ================= the phone character: lib/iphone.js phone + tiny legs / arms (SVG), all in phone points =================
     Origin = the phone's centre (screen 390×844 pt, rim ±206 × ±433). Legs from the bottom edge (hips ±85, 433), 2×100 pt;
     arms from the sides (shoulders ±206, 20), 2×190 pt, cream cartoon gloves; cream sneakers. The face lives on the screen
     (eyes, heavy lids, mouth); props (sunglasses, bag + cable strap) ride in the front layer, so they move with the body. */
  Screens.injectCss();
  ChairoNotif.inject();
  const LIMB = "#2B2B2F", CREAM = "#F2EFE6";
  /* v8 (owner: no tired moaning, it rants angry): the lid line is a V, not flat. ang 0..1 tilts each lid down toward the nose
     (outer end up 18, inner end down 16 at full anger) and fades in thick brows above it, slanted the same way. lid = the
     line's mean height (214 = the old tired half-lid; blinks push it down as before). */
  const lidYs = (lid, ang) => [lid - 18 * ang, lid + 16 * ang];
  const lidD = (lid, ang) => { const [o, i] = lidYs(lid, ang).map(f1); return `M60 ${o} L88 ${o} L172 ${i} L218 ${i} L302 ${o} L330 ${o} L330 414 L60 414 Z`; };
  const lidL = (lid, ang) => { const [o, i] = lidYs(lid, ang).map(f1); return `M88 ${o} L172 ${i} M218 ${i} L302 ${o}`; };
  const browD = (lid, ang) => { const [o, i] = lidYs(214, ang).map((v) => f1(v - 34 - 6 * ang)); return `M92 ${o} L174 ${i} M216 ${i} L298 ${o}`; };
  function makeBot(p, screenExtra) {
    const root = $(`#${p}`);
    root.innerHTML = `<svg class="lb" width="1" height="1">${[0, 1].map((i) => `<path id="${p}-leg${i}" d="" stroke="${LIMB}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <g id="${p}-shoe${i}"><rect x="-30" y="-16" width="76" height="34" rx="17" fill="${CREAM}"/><rect x="-30" y="10" width="76" height="9" rx="4.5" fill="#BDB6A6"/></g>`).join("")}</svg>
      <div class="host" id="${p}-host"></div>
      <svg class="lb" width="1" height="1">
        <path id="${p}-cab" d="" stroke="#F7F7F5" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <g id="${p}-bag" opacity="0">${bagSVG()}<rect x="-62" y="-40" width="16" height="20" rx="4" fill="#F7F7F5"/></g>
        <g id="${p}-juice" opacity="0">${JUICE}</g>
        <g id="${p}-gl" opacity="0">${GLASSES}</g>
        ${[0, 1].map((i) => `<path id="${p}-arm${i}" d="" stroke="${LIMB}" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <g id="${p}-hand${i}"><circle r="31" fill="${CREAM}"/><circle cx="${i ? -22 : 22}" cy="-16" r="13" fill="${CREAM}"/><path d="M-14 12 Q0 20 14 12" stroke="#C9C2B2" stroke-width="4" fill="none" stroke-linecap="round"/></g>`).join("")}
      </svg>`;
    const ph = IPhone.create($(`#${p}-host`), { id: `${p}-ph`, time: "", battery: 64 });
    ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
    // the face: tired dot eyes under heavy lids (clip = everything below the lid line), a flat mouth / a smile
    const face = `<svg class="face" id="${p}-fc" viewBox="0 0 390 844" width="390" height="844" style="position:absolute;inset:0">
        <clipPath id="${p}-ecl"><path id="${p}-lid" d="${lidD(214, 0)}"/></clipPath>
        <g clip-path="url(#${p}-ecl)"><circle cx="130" cy="220" r="34" fill="${CREAM}"/><circle cx="260" cy="220" r="34" fill="${CREAM}"/></g>
        <path id="${p}-lidl" d="${lidL(214, 0)}" stroke="${CREAM}" stroke-width="9" stroke-linecap="round"/>
        <path id="${p}-brow" d="${browD(214, 0)}" stroke="${CREAM}" stroke-width="16" fill="none" stroke-linecap="round" opacity="0"/>
        <path id="${p}-fr" d="M146 340 Q195 304 244 340" stroke="${CREAM}" stroke-width="14" fill="none" stroke-linecap="round" opacity="0"/>
        <rect id="${p}-mo" x="135" y="323" width="120" height="14" rx="7" fill="${CREAM}"/>
        <path id="${p}-sm" d="M138 318 Q195 372 252 318" stroke="${CREAM}" stroke-width="14" fill="none" stroke-linecap="round" opacity="0"/></svg>`;
    // v2 note 2: the shop phone's lock screen carries the missed calls: the iOS Phone app icon (green, white handset) with the
    // red count badge, big enough to read at 720p in the wide (the line: "Četrdeset sedmi poziv danas")
    const missed = p === "botW" && Z.lock.missed ? `<div class="mc" id="${p}-mc"><div class="mc-ic"><svg viewBox="0 0 24 24" width="104" height="104"><path fill="#fff" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg></div><div class="mc-b" id="${p}-mcb">${Z.lock.missed}</div></div>` : "";
    ph.content.innerHTML = `<div class="scr" id="${p}-lk"><div class="wpk k"></div><div class="ld">${Z.lock.date}</div><div class="lt">${Z.lock.time}</div>${missed}</div>
      <div class="scr" id="${p}-fw"><div class="wpk k"></div>${face}</div>${screenExtra || ""}`;
    const sb = ph.root.querySelector(".iph-stb .tm");
    return { p, ph, sb };
  }
  const botW = makeBot("botW");
  const botO = makeBot("botO", `${Screens.flow()}${Screens.done()}`);
  const pushHTML = Z.pushes.map((q, i) => ChairoNotif.html({ id: `pb${i}`, title: q.title, body: q.body, top: 420 })).join("");
  const botB = makeBot("botB", "");
  $("#botB-fw").insertAdjacentHTML("beforeend", pushHTML);

  /* ---- the body model: a state per time → transforms / paths (baked per frame) ---- */
  const LEGL = 200, ARMA = 190, ARMB = 190;
  const HOOK = [206, -430];                  // the "shoulder": the phone's top-right corner the bag strap hangs over
  const HANGL = 500;                         // strap length on the shoulder (corner → bag top): the bag hangs at its hip
  const HIPX = 85, HIPY = 433, SHX = 206, SHY = 20;
  function ik(S, H, a, b, k, pref) {
    // two-bone IK; the elbow bends to the side `pref` (a unit-ish vector), arm straight when out of reach
    const dx = H[0] - S[0], dy = H[1] - S[1], d = Math.max(1e-3, Math.hypot(dx, dy)), dd = Math.min(d, (a + b) * 0.999);
    const ca = clamp((a * a + dd * dd - b * b) / (2 * a * dd), -1, 1), al = Math.acos(ca), base = Math.atan2(dy, dx);
    const c1 = [S[0] + a * Math.cos(base + al), S[1] + a * Math.sin(base + al)], c2 = [S[0] + a * Math.cos(base - al), S[1] + a * Math.sin(base - al)];
    const sc = (q) => (q[0] - S[0]) * pref[0] + (q[1] - S[1]) * pref[1];
    const El = sc(c1) >= sc(c2) ? c1 : c2;
    const Hh = d > dd ? [S[0] + dx / d * (a + b) * 0.999, S[1] + dy / d * (a + b) * 0.999] : H;
    return [El, Hh];
  }
  // a pose: { x, y, s, sx, sy, rot, legs:[{f:[x,y], ext, dir}], arms:[{H, ext, pref}], gl:{mode, at}, bag:{mode, at}, mouth, lid, smile }
  function drawBot(p, st) {
    const out = {};
    out[`#${p}`] = { x: st.x, y: st.y, rotation: st.rot || 0, scaleX: st.s * (st.sx ?? 1), scaleY: st.s * (st.sy ?? 1) };
    st.legs.forEach((lg, i) => {
      const k = i ? 1 : -1, H = [k * HIPX, HIPY], F = lg.f, R = LEGL * lg.ext;
      const d = Math.hypot(F[0] - H[0], F[1] - H[1]);
      let K = [(H[0] + F[0]) / 2, (H[1] + F[1]) / 2];
      if (lg.K) K = lg.K;
      else if (d < R * 0.999) { const b = Math.sqrt((R / 2) ** 2 - (d / 2) ** 2), nx = -(F[1] - H[1]) / d, ny = (F[0] - H[0]) / d, sgn = nx * k >= 0 ? 1 : -1; K = [K[0] + nx * b * sgn, K[1] + ny * b * sgn]; }
      out[`#${p}-leg${i}`] = { attr: { d: lg.ext < 0.02 ? "M0 0" : lg.K ? `M${f1(H[0])} ${f1(H[1])} Q${f1(K[0])} ${f1(K[1])} ${f1(F[0])} ${f1(F[1])}` : `M${f1(H[0])} ${f1(H[1])} L${f1(K[0])} ${f1(K[1])} L${f1(F[0])} ${f1(F[1])}`, "stroke-width": lg.w || 30 }, opacity: lg.ext < 0.02 ? 0 : 1 };
      out[`#${p}-shoe${i}`] = { attr: { transform: `translate(${f1(F[0])} ${f1(F[1])}) rotate(${f1(lg.rot || 0)}) scale(${f1((lg.dir ?? k) * Math.max(0.01, Math.min(1, lg.ext * 1.4)) * (lg.ss || 1) * 100) / 100} ${(Math.max(0.01, Math.min(1, lg.ext * 1.4)) * (lg.ss || 1)).toFixed(2)})` }, opacity: lg.ext < 0.02 ? 0 : 1 };
    });
    st.arms.forEach((am, i) => {
      const k = i ? 1 : -1, S = [k * SHX, SHY], ext = am.ext;
      const Ht = [S[0] + (am.H[0] - S[0]) * ext, S[1] + (am.H[1] - S[1]) * ext];
      const [El, Hh] = ik(S, Ht, ARMA * Math.max(ext, 0.01), ARMB * Math.max(ext, 0.01), k, am.pref || [k, 0.3]);
      out[`#${p}-arm${i}`] = { attr: { d: ext < 0.02 ? "M0 0" : `M${S[0]} ${S[1]} L${f1(El[0])} ${f1(El[1])} L${f1(Hh[0])} ${f1(Hh[1])}` }, opacity: ext < 0.02 ? 0 : 1 };
      out[`#${p}-hand${i}`] = { attr: { transform: `translate(${f1(Hh[0])} ${f1(Hh[1])}) scale(${Math.max(0.01, Math.min(1, ext * 1.3)).toFixed(2)})` }, opacity: ext < 0.02 ? 0 : 1 };
      am._H = Hh;
    });
    out[`#${p}-juice`] = st.juice ? { opacity: 1, attr: { transform: `translate(${f1(st.juice.at[0])} ${f1(st.juice.at[1])}) rotate(${f1(st.juice.rot || 0)})` } } : { opacity: 0, attr: { transform: "translate(0 0)" } };
    const g = st.gl || { mode: "hide" };
    out[`#${p}-gl`] = g.mode === "hide" ? { opacity: 0, attr: { transform: "translate(0 -192) scale(0.3)" } } : { opacity: 1, attr: { transform: `translate(${f1(g.at[0])} ${f1(g.at[1])}) rotate(${f1(g.rot || 0)}) scale(${(g.sc ?? 1).toFixed(3)})` } };
    // the bag (v2 note 7): it hangs from its charger-cable strap with gravity. bag = { H: hold point ("hand" = the right hand),
    // L: strap length (hold → bag top), push 0..1 (bag pushed out against the phone's right side), hook 0..1 (strap looped
    // over the top-right corner), swing (deg, pendulum about the hold point) }. The hang angle is world-down: −rot + swing.
    const b = st.bag || { mode: "hide" };
    if (b.mode === "hide") { out[`#${p}-bag`] = { opacity: 0, attr: { transform: "translate(272 120) rotate(0)" } }; out[`#${p}-cab`] = { opacity: 0, attr: { d: "M0 0" } }; }
    else {
      const hk = b.hook || 0, Hh = st.arms[1]._H || HIP(1).H;
      const Hold = b.H === "hand" ? P2(Hh, HOOK, hk) : b.H;
      const ph = ((b.swing || 0) - (st.rot || 0)) * Math.PI / 180, cs = Math.cos(ph), sn = Math.sin(ph);
      // body-space squash (sx during the turn) acts on the bag too; the hang direction stays world-down
      const R2 = (v) => [v[0] * cs - v[1] * sn, v[0] * sn + v[1] * cs];
      const off = R2([(b.push || 0) * 62, b.L + 46]), C = [Hold[0] + off[0], Hold[1] + off[1]];
      const TL = ((v) => [C[0] + v[0], C[1] + v[1]])(R2([-50, -44])), TR = ((v) => [C[0] + v[0], C[1] + v[1]])(R2([50, -44]));
      out[`#${p}-bag`] = { opacity: 1, attr: { transform: `translate(${f1(C[0])} ${f1(C[1])}) rotate(${f1(ph * 180 / Math.PI)})` } };
      // the strap: in the hand = a taut V to the hand; hooked = the front strand up the phone's edge, over the corner, the back
      // strand down outside it (both straight: the bag's weight pulls them taut)
      const fT = P2(Hold, [HOOK[0] - 14, HOOK[1] + 14], hk), bT = P2(Hold, [HOOK[0] + 14, HOOK[1] + 16], hk), ap = P2(Hold, [HOOK[0] + 4, HOOK[1] - 12], hk);
      out[`#${p}-cab`] = { opacity: 1, attr: { d: `M${f1(TL[0])} ${f1(TL[1])} L${f1(fT[0])} ${f1(fT[1])} Q${f1(ap[0])} ${f1(ap[1])} ${f1(bT[0])} ${f1(bT[1])} L${f1(TR[0])} ${f1(TR[1])}` } };
    }
    // v8: angry = brows down/in + V lids; a closed angry mouth is a frown, an open one is wider (shouting)
    const ang = st.angry || 0, mh = st.mouth ?? 14, frown = ang > 0.5 && !st.smile && mh <= 14.5;
    const mw = 120 + 40 * ang * clamp((mh - 14) / 30, 0, 1);
    out[`#${p}-mo`] = { attr: { height: f1(mh), y: f1(330 - mh / 2), rx: f1(Math.min(24, mh / 2)), width: f1(mw), x: f1(195 - mw / 2) }, opacity: st.smile || frown ? 0 : 1 };
    out[`#${p}-fr`] = { opacity: frown ? 1 : 0 };
    out[`#${p}-sm`] = { opacity: st.smile ? 1 : 0 };
    out[`#${p}-lid`] = { attr: { d: lidD(st.lid ?? 214, ang) } };
    out[`#${p}-lidl`] = { attr: { d: lidL(st.lid ?? 214, ang) }, opacity: (st.lid ?? 214) > 250 ? 0 : 1 };
    out[`#${p}-brow`] = { attr: { d: browD(st.lid ?? 214, ang) }, opacity: Math.round(ang * 100) / 100 };
    return out;
  }
  function bakeBot(p, t0, t1, stateAt) {
    const memo = new Map();
    const at = (t) => { const key = t.toFixed(4); if (!memo.has(key)) memo.set(key, drawBot(p, stateAt(t))); return memo.get(key); };
    const sels = Object.keys(at(t0));
    sels.forEach((sel) => bake(sel, t0, t1, (t) => at(t)[sel], 30));
  }
  // the anchor (ground contact under the feet' centre) → the root position, for a body of hips-height hh and rotation rot
  const rootAt = (A, s, sy, hh, rot) => { const r = (rot || 0) * Math.PI / 180, L = (HIPY + hh) * s * (sy ?? 1); return [A[0] + L * Math.sin(r), A[1] - L * Math.cos(r)]; };
  const toLocal = (W, st) => { const r = -(st.rot || 0) * Math.PI / 180, dx = W[0] - st.x, dy = W[1] - st.y; return [(dx * Math.cos(r) - dy * Math.sin(r)) / (st.s * (st.sx ?? 1)), (dx * Math.sin(r) + dy * Math.cos(r)) / (st.s * (st.sy ?? 1))]; };

  // talking: mouth height on the speaker's own letters (closed in the pauses)
  function mouthOn(ids) {
    const lns = ids.map((id) => T.lines[id]);
    return (t) => {
      for (const l of lns) {
        if (t < l.start || t > l.end - 0.08) continue;
        const tt = l.times;
        let on = false;
        for (let i = 1; i < tt.length; i++) if (t >= tt[i - 1] && t < tt[i]) { on = tt[i] - tt[i - 1] < 0.35; break; }
        if (t >= tt[tt.length - 1]) on = t < tt[tt.length - 1] + 0.12;
        if (on) return 14 + 30 * Math.abs(Math.sin((t - l.start) * 12.5));
      }
      return 14;
    };
  }
  const phoneMouth = mouthOn(["v02", "v03", "v06"]);
  const HIP = (k) => ({ H: [k * 222, 236], ext: 1, pref: [k, -0.2] });
  const HANG = (k, dx) => ({ H: [k * 250 + (dx || 0), 380], ext: 1, pref: [k, 0.2] });
  const standLegs = (hh, ext) => [{ f: [-HIPX - 10, HIPY + hh], ext: ext ?? 1, dir: -1 }, { f: [HIPX + 10, HIPY + hh], ext: ext ?? 1, dir: 1 }];

  /* ---------------- botW: the shop (lying → up → face → legs → arms → bag → sunglasses → turn ... back → hop → walk out) ---------------- */
  /* v2 note 3: no pivot rotation. From lying flat (the slab) it JUMPS: one ballistic arc c.sitUp → c.upLand, flipping upright
     on the way up (in-plane −90° → 0°, power2.inOut) while its screen turns to us (thin → full width, power2.out), the legs
     grow mid-air (c.legs, back.out) and it lands on them upright: a squash (legs bend, body widens) and a springy settle. */
  const JT0 = c.sitUp, JT1 = c.upLand, AIR = JT1 - JT0, JUMPH = 125;   // apex height above the straight line (world px)
  const A0 = [PIV[0] - 4.5, CT], SLABC = [PIV[0] - 86.5, CT - 4.5];
  const landHH = driver([[JT1, 200], [JT1 + 0.08, 138, "power2.out"], [JT1 + 0.36, 200, "back.out(1.7)"]]);
  const landSY = driver([[JT1, 1], [JT1 + 0.08, 0.9, "power2.out"], [JT1 + 0.36, 1, "back.out(2.2)"]]);
  const tiltBag = driver([[c.bag, 0], [c.bag + 0.28, 14, "power2.inOut"], [c.bag + 0.42, 14], [c.bag + 0.7, 0, "power2.inOut"]]);
  const crouchBag = driver([[c.bag, 200], [c.bag + 0.28, 120, "power2.inOut"], [c.bag + 0.42, 120], [c.bag + 0.7, 200, "power2.inOut"]]);
  const GL0 = c.glasses, GLON = c.glassesOn;
  const HANGBAG = [HOOK[0] + 62, HOOK[1] + HANGL + 46];      // the bag's centre when it hangs on the corner (body space)
  const BAGUP = [HOOK[0] + 20, -340];                        // the hand's top point as it hooks the strap over the corner
  const HOOKT = c.bag + 0.62, FALL = 0.22;                   // hooked → the bag slides down the strap (gravity) → swings
  const settle = (t) => (t < HOOKT + FALL ? 0 : 9 * Math.sin((t - HOOKT - FALL) * 11) * Math.exp(-(t - HOOKT - FALL) * 3.2));
  function stateW(t) {
    const s = BS, st = { s, sx: 1, sy: 1, rot: 0, legs: standLegs(200), arms: [HIP(-1), HIP(1)], lid: 214, mouth: phoneMouth(t) };
    const legE = seg(t, c.legs, 0.3, "back.out(1.6)"), armE = seg(t, c.arms, 0.26, "back.out(1.5)");
    let hh = 200 * legE, A = A0.slice(), air = null;
    st.legs = standLegs(hh, Math.max(0.001, legE));
    st.arms = [Object.assign(HIP(-1), { ext: armE }), Object.assign(HIP(1), { ext: armE })];
    if (t < JT1) {
      // in the air: the centre flies on a parabola from the slab's centre to the standing centre; flip + turn on the way up
      const u = clamp((t - JT0) / AIR, 0, 1), c1 = rootAt(A0, s, 1, 200, 0);
      st.rot = -90 * (1 - E("power2.inOut")(clamp(u / 0.78, 0, 1)));
      st.sx = lerp(9 / 82, 1, E("power2.out")(clamp((u - 0.08) / 0.7, 0, 1)));
      // legs tucked up under it while they grow, reaching down for the landing
      st.legs = standLegs(hh * (0.75 + 0.25 * E("sine.in")(u)), Math.max(0.001, legE));
      air = [lerp(SLABC[0], c1[0], E("sine.inOut")(u)), lerp(SLABC[1], c1[1], u) - JUMPH * 4 * u * (1 - u)];
    } else if (t < JT1 + 0.4) {
      hh = landHH(t); st.sy = landSY(t); st.sx = 1 + (1 - st.sy) * 0.7;
      st.legs = standLegs(hh);
    }
    // v8: no tired droop/sigh sink any more: ANGRY from the face on (take-off) until it turns its screen to Kenan (v05)
    st.lid = 214;
    st.angry = seg(t, c.face, 0.2, "power2.out") * (1 - seg(t, c.turn, 0.15));
    [c.face + 0.9, c.sigh + 1.6, L_v03s() - 0.3, c.unfreeze + 0.5].forEach((b) => { const q = (t - b) / 0.2; if (q > 0 && q < 1) st.lid = Math.max(st.lid, 214 + 50 * Math.sin(Math.PI * q)); });
    // v03: the bag. It crouches + leans right, its left hand (screen-right) takes the strap loop off the bag on the counter,
    // lifts the bag by it (held short), hooks the strap over its top-right corner; the bag slides down the strap and swings
    if (t >= c.bag && t < c.bag + 0.8) { st.rot = tiltBag(t); hh = crouchBag(t); st.legs = standLegs(hh); }
    [st.x, st.y] = air || rootAt(A, s, st.sy, hh, st.rot);
    if (t < c.bag + 0.3) {
      if (t >= c.bag) { const bl = toLocal(BAGW, st); st.arms[1] = { H: P2(HIP(1).H, [bl[0], bl[1] - STRAP0 - 46], seg(t, c.bag, 0.28, "power2.inOut")), ext: 1, pref: [1, 0.4] }; }
      st.bag = { mode: "hide" };
    } else if (t < HOOKT) {
      const bl = toLocal(BAGW, st), q = seg(t, c.bag + 0.3, 0.32, "power2.inOut");
      const hp = P2([bl[0], bl[1] - STRAP0 - 46], BAGUP, q); hp[0] += 110 * Math.sin(Math.PI * q);
      st.arms[1] = { H: hp, ext: 1, pref: [1, 0.4] };
      st.bag = { mode: "strap", H: "hand", L: STRAP0, push: 0, hook: 0, swing: -10 * Math.sin(Math.PI * q) };
    } else {
      const k = seg(t, HOOKT, 0.12, "power2.inOut"), f = seg(t, HOOKT, FALL, "power2.in");
      st.bag = { mode: "strap", H: "hand", L: lerp(STRAP0, HANGL, f), push: E("power2.out")(f), hook: k, swing: settle(t) };
      // the hand lets go over the corner and comes back down to the hip (elbow out and down, no fold-back)
      if (t < HOOKT + 0.3) { const q = seg(t, HOOKT, 0.26, "power2.inOut"), hp = P2(BAGUP, HIP(1).H, q); hp[0] += 170 * Math.sin(Math.PI * q); st.arms[1] = { H: hp, ext: 1, pref: [0.5, 1] }; }
    }
    // v04: unzips the bag, takes the sunglasses out and puts them on
    const ON = [0, -192];
    if (t < GL0) st.gl = { mode: "hide" };
    else if (t < GLON + 0.3) {
      const a = seg(t, GL0, 0.2, "power2.inOut"), b2 = seg(t, GL0 + 0.24, 0.32, "power2.inOut"), back = seg(t, GLON, 0.26, "power2.inOut");
      const inBag = [HANGBAG[0] - 12, HANGBAG[1] - 44];
      let H = P2(HIP(1).H, inBag, a); H = P2(H, [ON[0] + 150, ON[1] + 10], b2); H = P2(H, HIP(1).H, back);
      st.arms[1] = { H, ext: 1, pref: [1, 0.2] };
      if (t < GL0 + 0.24) st.gl = { mode: "hide" };
      else if (t < GLON) st.gl = { mode: "hand", at: [H[0] - 150 * b2 + 0 * (1 - b2), H[1] - 10], rot: 18 * (1 - b2), sc: lerp(0.35, 1, b2) };
      else st.gl = { mode: "face", at: ON };
    } else st.gl = { mode: "face", at: ON };
    // v05: turns its screen to Kenan (to our right): a squash in x, then the cut to over his shoulder
    if (t >= c.turn && t < c.wide) st.sx = lerp(1, 0.11, seg(t, c.turn, 0.2, "power2.in"));
    // v06, back in the wide: glasses on, bag on, a content smile; it hops off the counter to the floor and walks out
    if (t >= c.wide) {
      st.smile = !(phoneMouth(t) > 14.5); st.lid = 214;
      const HOPA = [252, FLOOR], WX1 = -95;
      if (t < c.walk0) {
        const pre = seg(t, c.hop - 0.12, 0.12, "power2.out"), fly = seg(t, c.hop, c.land - c.hop, "sine.inOut"), land = Math.sin(Math.PI * seg(t, c.land, 0.14));
        hh = 200 - 60 * pre * (1 - fly) - 40 * Math.sin(Math.PI * fly) * 0 - 50 * land;
        if (t >= c.hop) hh = lerp(140, 200, Math.min(1, fly * 3)) - 30 * Math.sin(Math.PI * fly) - 50 * land;
        A = [lerp(A0[0], HOPA[0], fly), lerp(A0[1], HOPA[1], fly) - 150 * Math.sin(Math.PI * Math.min(1, fly * 1.08))];
        st.rot = -10 * Math.sin(Math.PI * fly);
        st.legs = standLegs(hh);
        if (t >= c.hop && fly < 1) st.legs = [{ f: [-HIPX + 20, HIPY + hh - 20], ext: 1, dir: -1 }, { f: [HIPX + 20, HIPY + hh - 40], ext: 1, dir: 1 }];
        st.arms = [{ H: P2(HIP(-1).H, [-300, -120], Math.sin(Math.PI * fly)), ext: 1, pref: [-1, 0.2] }, { H: P2(HIP(1).H, [300, -120], Math.sin(Math.PI * fly)), ext: 1, pref: [1, 0.2] }];
      } else {
        // the walk: front-facing, a quick little stride to the left (ne-dodje-b's planted steps, small): the stance foot keeps its
        // world spot (moves right in body space as the body goes left), the swing foot lifts and passes it
        const D = c.walk1 - c.walk0, n = c.nSteps, u = clamp((t - c.walk0) / D, 0, 1), X = lerp(HOPA[0], WX1, u);
        const stride = (HOPA[0] - WX1) / BS / n;                 // local units per step
        const ph = clamp(u * n, 0, n), k = Math.min(n - 1, Math.floor(ph)), q = ph - k;
        const swing = k % 2, A2 = stride / 2;
        hh = 192 + 8 * Math.cos(2 * Math.PI * q);
        const feet = [0, 0].map((_, i) => (i === swing ? { x: lerp(A2, -A2, E("sine.inOut")(q)), lift: 46 * Math.sin(Math.PI * q) } : { x: lerp(-A2, A2, q), lift: 0 }));
        st.legs = feet.map((f, i) => ({ f: [(i ? 1 : -1) * HIPX * 0.7 + f.x, HIPY + hh - f.lift], ext: 1, dir: -1 }));
        A = [X, FLOOR];
        st.rot = 3 * Math.sin(Math.PI * ph);
        const sw = 34 * Math.sin(Math.PI * ph);
        st.arms = [HANG(-1, sw), HANG(1, -sw)];
      }
      [st.x, st.y] = rootAt(A, s, st.sy, hh, st.rot);
      // the bag on its strap: trails the hop (it moves left + down → the bag lags to the right), swings out on the landing,
      // then trails the walk a little and sways with each step (world-down hang already counters the body's lean)
      if (st.bag && st.bag.mode === "strap") {
        const fly = seg(t, c.hop, c.land - c.hop, "sine.inOut"), dl = t - c.land;
        let sw = -12 * Math.sin(Math.PI * fly) + (dl > 0 ? 10 * Math.sin(dl * 12) * Math.exp(-dl * 4) : 0);
        if (t >= c.walk0) { const u = clamp((t - c.walk0) / (c.walk1 - c.walk0), 0, 1); sw += -5 * E("power2.out")(Math.min(1, u * 4)) + 5 * Math.sin(Math.PI * u * c.nSteps); }
        st.bag.swing = sw;
      }
    }
    return st;
  }
  function L_v03s() { return T.lines.v03.start; }
  // visibility: the slab (lying, edge-on) until the jump; from its first frame the bot takes over in the slab's exact pose
  gsap.set("#botW", { autoAlpha: 0 });
  tl.set("#botW", { autoAlpha: 1 }, JT0);
  tl.set("#slab", { autoAlpha: 0 }, JT0);
  // the buzz: the slab jitters, the screen edge glows, the vibrate marks flick
  c.buzz.forEach((b) => {
    tl.fromTo("#slab", { x: 0 }, { x: 3, duration: 0.04, repeat: 9, yoyo: true, ease: "sine.inOut", ...IR }, b);
    tl.set("#slab", { x: 0 }, b + 0.42);
    tl.fromTo("#vib", { opacity: 0 }, { opacity: 1, duration: 0.05, ...IR }, b);
    tl.to("#vib", { opacity: 0, duration: 0.1 }, b + 0.38);
  });
  bakeBot("botW", JT0, c.walk1 + 0.05, stateW);
  tl.set("#bagW", { autoAlpha: 0 }, c.bag + 0.3);
  tl.set("#botW", { autoAlpha: 0 }, c.walk1 + 0.06);
  // the face: the lock screen (14:32) fades, the face fades in; the sunglasses on top are props, not screen
  gsap.set(["#botW-fw", "#botO-fw"], { autoAlpha: 0 });
  tl.fromTo("#botW-fw", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ...IR }, c.face);
  tl.fromTo("#botW-lk", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ...IR }, c.face);
  // v3 note 2: the "47" badge beat is gone (config.lock has no `missed`, so no icon/badge is drawn); the face comes on at the landing
  // door: pushed open as it reaches it (the leaf folds to its left hinge), shuts behind it
  // v4: both leaves (the shop's, and its hinge strip in front of the phone in #wallL) swing together
  gsap.set(["#door-leaf", "#door-leaf-f"], { svgOrigin: "10 0" });
  tl.fromTo(["#door-leaf", "#door-leaf-f"], { scaleX: 1 }, { scaleX: LEAF_OPEN, svgOrigin: "10 0", duration: 0.32, ease: "power2.out", ...IR }, c.door);
  tl.to(["#door-leaf", "#door-leaf-f"], { scaleX: 1, svgOrigin: "10 0", duration: 0.45, ease: "power2.inOut" }, c.doorShut);

  /* ---------------- the shop camera (one continuous camera; target world point at the frame centre) ---------------- */
  const cam = (wx, wy, s) => ({ x: -(wx - 540) * s, y: -(wy - 960) * s, scale: s });
  const F0 = cam(520, 930, 1.1), F1 = cam(560, 950, 1.2), F2 = cam(430, 900, 2.1), F2b = cam(428, 892, 2.16),
    F3 = cam(630, 860, 1.6), F4 = cam(520, 880, 1.8), F5 = cam(640, 860, 1.75), F5b = cam(636, 856, 1.8),
    F6 = cam(470, 960, 1.15), F6b = cam(430, 980, 1.12);
  // v3 note 1: shot 1 = one continuous shot. v2 sat on the CSS default (scale 1) until "Usred", then the immediateRender:false
  // tween snapped to F0 (1.1×) = a visible punch-in. Now the camera is AT F0 from frame 0 and makes ONE slow eased push to F1
  // across the whole hook line (0 → c.stop); no other move until the jump.
  gsap.set("#cam", F0);
  move("#cam", F0, F1, 0, c.stop, "sine.inOut");
  move("#cam", F1, F2, c.camRe, 0.55, "power2.inOut");
  // v8: v02 now starts mid-jump, so the pull-out is timed from the landing (c.camOut = upLand + 0.45, where v7 had it)
  move("#cam", F2, F2b, c.camRe + 0.55, c.camOut - c.camRe - 0.55);
  move("#cam", F2b, F3, c.camOut, 0.8, "power2.inOut");
  move("#cam", F3, F4, c.bag - 0.5, 0.6, "power2.inOut");
  move("#cam", F4, F5, c.camK, 0.6, "power2.inOut");
  move("#cam", F5, F5b, c.camK + 0.6, c.turn - c.camK - 0.6);
  tl.set("#cam", F6, c.wide);
  move("#cam", F6, F6b, c.wide, c.beach + c.beachD - c.wide);

  /* ================= 1. hook boxes (the spoken words, word for word) ================= */
  {
    const fill = (sel, lines, pre) => { let k = 0; $(sel).innerHTML = lines.map((ln) => `<div class="ln">${ln.split(" ").map((w) => `<span class="w" id="${pre}${k++}">${w}</span>`).join(" ")}</div>`).join(""); return k; };
    const na = fill("#hook-a", Z.hookA, "ha"), nb = fill("#hook-b", Z.hookB, "hb");
    tl.set("#ha0", { opacity: 1 }, 0);
    for (let i = 1; i < na; i++) tl.fromTo(`#ha${i}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out", ...IR }, c.hookA[i]);
    tl.to("#hookbox", { opacity: 0, duration: 0.08 }, c.hookSwap - 0.06);
    gsap.set("#hookbox2", { opacity: 0 });
    tl.set("#hookbox2", { opacity: 1 }, c.hookSwap);
    for (let i = 0; i < nb; i++) tl.fromTo(`#hb${i}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out", ...IR }, c.hookB[i]);
    tl.to("#hookbox2", { opacity: 0, duration: 0.12, ease: "power1.out" }, c.hookOut);
  }

  /* ================= Kenan + Mirza ================= */
  // the cut: real strokes with the cordless trimmer up the side of Mirza's head (up against the grain → flick out → back down);
  // freeze when the phone sits up (hand lifted off the head); faster, nervous strokes on v04; strokes on to the beach
  {
    const H0 = [776, 852], H1 = [762, 792], H2 = [806, 776], EL = toK([826, 930]);
    const stroke = (t, per) => { const q = ((t % per) + per) % per / per;
      if (q < 0.55) return P2(H0, H1, E("sine.inOut")(q / 0.55));
      if (q < 0.75) return P2(H1, H2, E("power2.out")((q - 0.55) / 0.2));
      return P2(H2, H0, E("sine.inOut")((q - 0.75) / 0.25)); };
    const OFF = [812, 800];
    const handAt = (t) => {
      if (t < c.freeze) return stroke(t, 0.72);
      const hf = stroke(c.freeze, 0.72);
      if (t < c.unfreeze) return P2(hf, OFF, seg(t, c.freeze, 0.25, "power2.out"));
      const hs = stroke(t - c.unfreeze, 0.5);
      return P2(OFF, hs, seg(t, c.unfreeze, 0.2, "power2.inOut"));
    };
    const rotAt = (t) => { const h = handAt(t); return -45 + (h[0] - H0[0]) * 0.35; };
    bake("#kn-aR", 0, c.beach + 0.6, (t) => { const h = toK(handAt(t)); return { attr: { d: armPath(SH.R, [EL[0] + (h[0] - toK(H0)[0]) * 0.4, EL[1] + (h[1] - toK(H0)[1]) * 0.4], h) } }; }, 30);
    bake("#kn-aR-h", 0, c.beach + 0.6, (t) => { const h = toK(handAt(t)); return { attr: { transform: `translate(${h[0].toFixed(1)} ${h[1].toFixed(1)})` } }; }, 30);
    bake("#kn-cl", 0, c.beach + 0.6, (t) => ({ attr: { transform: `rotate(${rotAt(t).toFixed(1)}) scale(.62)` } }), 30);
  }
  gsap.set(["#kn-head", "#mz-head"], { svgOrigin: "0 120" });
  const head = (id, r, t, d) => tl.to(`#${id}-head`, { rotation: r, duration: d ?? 0.3, ease: "power2.inOut" }, t);
  const iris = (id, x, y, t, d) => tl.to(`.${id}-iris`, { x, y, duration: d ?? 0.16, ease: "power2.out" }, t);
  // cutting: both look at the work (Kenan down-left at the temple, Mirza ahead)
  iris("kn", -4, 4, 0, 0.01); head("kn", -3, 0, 0.01);
  // the stare: heads turn to the counter, brows up, eyes wide
  head("kn", -8, c.stare); iris("kn", -7, 2, c.stare);
  move("#kn-brows", { y: 0 }, { y: -6 }, c.stare, 0.25, "power2.out");
  head("mz", -6, c.stare + 0.08); iris("mz", -7, 1, c.stare + 0.08);
  move("#mz-brows", { y: 0 }, { y: -6 }, c.stare + 0.08, 0.25, "power2.out");
  // v04: Kenan panics (brows worried, mouth on his line, back to cutting, eyes darting phone ↔ work)
  iris("kn", -4, 4, c.unfreeze, 0.15); iris("kn", -7, 2, c.unfreeze + 0.6, 0.12);
  move("#kn-brows", { y: -6 }, { y: -9 }, c.unfreeze, 0.2, "power2.out");
  // the walk out: both follow it to the door
  iris("kn", -8, 3, c.hop, 0.2); head("kn", -10, c.walk0, 0.4);
  iris("mz", -8, 3, c.hop + 0.05, 0.2); head("mz", -9, c.walk0 + 0.05, 0.4);
  {
    const up = document.querySelector("#kn-head path[stroke='#6E3E32']"), lo = document.querySelector("#kn-head path[fill='#B96F5E']");
    const MU = { n: "M-15 63 Q0 66 15 63", f: "M-15 68 Q0 60 15 68", o: "M-12 62 Q0 58 12 62" };
    const ML = { n: "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z", f: "M-10 68 Q0 73.5 10 68 Q0 70 -10 68 Z", o: "M-12 66 Q0 80 12 66 Q0 70 -12 66 Z" };
    const mouth = (a, b, t, d) => { if (!up || !lo) return; tl.fromTo(up, { attr: { d: MU[a] } }, { attr: { d: MU[b] }, duration: d, ease: "power2.inOut", ...IR }, t); tl.fromTo(lo, { attr: { d: ML[a] } }, { attr: { d: ML[b] }, duration: d, ease: "power2.inOut", ...IR }, t); };
    mouth("n", "o", c.stare + 0.05, 0.25);     // a stunned little "o"
    mouth("o", "f", c.unfreeze - 0.1, 0.15);   // worried for his line (the talking mouth opens over it)
  }
  const blink = (id, t) => { tl.fromTo(`#${id}-eyes`, { scaleY: 1 }, { scaleY: 0.08, duration: 0.067, ease: "power1.in", ...IR }, t); tl.fromTo(`#${id}-eyes`, { scaleY: 0.08 }, { scaleY: 1, duration: 0.1, ease: "power1.out", ...IR }, t + 0.1); };
  [1.3, 3.2, c.legs + 1.6, T.lines.v03.start + 0.4, c.land + 0.3].forEach((t) => blink("kn", t));
  [0.6, 2.6, c.face + 1.2, T.lines.v02.end - 0.4, c.walk0 + 0.5].forEach((t) => blink("mz", t));
  (function talk(sel, ids) {
    const lns = ids.map((id) => T.lines[id]);
    const on = (t) => lns.some((l) => { const tt = l.times; if (t < l.start || t > l.end - 0.12) return false; for (let i = 1; i < tt.length; i++) if (t >= tt[i - 1] && t < tt[i]) return tt[i] - tt[i - 1] < 0.35; return t < tt[tt.length - 1] + 0.1; });
    lns.forEach((l) => bake(sel, l.start, l.end + 0.05, (t) => ({ scaleY: on(t) ? 0.3 + 0.7 * Math.abs(Math.sin((t - l.start) * 13.5)) : 0.08 }), 30));
  })("#kn-mo", ["v04"]);

  /* ================= 3. over Kenan's shoulder: the phone shows the app on its screen ================= */
  {
    // background: the shop wall to the left of the chair (the door edge, the clock), the counter top; Kenan's back (front layer)
    let s = `<rect width="1080" height="1920" fill="#AFC4A3"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 120 - 40}" y="0" width="60" height="1920" fill="#fff" opacity=".045"/>`).join("")}
      <rect x="0" y="0" width="90" height="1520" fill="#6E4A30"/><rect x="90" y="0" width="12" height="1520" fill="#000" opacity=".12"/>
      <g transform="translate(250 190) scale(1.3)"><circle r="96" fill="#5E4330"/><circle r="84" fill="#FAF7EF"/>
        ${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-78" width="6" height="${i % 3 ? 10 : 18}" rx="3" fill="#2A2A2A" transform="rotate(${i * 30})"/>`).join("")}
        <rect x="-6" y="-46" width="12" height="54" rx="6" fill="#1E1E1E" transform="rotate(${(14 * 60 + 33) * 0.5})"/><rect x="-4" y="-70" width="8" height="78" rx="4" fill="#1E1E1E" transform="rotate(${33 * 6})"/><circle r="9" fill="#B98A2E"/></g>
      <rect x="860" y="120" width="420" height="1500" rx="200" fill="#7A5236"/><rect x="880" y="140" width="400" height="1460" rx="190" fill="#C9D6CC"/>
      <rect x="0" y="1520" width="1080" height="400" fill="#6B4A31"/><rect x="0" y="1520" width="1080" height="34" fill="#B98A5E"/><rect x="0" y="1520" width="1080" height="9" fill="#fff" opacity=".22"/>
      <rect x="0" y="1554" width="1080" height="18" fill="#000" opacity=".18"/>`;
    $("#ots-svg").innerHTML = s;
    // Kenan from behind (his back of the head, quiff, ears, neck, the mustard shoulders), big in the lower right
    const [hl, hd] = KEN.hairColor;
    $("#ots-fg").innerHTML = `<g transform="translate(930 1520)">
      <path d="M-330 420 C-330 250 -250 170 -120 150 L120 150 C250 170 330 250 330 420 Z" fill="${KEN.top[1]}"/><path d="M-330 420 C-330 250 -250 170 -120 150 L-20 150 C-150 190 -230 280 -240 420 Z" fill="${KEN.top[0]}"/>
      <rect x="-62" y="40" width="124" height="140" rx="40" fill="${KEN.skin[1]}"/>
      <ellipse cx="-118" cy="-40" rx="26" ry="40" fill="${KEN.skin[1]}"/><ellipse cx="118" cy="-40" rx="26" ry="40" fill="${KEN.skin[1]}"/>
      <path d="M-116 -40 C-120 -150 -70 -210 0 -212 C70 -210 120 -150 116 -40 C112 20 70 70 0 74 C-70 70 -112 20 -116 -40 Z" fill="${hd}"/>
      <path d="M-104 -70 C-100 -160 -50 -200 0 -200 C40 -200 80 -180 96 -130 C60 -170 -40 -170 -104 -70 Z" fill="${hl}" opacity=".85"/>
      <path d="M-100 20 C-60 60 60 60 100 20 C80 60 40 78 0 80 C-40 78 -80 60 -100 20 Z" fill="${KEN.skin[1]}" opacity=".6"/></g>`;
  }
  // the phone over the counter (anchor = its feet on the counter top), scale 1.2: screen text at true app proportions
  const OA = [470, 1528], OS = 1.2, B = Z.booking, G = Screens.GEO;
  {
    const sb = botO.sb; sb.textContent = B.statusTime;
    const screens = ["#flow", "#done"];
    gsap.set(screens, { autoAlpha: 0 });
    gsap.set("#botO-lk", { autoAlpha: 0 });
    const touch = document.createElement("div"); touch.id = "touch";
    const ripple = document.createElement("div"); ripple.id = "ripple";
    const touchD = document.createElement("div"); touchD.id = "touchD";
    botO.ph.screen.append(touch, ripple, touchD);
    gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
    function touchTap(t, x, y, btn) {
      tl.set(touch, { x, y }, t - 0.12);
      tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", ...IR }, t - 0.12);
      tl.to(touch, { scale: 0.82, duration: 0.06, ease: "power2.out" }, t - 0.03);
      if (btn) tl.fromTo(btn, { scale: 1 }, { scale: 0.965, duration: 0.06, ease: "power2.out", ...IR }, t - 0.03);
      tl.to(touch, { scale: 1.1, opacity: 0, duration: 0.2, ease: "power2.out" }, t + 0.05);
      tl.set(ripple, { x, y }, t + 0.02);
      tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", ...IR }, t + 0.02);
      if (btn) tl.fromTo(btn, { scale: 0.965 }, { scale: 1, duration: 0.25, ease: "back.out(2)", ...IR }, t + 0.05);
    }
    function drag(t, dur, x0, y0, x1, y1) {
      const touchD = document.createElement("div"); touchD.className = "touchD"; touchD.id = "touchD" + Math.round(t * 1000);
      botO.ph.screen.append(touchD); gsap.set(touchD, { xPercent: -50, yPercent: -50, opacity: 0 });
      tl.set(touchD, { x: x0, y: y0 }, t - 0.14);
      tl.fromTo(touchD, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.12, ease: "power2.out", ...IR }, t - 0.14);
      tl.fromTo(touchD, { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power1.inOut", ...IR }, t);
      tl.fromTo(touchD, { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 1.15, duration: 0.16, ease: "power2.out", ...IR }, t + dur);
    }
    const flip = (target, prop, from, to, t) => tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, ...IR }, t);
    const OUT = 0.12, IN = 0.24;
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
    const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); const sc = 1 - (1 - 140 / 196) * away; return { x: -off * G.card.step, scale: sc, opacity: 1 - 0.5 * away }; };
    gsap.set("#bc0", cardPose(0, 0)); gsap.set("#bi0", { opacity: 1 }); gsap.set("#bd0", { width: 18, opacity: 1 });
    // 1/3: Kenan (rises in with the turn: Screens.reveal, items pre-hidden)
    const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
    Screens.reveal(tl, "#flow", c.ots + 0.02, { items: [["#title", 0.02], ["#b-barber", 0.08], [".cta", 0.14]], y: 16, dur: 0.3 });
    tl.set(sb, { opacity: 1 }, c.ots);
    // Nastavi → 2/3: the service drum rolls Klasično → Fade
    touchTap(c.tap1, 195, 785, "#cta");
    const S2 = stepChange(c.tap1 + 0.04, "b-barber", "b-service", 2);
    flip(t1, "visibility", "inherit", "hidden", S2);
    const t2a = titleEl("#tl0", [{ mark: B.title[0] }, B.title[1]], true), t2b = titleEl("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
    const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
    function rowPose(row, pos, h) {
      const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
      const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
      return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
    }
    function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const q = rowPose(i, pos, h); gsap.set(`#${id}${i}`, q.row); gsap.set(`#${id}${i}l`, q.label); } }
    function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
    const svD = 0.18, svS = 0.2, svEnd = c.svc + svD;
    const spos = driver([[c.svc, B.serviceStart], [svEnd, B.servicePick + 0.4, "power1.in"], [svEnd + svS, B.servicePick, "power3.out"]]);
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    drag(c.svc, svD, 200, 560, 200, 420);
    rollDrum("sv", B.services.length, spos, S2, svEnd + svS, G.service.row);
    flip(t2b, "visibility", "hidden", "inherit", svEnd + svS * 0.5);
    // Nastavi → 3/3: the day drum Danas → Utorak, the time drum → 17:00; the button "Zakaži · 15 KM"
    touchTap(c.tap2, 195, 785, "#cta");
    const S3 = stepChange(c.tap2 + 0.04, "b-service", "b-time", 3);
    flip("#cta0", "opacity", 1, 0, S3); flip("#cta1", "opacity", 0, 1, S3);
    const when = (d, hm) => [B.days[d].phrase[1], " u ", { mark: hm }];
    const tA = titleEl("#tl2", [B.days[0].phrase[1]], true), tB = titleEl("#tl2", when(B.dayPick, B.timesPick[B.timePick]), true);
    flip(tA, "visibility", "hidden", "inherit", S3);
    gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
    poseDrum("dw", B.days.length, 0, G.day.row);
    poseDrum("tb", B.timesPick.length, 0, G.time.row);
    const dD = 0.2, dS = 0.14;
    const dpos = driver([[c.day, 0], [c.day + dD, B.dayPick + 0.35, "power1.in"], [c.day + dD + dS, B.dayPick, "power3.out"]]);
    drag(c.day, dD, 95, 560, 95, 420);
    rollDrum("dw", B.days.length, dpos, S3, c.day + dD + dS, G.day.row);
    const tpos = driver([[c.time, 0], [c.time + dD, B.timePick + 0.35, "power1.in"], [c.time + dD + dS, B.timePick, "power3.out"]]);
    drag(c.time, dD, 290, 560, 290, 430);
    rollDrum("tb", B.timesPick.length, tpos, S3, c.time + dD + dS, G.time.row);
    const tset = c.time + dD + dS * 0.5;
    flip(tA, "visibility", "inherit", "hidden", tset); flip(tB, "visibility", "hidden", "inherit", tset);
    const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
    $("#fn0").textContent = `${B.days[B.dayPick].long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
    gsap.set("#fn0", { opacity: 0 });
    tl.fromTo("#fn0", { opacity: 0 }, { opacity: 1, duration: 0.15, ...IR }, tset);
    // Zakaži → Zakazano (Screens.reveal: items hidden before the screen shows)
    touchTap(c.tapZ, 195, 785, "#cta");
    tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.16, ease: "power3.out", ...IR }, c.done);
    Screens.reveal(tl, "#done", c.done);
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", ...IR }, c.done + 0.24);
    // v06: the face again, the sunglasses slide down
    tl.fromTo("#done", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ...IR }, c.faceBack);
    tl.fromTo("#botO-fw", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ...IR }, c.faceBack);
    tl.set(sb, { opacity: 0 }, c.faceBack);
  }
  function stateO(t) {
    const st = { s: OS, sx: lerp(0.11, 1, seg(t, c.ots, 0.22, "power2.out")), sy: 1, rot: 0, legs: standLegs(200), arms: [HIP(-1), HIP(1)], lid: 214, mouth: phoneMouth(t), smile: t >= c.faceBack && !(phoneMouth(t) > 14.5) };
    // "Čero.": its left hand (screen-right) opens toward the screen, presenting; back to the hip as the flow runs
    const pr = seg(t, c.ots + 0.1, 0.25, "power2.out") * (1 - seg(t, c.tap1 - 0.2, 0.25, "power2.inOut"));
    st.arms[1] = { H: P2(HIP(1).H, [300, -40], pr), ext: 1, pref: [1, 0.3] };
    // a little weight shift (alive), feet planted
    st.rot = 1.2 * Math.sin((t - c.ots) * 2.4);
    [st.x, st.y] = rootAt(OA, OS, 1, 200, st.rot);
    // sunglasses: on the face at the cut, pushed up onto its top edge as it finishes the turn; back down on faceBack
    const up = seg(t, c.ots + 0.02, 0.25, "power2.out") * (1 - seg(t, c.faceBack, 0.25, "power2.inOut"));
    st.gl = { mode: "face", at: [0, lerp(-192, -452, up)], rot: lerp(0, -5, up), sc: lerp(1, 0.92, up) };
    st.bag = { mode: "strap", H: HOOK, L: HANGL, push: 1, hook: 1, swing: 0 };
    return st;
  }
  bakeBot("botO", c.ots - 0.02, c.wide + 0.02, stateO);
  tl.set("#ots", { visibility: "inherit" }, c.ots);
  tl.set("#ots", { visibility: "hidden" }, c.wide);
  move("#ots-svg", { scale: 1, transformOrigin: "540px 900px" }, { scale: 1.03, transformOrigin: "540px 900px" }, c.ots, c.wide - c.ots);

  /* ================= 5. the beach (soft dissolve on "Ne mora."), "Novi termin" banners, the glass CTA over it ================= */
  const BR = { x: 470, y: 820, s: 0.9, rot: -13 };
  {
    const r = BR.rot * Math.PI / 180, W = (lx, ly) => [BR.x + BR.s * (lx * Math.cos(r) - ly * Math.sin(r)), BR.y + BR.s * (lx * Math.sin(r) + ly * Math.cos(r))];
    const bot = W(0, 433), seatY = bot[1] + 14;
    let s = `<rect width="1080" height="1920" fill="#BFE3F0"/><circle cx="860" cy="300" r="92" fill="#FFD36E"/><circle cx="860" cy="300" r="128" fill="#FFD36E" opacity=".25"/>
      <g id="clouds"><path d="M110 250 Q130 205 180 215 Q205 175 255 195 Q300 185 305 230 Q335 240 320 262 L120 262 Q95 258 110 250 Z" fill="#fff" opacity=".9"/>
        <path d="M560 160 Q575 130 610 138 Q630 112 665 126 Q695 122 698 150 Q718 156 708 172 L570 172 Q552 168 560 160 Z" fill="#fff" opacity=".85"/></g>
      <rect x="0" y="700" width="1080" height="290" fill="#3FA7C4"/><rect x="0" y="700" width="1080" height="10" fill="#fff" opacity=".25"/>
      <g id="waves">${Array.from({ length: 5 }, (_, j) => Array.from({ length: 12 }, (_, i) => `<path d="M${i * 220 - 220 + (j % 2) * 110} ${740 + j * 50} q30 -12 60 0" stroke="#fff" stroke-opacity="${0.35 - j * 0.03}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")).join("")}</g>
      <path id="foam" d="M-40 990 Q120 968 280 990 T600 990 T920 990 T1240 990 L1240 1030 L-40 1030 Z" fill="#F7F4EC"/>
      <rect x="0" y="1020" width="1080" height="900" fill="#EAD3A2"/><rect x="0" y="1020" width="1080" height="60" fill="#D9BD86" opacity=".6"/>
      ${[[120, 1500], [880, 1640], [300, 1760], [700, 1440], [960, 1300]].map(([x, y]) => `<path d="M${x} ${y} q14 -8 28 0" stroke="#C9A96E" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}
      <g transform="translate(150 0)"><rect x="-7" y="560" width="14" height="${seatY + 140 - 560}" rx="7" fill="#F2EFE6"/>
        <path d="M-210 600 Q0 440 210 600 Z" fill="#E36B4F"/><path d="M-70 600 Q0 452 70 600 Z" fill="#F2EFE6"/><path d="M-210 600 Q-140 578 -70 600 Q0 578 70 600 Q140 578 210 600" fill="#C9553C"/></g>
      <ellipse cx="${bot[0] + 150}" cy="${seatY + 150}" rx="330" ry="26" fill="#000" opacity=".08"/>`;
    // the tiny lounger: backrest under the phone (same lean), the seat to the right where its legs rest, white wood
    const bk = [W(-250, -470), W(250, -470), W(250, 433), W(-250, 433)];
    s += `<path d="M${bk.map((q) => q.map((v) => v.toFixed(1)).join(" ")).join(" L")} Z" fill="#F7F4EC" stroke="#D9D3C4" stroke-width="6" stroke-linejoin="round"/>
      ${[-300, -150, 0, 150, 300].map((ly) => { const a = W(-240, ly), b = W(240, ly); return `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="#E2DCCD" stroke-width="6"/>`; }).join("")}
      <rect x="${(bk[3][0] - 10).toFixed(1)}" y="${seatY.toFixed(1)}" width="520" height="34" rx="12" fill="#F7F4EC" stroke="#D9D3C4" stroke-width="6"/>
      <rect x="${(bk[3][0] + 10).toFixed(1)}" y="${(seatY + 34).toFixed(1)}" width="16" height="110" fill="#D9D3C4"/><rect x="${(bk[3][0] + 480).toFixed(1)}" y="${(seatY + 34).toFixed(1)}" width="16" height="110" fill="#D9D3C4"/>`;
    $("#beach-svg").innerHTML = s;
    // in front: the juice on a little side table (orange juice, a straw, a slice of orange) and the bag on the sand
    // in front: the bag on the sand, its cable strap (v2: the juice is in its hand, no side table)
    $("#beach-fg").innerHTML = `
      <g transform="translate(${(bk[3][0] - 60).toFixed(1)} ${(seatY + 120).toFixed(1)}) scale(.9) rotate(-6)">${bagSVG()}</g>
      <path d="M${(bk[3][0] - 106).toFixed(1)} ${(seatY + 86).toFixed(1)} C${(bk[3][0] - 140).toFixed(1)} ${(seatY + 20).toFixed(1)} ${(bk[3][0] - 10).toFixed(1)} ${(seatY + 10).toFixed(1)} ${(bk[3][0] - 14).toFixed(1)} ${(seatY + 86).toFixed(1)}" stroke="#F7F7F5" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    botB.sb.textContent = Z.beachLock.time;
    const seatL = (x) => { const dx = x - BR.x, dy = seatY - 6 - BR.y; return [(dx * Math.cos(-r) - dy * Math.sin(-r)) / BR.s, (dx * Math.sin(-r) + dy * Math.cos(-r)) / BR.s]; };
    function stateB(t) {
      const br = Math.sin((t - c.beach) * 2.2);
      const st = { x: BR.x, y: BR.y - 2 * br, s: BR.s, sx: 1, sy: 1, rot: BR.rot, lid: 214, mouth: 14, smile: true };
      /* v2 note 1: a relaxed lounge. Knees softly up, the legs heavier (44 pt), resting along the seat to the right with the
         ankles crossed (the right foot over the left), sneakers toes-up; the left arm rests on the lounger's edge, the right hand
         holds the orange juice up by its chest (glass upright in the world). Nothing above the top corners (no "ears"). */
      const toB = (wx, wy) => { const dx = wx - BR.x, dy = wy - BR.y; return [(dx * Math.cos(-r) - dy * Math.sin(-r)) / BR.s, (dx * Math.sin(-r) + dy * Math.cos(-r)) / BR.s]; };
      const sY = seatY - 6, bob = 3 * br;
      st.legs = [
        { f: toB(812, sY + 2), K: toB(738, sY - 210 + bob), ext: 1, dir: 1, w: 44, rot: -58, ss: 1.12 },
        { f: toB(836, sY - 24), K: toB(772, sY - 236 + bob), ext: 1, dir: 1, w: 44, rot: -44, ss: 1.12 },
      ];
      const sip = Math.sin((t - c.beach) * 1.6);
      const Hj = [360, 40 + 6 * sip];
      st.arms = [{ H: [-262, 262], ext: 1, pref: [-1, 0.6] }, { H: Hj, ext: 1, pref: [0.2, 1] }];
      st.juice = { at: [Hj[0] + 2, Hj[1] - 6], rot: -BR.rot };
      st.gl = { mode: "face", at: [0, -192] };
      st.bag = { mode: "hide" };
      return st;
    }
    bakeBot("botB", c.beach - 0.02, TOTAL, stateB);
    gsap.set("#botB-lk", { autoAlpha: 0 }); gsap.set("#botB-fw", { autoAlpha: 1 });
    tl.set("#beach", { visibility: "inherit" }, c.beach);
    tl.fromTo("#beach", { opacity: 0 }, { opacity: 1, duration: c.beachD, ease: "power1.inOut", ...IR }, c.beach);
    // the sea moves (seamless: each wave row drifts one 220 px period over 4 s, linear), clouds drift
    const n = Math.max(1, Math.floor((TOTAL - c.beach) / 4) + 1);
    tl.fromTo("#waves", { x: 0 }, { x: 220, duration: 4, ease: "none", repeat: n, ...IR }, c.beach);
    tl.fromTo("#foam", { x: 0 }, { x: -320 * 0.5, duration: TOTAL - c.beach, ease: "none", ...IR }, c.beach);
    tl.fromTo("#clouds", { x: 0 }, { x: 40, duration: TOTAL - c.beach, ease: "none", ...IR }, c.beach);
    move("#beach-svg", { scale: 1.04, transformOrigin: "540px 820px" }, { scale: 1, transformOrigin: "540px 820px" }, c.beach, TOTAL - c.beach);
    // the banners: each lands at the top of the stack, the older ones slide down one card (96 pt)
    [c.ban1, c.ban2, c.ban3].forEach((tb, i) => {
      ChairoNotif.arrive(tl, `#pb${i}`, tb);
      for (let j = 0; j < i; j++) tl.fromTo(`#pb${j}`, { y: 96 * (i - 1 - j) }, { y: 96 * (i - j), duration: 0.3, ease: "power2.out", ...IR }, tb);
    });
  }

  /* ================= subtitles (story lines; the app talks for itself) ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a0, b0, text, id], i) => {
      let a = a0, b = b0;
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      if (id === "v07") b = Math.min(b, c.cta + 0.05);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", ...IR }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  /* ================= the shared CTA: quick + glass over the continuing beach (lib/cta.js), held to the last frame ================= */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
