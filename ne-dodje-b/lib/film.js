/* "Ne dođe B" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   poziv/'s look (direction A flat shop, people.js faces, split screen for the call, phone screens with white bands, CTA + logo)
   on the no-show topic: Saturday 10:00, the chair is empty → Kenan calls, Mirza forgot → "Pola sata bačeno." → next Saturday
   08:00 Chairo reminds Mirza 2 h before → he moves it to 17:00 himself → Kenan's lock: "Termin pomjeren", then "Novi termin"
   (Adnan, 10:00) → 10:00 on the wall clock, Adnan walks in and sits, the cape goes on → FRIZER CTA → logo draw.

   Seek-safe (HyperFrames renders frames out of order): no Math.random / Date.now / timers; only tl.* and baked keyframes. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const sstep = (p) => { p = clamp(p, 0, 1); return p * p * (3 - 2 * p); };
  const TOTAL = T.total, IR = { immediateRender: false };

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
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

  /* ================= people (flat, people.js faces; poziv look) =================
     Local units: head centre 0,0 · shoulders y 130–190 · hips 470 · feet 830 (standing) · s scales. Parts come back as separate
     strings (body / head / arms) so the layers can be stacked: props always in front of bodies, nobody behind the barber chair. */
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
  // a mouth that opens on the person's own voice (Senad in poziv): a dark ellipse over the lips, closed = a thin line
  const mouthO = (id) => `<ellipse id="${id}-mo" cx="0" cy="66" rx="11" ry="7" fill="#5A2A22"/>`;
  function headSVG(o) {
    const f = People.face(Object.assign({ cx: 0, cy: 0, s: 1, neck: 128 }, o));
    return o.talk ? f.slice(0, f.lastIndexOf("</g>")) + `<g>${mouthO(o.id)}${o.extraHead || ""}</g></g>` : f.slice(0, f.lastIndexOf("</g>")) + `<g>${o.extraHead || ""}</g></g>`;
  }
  const wrap = (id, x, y, s, inner) => `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})">${inner}</g></g>`;

  /* ================= the shop (flat illustration, direction A: sage wall, arch mirror, shelf + bottles) ================= */
  const FLOOR = 1400;
  const KEN = { id: "kn", skin: ["#E3BE9E", "#BF9373"], hair: "quiff", hairColor: ["#4A3428", "#22160F"], iris: "#3B2A20", top: ["#B98A2E", "#8E6A22"], pants: "#2F2F35", shoes: "#1A1A1A", talk: true };
  const KX = 905, KS = 0.95, KY = FLOOR - 830 * KS;            // Kenan, by the chair (to its right, never behind it)
  const ADN = { id: "ad", skin: ["#E6BC98", "#B98C68"], hair: "crop", hairColor: ["#2B211A", "#120C08"], iris: "#3B2A20", top: ["#6E7B45", "#4E5A2E"], pants: "#3B4350", shoes: "#2A2A2A" };
  const AS = 0.9, AX = 660, AYW = FLOOR - 830 * AS, AYS = FLOOR - 680 * AS; // Adnan: standing / seated head y
  const G1 = { id: "g1", skin: ["#D9A47F", "#AE7652"], hair: "curly", hairColor: ["#2E241C", "#16100B"], iris: "#3B2A20", beard: true, top: ["#6F8FB0", "#4E6C8C"], pants: "#2C3440", shoes: "#EDEDED", lap: true };
  const G2 = { id: "g2", skin: ["#EDC9AA", "#C99B7A"], hair: "buzz", hairColor: ["#6B4A2E", "#3A2716"], iris: "#4A5A3A", top: ["#C8603F", "#9E4529"], pants: "#3A3A3A", shoes: "#202020", lap: true };
  const JAMB = 34;                                                     // r4: the left door jamb (Adnan comes out from behind it)
  const GS = 0.82, GY = FLOOR - 680 * GS, G1X = 285, G2X = 385;   // r3: G1X 262 → 285 (the doorway left of him is clear for Adnan)
  const CX = 660; // the barber chair
  const HOLD = { R: { E: [-165, 282], H: [-205, 232] }, L: { E: [130, 300], H: [112, 240] } };   // the cape held open at chest height, reaching toward the chair
  const EAR = { E: [-150, 255], H: [-80, 28] };                                                   // phone at his right ear (screen-left)
  const DOWN = { R: { E: [-124, 330], H: [-118, 452] }, L: { E: [124, 330], H: [118, 452] } };
  const toS = (p) => [KX + p[0] * KS, KY + p[1] * KS];                 // Kenan local → screen
  const toK = (p) => [(p[0] - KX) / KS, (p[1] - KY) / KS];             // screen → Kenan local
  const TEMPLE = [AX + 64 * AS, AYS - 18 * AS];                       // Adnan's temple (seated), screen
  const CUT = { E: toK([822, 925]), H: toK([TEMPLE[0] + 58, TEMPLE[1] + 58]) };       // clippers up-left onto the temple, elbow down
  const SH = { R: [-104, 186], L: [104, 186] };
  {
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    let s = `<rect x="-480" y="-200" width="2040" height="2320" fill="#AFC4A3"/>`; // wider than the frame: the camera moves (split: x −150)
    for (let x = -480; x < 1560; x += 120) s += `<rect x="${x}" y="-200" width="60" height="${FLOOR + 200}" fill="#fff" opacity=".045"/>`;
    // one-colour floor + a skirting board
    s += `<rect x="-480" y="${FLOOR - 10}" width="2040" height="${2120 - FLOOR + 10}" fill="#CDB58F"/><rect x="-480" y="${FLOOR - 16}" width="2040" height="14" fill="#8E7A5C"/>
      <rect x="-480" y="${FLOOR}" width="2040" height="10" fill="#000" opacity=".08"/>`;
    // the door (left): the street light behind it, the wooden leaf swings open on its hinge (frame x 0–250, opening 10–236,
    // hinged on the right so the open leaf folds behind the bench). Round 4 (owner: no small Adnan in the doorway): he keeps his
    // shop size and comes in from the left, from behind the left door jamb (x 0–${JAMB}, drawn wide enough to read as the wall edge):
    // ONE copy of him, in front of the shop, clipped to x > ${JAMB} (#ad-enter) so he is revealed as he steps out from behind it
    s += `<rect x="0" y="560" width="250" height="${FLOOR - 560}" fill="#6E4A30"/><rect x="10" y="574" width="226" height="${FLOOR - 574}" fill="#F4E9CF"/>
      <rect x="10" y="${FLOOR - 120}" width="226" height="120" fill="#D8CDB2"/><path d="M40 640 L210 600" stroke="#fff" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>
      <clipPath id="ad-enter"><rect x="${JAMB}" y="-400" width="3000" height="3000"/></clipPath>
      <g id="door-leaf"><rect x="10" y="574" width="226" height="${FLOOR - 574}" fill="#8A5E3C"/><rect x="${JAMB + 12}" y="600" width="${214 - JAMB - 12}" height="460" rx="8" fill="#CFE0E3"/>
        <path d="M${JAMB + 30} 660 L170 620 M${JAMB + 30} 740 L200 690" stroke="#fff" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>
        <rect x="${JAMB + 6}" y="1090" width="18" height="70" rx="9" fill="#C9C9C9"/><rect x="${JAMB + 12}" y="1100" width="${214 - JAMB - 12}" height="${FLOOR - 1130}" rx="6" fill="#000" opacity=".08"/></g>
      <rect x="0" y="560" width="${JAMB}" height="${FLOOR - 560}" fill="#6E4A30"/><rect x="${JAMB - 6}" y="574" width="6" height="${FLOOR - 574}" fill="#000" opacity=".18"/>`;
    // the wall clock (analog: hands driven in minutes of the day), above the bench
    s += `<g transform="translate(360 420)"><circle r="96" fill="#5E4330"/><circle r="84" fill="#FAF7EF"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-78" width="6" height="${i % 3 ? 10 : 18}" rx="3" fill="#2A2A2A" transform="rotate(${i * 30})"/>`).join("")}
      <rect id="hHour" x="-6" y="-46" width="12" height="54" rx="6" fill="#1E1E1E"/><rect id="hMin" x="-4" y="-70" width="8" height="78" rx="4" fill="#1E1E1E"/>
      <circle r="9" fill="#B98A2E"/></g>`;
    // the arch mirror behind the chair (empty), the shelf with three bottles (right, above Kenan)
    s += `<rect x="500" y="250" width="320" height="900" rx="160" fill="#7A5236"/><rect x="516" y="266" width="288" height="868" rx="144" fill="#C9D6CC"/>
      <path d="M570 420 L690 330 M570 510 L760 370" stroke="#fff" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>
      <rect x="850" y="360" width="240" height="18" rx="4" fill="#7A5236"/><rect x="850" y="378" width="240" height="8" fill="#000" opacity=".15"/>
      ${bottle(872, 360, "#2F6FA8", 104)}${bottle(932, 360, "#C8403F", 80)}${bottle(1000, 360, "#E8C46A", 92)}`;
    // the waiting bench (left of the chair) + two guys sitting on it, hands on their laps
    s += `<rect x="196" y="${GY + 470 * GS - 6}" width="290" height="34" rx="10" fill="#7A5236"/><rect x="196" y="${GY + 470 * GS - 6}" width="290" height="8" rx="4" fill="#fff" opacity=".16"/>
      <rect x="212" y="${GY + 470 * GS + 26}" width="20" height="${FLOOR - (GY + 470 * GS + 26)}" fill="#5E3E28"/><rect x="450" y="${GY + 470 * GS + 26}" width="20" height="${FLOOR - (GY + 470 * GS + 26)}" fill="#5E3E28"/>`;
    for (const [g, x] of [[G1, G1X], [G2, G2X]]) {
      const lapH = { R: [-62, 455], L: [62, 455] };
      s += wrap(`${g.id}-b`, x, GY, GS, `<g transform="translate(0 ${-150}) translate(0 830) scale(1 .62) translate(0 -830)">${legsSVG(g)}</g>${torsoSVG(g)}
        ${armSVG(g, `${g.id}-aR`, SH.R, [-122, 330], lapH.R)}${armSVG(g, `${g.id}-aL`, SH.L, [122, 330], lapH.L)}`);
      s += `<g id="${g.id}-hw"><g transform="translate(${x} ${GY}) scale(${GS})">${headSVG(g)}</g></g>`;
    }
    // the barber chair, front view, EMPTY at first: headrest, backrest, seat, armrests, chrome pole, round base, footrest
    s += `<rect x="${CX - 50}" y="758" width="100" height="68" rx="26" fill="#2A2A2A"/><rect x="${CX - 8}" y="824" width="16" height="40" fill="#B9B9B9"/>
      <rect x="${CX - 125}" y="858" width="250" height="300" rx="44" fill="#262626"/><rect x="${CX - 125}" y="858" width="250" height="20" rx="10" fill="#fff" opacity=".1"/>
      <path d="M${CX - 80} 900 L${CX - 80} 1120 M${CX} 900 L${CX} 1120 M${CX + 80} 900 L${CX + 80} 1120" stroke="#000" stroke-opacity=".35" stroke-width="5"/>
      <rect x="${CX - 152}" y="1072" width="62" height="40" rx="20" fill="#2A2A2A"/><rect x="${CX + 90}" y="1072" width="62" height="40" rx="20" fill="#2A2A2A"/>
      <rect x="${CX - 140}" y="1110" width="14" height="60" fill="#B9B9B9"/><rect x="${CX + 126}" y="1110" width="14" height="60" fill="#B9B9B9"/>
      <rect x="${CX - 150}" y="1150" width="300" height="66" rx="30" fill="#2A2A2A"/><rect x="${CX - 150}" y="1150" width="300" height="14" rx="7" fill="#fff" opacity=".12"/>
      <rect x="${CX - 22}" y="1214" width="44" height="160" fill="#BDBDBD"/><rect x="${CX - 22}" y="1214" width="12" height="160" fill="#fff" opacity=".35"/>
      <rect x="${CX - 110}" y="1300" width="220" height="16" rx="8" fill="#A8A8A8"/>
      <ellipse cx="${CX}" cy="${FLOOR - 12}" rx="140" ry="22" fill="#8C8C8C"/><ellipse cx="${CX}" cy="${FLOOR - 18}" rx="140" ry="16" fill="#A9A9A9"/>`;
    // Adnan (walks in on v09; starts outside, left of the door): body, then his head above the cape
    const adBody = (o) => `${legsSVG(o)}${torsoSVG(o)}${armSVG(o, `${o.id}-aR`, SH.R, [-118, 330], [-104, 452])}${armSVG(o, `${o.id}-aL`, SH.L, [118, 330], [104, 452])}`;
    s += `<g id="ad-b" clip-path="url(#ad-enter)"><g id="ad-bi" transform="translate(-400 ${AYW}) scale(${AS})">${adBody(ADN)}</g></g>`;
    // the worn cape lives BETWEEN Adnan's body and Kenan's body (capeB); the held cape in front of Kenan's body (capeA)
    s += `<path id="capeB" d="" fill="#1E2A33" opacity="0"/>`;
    // Kenan: body, head
    s += wrap("kn-b", KX, KY, KS, `${legsSVG(KEN)}${torsoSVG(KEN)}`);
    s += wrap("kn-hw", KX, KY, KS, headSVG(KEN));
    s += `<path id="capeA" d="" fill="#1E2A33"/>`;
    s += `<path id="strip" d="M${AX - 66} 905 Q${AX} 940 ${AX + 66} 905 L${AX + 70} 930 Q${AX} 972 ${AX - 70} 930 Z" fill="#F7F4EC" opacity="0"/>`;
    s += `<g id="ad-hw" clip-path="url(#ad-enter)"><g id="ad-hm"><g id="ad-hi" transform="translate(-400 ${AYW}) scale(${AS})">${headSVG(ADN)}</g></g></g>`;
    // Kenan's arms + hands LAST (props in front of everything): phone in the right hand (screen-left), later the clippers
    const phone = `<g id="kn-ph" opacity="0" transform="rotate(-8)"><rect x="-17" y="-40" width="34" height="74" rx="8" fill="#1B1B1D"/><rect x="-13" y="-36" width="26" height="66" rx="6" fill="#2C3E50"/></g>`;
    const clip = `<g id="kn-cl" opacity="0" transform="rotate(-45) scale(.62)"><rect x="-34" y="-104" width="68" height="196" rx="30" fill="#1E1E1E"/><rect x="-24" y="-96" width="14" height="176" rx="7" fill="#fff" opacity=".13"/>
      <rect x="-38" y="-128" width="76" height="30" rx="8" fill="#C9C9C9"/><path d="M-30 -128 V-138 M-18 -128 V-138 M-6 -128 V-138 M6 -128 V-138 M18 -128 V-138 M30 -128 V-138" stroke="#9A9A9A" stroke-width="5"/></g>`;
    s += wrap("kn-a", KX, KY, KS, `${armSVG(KEN, "kn-aR", SH.R, HOLD.R.E, HOLD.R.H)}${armSVG(KEN, "kn-aL", SH.L, HOLD.L.E, HOLD.L.H)}`);
    $("#shop-svg").innerHTML = s;
    // the phone + clippers ride in the right hand group (drawn over the hand)
    $("#kn-aR-h").insertAdjacentHTML("afterbegin", clip);
    $("#kn-aR-h").insertAdjacentHTML("beforeend", phone);
    // round 2 (v05): the curly guy's wristwatch (on his right forearm, screen-left, the arm not behind his neighbour) and
    // the orange guy's phone (in his left hand, screen-right; behind the fist, so the fingers hold it)
    // round 3 (owner: the watch was drawn vertical): a real wristwatch. The group is aligned with the forearm (local x = along the
    // forearm toward the elbow, local y = across it): the strap wraps ACROSS the wrist (a band as wide as the sleeve, darker where
    // it turns under), the face sits on top of the wrist (#g1-wf, moved to the upper edge and foreshortened while he looks at it)
    $("#g1-b > g").insertAdjacentHTML("beforeend", `<g id="g1-watch">
      <rect x="-8" y="-26.5" width="16" height="53" rx="5" fill="#2A2A2A"/>
      <rect x="-8" y="-26.5" width="16" height="8" rx="4" fill="#000" opacity=".35"/><rect x="-8" y="18.5" width="16" height="8" rx="4" fill="#000" opacity=".35"/>
      <path d="M-4 -23 L-4 23" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
      <g id="g1-wf"><rect x="11" y="-2.5" width="5" height="5" rx="1.5" fill="#B8B8B8"/>
        <circle r="13" fill="#B8B8B8"/><circle r="10.5" fill="#EDE8DA"/>
        <path d="M0 -8 L0 -6.5 M8 0 L6.5 0 M0 8 L0 6.5 M-8 0 L-6.5 0" stroke="#2A2A2A" stroke-width="1.6"/>
        <path d="M0 0 L0 -6.5 M0 0 L4.5 2" stroke="#2A2A2A" stroke-width="2.2" stroke-linecap="round"/></g></g>`);
    $("#g2-aL-h").insertAdjacentHTML("afterbegin", `<g id="g2-ph" opacity="0" transform="rotate(8)"><rect x="-19" y="-72" width="38" height="80" rx="8" fill="#1B1B1D"/>
      <rect x="-19" y="-72" width="38" height="80" rx="8" fill="none" stroke="#55555B" stroke-width="3"/><rect x="-12" y="-64" width="13" height="13" rx="4" fill="#2E2E33"/></g>`);
  }
  ["kn", "ad", "g1", "g2"].forEach((id) => { gsap.set(`#${id}-eyes`, { svgOrigin: "0 4" }); gsap.set(`#${id}-mo`, { scaleY: 0.08, transformOrigin: "50% 30%" }); });

  /* ================= Mirza at home (top of the split; next Saturday full frame) ================= */
  const MZ = { skin: ["#EBC7A8", "#C99B7A"], hair: "crop", hairColor: ["#3A2B22", "#1A120D"], iris: "#3E2C20", beard: true };
  const MH = [740, 430], MSC = 1.22, MROT = 80;               // his head on the pillow (lying on his side, top of the head to the right)
  const NS = [985, 548];                                      // his phone on the nightstand
  const rot = (p, a) => { const r = a * Math.PI / 180; return [p[0] * Math.cos(r) - p[1] * Math.sin(r), p[0] * Math.sin(r) + p[1] * Math.cos(r)]; };
  const EARM = (() => { const e = rot([-78, 10], MROT); return [MH[0] + e[0] * MSC, MH[1] + e[1] * MSC]; })();
  /* round 2 (owner: "fix the hand"): the night call. He lies on his LEFT side facing us (his right ear up, top of the head to the
     right), so the near arm is his RIGHT arm, on top of the duvet. His phone lies on the duvet by his hand (not on the nightstand
     behind his head, so the arm never goes over the top of his head). Shoulder under the duvet (a fold hides where the sleeve goes
     in) → elbow → wrist; the hand is drawn along the forearm (wrist at the origin, x = toward the fingers): palm/back of the hand,
     thumb on the upper edge, the phone's back in the grip, three fingers curled over its lower edge. At the ear the phone lies along
     the side of his head, in front of the up ear; the elbow points up-left, the forearm comes from under the duvet edge. */
  const NA = { S: [610, 470], L1: 130, L2: 128, PH: [341, 530] };
  const naPose = (phi, th) => { const r = Math.PI / 180, E = [NA.S[0] + NA.L1 * Math.cos(phi * r), NA.S[1] + NA.L1 * Math.sin(phi * r)];
    return { E, W: [E[0] + NA.L2 * Math.cos(th * r), E[1] + NA.L2 * Math.sin(th * r)], th }; };
  const NA_REST = [190, 165], NA_GRAB = [188, 150], NA_EAR = [224, 345];
  const DUVET = "M640 480 C600 430 520 400 420 404 C260 410 120 420 0 440 L0 860 L780 860 C800 760 760 600 690 520 Z";
  function nightArm(id, duvetC) {
    const [sl, sd] = MZ.skin, p = naPose(...NA_REST);
    return `<g id="${id}-np"><g transform="translate(${NA.PH[0]} ${NA.PH[1]}) rotate(-6)"><rect x="-34" y="-6" width="68" height="13" rx="5" fill="#1B1B1D"/>
        <rect id="${id}-lit" x="-30" y="-8" width="60" height="4" rx="2" fill="#BFE3FF" opacity="0"/></g></g>
      <path id="${id}-arm" d="M${NA.S.join(" ")} L${p.E.join(" ")} L${p.W.join(" ")}" stroke="#5C7A99" stroke-width="44" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g id="${id}-hand" transform="translate(${p.W[0].toFixed(1)} ${p.W[1].toFixed(1)}) rotate(${p.th})">
        <g id="${id}-hph" opacity="0"><rect x="9" y="-24.5" width="92" height="40" rx="9" fill="#1B1B1D"/><rect x="9" y="-24.5" width="92" height="40" rx="9" fill="none" stroke="#55555B" stroke-width="3"/>
          <rect x="80" y="-19" width="15" height="15" rx="5" fill="#2E2E33"/><circle cx="85" cy="-14" r="3" fill="#0B0B0D"/></g>
        <path d="M-2 -14 L-2 14" stroke="#4A6683" stroke-width="10" stroke-linecap="round"/>
        <rect x="-4" y="-21" width="58" height="42" rx="19" fill="${sl}"/><rect x="-4" y="-21" width="58" height="42" rx="19" fill="none" stroke="${sd}" stroke-width="2.5" opacity=".6"/>
        <path d="M40 -15 C46 -5 46 5 40 15" stroke="${sd}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/>
        <ellipse cx="30" cy="-20" rx="16" ry="8.5" fill="${sl}" stroke="${sd}" stroke-width="2.5" stroke-opacity=".6"/>
        <g id="${id}-hfg" opacity="0">${[14, 29, 44].map((x) => `<rect x="${x}" y="1" width="14" height="21" rx="7" fill="${sl}" stroke="${sd}" stroke-width="2.2" stroke-opacity=".7"/>`).join("")}</g>
      </g>
      <clipPath id="${id}-dclip"><path d="${DUVET}"/></clipPath>
      <g clip-path="url(#${id}-dclip)"><path d="M585 392 C566 440 568 492 594 545 L760 545 L760 392 Z" fill="${duvetC}"/>
        <path d="M585 392 C566 440 568 492 594 545" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="8" stroke-linecap="round"/>
        <path d="M640 480 C600 430 520 400 420 404" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="10"/></g>`;
  }
  function bedroom(id, morning) {
    const wall = morning ? "#EADCC2" : "#BDB5CC";
    let h = `<rect width="1080" height="860" fill="${wall}"/>`;
    for (let x = 0; x < 1080; x += 90) h += `<rect x="${x}" y="0" width="45" height="860" fill="#fff" opacity="${morning ? 0.08 : 0.05}"/>`;
    // the window (left): closed curtains on the first Saturday, open with sun on the next
    h += `<rect x="90" y="60" width="330" height="300" rx="8" fill="#7A5236"/><rect x="106" y="76" width="298" height="268" rx="4" fill="${morning ? "#CFE6F0" : "#8D9AB0"}"/>
      <rect x="249" y="76" width="12" height="268" fill="#7A5236"/>`;
    h += morning
      ? `<path d="M120 120 L190 90 M120 180 L240 128" stroke="#fff" stroke-opacity=".6" stroke-width="10" stroke-linecap="round"/>
         <path d="M70 50 C86 160 80 280 96 372 L58 372 C46 280 56 160 70 50 Z" fill="#E39A6E"/><path d="M440 50 C424 160 430 280 414 372 L452 372 C464 280 454 160 440 50 Z" fill="#E39A6E"/>
         <path d="M106 344 L404 344 L640 860 L260 860 Z" fill="#FFF3D6" opacity=".35"/>`
      : `<path d="M80 50 C120 160 110 280 130 372 L250 372 C240 280 250 160 255 50 Z" fill="#5E6E8C"/><path d="M430 50 C390 160 400 280 380 372 L260 372 C270 280 262 160 257 50 Z" fill="#5E6E8C"/>
         <path d="M255 60 L257 372" stroke="#F4E9CF" stroke-opacity=".7" stroke-width="4"/>`;
    h += `<rect x="60" y="42" width="390" height="16" rx="8" fill="#5E3E28"/>`;
    // the bed: headboard on the right, a pillow, his head on it, the duvet over him (body to the left)
    h += `<rect x="842" y="250" width="56" height="610" rx="18" fill="#7A5236"/><rect x="842" y="250" width="56" height="16" rx="8" fill="#fff" opacity=".12"/>
      <rect x="0" y="560" width="860" height="300" fill="#F2EFE6"/>
      <ellipse cx="${MH[0] + 20}" cy="${MH[1] + 92}" rx="150" ry="70" fill="#FAF8F2"/><ellipse cx="${MH[0] + 20}" cy="${MH[1] + 110}" rx="150" ry="48" fill="#000" opacity=".05"/>`;
    // the head (lying on his side), messy hair strands, the mouth that opens on his own voice
    const f = People.face(Object.assign({ id, cx: 0, cy: 0, s: 1, mouth: "neutral", neck: 120 }, MZ));
    const mess = `<path d="M-30 -96 C-40 -126 -20 -136 -12 -118 M6 -100 C10 -134 34 -132 26 -110 M34 -90 C56 -112 70 -96 54 -84 M-56 -80 C-82 -96 -80 -70 -64 -66" fill="none" stroke="${MZ.hairColor[0]}" stroke-width="10" stroke-linecap="round"/>`;
    h += `<g id="${id}-hd"><g transform="translate(${MH[0]} ${MH[1]}) rotate(${MROT}) scale(${MSC})">${f.slice(0, f.lastIndexOf("</g>"))}<g>${mouthO(id)}${mess}</g></g></g></g>`;
    // the duvet over his body (to the left), a fold line, a few stripes
    h += `<path d="M640 480 C600 430 520 400 420 404 C260 410 120 420 0 440 L0 860 L780 860 C800 760 760 600 690 520 Z" fill="${morning ? "#7C93B5" : "#6A7F9E"}"/>
      <path d="M640 480 C600 430 520 400 420 404 C260 410 120 420 0 440" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="10"/>
      ${[140, 300, 460].map((x) => `<path d="M${x} 430 C${x + 20} 560 ${x + 10} 700 ${x + 30} 860" stroke="#fff" stroke-opacity=".1" stroke-width="18" fill="none"/>`).join("")}`;
    // the nightstand + his phone lying on it (screen up: a thin slab; it lights and jitters when it buzzes)
    h += `<rect x="908" y="${NS[1] + 10}" width="172" height="${850 - NS[1]}" rx="10" fill="#8A6142"/><rect x="908" y="${NS[1] + 10}" width="172" height="14" rx="7" fill="#fff" opacity=".14"/>
      <rect x="930" y="${NS[1] + 120}" width="128" height="10" rx="5" fill="#000" opacity=".15"/>
      ${id === "mz" ? "" : `<g id="${id}-np"><rect x="${NS[0] - 34}" y="${NS[1] - 4}" width="68" height="13" rx="5" fill="#1B1B1D"/><rect id="${id}-lit" x="${NS[0] - 30}" y="${NS[1] - 6}" width="60" height="4" rx="2" fill="#BFE3FF" opacity="0"/></g>`}`;
    if (id === "mz") { h += nightArm(id, morning ? "#7C93B5" : "#6A7F9E"); h += `<rect x="0" y="852" width="1080" height="8" fill="#141414"/>`; return h; }
    // his arm (pyjama sleeve) reaches out for it later; the phone in his hand
    h += `<path id="${id}-arm" d="" stroke="#5C7A99" stroke-width="44" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      <g id="${id}-hand" opacity="0"><g id="${id}-hph" transform="rotate(${MROT - 90})"><rect x="-18" y="-80" width="36" height="80" rx="8" fill="#1B1B1D"/><rect x="-14" y="-76" width="28" height="72" rx="6" fill="#2C3E50"/></g><circle r="22" fill="${MZ.skin[1]}"/><circle cx="-4" cy="-5" r="14" fill="${MZ.skin[0]}" opacity=".7"/></g>`;
    h += `<rect x="0" y="852" width="1080" height="8" fill="#141414"/>`;
    return h;
  }
  $("#bed-svg").innerHTML = bedroom("mz", false);
  // next Saturday: the same room in morning light, full frame (the 860 box sits at y 560, wall above, floor below)
  $("#morn-svg").innerHTML = `<rect width="1080" height="1920" fill="#EADCC2"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 90}" y="0" width="45" height="1920" fill="#fff" opacity=".08"/>`).join("")}
    <rect x="0" y="1410" width="1080" height="510" fill="#C9AE88"/><g transform="translate(0 560)">${bedroom("mm", true)}</g>`;
  $("#morn-svg").querySelector("g[transform='translate(0 560)'] > rect[y='852']").setAttribute("opacity", "0");
  ["mz", "mm"].forEach((id) => { gsap.set(`#${id}-eyes`, { svgOrigin: "0 4", scaleY: 0.1 }); gsap.set(`#${id}-mo`, { scaleY: 0.08, transformOrigin: "50% 30%" }); });

  /* ================= round 1: next Saturday, Mirza UPRIGHT (owner: "looks weird because he's laying down") =================
     #msit: the same morning room, a lower angle: he sits on the edge of the bed, feet on the floor, hair messy, the phone in his
     right hand (screen-left) at his chest — we see its back and the back of his hand round it; his left hand rests on his thigh.
     #mpov: over his right shoulder: the phone in his right hand (rig below), the room in front of him sharp (window, wardrobe, chair). */
  const MS = Object.assign({ id: "ms", top: ["#6F8BAA", "#55708F"], pants: "#4E6685", shoes: MZ.skin[1], lap: true }, MZ);
  const MSX = 520, MSS = 1.12, MSY = 1510 - 681 * MSS;       // seated: feet bottom on the floor at y 1510 (in front of the bed legs), hips on the mattress edge
  {
    const wall = `<rect width="1080" height="1920" fill="#EADCC2"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 90}" y="0" width="45" height="1920" fill="#fff" opacity=".08"/>`).join("")}`;
    const win = (x, y, w, hh) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="8" fill="#7A5236"/><rect x="${x + 16}" y="${y + 16}" width="${w - 32}" height="${hh - 32}" rx="4" fill="#CFE6F0"/>
      <rect x="${x + w / 2 - 6}" y="${y + 16}" width="12" height="${hh - 32}" fill="#7A5236"/>
      <path d="M${x + 30} ${y + 60} L${x + 100} ${y + 30} M${x + 30} ${y + 120} L${x + 150} ${y + 68}" stroke="#fff" stroke-opacity=".6" stroke-width="10" stroke-linecap="round"/>
      <path d="M${x - 20} ${y - 10} C${x - 4} ${y + hh * 0.35} ${x - 10} ${y + hh * 0.7} ${x + 6} ${y + hh + 12} L${x - 32} ${y + hh + 12} C${x - 44} ${y + hh * 0.7} ${x - 34} ${y + hh * 0.35} ${x - 20} ${y - 10} Z" fill="#E39A6E"/>
      <path d="M${x + w + 20} ${y - 10} C${x + w + 4} ${y + hh * 0.35} ${x + w + 10} ${y + hh * 0.7} ${x + w - 6} ${y + hh + 12} L${x + w + 32} ${y + hh + 12} C${x + w + 44} ${y + hh * 0.7} ${x + w + 34} ${y + hh * 0.35} ${x + w + 20} ${y - 10} Z" fill="#E39A6E"/>
      <rect x="${x - 30}" y="${y - 18}" width="${w + 60}" height="16" rx="8" fill="#5E3E28"/>`;
    // ---- #msit: the bed, low; he sits on its edge ----
    let h = wall + `<rect x="0" y="1300" width="1080" height="620" fill="#C9AE88"/><rect x="0" y="1300" width="1080" height="10" fill="#000" opacity=".06"/>
      ${win(80, 380, 320, 300)}
      <path d="M96 1340 L384 1340 L560 1620 L190 1620 Z" fill="#FFF3D6" opacity=".3"/>
      <rect x="868" y="992" width="52" height="508" rx="16" fill="#7A5236"/><rect x="868" y="992" width="52" height="16" rx="8" fill="#fff" opacity=".12"/>
      <rect x="20" y="1297" width="856" height="200" rx="10" fill="#8A6142"/><rect x="20" y="1297" width="856" height="12" rx="6" fill="#fff" opacity=".12"/>
      <rect x="40" y="1492" width="22" height="14" fill="#5E3E28"/><rect x="836" y="1492" width="22" height="14" fill="#5E3E28"/>
      <rect x="14" y="1250" width="868" height="56" rx="20" fill="#F2EFE6"/><rect x="14" y="1292" width="868" height="12" rx="6" fill="#000" opacity=".05"/>
      <ellipse cx="770" cy="1220" rx="96" ry="42" fill="#FAF8F2"/><ellipse cx="770" cy="1238" rx="96" ry="26" fill="#000" opacity=".04"/>
      <path d="M30 1262 C40 1172 140 1142 260 1156 C360 1168 420 1132 520 1148 C600 1160 640 1202 650 1264 Z" fill="#7C93B5"/>
      <path d="M60 1212 C160 1182 300 1202 420 1176 C500 1162 580 1182 620 1222" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="10"/>
      <rect x="930" y="1282" width="150" height="218" rx="10" fill="#8A6142"/><rect x="930" y="1282" width="150" height="14" rx="7" fill="#fff" opacity=".14"/>
      <rect x="950" y="1392" width="110" height="10" rx="5" fill="#000" opacity=".15"/>`;
    const lapH = { R: [-62, 455], L: [62, 455] };
    const HP = [-30, 312], EP = [-128, 372];               // his right hand (screen-left) at his chest, elbow down by his side
    const phoneBack = `<g transform="translate(${HP[0] + 4} ${HP[1] - 44}) rotate(-6)"><rect x="-32" y="-62" width="64" height="124" rx="13" fill="#1B1B1D"/>
        <rect x="-32" y="-62" width="64" height="124" rx="13" fill="none" stroke="#5A5A60" stroke-width="3"/>
        <rect x="-24" y="-54" width="26" height="26" rx="8" fill="#2A2A2E"/><circle cx="-17" cy="-47" r="5" fill="#0B0B0D"/><circle cx="-6" cy="-36" r="5" fill="#0B0B0D"/>
        <rect x="-30" y="-60" width="60" height="5" rx="2.5" fill="#BFE3FF" opacity=".55"/></g>`;
    // the back of his hand round the lower half of the phone (fingers wrap the left edge, the thumb is on the screen side)
    const handBack = `<g transform="translate(${HP[0] + 4} ${HP[1] - 6}) rotate(-6)"><rect x="-38" y="-30" width="74" height="56" rx="26" fill="${MZ.skin[0]}"/>
        <path d="M-26 -16 L18 -20 M-28 0 L20 -4" stroke="${MZ.skin[1]}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        <rect x="-38" y="-30" width="74" height="56" rx="26" fill="none" stroke="${MZ.skin[1]}" stroke-width="3" opacity=".6"/></g>`;
    const mess = `<path d="M-30 -96 C-40 -126 -20 -136 -12 -118 M6 -100 C10 -134 34 -132 26 -110 M34 -90 C56 -112 70 -96 54 -84 M-56 -80 C-82 -96 -80 -70 -64 -66" fill="none" stroke="${MZ.hairColor[0]}" stroke-width="10" stroke-linecap="round"/>`;
    h += `<g id="ms-all">` + wrap("ms-b", MSX, MSY, MSS, `<g transform="translate(0 ${-150}) translate(0 830) scale(1 .62) translate(0 -830)">${legsSVG(MS)}</g>${torsoSVG(MS)}
        ${armSVG(MS, "ms-aL", SH.L, [122, 330], lapH.L)}${armSVG(MS, "ms-aR", SH.R, EP, HP)}`);
    h += `<g id="ms-hw"><g transform="translate(${MSX} ${MSY}) scale(${MSS})">${headSVG(Object.assign({}, MS, { talk: true, extraHead: mess }))}</g></g>`;
    h += `<g id="ms-ph"><g transform="translate(${MSX} ${MSY}) scale(${MSS})">${phoneBack}${handBack}</g></g></g>`;
    $("#msit-svg").innerHTML = h;
    // ---- #mpov: the room in front of him (over his shoulder); his knees at the bottom ----
    let v = wall + `<rect x="0" y="1180" width="1080" height="740" fill="#C9AE88"/><rect x="0" y="1180" width="1080" height="12" fill="#000" opacity=".07"/>
      ${win(80, 250, 380, 420)}
      <path d="M96 1200 L444 1200 L640 1560 L220 1560 Z" fill="#FFF3D6" opacity=".32"/>
      <ellipse cx="560" cy="1500" rx="440" ry="120" fill="#C98B6B" opacity=".55"/><ellipse cx="560" cy="1500" rx="380" ry="96" fill="none" stroke="#F2EFE6" stroke-opacity=".35" stroke-width="8"/>
      <rect x="700" y="300" width="340" height="900" rx="12" fill="#9A6E4C"/><rect x="700" y="300" width="340" height="18" rx="9" fill="#fff" opacity=".12"/>
      <path d="M870 330 L870 1170" stroke="#000" stroke-opacity=".18" stroke-width="6"/><rect x="842" y="720" width="12" height="70" rx="6" fill="#E8C46A"/><rect x="886" y="720" width="12" height="70" rx="6" fill="#E8C46A"/>
      <rect x="712" y="1200" width="26" height="30" fill="#5E3E28"/><rect x="1002" y="1200" width="26" height="30" fill="#5E3E28"/>
      <rect x="150" y="820" width="22" height="420" rx="8" fill="#5E3E28"/><rect x="330" y="820" width="22" height="420" rx="8" fill="#5E3E28"/>
      <rect x="140" y="800" width="222" height="30" rx="12" fill="#7A5236"/><rect x="130" y="1040" width="240" height="30" rx="10" fill="#7A5236"/>
      <rect x="150" y="1070" width="20" height="170" fill="#5E3E28"/><rect x="330" y="1070" width="20" height="170" fill="#5E3E28"/>
      <path d="M160 812 C200 840 300 840 344 812 L360 1000 C300 1030 200 1030 150 1000 Z" fill="#3E5C46"/><path d="M252 830 L252 1010" stroke="#000" stroke-opacity=".15" stroke-width="5"/>
      <path d="M80 1930 C70 1820 120 1740 260 1730 C400 1722 480 1780 500 1930 Z" fill="#4E6685"/><path d="M110 1780 C170 1750 260 1744 330 1760" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <path d="M560 1930 C580 1790 660 1736 800 1742 C930 1750 990 1830 990 1930 Z" fill="#4E6685"/><path d="M600 1800 C660 1766 760 1756 840 1770" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>`;
    $("#mpov-svg").innerHTML = v;
    gsap.set("#ms-eyes", { svgOrigin: "0 4", scaleY: 0.55 });
    gsap.set("#ms-mo", { scaleY: 0.08, transformOrigin: "50% 30%" });
    gsap.set(".ms-iris", { y: 4 });
  }

  /* ================= the camera (one continuous camera on the shop) ================= */
  const W0 = { x: 0, y: 0, scale: 1 }, W1 = { x: 0, y: 0, scale: 1.035 },
    P1 = { x: 30, y: 50, scale: 1.12 },                    // v02: in on the empty chair + clock
    SPL = { x: -150, y: 430, scale: 1.0 }, SPL2 = { x: -156, y: 424, scale: 1.02 }, // the split: Kenan on the phone under the seam
    P5 = { x: 60, y: 40, scale: 1.1 }, P5b = { x: 70, y: 50, scale: 1.16 },        // v05: the empty chair, the clock sweeping on
    WB = { x: 0, y: 0, scale: 1.04 }, W9 = { x: 0, y: 0, scale: 1 }, W9b = { x: 20, y: 30, scale: 1.06 };
  move("#cam", W0, W1, 0, c.push1);
  move("#cam", W1, P1, c.push1, c.split - c.push1, "power2.inOut");
  move("#cam", P1, SPL, c.split, c.splitDur, "power2.inOut");
  move("#cam", SPL, SPL2, c.split + c.splitDur, c.splitOut - c.split - c.splitDur);
  move("#cam", SPL2, P5, c.splitOut, 0.6, "power2.inOut");
  move("#cam", P5, P5b, c.splitOut + 0.6, c.wipe + c.wipeD - c.splitOut - 0.6);
  tl.set("#cam", WB, c.wipe + c.wipeD + 0.02);              // hidden behind Mirza's room: the shop of next Saturday
  // round 1: over Kenan's shoulder (his phone in his left hand, the shop sharp in front of him), then cut to the wide at 10:00
  const KC0 = { x: 160, y: 30, scale: 1.05 }, KC1 = { x: 154, y: 22, scale: 1.075 };   // the empty chair + clock right of his phone
  tl.set("#cam", KC0, c.toKenan);
  move("#cam", KC0, KC1, c.toKenan, c.outCut - c.toKenan);
  tl.set("#cam", W9, c.outCut);
  move("#cam", W9, W9b, c.outCut, c.cta - c.outCut);
  // round 6: the CTA — the camera eases back out to the opening wide (W0) as the glass comes down; the shop keeps playing behind it
  move("#cam", W9b, W0, c.cta, 0.9, "power2.inOut");
  // the split panel: in with Kenan's dial, out at v05
  move("#bed", { y: -900 }, { y: 0 }, c.split, c.splitDur, "power2.inOut");
  move("#bed", { y: 0 }, { y: -900 }, c.splitOut, 0.55, "power2.inOut");

  /* ================= 1. hook box ================= */
  {
    const lines = Z.hook.lines; let k = 0;
    $("#hook-bx").innerHTML = lines.map((ln) => `<div class="ln">${ln.split(" ").map((w) => `<span class="w" id="hw${k++}">${w}</span>`).join(" ")}</div>`).join("");
    for (let i = 0; i < k; i++) {
      if (!i) tl.set("#hw0", { opacity: 1 }, 0);
      else tl.fromTo(`#hw${i}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", ...IR }, c.hookWords[Math.min(i, c.hookWords.length - 1)]);
    }
    tl.to("#hookbox", { opacity: 0, duration: 0.12, ease: "power1.out" }, c.hookOut);
  }

  /* ================= the wall clock (minutes of the day; hands only go forward within a day) ================= */
  const hands = (m) => [["#hMin", m * 6], ["#hHour", m * 0.5]];
  const clockSet = (m, t) => hands(m).forEach(([h, r]) => tl.set(h, { rotation: r, svgOrigin: "0 0" }, t));
  const clock = (m0, m1, t, d, ease) => hands(m0).forEach(([h, r], i) => tl.fromTo(h, { rotation: r }, { rotation: hands(m1)[i][1], svgOrigin: "0 0", duration: d, ease: ease || "power2.inOut", ...IR }, t));
  hands(601).forEach(([h, r]) => gsap.set(h, { rotation: r, svgOrigin: "0 0" }));
  clockSet(601, 0);
  clock(601, 615, c.clock1, 0.55);
  clock(615, 650, c.clock2, c.clock2D, "power1.inOut");   // round 2: the hand runs on through "cijeli dan ti se pomjeri"
  clockSet(482, c.wipe + c.wipeD + 0.02);                   // next Saturday 08:02 (hidden behind Mirza's room)
  clock(482, 600, c.clock3, 0.9, "power2.inOut");           // → 10:00, two full sweeps: the morning passes

  /* ================= Kenan: arms, cape, head ================= */
  // arm poses on drivers (screen-left = his right hand: phone, clippers; screen-right = his left hand: the cape)
  const poseR = [[0, HOLD.R], [c.dial, HOLD.R], [c.dial + 0.4, EAR, "power2.inOut"], [c.hangUp, EAR], [c.hangUp + 0.4, DOWN.R, "power2.inOut"],
    [c.wipe + c.wipeD + 0.02, DOWN.R], [c.wipe + c.wipeD + 0.03, HOLD.R], [c.cape, HOLD.R], [c.cape + 0.22, { E: [-150, 300], H: [-215, 300] }, "power2.out"],
    [c.cape + 0.44, { E: toK([858, 990]), H: toK([812, 912]) }, "power2.inOut"], [c.cape + 0.68, CUT, "power2.inOut"]];   // r3: round under his chin, never across his face
  const poseL = [[0, HOLD.L], [c.cape, HOLD.L], [c.cape + 0.22, { E: [40, 300], H: [-40, 300] }, "power2.out"], [c.cape + 0.62, DOWN.L, "power2.inOut"]];
  const poseAt = (keys, t) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
      const [t0, a] = keys[i - 1], [t1, b, e] = keys[i], p = (e ? gsap.parseEase(e) : (x) => x)((t - t0) / Math.max(1e-6, t1 - t0));
      return { E: P2(a.E, b.E, p), H: P2(a.H, b.H, p) };
    }
    return keys[keys.length - 1][1];
  };
  const armWin = (keys) => { const w = []; for (let i = 1; i < keys.length; i++) { const [t0, a] = keys[i - 1], [t1, b] = keys[i]; if (t1 - t0 > 0.02 && (a !== b)) w.push([t0, t1]); else if (t1 - t0 <= 0.02) w.push([t0, t1 + 0.0001]); } return w; };
  function driveArm(id, side, keys) {
    for (const [t0, t1] of armWin(keys)) {
      if (t1 - t0 < 0.03) { const p = poseAt(keys, t1); tl.set(`#${id}`, { attr: { d: armPath(SH[side], p.E, p.H) } }, t1); tl.set(`#${id}-h`, { attr: { transform: `translate(${p.H[0]} ${p.H[1]})` } }, t1); continue; }
      bake(`#${id}`, t0, t1, (t) => { const p = poseAt(keys, t); return { attr: { d: armPath(SH[side], p.E, p.H) } }; }, 30);
      bake(`#${id}-h`, t0, t1, (t) => { const p = poseAt(keys, t); return { attr: { transform: `translate(${p.H[0].toFixed(1)} ${p.H[1].toFixed(1)})` } }; }, 30);
    }
  }
  driveArm("kn-aR", "R", poseR);
  driveArm("kn-aL", "L", poseL);
  // the phone appears as the hand leaves the cape (it comes out of his pocket on the way up), goes back as he lowers it
  tl.fromTo("#kn-ph", { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, c.dial + 0.08);
  tl.to("#kn-ph", { attr: { transform: "rotate(14)" }, duration: 0.3 }, c.dial + 0.1);
  tl.to("#kn-ph", { opacity: 0, duration: 0.12 }, c.hangUp + 0.32);
  tl.set("#kn-ph", { attr: { transform: "rotate(-8)" } }, c.hangUp + 0.5);
  // the clippers come into his right hand on its way from the throw to Adnan's temple; then they buzz
  tl.fromTo("#kn-cl", { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, c.cape + 0.3);
  {
    // round 6: he keeps cutting under the glass CTA, to the last frame
    const n = Math.max(1, Math.floor((TOTAL - c.clip) / 0.13));
    tl.fromTo("#kn-a", { x: 0, y: 0 }, { x: -2, y: 3, duration: (TOTAL - c.clip) / n, ease: "sine.inOut", yoyo: true, repeat: n - 1, ...IR }, c.clip);
  }
  // the cape: one shape, held open → hanging from his left hand (during the call) → reset (next Saturday) → thrown onto Adnan
  {
    const HRs = toS(HOLD.R.H), HLs = toS(HOLD.L.H);
    const held = (() => { const [a, b] = [HRs, HLs], w = b[0] - a[0], y = a[1] - 6, d = 400;
      return [[a[0] + 4, y], [a[0] + w * 0.25, y + 8], [a[0] + w * 0.5, y + 10], [a[0] + w * 0.75, y + 8], [b[0] - 4, y], [b[0] + 14, y + d * 0.5], [b[0] + 24, y + d],
        [a[0] + w * 0.72, y + d + 14], [a[0] + w * 0.4, y + d - 2], [a[0] + w * 0.12, y + d + 12], [a[0] - 24, y + d], [a[0] - 14, y + d * 0.5]]; })();
    const hang = (() => { const x = HLs[0], y = HLs[1] - 6, d = 430;
      return [[x - 22, y + 4], [x - 14, y + 2], [x - 4, y], [x + 6, y + 2], [x + 14, y + 4], [x + 30, y + d * 0.5], [x + 50, y + d],
        [x + 10, y + d + 12], [x - 40, y + d - 2], [x - 90, y + d + 10], [x - 110, y + d], [x - 50, y + d * 0.5]]; })();
    const N = [AX, AYS + 128 * AS];
    const BOT = 1262; // the cape ends at his knees: the chair's pole, footrest and base stay visible under it
    const worn = [[N[0] - 34, N[1] - 6], [N[0] - 17, N[1] + 2], [N[0], N[1] + 4], [N[0] + 17, N[1] + 2], [N[0] + 34, N[1] - 6], [N[0] + 122, N[1] + 66], [N[0] + 168, BOT - 8],
      [N[0] + 70, BOT + 4], [N[0], BOT - 4], [N[0] - 80, BOT + 6], [N[0] - 168, BOT - 8], [N[0] - 122, N[1] + 66]];
    const spline = (P) => { // closed Catmull-Rom → cubic Béziers
      const n = P.length; let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
      for (let i = 0; i < n; i++) {
        const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
        d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
      }
      return d + "Z";
    };
    const s1 = driver([[c.dial, 0], [c.dial + 0.4, 1, "power2.inOut"]]);
    const s2 = driver([[c.cape, 0], [c.cape + 0.42, 1, "power2.inOut"]]);
    const shape = (t) => {
      const a = t >= c.wipe + c.wipeD + 0.02 ? 0 : s1(t), b = t >= c.wipe + c.wipeD + 0.02 ? s2(t) : 0;
      // mid-throw the cape lifts (an arc), so it flies over to him instead of sliding
      const lift = -90 * Math.sin(Math.PI * b);
      return spline(held.map((p, i) => { const q = P2(P2(p, hang[i], a), worn[i], b); return [q[0], q[1] + lift * (1 - Math.abs(i - 5.5) / 12)]; }));
    };
    tl.set(["#capeA", "#capeB"], { attr: { d: shape(0) } }, 0);
    gsap.set(["#capeA", "#capeB"], { attr: { d: shape(0) } });
    bake(["#capeA", "#capeB"], c.dial, c.dial + 0.42, (t) => ({ attr: { d: shape(t) } }), 30);
    tl.set(["#capeA", "#capeB"], { attr: { d: shape(c.wipe + c.wipeD + 0.03) } }, c.wipe + c.wipeD + 0.03);
    bake(["#capeA", "#capeB"], c.cape, c.cape + 0.44, (t) => ({ attr: { d: shape(t) } }), 30);
    // layer swap mid-flight (the same shape in both layers): over Kenan's body while held, under it once it's Adnan's
    tl.set("#capeA", { opacity: 0 }, c.cape + 0.22); tl.set("#capeB", { opacity: 1 }, c.cape + 0.22);
    tl.fromTo("#strip", { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, c.cape + 0.4);
  }
  // Kenan's head: looks at the door (left), back for the call; worried brows; a smile at the end
  gsap.set("#kn-head", { svgOrigin: "0 120" });
  const knHead = (r, t, d) => tl.to("#kn-head", { rotation: r, duration: d ?? 0.3, ease: "power2.inOut" }, t);
  const iris = (id, x, y, t, d) => tl.to(`.${id}-iris`, { x, y, duration: d ?? 0.16, ease: "power2.out" }, t);
  knHead(-7, c.door); iris("kn", -6, 0, c.door);
  move("#kn-brows", { y: 0 }, { y: 5 }, c.door, 0.3, "power2.out");
  knHead(0, c.dial + 0.1); iris("kn", -3, 2, c.dial + 0.1);
  iris("kn", 0, 0, c.hangUp + 0.2); knHead(-4, c.hangUp + 0.2, 0.4);
  move("#kn-brows", { y: 5 }, { y: 0 }, c.wipe + c.wipeD + 0.02, 0.01);
  tl.set("#kn-head", { rotation: 0 }, c.wipe + c.wipeD + 0.02);
  iris("kn", -6, 0, c.doorOpen, 0.2);                       // he sees Adnan come in
  iris("kn", -5, 3, c.sit, 0.2);
  {
    const up = document.querySelector("#kn-head path[stroke='#6E3E32']"), lo = document.querySelector("#kn-head path[fill='#B96F5E']");
    const MU = { n: "M-15 63 Q0 66 15 63", f: "M-15 68 Q0 60 15 68", s: "M-17 60 Q0 71 17 60" };
    const ML = { n: "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z", f: "M-10 68 Q0 73.5 10 68 Q0 70 -10 68 Z", s: "M-12 63.5 Q0 74 12 63.5 Q0 69 -12 63.5 Z" };
    const mouth = (a, b, t, d) => { tl.fromTo(up, { attr: { d: MU[a] } }, { attr: { d: MU[b] }, duration: d, ease: "power2.inOut", ...IR }, t); tl.fromTo(lo, { attr: { d: ML[a] } }, { attr: { d: ML[b] }, duration: d, ease: "power2.inOut", ...IR }, t); };
    mouth("n", "f", c.door + 0.1, 0.3);
    tl.set(up, { attr: { d: MU.n } }, c.wipe + c.wipeD + 0.02); tl.set(lo, { attr: { d: ML.n } }, c.wipe + c.wipeD + 0.02);
    mouth("n", "s", c.sit - 0.1, 0.3);
  }
  // blinks (seek-safe: fixed times)
  const blink = (id, t) => { tl.fromTo(`#${id}-eyes`, { scaleY: 1 }, { scaleY: 0.08, duration: 0.067, ease: "power1.in", ...IR }, t); tl.fromTo(`#${id}-eyes`, { scaleY: 0.08 }, { scaleY: 1, duration: 0.1, ease: "power1.out", ...IR }, t + 0.1); };
  [1.2, c.clock1 + 0.7, c.split + 2.4, c.out + 0.6, c.clip + 0.8, c.cta + 1.9, c.cta + 4.3].forEach((t) => t < TOTAL - 0.2 && blink("kn", t));
  [0.7, c.bench1 + 1.2, c.out + 1.1, c.cta + 1.2, c.cta + 3.6].forEach((t) => t < TOTAL - 0.2 && blink("g1", t));
  [1.6, c.split + 1.1, c.clip + 0.3, c.cta + 2.6, c.cta + 5.0].forEach((t) => t < TOTAL - 0.2 && blink("g2", t));
  // round 6: under the glass CTA the bench guys breathe (a slow 2–3 px rise and fall, out of phase), so the shop stays alive
  [["#g1-b", "#g1-hw", 3.1, 0], ["#g2-b", "#g2-hw", 3.6, 1.3]].forEach(([b, h, per, ph]) =>
    bake([b, h], c.cta, TOTAL, (t) => ({ y: -2.6 * Math.sin((t - c.cta) * 2 * Math.PI / per) * Math.min(1, (t - c.cta) / 0.6) }), 30));

  // talking mouths: open on the speaker's own letter timing (closed in the pauses)
  function talk(sel, ids) {
    const lns = ids.map((id) => T.lines[id]);
    const on = (t) => lns.some((l) => { const tt = l.times; if (t < l.start || t > l.end - 0.12) return false; for (let i = 1; i < tt.length; i++) if (t >= tt[i - 1] && t < tt[i]) return tt[i] - tt[i - 1] < 0.35; return t < tt[tt.length - 1] + 0.1; });
    lns.forEach((l) => bake(sel, l.start, l.end + 0.05, (t) => ({ scaleY: on(t) ? 0.3 + 0.7 * Math.abs(Math.sin((t - l.start) * 13.5)) : 0.08 }), 30));
  }
  talk("#kn-mo", ["v03"]);
  talk("#mz-mo", ["v04"]);
  talk("#ms-mo", ["v07"]);   // round 2: Mirza says "Uh, u deset ne mogu…" on his face shot

  /* ================= the waiting guys ================= */
  ["g1", "g2"].forEach((g) => gsap.set(`#${g}-head`, { svgOrigin: "0 120" }));
  iris("g1", 6, 2, c.bench1); iris("g2", 5, 2, c.bench1 + 0.08);
  tl.to("#g1-head", { rotation: 5, duration: 0.3, ease: "power2.out" }, c.bench1);
  // round 2, v05 "Dok se on javi, cijeli dan ti se pomjeri.": the curly guy lifts his wrist and looks at his watch, then sighs
  // (shoulders up and down, eyes shut); the guy in orange checks his phone, lowers it and leans back against the wall, eyes up
  const NEXT = c.wipe + c.wipeD + 0.02;   // next Saturday (hidden behind Mirza's room): everyone back to the lap pose
  {
    const LAP = { R: { E: [-122, 330], H: [-62, 455] }, L: { E: [122, 330], H: [62, 455] } };
    const WATCH = { E: [-160, 318], H: [-28, 268] };          // the forearm across his chest, the watch face up toward his eyes
    const PHONE = { E: [150, 330], H: [44, 286] };            // the phone at his chest, screen toward him (we see its back)
    const g1R = [[0, LAP.R], [c.g1Watch, LAP.R], [c.g1Watch + 0.32, WATCH, "power2.out"], [c.g1Sigh - 0.05, WATCH], [c.g1Sigh + 0.3, LAP.R, "power2.inOut"]];
    const g2L = [[0, LAP.L], [c.g2Phone, LAP.L], [c.g2Phone + 0.3, PHONE, "power2.out"], [c.g2Lean - 0.12, PHONE], [c.g2Lean + 0.2, LAP.L, "power2.inOut"]];
    driveArm("g1-aR", "R", g1R);
    driveArm("g2-aL", "L", g2L);
    tl.set("#g1-aR", { attr: { d: armPath(SH.R, LAP.R.E, LAP.R.H) } }, NEXT); tl.set("#g1-aR-h", { attr: { transform: `translate(${LAP.R.H[0]} ${LAP.R.H[1]})` } }, NEXT);
    tl.set("#g2-aL", { attr: { d: armPath(SH.L, LAP.L.E, LAP.L.H) } }, NEXT); tl.set("#g2-aL-h", { attr: { transform: `translate(${LAP.L.H[0]} ${LAP.L.H[1]})` } }, NEXT);
    // the watch rides on his wrist, 36 units up the forearm from the hand (the hand circle is r 25), the strap across the forearm;
    // the face slides to the wrist's upper edge (toward his eyes) and is seen at an angle as he raises it to read the time
    const dWatch = Math.hypot(WATCH.H[0] - LAP.R.H[0], WATCH.H[1] - LAP.R.H[1]);
    const watchAt = (t) => { const p = poseAt(g1R, t), dx = p.E[0] - p.H[0], dy = p.E[1] - p.H[1], l = Math.hypot(dx, dy);
      const x = p.H[0] + dx / l * 36, y = p.H[1] + dy / l * 36, a = Math.atan2(dy, dx) * 180 / Math.PI;
      const b = sstep(1 - Math.hypot(p.H[0] - WATCH.H[0], p.H[1] - WATCH.H[1]) / dWatch);   // 0 on his lap, 1 raised to read it
      return { attr: { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})` } , b }; };
    const wfAt = (b) => ({ attr: { transform: `translate(0 ${(15 * b).toFixed(1)}) scale(${(1 - 0.08 * b).toFixed(3)} ${(1 - 0.3 * b).toFixed(3)})` } });
    const wPose = (t) => { const w = watchAt(t); return { attr: w.attr }; };
    const wfPose = (t) => wfAt(watchAt(t).b);
    gsap.set("#g1-watch", wPose(0)); gsap.set("#g1-wf", wfPose(0));
    bake("#g1-watch", c.g1Watch, c.g1Sigh + 0.31, wPose, 30); bake("#g1-wf", c.g1Watch, c.g1Sigh + 0.31, wfPose, 30);
    tl.set("#g1-watch", wPose(0), NEXT); tl.set("#g1-wf", wfPose(0), NEXT);
    // looking: the curly guy down at his wrist, the orange guy down at his phone
    tl.to("#g1-head", { rotation: -3, duration: 0.3, ease: "power2.inOut" }, c.g1Watch + 0.1); iris("g1", -3, 6, c.g1Watch + 0.12, 0.2);
    move("#g1-brows", { y: 0 }, { y: 4 }, c.g1Watch + 0.2, 0.25, "power2.out");
    tl.fromTo("#g1-eyes", { scaleY: 1 }, { scaleY: 0.6, duration: 0.15, ...IR }, c.g1Watch + 0.12);   // lids down: looking down
    tl.fromTo("#g2-eyes", { scaleY: 1 }, { scaleY: 0.6, duration: 0.15, ...IR }, c.g2Phone + 0.1);
    move("#g2-brows", { y: 0 }, { y: 3 }, c.g2Phone + 0.15, 0.25, "power2.out");
    tl.fromTo("#g2-ph", { opacity: 0 }, { opacity: 1, duration: 0.1, ...IR }, c.g2Phone + 0.05);
    tl.to("#g2-ph", { opacity: 0, duration: 0.1 }, c.g2Lean + 0.1);
    tl.to("#g2-head", { rotation: 4, duration: 0.3, ease: "power2.inOut" }, c.g2Phone + 0.08); iris("g2", 3, 6, c.g2Phone + 0.1, 0.2);
    // the sigh: shoulders and head rise and fall, eyes shut on the out-breath, head shakes once
    tl.fromTo(["#g1-b", "#g1-hw"], { y: 0 }, { keyframes: [{ y: -9, duration: 0.3, ease: "sine.out" }, { y: 2, duration: 0.45, ease: "sine.inOut" }, { y: 0, duration: 0.2 }], ...IR }, c.g1Sigh);
    tl.fromTo("#g1-eyes", { scaleY: 0.6 }, { scaleY: 0.12, duration: 0.12, ...IR }, c.g1Sigh + 0.3);
    tl.fromTo("#g1-eyes", { scaleY: 0.12 }, { scaleY: 1, duration: 0.15, ...IR }, c.g1Sigh + 0.72);
    tl.to("#g1-head", { keyframes: [{ rotation: -6, duration: 0.18 }, { rotation: 5, duration: 0.24 }, { rotation: 2, duration: 0.2 }], ease: "sine.inOut" }, c.g1Sigh + 0.3);
    iris("g1", 6, 1, c.g1Sigh + 0.75, 0.2);
    // leaning back: he slumps against the wall (upper body tips back about his hips), eyes roll up to the ceiling
    const hip = `${G2X} ${GY + 470 * GS}`;
    gsap.set(["#g2-b", "#g2-hw"], { svgOrigin: hip });
    tl.fromTo(["#g2-b", "#g2-hw"], { rotation: 0, y: 0 }, { rotation: 4, y: 6, duration: 0.45, ease: "power2.inOut", ...IR }, c.g2Lean + 0.12);
    tl.to("#g2-head", { rotation: -5, duration: 0.4, ease: "power2.inOut" }, c.g2Lean + 0.15); iris("g2", 1, -6, c.g2Lean + 0.2, 0.25);
    move("#g2-brows", { y: 3 }, { y: -4 }, c.g2Lean + 0.2, 0.25, "power2.out");
    tl.fromTo("#g2-eyes", { scaleY: 0.6 }, { scaleY: 1, duration: 0.2, ...IR }, c.g2Lean + 0.2);
    // next Saturday: all reset (they are only seen again at 10:00)
    tl.set(["#g1-b", "#g1-hw", "#g2-b", "#g2-hw"], { y: 0, rotation: 0 }, NEXT);
    tl.set(["#g1-head", "#g2-head"], { rotation: 0 }, NEXT); tl.set(["#g1-brows", "#g2-brows"], { y: 0 }, NEXT); tl.set(["#g1-eyes", "#g2-eyes"], { scaleY: 1 }, NEXT);
    // round 2: at 08:02 (Kenan's shot over his shoulder) the shop is empty; the bench is full again at 10:00
    tl.set(["#g1-b", "#g1-hw", "#g2-b", "#g2-hw"], { autoAlpha: 0 }, NEXT);
    tl.set(["#g1-b", "#g1-hw", "#g2-b", "#g2-hw"], { autoAlpha: 1 }, c.outCut);
  }
  // next Saturday 10:00: they look at Adnan walking in
  iris("g1", -4, 0, NEXT, 0.01); iris("g2", -4, 0, NEXT, 0.01);
  iris("g1", 6, 0, c.doorOpen + 0.5, 0.3); iris("g2", 6, 0, c.doorOpen + 0.6, 0.3);

  /* ================= Mirza: buzz, the grab, "Joj, bruda… zaboravio." ================= */
  c.buzz.forEach((t) => {
    tl.fromTo("#mz-np", { x: 0 }, { x: 3, duration: 0.04, repeat: 9, yoyo: true, ease: "sine.inOut", ...IR }, t);
    tl.set("#mz-np", { x: 0 }, t + 0.42);
    tl.fromTo("#mz-lit", { opacity: 0 }, { opacity: 0.9, duration: 0.06, ...IR }, t);
  });
  tl.to("#mz-lit", { opacity: 0, duration: 0.1 }, c.grab + 0.3);
  {
    // round 2: his right hand gropes for the phone on the duvet, picks it up and brings it to the up ear (elbow up-left, no arm
    // over his head, never across his face); shoulder angle phi + forearm angle th, eased together (th via straight up)
    const kP = driver([[c.grab, NA_REST[0]], [c.grab + 0.25, NA_GRAB[0], "power2.out"], [c.grab + 0.3, NA_GRAB[0]], [c.grab + 0.78, NA_EAR[0], "power2.inOut"]]);
    const kT = driver([[c.grab, NA_REST[1]], [c.grab + 0.25, NA_GRAB[1], "power2.out"], [c.grab + 0.3, NA_GRAB[1]], [c.grab + 0.78, NA_EAR[1], "power2.inOut"]]);
    const at = (t) => naPose(kP(t), kT(t));
    bake("#mz-arm", c.grab, c.grab + 0.78, (t) => { const p = at(t); return { attr: { d: `M${NA.S.join(" ")} L${p.E.map((v) => v.toFixed(1)).join(" ")} L${p.W.map((v) => v.toFixed(1)).join(" ")}` } }; }, 30);
    bake("#mz-hand", c.grab, c.grab + 0.78, (t) => { const p = at(t); return { attr: { transform: `translate(${p.W[0].toFixed(1)} ${p.W[1].toFixed(1)}) rotate(${p.th.toFixed(1)})` } }; }, 30);
    tl.set("#mz-np", { opacity: 0 }, c.grab + 0.27); tl.set(["#mz-hph", "#mz-hfg"], { opacity: 1 }, c.grab + 0.27);
    // groggy: the eyes open half way, brows up, a slow blink
    tl.fromTo("#mz-eyes", { scaleY: 0.1 }, { scaleY: 0.42, duration: 0.3, ease: "power2.out", ...IR }, c.grab + 0.2);
    tl.fromTo("#mz-eyes", { scaleY: 0.42 }, { scaleY: 0.1, duration: 0.12, ...IR }, T.lines.v04.start + 0.5);
    tl.fromTo("#mz-eyes", { scaleY: 0.1 }, { scaleY: 0.5, duration: 0.25, ...IR }, T.lines.v04.start + 0.7);
    move("#mz-brows", { y: 0 }, { y: -5 }, T.lines.v04.start + 0.6, 0.3, "power2.out");
  }

  /* ================= the door + Adnan walks in (v09) ================= */
  // round 4 (owner: no small Adnan in the doorway, no scale ramp): the leaf swings open as we cut; Adnan, at his normal shop size
  // the whole time, steps in from the left from behind the left door jamb (one copy, clipped at the jamb: revealed as he steps out),
  // walks across the shop to the chair with planted steps (no sliding), stops and sits; the leaf swings shut behind him
  tl.fromTo("#door-leaf", { scaleX: 1 }, { scaleX: 0.16, svgOrigin: "236 0", duration: 0.4, ease: "power2.out", ...IR }, c.doorOpen);
  tl.to("#door-leaf", { scaleX: 1, svgOrigin: "236 0", duration: 0.5, ease: "power2.inOut" }, c.adThru + 0.35);
  {
    const tB0 = c.adIn, tB1 = c.sit, t1 = tB1, NB = 5, dB = (tB1 - tB0) / NB, LEG = 380, S = AS;
    const X0 = JAMB - 130 * S - 100;      // hidden behind the jamb until the leaf is mostly open (~0.17 s), then he steps out
    // already walking as he comes out (constant pace), then slowing to a stop at the chair (speed ramps down over the last 40 %)
    const KE = 0.6, VE = 1 / (KE + (1 - KE) / 2);
    const eB = (p) => { p = clamp(p, 0, 1); return p < KE ? VE * p : VE * (KE + (p - KE) - (p - KE) * (p - KE) / (2 * (1 - KE))); };
    const XB = (t) => lerp(X0, AX, eB((t - tB0) / (tB1 - tB0)));
    const tk = (k) => tB0 + k * dB;
    // legs swing from the middle of the hips while he walks (a stride, never crossed); standing still they hang from their own hips
    const MB = (t) => sstep((tB1 - t) / 0.3);
    // foot plants (screen x): step k (during tk(k)…tk(k+1)) swings R when k is even, L when odd; a walking foot lands half a step
    // ahead of the hips; the last two steps close under the hips at the chair. On the first frame he is mid-stride (L just landed)
    const plant = { R: [], L: [] }, L0 = XB(tk(1)) - XB(tk(0));
    plant.L.push(X0 + L0 / 2); plant.R.push(X0 - L0 / 2);
    for (let k = 0; k < NB; k++) {
      const side = k % 2 ? "L" : "R";
      plant[side].push(k >= NB - 2 ? XB(tB1) + (side === "R" ? 35 : -35) * S : XB(tk(k + 1)) + (XB(tk(k + 1)) - XB(tk(k))) / 2);
    }
    const pose = (t) => {
      const legs = { L: { th: 0, sy: 1 }, R: { th: 0, sy: 1 } };
      const tt = clamp(t, tB0, tB1), k = Math.min(NB - 1, Math.floor((tt - tB0) / dB)), ph = clamp((tt - tB0) / dB - k, 0, 1);
      const X = XB(tt);
      const swing = k % 2 ? "L" : "R", stance = swing === "R" ? "L" : "R";
      // R plants: [start, k0, k2, k4]; L plants: [start, k1, k3]. Swing foot travels plant[i] → plant[i+1]; stance sits on its last
      const iS = swing === "R" ? k / 2 : (k - 1) / 2, iT = stance === "L" ? (k + 1) / 2 - 0.5 : k / 2;
      const fx = { [swing]: lerp(plant[swing][iS], plant[swing][iS + 1], gsap.parseEase("sine.inOut")(ph)), [stance]: plant[stance][Math.round(iT)] };
      const m = MB(tt); legs.m = m;
      ["L", "R"].forEach((sd) => { const hip = X + (sd === "R" ? 35 : -35) * (1 - m) * S, dx = clamp((fx[sd] - hip) / S / LEG, -0.6, 0.6); legs[sd].th = -Math.asin(dx) * 180 / Math.PI; });
      legs[swing].sy = 1 - 0.1 * Math.sin(Math.PI * ph);
      const bob = LEG * (1 - Math.cos(legs[stance].th * Math.PI / 180));
      const sw = (swing === "R" ? 1 : -1) * Math.sin(Math.PI * ph) * m;
      return { X, S, top: FLOOR - 830 * S + bob * S, legs, sw };
    };
    const inner = (t) => { const q = pose(t); return { attr: { transform: `translate(${q.X.toFixed(2)} ${q.top.toFixed(2)}) scale(${q.S.toFixed(4)})` } }; };
    const legT = (sd) => (t) => { const lg = pose(t).legs, q = lg[sd], hx = sd === "R" ? 35 : -35, m = lg.m || 0;
      return { attr: { transform: `translate(${(hx * (1 - m)).toFixed(2)} 450) rotate(${q.th.toFixed(2)}) scale(1 ${q.sy.toFixed(3)}) translate(${-hx} -450)` } }; };
    // arms swing a little against the legs (the hand comes up as it swings toward us)
    const armT = (sd) => (t) => { const q = pose(t), g = sd === "R" ? -1 : 1, v = (sd === "R" ? 1 : -1) * q.sw;
      return { attr: { d: armPath(SH[sd], [g * 118, 330], [g * 104 + g * 4 * Math.max(0, v), 452 - 14 * Math.max(0, v)]) } }; };
    const handT = (sd) => (t) => { const q = pose(t), g = sd === "R" ? -1 : 1, v = (sd === "R" ? 1 : -1) * q.sw;
      return { attr: { transform: `translate(${(g * 104 + g * 4 * Math.max(0, v)).toFixed(1)} ${(452 - 14 * Math.max(0, v)).toFixed(1)})` } }; };
    ["ad-bi", "ad-hi"].forEach((x) => gsap.set(`#${x}`, inner(tB0)));
    bake(["#ad-bi", "#ad-hi"], tB0, tB1, inner, 30);
    bake("#ad-legL", tB0, tB1, legT("L"), 30); bake("#ad-legR", tB0, tB1, legT("R"), 30);
    ["R", "L"].forEach((sd) => { bake(`#ad-a${sd}`, tB0, tB1, armT(sd), 30); bake(`#ad-a${sd}-h`, tB0, tB1, handT(sd), 30); });
    // one copy only: hidden until we cut to the wide (he is behind the jamb on that frame), then revealed by the clip as he walks
    gsap.set(["#ad-b", "#ad-hw"], { autoAlpha: 0 });
    tl.set(["#ad-b", "#ad-hw"], { autoAlpha: 1 }, tB0);
    // sit: down onto the seat; the legs fold (front view: the shins stay, the thighs come toward us under the cape)
    const dy = (AYS - AYW);
    gsap.set("#ad-legs", { svgOrigin: "0 830" });
    tl.fromTo(["#ad-b", "#ad-hm"], { y: 0 }, { y: dy, duration: 0.32, ease: "power2.inOut", ...IR }, t1);
    tl.fromTo("#ad-legs", { scaleY: 1 }, { scaleY: (830 - 450 - dy / AS) / (830 - 450), duration: 0.32, ease: "power2.inOut", ...IR }, t1);
    tl.fromTo("#ad-legs", { y: 0 }, { y: -dy / AS, duration: 0.32, ease: "power2.inOut", ...IR }, t1);
    gsap.set("#ad-head", { svgOrigin: "0 120" });
    iris("ad", 0, 1, tB0, 0.01); iris("ad", 5, 0, tB0 + 0.2, 0.2); iris("ad", 0, -2, t1 + 0.3, 0.3);
    blink("ad", c.clip + 0.5);
  }

  /* ================= the phone, HELD in a hand inside a sharp scene (round 1, poziv's rig) =================
     Mirza's phone in his RIGHT hand over his shoulder in his room, then Kenan's phone in his LEFT hand over his shoulder in the shop.
     #rig moves like the camera framing (x / y / scale / rotation about its centre, screen 540,960); the hands ride with the phone. */
  Screens.injectCss();
  ChairoNotif.inject();
  const ph = IPhone.create($("#ph-host"), { id: "pp", time: "", battery: 72 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  const A = Z.app, B = Z.booking;
  const sbTime = ph.root.querySelector(".iph-stb .tm");
  sbTime.textContent = A.status;
  /* the hand (poziv v11 geometry, rig units: phone screen x ±195, y ±422, outer rim ±206 / ±433), a LEFT hand: sleeve + forearm
     from the bottom left → wrist under the phone's lower-left → palm behind the phone; front layer: the thumb up the LEFT edge,
     four fingertips curled over the RIGHT edge. mirror = his RIGHT hand (thumb on the right edge, fingers round the left). */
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
  hand("m", MZ.skin, ["#6F8BAA", "#55708F"], true);    // Mirza: right hand, pyjama sleeve
  hand("k", KEN.skin, KEN.top, false);                  // Kenan: left hand, mustard sleeve (poziv)
  gsap.set(["#hb-k", "#hf-k"], { autoAlpha: 0 });
  const bellI = `<svg width="20" height="20" viewBox="0 0 40 40" fill="none" stroke="#F2EFE6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 27 V18 Q11 10 20 10 Q29 10 29 18 V27 L31 29 H9Z"/><path d="M17 32 Q20 35 23 32"/></svg>`;
  ph.content.innerHTML = `
    <div class="scr" id="scLockM"><div class="wpk"></div><div class="ld" id="lmD">${Z.lockM.date}</div><div class="lt" id="lmT">${Z.lockM.time}</div>
      ${ChairoNotif.html({ id: "p6", title: Z.push6.title, body: Z.push6.body, top: 268 })}</div>
    <div class="scr" id="scHome"><div class="ap">
      <div class="top" id="apTop"><span class="shop">${ChairoCTA.chairSvg(22, "#F2EFE6", 50)}${A.shop}</span><span class="bellb">${bellI}</span></div>
      <div class="hi" id="apHi">${A.hi}</div>
      <div class="card" id="apCard">${Screens.portrait("kenan", 354, 330)}
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,#0b0b0b 100%)"></div>
        <span class="pill" id="apDay" style="left:14px;background:rgba(0,0,0,.4)">${A.day}</span>
        <span class="pill" id="apLeft" style="right:14px;background:#515151;color:#fff;font-weight:700">${A.left}</span>
        <div id="apTime" style="position:absolute;left:18px;right:18px;bottom:16px"><div class="tm" style="position:relative;display:inline-block;overflow:hidden">${A.time}</div>
          <div style="font-size:15px;opacity:.85;margin:4px 0 12px">${A.line}</div><div class="acts"><span id="apPom" style="display:inline-block">Pomjeri</span><span>Upute</span><span>Otkaži</span></div></div>
      </div></div></div>
    ${Screens.flow()}
    <div class="scr" id="scLockK"><div class="wpk k"></div><div class="ld" id="lkD">${Z.lockK.date}</div><div class="lt" id="lkT">${Z.lockK.time}</div>
      ${ChairoNotif.html({ id: "pA", title: Z.pushA.title, body: Z.pushA.body, top: 268 })}
      ${ChairoNotif.html({ id: "pN", title: Z.pushN.title, body: Z.pushN.body, top: 268 })}</div>`;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  const touchD = document.createElement("div"); touchD.id = "touchD";
  ph.screen.append(touch, ripple, touchD);
  gsap.set([touch, ripple, touchD], { xPercent: -50, yPercent: -50 });
  // tap targets, measured before anything is transformed (phone points)
  const C0 = ph.content.getBoundingClientRect();
  const PT = (sel) => { const r = $(sel).getBoundingClientRect(); return [r.left - C0.left + r.width / 2, r.top - C0.top + r.height / 2]; };
  const pPush = PT("#p6"), pPom = PT("#apPom"), pBtn = PT("#cta");
  const screens = ["#scLockM", "#scHome", "#flow", "#scLockK"];
  gsap.set(screens.slice(1), { autoAlpha: 0 });
  gsap.set(sbTime, { opacity: 0 });
  // framings (rig about its centre): Mirza's phone low and to the right of his knees, the room above; a gentle push for the app;
  // Kenan's phone low in the frame, the shop (clock, mirror, empty chair, bench) above and around it
  const MP0 = { x: -40, y: 480, scale: 1.3, rotation: 3 }, MP1 = { x: -42, y: 466, scale: 1.32, rotation: 3.4 },
    MAPP = { x: -20, y: -40, scale: 1.4, rotation: 2 }, MAPP1 = { x: -21, y: -46, scale: 1.41, rotation: 2.2 },
    KP0 = { x: -150, y: 560, scale: 1.25, rotation: -3 }, KP1 = { x: -154, y: 548, scale: 1.27, rotation: -3.4 };
  gsap.set("#rig", MP0);
  function touchTap(t, [x, y], btn) {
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
  // the white stripe (poziv v3): a soft band BEHIND the text of an element (text keeps its colour), sweeping across, then gone
  let nWave = 0;
  function stripe(sel, t, d, o = {}) {
    const el = typeof sel === "string" ? $(sel) : sel, w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = el.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW / 2) - BW / 2;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", ...IR }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", ...IR }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d - 0.22);
  }

  // v06: next Saturday 08:00 — Mirza's room slides in, he's asleep; the push buzzes his phone on the nightstand; he wakes and reaches
  move("#morn", { x: 1100 }, { x: 0 }, c.wipe, c.wipeD, "power2.inOut");
  tl.fromTo("#mm-np", { x: 0 }, { x: 3, duration: 0.04, repeat: 9, yoyo: true, ease: "sine.inOut", ...IR }, c.mBuzz);
  tl.set("#mm-np", { x: 0 }, c.mBuzz + 0.42);
  tl.fromTo("#mm-lit", { opacity: 0 }, { opacity: 0.9, duration: 0.06, ...IR }, c.mBuzz);
  tl.fromTo("#mm-eyes", { scaleY: 0.1 }, { scaleY: 0.45, duration: 0.2, ease: "power2.out", ...IR }, c.mWake - 0.1);
  move("#mm-brows", { y: 0 }, { y: -5 }, c.mWake, 0.25, "power2.out");
  {
    // he reaches (mWake → mGrab), picks the phone up off the nightstand and pulls it toward him as he starts to get up (round 3:
    // the lying shot is ≥ 1 s on screen; cut on the action to over his shoulder, sitting up)
    const S = [842, 600], phoneAt = [NS[0], NS[1] + 4], lifted = [930, 512], el0 = [915, 640], el1 = [900, 600];
    const kR = (t) => gsap.parseEase("power2.out")(clamp((t - c.mWake) / 0.32, 0, 1));
    const kL = (t) => gsap.parseEase("power2.inOut")(clamp((t - c.mGrab - 0.04) / 0.42, 0, 1));
    const handAt = (t) => P2(P2(S, phoneAt, kR(t)), lifted, kL(t)), elAt = (t) => P2(P2(S, el0, kR(t)), el1, kL(t));
    tl.fromTo(["#mm-arm", "#mm-hand"], { opacity: 0 }, { opacity: 1, duration: 0.08, ...IR }, c.mWake);
    gsap.set("#mm-hph", { opacity: 0 });
    bake("#mm-arm", c.mWake, c.mPov, (t) => ({ attr: { d: `M${S[0]} ${S[1]} L${elAt(t).map((v) => v.toFixed(1)).join(" ")} L${handAt(t).map((v) => v.toFixed(1)).join(" ")}` } }), 30);
    bake("#mm-hand", c.mWake, c.mPov, (t) => ({ attr: { transform: `translate(${handAt(t).map((v) => v.toFixed(1)).join(" ")})` } }), 30);
    tl.set("#mm-np", { opacity: 0 }, c.mGrab); tl.set("#mm-hph", { opacity: 1 }, c.mGrab);       // the phone is in his hand now
    tl.fromTo("#mm-lit", { opacity: 0.9 }, { opacity: 0, duration: 0.15, ...IR }, c.mGrab);
    // his head comes up off the pillow (he starts to sit up), eyes wider
    gsap.set("#mm-hd", { svgOrigin: `${MH[0] - 40} ${MH[1] + 90}` });
    tl.fromTo("#mm-hd", { rotation: 0, y: 0 }, { rotation: -12, y: -22, duration: 0.45, ease: "power2.inOut", ...IR }, c.mGrab + 0.06);
    tl.fromTo("#mm-eyes", { scaleY: 0.45 }, { scaleY: 0.7, duration: 0.15, ...IR }, c.mGrab + 0.1);
  }
  // cut: over his shoulder, sitting up — the phone in his hand, the room sharp in front of him; the push "Termin uskoro" on the lock
  tl.set("#mpov", { visibility: "inherit" }, c.mPov);
  tl.set("#morn", { visibility: "hidden" }, c.mPov);
  tl.set("#rig", { visibility: "inherit" }, c.mPov);
  ChairoNotif.arrive(tl, "#p6", c.mBuzz);                         // landed while the phone buzzed on the nightstand
  tl.fromTo("#rig", { x: MP0.x, y: MP0.y + 40, scale: MP0.scale, rotation: MP0.rotation + 1.2 }, { ...MP0, duration: 0.22, ease: "power2.out", ...IR }, c.mPov);
  move("#rig", MP0, MP1, c.mPov + 0.22, c.mFace - c.mPov - 0.22);
  move("#mpov-svg", { scale: 1, transformOrigin: "540px 900px" }, { scale: 1.02, transformOrigin: "540px 900px" }, c.mPov, c.mFace - c.mPov);
  stripe("#p6", c.stripe6, 0.6, { w: 150 });
  // cut: him sitting on the edge of the bed (feet on the floor, the phone in his right hand), a medium shot that holds his face:
  // squinting at the phone, his mouth on his own voice ("Uh, u deset ne mogu…"); he taps the push (a small press of the hand)
  // → cut back over his shoulder as his booking opens. Round 3: this one shot replaces the 0.6 s wide + 0.7 s face (no shot < 1 s)
  tl.set("#msit", { visibility: "inherit" }, c.mFace);
  tl.set(["#mpov", "#rig"], { visibility: "hidden" }, c.mFace);
  gsap.set("#ms-head", { svgOrigin: "0 120" });
  tl.set("#ms-head", { rotation: -2 }, c.mFace);
  move("#msit-svg", { scale: 1.3, transformOrigin: "520px 900px" }, { scale: 1.38, transformOrigin: "520px 900px" }, c.mFace, c.mPov2 - c.mFace, "sine.out");
  tl.set("#ms-eyes", { scaleY: 0.38 }, c.mFace);
  tl.set("#ms-brows", { y: 4 }, c.mFace);
  tl.fromTo("#ms-ph", { y: 0 }, { y: 4, duration: 0.06, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.tapPush - 0.06);
  tl.set("#msit", { visibility: "hidden" }, c.mPov2);
  tl.set(["#mpov", "#rig"], { visibility: "inherit" }, c.mPov2);
  // v07 → v08a: his booking (home) → Pomjeri → the time wheel → Pomjeri; the frame eases closer (room still around)
  move("#rig", MP1, MAPP, c.appIn, 0.45, "power2.inOut");
  move("#rig", MAPP, MAPP1, c.appIn + 0.45, c.toKenan - c.appIn - 0.45);
  move("#mpov-svg", { scale: 1.02, transformOrigin: "540px 900px" }, { scale: 1.07, transformOrigin: "540px 900px" }, c.appIn, 0.45, "power2.inOut");
  // r7 (owner: "one frame shows the phone in its full position, then it animates in from 0"): the cut frame (mPov2) showed the
  // lock screen + push for one frame, then a dark screen, then the booking rising in. He tapped the push in the face shot, so the
  // lock screen is gone while we are on his face and the booking starts rising 0.08 s before the cut: the first frame over his
  // shoulder is already part of the same rise (no lock-screen frame, no dark frames)
  const H0 = c.mPov2 - 0.08;
  tl.set("#scLockM", { autoAlpha: 0 }, c.mPov2 - 0.1);
  tl.set("#scHome", { autoAlpha: 1 }, H0);
  tl.set(sbTime, { opacity: 1 }, H0);
  const homeEls = ["#apTop", "#apHi", "#apCard", "#apDay", "#apLeft", "#apTime"];
  homeEls.forEach((x) => gsap.set(x, { opacity: 0 }));
  homeEls.forEach((x, i) => tl.fromTo(x, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", ...IR }, H0 + i * 0.04));
  stripe("#apTime .tm", c.home + 0.18, 0.32, { w: 90 });
  touchTap(c.tapP, pPom, "#apPom");
  {
    const OUT = 0.12, IN = 0.24, S3 = c.tapP + 0.03;
    tl.to("#scHome", { opacity: 0, x: -22, duration: OUT, ease: "power3.in" }, S3);
    gsap.set("#b-barber", { visibility: "hidden" });
    gsap.set("#b-time", { visibility: "inherit" });
    gsap.set("#cnt1", { opacity: 0 }); gsap.set("#cnt3", { opacity: 0.55 });
    ["#bar2", "#bar3"].forEach((x) => gsap.set(x, { backgroundColor: Z.colors.cream }));
    tl.fromTo("#flow", { autoAlpha: 0, x: 22 }, { autoAlpha: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S3 + OUT);
    const addTitle = (sel, parts, vis) => { const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); el.style.cssText = `position:absolute;left:0;top:0;visibility:${vis ? "inherit" : "hidden"}`; $(sel).appendChild(el); return el; };
    addTitle("#tl0", [{ mark: B.title[0] }, B.title[1]], true);
    addTitle("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
    const when = (hm) => [B.days[0].phrase[1], " u ", { mark: hm }];
    const tA = addTitle("#tl2", when(B.timesPick[0]), true);
    const tB = addTitle("#tl2", when(B.timesPick[B.timePick]), false);
    const G = Screens.GEO;
    const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
    const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
    function rowPose(row, pos, h) {
      const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1;
      const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
      return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
    }
    function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
    function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 30); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 30); } }
    poseDrum("dw", B.days.length, 0, G.day.row);
    poseDrum("ta", B.timesStart.length, 0, G.time.row);
    poseDrum("tb", B.timesPick.length, 0, G.time.row);
    gsap.set("#ta", { autoAlpha: 0 });
    const fD = 0.2, settle = Math.max(0.2, c.tapM - 0.1 - (c.flick + fD)), fEnd = c.flick + fD;
    const tpos = driver([[c.flick, 0], [fEnd, B.timePick + 0.45, "power1.in"], [fEnd + settle, B.timePick, "power2.out"]]);
    drag(c.flick, fD, 285, 560, 285, 430);
    rollDrum("tb", B.timesPick.length, tpos, S3, fEnd + settle, G.time.row);
    const timeAt = fEnd + settle * 0.5;
    flip(tA, "visibility", "inherit", "hidden", timeAt);
    flip(tB, "visibility", "hidden", "inherit", timeAt);
    const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
    const d0 = B.days[0];
    $("#fn0").textContent = `${d0.long} · ${B.timesPick[0]} – ${plus(B.timesPick[0], B.durationMin)}`;
    $("#fn1").textContent = `${d0.long} · ${B.timesPick[B.timePick]} – ${plus(B.timesPick[B.timePick], B.durationMin)}`;
    gsap.set("#fn0", { opacity: 1 });
    flip("#fn0", "opacity", 1, 0, timeAt);
    flip("#fn1", "opacity", 0, 1, timeAt);
    touchTap(c.tapM, pBtn, "#cta");
  }
  // v08: cut to the shop over Kenan's shoulder — his phone in his LEFT hand, the shop sharp (08:02 on the wall clock):
  // "Termin pomjeren" lands, then the freed 10:00 is booked: "Novi termin" (Adnan)
  tl.set(["#mpov"], { visibility: "hidden" }, c.toKenan);
  tl.set(["#hb-m", "#hf-m"], { autoAlpha: 0 }, c.toKenan); tl.set(["#hb-k", "#hf-k"], { autoAlpha: 1 }, c.toKenan);
  ["#scLockM", "#scHome", "#flow"].forEach((x) => tl.set(x, { autoAlpha: 0 }, c.toKenan));
  tl.set("#scLockK", { autoAlpha: 1 }, c.toKenan);
  tl.set(sbTime, { opacity: 0 }, c.toKenan);
  tl.set(["#kn-b", "#kn-hw", "#kn-a", "#capeA"], { autoAlpha: 0 }, c.toKenan);   // we are Kenan: his body is behind the camera
  tl.set(["#kn-b", "#kn-hw", "#kn-a", "#capeA"], { autoAlpha: 1 }, c.outCut);
  tl.fromTo("#rig", { x: KP0.x, y: KP0.y + 60, scale: KP0.scale, rotation: KP0.rotation - 2 }, { ...KP0, duration: 0.3, ease: "power2.out", ...IR }, c.toKenan);
  move("#rig", KP0, KP1, c.toKenan + 0.3, c.out - c.toKenan - 0.3);
  ChairoNotif.arrive(tl, "#pA", c.banA, { shake: "#rigS" });
  stripe("#pA", c.stripeA, 0.7, { w: 150 });
  ChairoNotif.arrive(tl, "#pN", c.rowIn, { shake: "#rigS" });
  tl.fromTo("#pA", { y: 0 }, { y: 96, duration: 0.3, ease: "power2.out", ...IR }, c.rowIn);
  stripe("#pN", c.stripeN, 0.75, { w: 150 });
  // v09: he lowers the phone out of frame; cut to the wide shop (10:00 sweeps in), Adnan walks in
  tl.fromTo("#rig", { ...KP1 }, { y: KP1.y + 900, rotation: KP1.rotation - 6, duration: c.outCut - c.out, ease: "power2.in", ...IR }, c.out);
  tl.set("#rig", { visibility: "hidden" }, c.outCut);

  /* ================= subtitles (story lines only; the app talks for itself) ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a0, b0, text, id], i) => {
      let b = b0;
      let a = a0;
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      // the call: on the seam of the split (y 860), clear of Mirza's face above and Kenan's head below
      if (id === "v03" || id === "v04") { w.style.top = `${860 - 1330 - 55}px`; w.setAttribute("data-layout-allow-overflow", ""); }
      if (id === "v02") a = Math.max(a, c.hookOut + 0.12);
      if (id === "v03") a = Math.max(a, c.capV03);
      if (id === "v09a") a = Math.max(a, c.outCut);  // r6: on the cut (voice 0.02 s before it; was +0.05). round 1: not over Kenan's phone while he lowers it
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", ...IR }, a);
      if (id === "v05") b = Math.min(b, c.wipe + 0.12);  // v1 audit: gone before Mirza's room slides over it
      if (id === "v09b") b = Math.min(b, c.cta + 0.05);   // r6: gone as the glass starts (no faint blurred caption under the CTA)
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  /* ================= r7: wipes at toKenan and outCut (owner: the two hard cuts were "too fast") =================
     One soft panel sweeps across the frame from the right to the left in one continuous eased move (power2.inOut, c.slideD s,
     centred on the cut); the shot changes at the one instant it covers the frame, so neither shot ever jumps.
     (A push slide with a frozen DOM copy of the outgoing shot was built first: it needs a build-time seek of the timeline, and
     the HyperFrames render then lost Mirza's morning room (12.3–13.7 s) although every browser test showed it; dropped.) */
  {
    const root = $("#root");
    const wipe = (t, n, col) => {
      const w = document.createElement("div"), D = c.slideD;
      w.id = `wipe${n}`;
      w.style.cssText = `position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:58;background:${col};box-shadow:0 0 60px rgba(0,0,0,.25);visibility:hidden`;
      root.insertBefore(w, $("#hookbox"));
      tl.set(w, { visibility: "inherit" }, t - D / 2);
      tl.fromTo(w, { x: 1140 }, { x: -1140, duration: D, ease: "power2.inOut", immediateRender: false }, t - D / 2);
      tl.set(w, { visibility: "hidden" }, t + D / 2);
    };
    wipe(c.toKenan, 1, "#AFC4A3");   // into the shop: the shop's sage
    wipe(c.outCut, 2, "#E9E1CF");    // a warm light band, so the two wipes read as the same move, not a flash
  }

  /* ================= the shared CTA: r6 quick + glass over the continuing shop (lib/cta.js), held to the last frame ================= */
  ChairoCTA.mount($("#root"), Z.cta);
  ChairoCTA.animate(tl, c, Z.cta);

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
