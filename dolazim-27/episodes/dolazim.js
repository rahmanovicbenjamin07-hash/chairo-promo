/* episodes/dolazim.js: "Dolazim 27." (the owner-approved script, NARACIJA.md).
   Part 1 (node + browser): lines, music stops, cues, sfx.  Part 2 (browser): the picture (Z.picture).  Part 3: the DOM layer (Z.film). */
Object.assign(window.Z, {
  vo: [
    { id: "f1", who: "faruk", gap: 0.1, say: "Brate dolazim 27., čuvaj mi termin", speak: "Brate dolazim dvadeset sedmog čuvaj mi termin" },
    { id: "h1", who: "haris", gap: -0.15, db: -3, say: "Dolazim 27. brate", speak: "Dolazim dvadeset sedmog brate" },
    { id: "e1", who: "emir", gap: -0.15, db: -4, say: "Brate 27. čuvaj", speak: "Brate dvadeset sedmi čuvaj" },
    { id: "d1", who: "dino", gap: -0.15, db: -4, say: "I ja 27.", speak: "I ja dvadeset sedmog" },
    { id: "k1", who: "kenan", gap: 1.45, say: "U koliko?", speak: "U koliko?" },
    { id: "f2", who: "faruk", gap: 0.12, say: "Pa kad sletim.", speak: "Pa, kad sletim." },
    { id: "k2", who: "kenan", gap: -0.12, say: "Kad slećeš?", speak: "Kad slećeš?" },
    { id: "f3", who: "faruk", gap: 0.12, say: "Zavisi od avio.", speak: "Zavisi od avio." },
    /* line 9: the 8 guys, staggered (gap < 0 = starts before the previous one ends); lead loud, the others quieter */
    { id: "c1", who: "g1", gap: 1.85, db: 0, say: "Čuvaš mi termin?", speak: "Čuvaš mi termin?" },
    { id: "c2", who: "g2", gap: -0.72, db: -6, pan: -0.3, say: "Čuvaš mi termin?", speak: "Čuvaš mi termin?" },
    { id: "c3", who: "g3", gap: -0.72, db: -8, pan: 0.3, say: "Čuvaš mi termin?", speak: "Čuvaš mi termin?" },
    { id: "c4", who: "g4", gap: -0.72, db: -7, pan: -0.2, say: "Čuvaš mi termin?", speak: "Čuvaš mi termin?" },
    { id: "c5", who: "g5", gap: -0.72, db: -9, pan: 0.25, say: "Čuvaš mi termin?", speak: "Čuvaš mi termin?" },
    { id: "c6", who: "g6", gap: -0.72, db: -8, pan: -0.35, say: "Čuvaš mi termin?", speak: "Čuvaš mi termin?" },
    { id: "c7", who: "g7", gap: -0.72, db: -9, pan: 0.35, say: "Čuvaš mi termin?", speak: "Čuvaš mi termin?" },
    { id: "c8", who: "g8", gap: -0.72, db: -7, pan: -0.15, say: "Čuvaš mi termin?", speak: "Čuvaš mi termin?" },
    { id: "n1", who: "nar", gap: 2.5, say: "Ovaj put Faruk ne piše. Otvori Chairo.", speak: "Ovaj put Faruk ne piše. Otvori Čeiro." },
    { id: "n1b", who: "nar", gap: 0.3, say: "Zakaže se sam.", speak: "Zakaže se sam." },   // v5 (owner): over the booking taps. r6: no comma (no pause inside the line)
    { id: "n2", who: "nar", gap: 0.37, say: "A kad sleti, stigne mu podsjetnik.", speak: "A kad sleti, stigne mu podsjetnik." },
    { id: "n3", who: "nar", gap: 0.6, say: "Svi u svoje vrijeme.", speak: "Svi u svoje vrijeme." },   // v5 (owner): fills the montage gap. r7 (owner): "should start earlier" = ~0.5 s into the first montage shot
    { id: "k3", who: "kenan", gap: 1.27, say: "Iz Minhena se zakazuje isto ko iz komšiluka.", speak: "Iz Minhena se zakazuje isto ko iz komšiluka." },
    { id: "cta", who: "kenan", gap: 0.25, say: "Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin.", speak: "Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin" },
  ],
  /* music: DEAD STOP on the last "termin" of the eight guys, back in on the ◀◀ rewind */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stop", "rew"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {};
    /* 1. frame 0: the split (Faruk typing in Minhen / Kenan mid-cut); his DM card is already there, big (v2) */
    c.dm = [-1, L.s("h1") + 0.06, L.s("e1") + 0.06, L.s("d1") + 0.06];
    c.sh2 = L.s("h1") - 0.12;                       // the counter: Kenan + the sveska + the phone, the cards on the clear wall above
    c.sh3 = L.s("e1") - 0.1;                        // closer
    c.sh4 = L.s("d1") - 0.1;                        // back
    c.sh5 = L.e("d1") + 0.02;                       // closer: three silent DMs, three fast "27."
    c.dm.push(c.sh5 + 0.1, c.sh5 + 0.4, c.sh5 + 0.7);
    c.wr = [c.sh2 + 0.3, L.e("h1") - 0.3, L.w("e1", "čuvaj") - 0.1, L.w("d1", "sedmog") - 0.1, c.dm[4] + 0.14, c.dm[5] + 0.14, c.dm[6] + 0.14];
    /* 2. the split again: "U koliko?" / "Pa kad sletim." (he zips the suitcase) / "Kad slećeš?" / "Zavisi od avio." (sits on it) */
    c.split2 = L.s("k1") - 0.16;
    c.zip = L.s("f2") - 0.02; c.sitS = L.s("f3") - 0.05; c.react = L.e("f3") - 0.25;
    /* 3. re-hook: the calendar flips to 27 (held crisp), the door opens (bell), eight guys spill in */
    c.cal = L.e("f3") + 0.05; c.flip = c.cal + 0.2; c.door = c.flip + 0.36 + 0.75; c.crowd = c.door;
    c.chorus = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"].map((id) => L.s(id));
    c.chorusE = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"].map((id) => L.e(id));
    /* v4: the window/car insert is gone (owner: "random ass cut"); the crowd shot runs straight through */
    c.stop = L.w("c8", "termin");                   // DEAD STOP (music cut) on the last "termin"
    c.look = L.e("c8") + 0.04;                      // Kenan: pen still, hand lifted; head AND eyes down (0.5 s) …
    c.lookD = c.look + 0.12; c.lookU = c.lookD + 0.5 + 0.6;   // … hold ~0.6 s (the push-in on the sveska), then to camera (0.4 s) …
    c.rew = c.lookU + 0.4 + 0.55;                   // … deadpan ≥ 0.5 s, then ◀◀ VHS rewind to Minhen, the music back in
    c.ticks = []; for (let x = c.stop + 0.25; x < c.rew - 0.1; x += 0.5) c.ticks.push(+x.toFixed(3));
    c.mun = c.rew + 0.55;
    /* 4. Ovaj put Faruk ne piše. Otvori Chairo. → at the table, his DMs; puts it down + shakes his head; up: home screen, the icon, the app */
    c.putDown = L.w("n1", "ne") - 0.1;
    c.phIn = L.w("n1", "Otvori") - 0.2;   /* r8: −0.2 (was −0.12): the v4 "Otvori Čeiro" is quicker, so the phone comes up a touch earlier and the n1b → n2 gap stays ~0.4 s */  c.appHome = c.phIn + 0.05; c.appIn = Math.max(c.appHome + 0.3, L.w("n1", "Čeiro") - 0.18);   // r6: the icon tap as he says "Čeiro" (r8: −0.18, was −0.15)
    /* v5 (owner): "Zakaže se sam." over the taps: he taps Zakaži on the end of "sam", Zakazano at once; the steps are laid back
       from that tap (each tap answered at once, every scroll settled before the next tap) */
    /* r6: no shot under ~1 s: the arrivals shot ≥ 0.82 s before the banner, Zakazano held ≥ 0.82 s before that cut; so the tap
       lands on "Zakaže se" (before "sam") when the voice leaves no room */
    c.ban = L.w("n2", "stigne") + 0.05; c.phOut = c.ban - 0.82;   // r6: the banner on "stigne" (was −0.12)
    c.done = Math.min(L.w("n1b", "sam") + 0.25, c.phOut - 0.82); c.tapZ = c.done - 0.04;
    c.roll = c.tapZ - 0.5; c.tapS = c.roll - 0.12; c.svc = c.tapS - 0.38; c.tapB = c.svc - 0.2;
    if (c.tapB < c.appIn + 0.25) throw new Error(`booking flow does not fit: tapB ${c.tapB.toFixed(2)} < appIn + 0.25 (${(c.appIn + 0.25).toFixed(2)})`);
    /* 5. A kad sleti, stigne mu podsjetnik. (Sarajevo arrivals, the 26th, evening) */
    c.air = c.phOut; c.smirk = c.ban + 0.12;   // v3: he smirks as the banner lands
    c.push = c.ban + 0.02; c.pushE = c.push + 0.3;   // v3: then ONE gentle push to the banner (readable ≥ 1.2 s before the cut)
    /* 6. the 27th in the shop. r7: n3 early (0.5 s into the first shot), so the montage is 3 shots ≥ 1 s (no voice gap > 1.5 s):
       door: a client walks in (bell) / chair 12 → 13:00 (clipper) / door: Faruk (bell) / 14:00 Faruk sits = k3 (his voice 0.08 s after the cut) */
    c.k3sh = L.s("k3") - 0.08;
    c.m1 = L.e("n2") + 0.12; const st = (c.k3sh - c.m1) / 3;
    if (st < 1.0) throw new Error(`montage shot ${st.toFixed(3)} s < 1.0 s`);
    c.m = [c.m1, c.m1 + st, c.m1 + 2 * st];
    c.smk = L.w("k3", "komšiluka") - 0.1;
    /* 7. the glass outro over the still-playing 14:00 scene; the film ends ~0.6 s after the last word */
    c.cta = L.s("cta") + 0.12;                      // v5 (owner): his voice first, the outro screen ~0.1 s after (r6: measured on vo.wav)
    c.filmEnd = L.e("cta") + 0.6; c.brand = c.filmEnd; c.endCard = c.cta;
    c.taps = [c.tapB, c.tapS];
    c.mdoor = [c.m[0] + 0.08, c.m[2] + 0.08];
    c.mcut = [c.m[1] + 0.05];
    return c;
  },
  /* sfx: [cue, file, offset (s), volume, peak, maxDur]  one soft real sound per beat */
  sfx: [
    ["flip", "flip-a.mp3", 0, 0.45, 0, 0.6],
    ["door", "door-bell.mp3", 0, 0.42, 0, 1.2],
    ["crowd", "assets/sfx/dl/suitcase.mp3", 0.2, 0.42, 0, 1.3],              // rolling suitcases (Freesound 423702, CC0)
    ["sitS", "thud.wav", 0.18, 0.35, 0],
    ["rew", "assets/sfx/dl/rewind-b.mp3", 0, 0.4, 0, 0.95],                 // DJ vinyl spin-back (Freesound 162493, CC0)
    ["done", "chime.mp3", 0, 0.3, 0, 0.9],                                  // ONE sound for Zakazano (no click, no hit on top)
    ["ban", "notification.mp3", 0, 0.36, 0, 1.0],                           // on the banner frame
  ],
  /* the dead stop is never digital silence: the shop's room tone + the wall clock ticking under it */
  ambience: [["shop-ambience.mp3", "stop", "rew", 0.05]],
  sfxLists: [["dm", "pop.mp3", 0.26, 0.0], ["wr", "pencil-x1.wav", 0.36, 0.0], ["taps", "click-soft.mp3", 0.3, 0.0], ["mdoor", "door-bell.mp3", 0.3, 0.0], ["mcut", "clipper-on.wav", 0.22, 0.0], ["ticks", "tick.wav", 0.14, 0.0]],
});

/* ======================================================================================================================
   Part 2 (browser): the picture. Sets: shop (Brko Barber), munich (Faruk's flat), arrivals (Sarajevo airport).
   World units: feet on y 640 at Z 1000 (k = 1 at camera z 0). Every pose is a pure function of t (seek-safe).
   ====================================================================================================================== */
window.Z.picture = function (W) {
  const { c, proj, LS, LE, E, sm, eo, eb, e3, inW, clamp, lerp, f1, blink, setA, setT, setO, cam, mixC, drift, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, clockG, poseClock, INK, GOLD, CHROME, CHROME2, WOODD } = W;
  const S = P2.SKIN, LOOK = window.CAST.LOOK, byId = W.byId;
  const g = (id, x, y, body, s = 1, r = 0) => `<g id="${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const FY = 640, SIT = 70;
  const WOOD = "#9A6B43", CREAM = "#FBF8F0";
  const CC = (k, wx, wy, sx = 540, sy = 960, oy = 0) => ({ x: wx - (sx - 540) / k, y: wy - (sy - 960 - oy) / k, z: 1000 - 1000 / k, r: 0, oy });   // world point (Z 1000) → screen (sx, sy)
  const T0 = (t, a, b) => t >= a && t < b;
  const pose = (id, st) => { const e = byId(id); if (e) P2.pose(e, st); };
  const hop = (t, t0, d = 0.3, h = 10) => (t >= t0 && t < t0 + d ? h * Math.sin(Math.PI * (t - t0) / d) : 0);

  /* ================================================ props ================================================ */
  const LEATHER = "#B4533C", LEATH2 = "#96412E";
  const chairBack = (x) => `<g transform="translate(${x} 0)">${rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32)}</g>`;
  const chairFront = (x) => `<g transform="translate(${x} 0)">${rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME)}</g>`;
  const capeG = (id, x, col) => { const y = FY - 432 + SIT; return `<g id="${id}" transform="translate(${x} 0)"><path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/></g>`; };
  const shins = (x, col, y0 = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y0, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y0 + 86, 21, 10, "#1c1c1c"); }).join("");
  const scissG = (id) => `<g id="${id}"><g class="b1"><path d="M-5 0 L-3 -64 Q2 -70 5 -62 L6 0Z" fill="${CHROME}"/><circle cx="-12" cy="18" r="10" fill="none" stroke="#2B3036" stroke-width="6"/></g><g class="b2"><path d="M-6 0 L-5 -62 Q-2 -70 3 -64 L5 0Z" fill="${CHROME2}"/><circle cx="12" cy="18" r="10" fill="none" stroke="#2B3036" stroke-width="6"/></g></g>`;
  const snip = (id, t, open = 1) => { const a = open * (6 + 6 * Math.abs(Math.sin(t * 14))); const e = byId(id); if (!e) return; setT(e.querySelector(".b1"), `rotate(${f1(-a)})`); setT(e.querySelector(".b2"), `rotate(${f1(a)})`); };
  const penG = (id) => `<g id="${id}">${rect(-5, -66, 10, 70, "#2E5E7E", 4)}${path("M-5 4 L5 4 L0 16Z", "#E9D9B8")}${path("M-2 12 L2 12 L0 16Z", INK)}${rect(-5, -70, 10, 10, "#1E3E56", 3)}</g>`;
  /* a suitcase (front): body, two ribs, the handle up; wheels */
  const suitcase = (id, x, y, col, w = 96, h = 132, handle = 1) => `<g id="${id}" transform="translate(${x} ${y})">${handle ? rect(-w * 0.22, -h - 70, 8, 74, CHROME2, 3) + rect(w * 0.22 - 8, -h - 70, 8, 74, CHROME2, 3) + rect(-w * 0.26, -h - 78, w * 0.52, 14, "#3A3F45", 7) : ""}${rect(-w / 2, -h, w, h - 10, col, 14)}${rect(-w / 2 + 16, -h + 10, 7, h - 30, "rgba(0,0,0,.16)", 3)}${rect(w / 2 - 23, -h + 10, 7, h - 30, "rgba(0,0,0,.16)", 3)}${circ(-w / 2 + 14, -6, 8, INK)}${circ(w / 2 - 14, -6, 8, INK)}</g>`;
  /* r7 (owner: "car looks crap", "license plates … shown so bad", "woman in the car looks hella creepy"): a clean flat sedan adapted from
     vrati-reket lib/set/props.js P.car: no plate, nobody inside. Origin = the ground under its middle; wheels sit ON y; ~430 wide at s 0.66 */
  const car = (x, y, col, s = 0.66) => {
    let b = path("M-320 -40 Q-322 -96 -268 -104 L-170 -112 Q-120 -190 -40 -196 L110 -196 Q170 -192 214 -120 L292 -108 Q330 -100 330 -52 L326 -20 Q324 -4 306 -4 L-304 -4 Q-320 -6 -320 -40Z", col);
    b += path("M-150 -114 Q-108 -178 -44 -182 L30 -182 L30 -114Z", "#8FB7CF") + path("M48 -182 L106 -182 Q156 -178 192 -114 L48 -114Z", "#8FB7CF");
    b += path("M-100 -168 L-70 -176 L-118 -120 L-136 -118Z", "rgba(255,255,255,.45)") + path("M70 -178 L88 -178 L60 -120 L44 -120Z", "rgba(255,255,255,.3)");   // one simple reflection per window
    b += rect(-322, -46, 652, 10, "rgba(0,0,0,.08)", 5) + rect(38, -110, 4, 100, "rgba(0,0,0,.12)", 2) + rect(-12, -100, 26, 6, "rgba(0,0,0,.18)", 3) + rect(150, -96, 26, 6, "rgba(0,0,0,.18)", 3);
    b += rect(296, -80, 30, 18, "#F6E3A8", 6) + rect(-322, -82, 22, 16, "#D9534A", 5);                     // lights (flat, no glow)
    for (const wx of [-200, 200]) b += path(`M${wx - 70} -4 A70 70 0 0 1 ${wx + 70} -4Z`, "rgba(0,0,0,.3)");   // wheel arches
    for (const wx of [-200, 200]) b += circ(wx, -8, 56, "#232327") + circ(wx, -8, 30, "#B9BEC3") + circ(wx, -8, 11, "#8E979D");
    return `<g transform="translate(${x} ${y}) scale(${s})">${ell(0, 0, 320, 14, "rgba(0,0,0,.2)")}<g transform="translate(0 -48)">${b}</g></g>`; };

  /* ================================================ SHOP (Brko Barber) ================================================ */
  const CHX = -150, KX = 40, KX1 = 220, CNT = { x0: 200, x1: 700, top: 470 }, SV = { x: 420, y: 470 }, PH = { x: 600, y: 470 }, DMX = 460;
  const WZ = 1300, DOOR = { x0: 760, x1: 1060, y0: 110, y1: 640 }, WIN = { x0: 1120, x1: 1460, y0: 180, y1: 500 };
  const WALL = "#EADCBF", CALX = -50, CLK = { x: 160, y: 30, r: 70 }, CARX = 1200;
  function shopWall() {
    const D = DOOR, Wn = WIN;
    let s = `<path fill-rule="evenodd" fill="${WALL}" d="M-2400 -2400 H2600 V1400 H-2400Z M${D.x0} ${D.y0} H${D.x1} V${D.y1} H${D.x0}Z M${Wn.x0} ${Wn.y0} H${Wn.x1} V${Wn.y1} H${Wn.x0}Z"/>`;
    for (let x = -2400; x < 2600; x += 120) { if (x + 40 > D.x0 - 10 && x < D.x1 + 10) continue; if (x + 40 > Wn.x0 - 10 && x < Wn.x1 + 10) continue; s += rect(x, -2400, 40, 2400 + 640, "rgba(255,255,255,.22)"); }
    s += line(`M${D.x0 - 14} ${D.y1} V${D.y0 - 14} H${D.x1 + 14} V${D.y1}`, "#5E3E26", 28);
    s += line(`M${Wn.x0} ${Wn.y0} H${Wn.x1} V${Wn.y1} H${Wn.x0}Z`, "#F7F3E8", 22) + rect(Wn.x0 - 22, Wn.y1, Wn.x1 - Wn.x0 + 44, 22, "#F7F3E8", 6);
    /* the sign, the mirror (behind the chair), the calendar, the clock, a price list */
    s += rect(730, -92, 380, 84, INK, 20) + txt(920, -34, 48, GOLD, "BRKO BARBER", 'letter-spacing="3"');
    s += rect(-520, -110, 330, 470, "#CFC6B4", 26) + rect(-500, -90, 290, 430, "#DCE8EC", 18) + path("M-470 -60 L-380 -60 L-470 120Z", "rgba(255,255,255,.55)") + rect(-540, 350, 370, 22, "#5E3E26", 8);
    s += `<g transform="translate(${CALX} 0)">` + rect(-110, -60, 200, 240, "#F7F3E8", 10) + rect(-110, -60, 200, 52, "#C8343B", 10) + rect(-110, -24, 200, 16, "#C8343B") + circ(-60, -70, 9, "#5E3E26") + circ(40, -70, 9, "#5E3E26");
    s += `<g id="calP">` + txt(-10, -20, 30, "#FBF8F0", "DECEMBAR", 'letter-spacing="1.5"') + `<g id="cal26">${txt(-10, 130, 128, INK, "20")}</g><g id="cal27" opacity="0">${txt(-10, 130, 128, "#C8343B", "27")}</g></g>`;
    s += `<g id="calF" opacity="0">${rect(-110, -8, 200, 188, "#F7F3E8", 6)}<text id="calFt" x="-10" y="130" font-family="Plus Jakarta Sans" font-weight="800" font-size="128" fill="${INK}" text-anchor="middle">21</text></g></g>`;
    s += clockG("shc", CLK.x, CLK.y, CLK.r);
    s += rect(-1000, 0, 300, 380, INK, 16) + txt(-850, 60, 34, GOLD, "CJENOVNIK") + [["Šišanje", "12 KM"], ["Fade", "15 KM"], ["Fade + brada", "20 KM"], ["Brada", "8 KM"]].map(([a, b], i) => `<text x="-970" y="${130 + i * 62}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#FBF8F0">${a}</text><text x="-730" y="${130 + i * 62}" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="${GOLD}" text-anchor="end">${b}</text>`).join("");
    return s;
  }
  /* the street outside (behind the wall): snowy kerb, three parked cars (r7: no plates, nobody inside, no exhaust) */
  function street() {
    let s = rect(-1500, -1600, 4600, 2400, "#CFE0EA") + rect(-1500, 260, 4600, 600, "#8E979D") + rect(-1500, 250, 4600, 20, "#F7FAFB");
    s += rect(300, -700, 380, 900, "#D9B08A") + rect(720, -600, 420, 820, "#C98F6B") + rect(1160, -760, 400, 980, "#E1C39A");
    for (let i = 0; i < 9; i++) s += rect(340 + (i % 3) * 110, -560 + Math.floor(i / 3) * 170, 70, 100, "#A9CFE0", 6) + rect(760 + (i % 3) * 120, -480 + Math.floor(i / 3) * 160, 70, 100, "#A9CFE0", 6);
    s += car(1720, 545, "#2E3A5C") + car(CARX, 560, "#D9D4C8") + car(2200, 545, "#7A2E2E");
    return s;
  }
  const doorLeaf = () => `<g id="dLeaf">${rect(DOOR.x0, DOOR.y0, DOOR.x1 - DOOR.x0, DOOR.y1 - DOOR.y0, "#5E3E26", 6)}${rect(DOOR.x0 + 26, DOOR.y0 + 26, DOOR.x1 - DOOR.x0 - 52, 280, "#BFD6E2", 6)}${rect(DOOR.x0 + 26, DOOR.y0 + 330, DOOR.x1 - DOOR.x0 - 52, 150, "#4E3420", 6)}${rect(DOOR.x1 - 50, DOOR.y0 + 300, 14, 50, GOLD, 6)}${txt((DOOR.x0 + DOOR.x1) / 2, DOOR.y0 + 170, 34, INK, "OTVORENO")}</g>`;
  /* the counter (front right): the open sveska, the phone on its stand */
  function counter() {
    let s = rect(CNT.x0, CNT.top, CNT.x1 - CNT.x0, 300, "#7A5234", 10) + rect(CNT.x0 - 12, CNT.top - 16, CNT.x1 - CNT.x0 + 24, 24, "#B07A4C", 8) + rect(CNT.x0 + 30, CNT.top + 50, CNT.x1 - CNT.x0 - 60, 120, "rgba(0,0,0,.12)", 10);
    /* the sveska (open, tilted up to us): two pages, the header "DAN | VRIJEME", seven rows */
    const x0 = SV.x - 130, y0 = SV.y - 168;
    s += rect(x0 - 8, y0 + 4, 276, 172, "#2E5E7E", 10) + rect(x0, y0, 128, 164, CREAM, 6) + rect(x0 + 132, y0, 128, 164, "#F6F1E4", 6) + rect(x0 + 126, y0, 8, 164, "rgba(0,0,0,.12)");
    s += `<text x="${x0 + 12}" y="${y0 + 22}" font-family="Plus Jakarta Sans" font-weight="800" font-size="13" fill="#8A7E68">DAN</text><text x="${x0 + 144}" y="${y0 + 22}" font-family="Plus Jakarta Sans" font-weight="800" font-size="13" fill="#8A7E68">VRIJEME</text>`;
    for (let i = 0; i < 7; i++) s += line(`M${x0 + 8} ${y0 + 40 + i * 18} H${x0 + 122} M${x0 + 140} ${y0 + 40 + i * 18} H${x0 + 252}`, "#C9D7E2", 1.6);
    for (let i = 0; i < 7; i++) s += `<clipPath id="wc${i}"><rect id="wcr${i}" x="${x0 + 14}" y="${y0 + 22 + i * 18}" width="0" height="20"/></clipPath><text clip-path="url(#wc${i})" x="${x0 + 16}" y="${y0 + 38 + i * 18}" font-family="Plus Jakarta Sans" font-weight="800" font-style="italic" font-size="17" fill="#1E3E8C" transform="rotate(${(i % 3) - 1} ${x0 + 30} ${y0 + 32 + i * 18})">27.</text>`;
    /* the phone on its stand (screen to us): dark, lights up on each DM */
    s += path(`M${PH.x - 40} ${PH.y} L${PH.x - 14} ${PH.y - 40} L${PH.x + 14} ${PH.y - 40} L${PH.x + 40} ${PH.y}Z`, "#3A3F45");
    s += `<g id="phStand">` + rect(PH.x - 38, PH.y - 168, 76, 150, INK, 13) + `<rect id="phScr" x="${PH.x - 33}" y="${PH.y - 163}" width="66" height="140" rx="9" fill="#1F2630"/>` + `<g id="phLit" opacity="0">${rect(PH.x - 33, PH.y - 163, 66, 140, "#3B4C66", 9)}${rect(PH.x - 28, PH.y - 128, 56, 20, "rgba(255,255,255,.85)", 6)}${rect(PH.x - 28, PH.y - 104, 56, 20, "rgba(255,255,255,.55)", 6)}${txt(PH.x, PH.y - 140, 15, "#fff", "14:12")}</g></g>`;
    return s + rect(CNT.x1 - 48, CNT.top - 74, 52, 60, "#9CCBD6", 12) + rect(CNT.x1 - 40, CNT.top - 126, 12, 56, "#C8343B", 5) + rect(CNT.x1 - 20, CNT.top - 116, 12, 46, GOLD, 5);
  }
  /* the DM cards popping out of the phone (white cards: avatar + name + text; a generic messenger) */
  const DMW = 300, DMH = 70;
  const dmL = Z.dms.map(([, m]) => { if (m.length <= 20) return [m]; const k = m.indexOf(", ") > 0 ? m.indexOf(", ") + 1 : m.lastIndexOf(" ", Math.ceil(m.length / 2)); return [m.slice(0, k).trim(), m.slice(k).trim()]; });
  const dmH = dmL.map((l) => (l.length > 1 ? 96 : 70));
  const dmW = Z.dms.map(([n], i) => Math.round(70 + Math.max(n.length * 9.8, ...dmL[i].map((x) => x.length * 11.9)) + 28));   // v2: each card sized to its text
  const dmCards = () => Z.dms.map(([n, m, col], i) => { const W2 = dmW[i], H2 = dmH[i], y0 = -H2 / 2; return `<g id="dm${i}" opacity="0">${rect(-W2 / 2, y0, W2, H2, "#FFFFFF", 22, 'filter="url(#dmsh)"')}${circ(-W2 / 2 + 36, 0, 22, col)}<text x="${-W2 / 2 + 36}" y="8" font-family="Inter" font-weight="700" font-size="21" fill="#fff" text-anchor="middle">${esc(n[0])}</text><text x="${-W2 / 2 + 70}" y="${y0 + 24}" font-family="Inter" font-weight="700" font-size="17" fill="#5B6168">${esc(n)}</text>${dmL[i].map((ln, j) => `<text x="${-W2 / 2 + 70}" y="${y0 + 50 + j * 26}" font-family="Inter" font-weight="700" font-size="21" fill="#141414">${esc(ln)}</text>`).join("")}</g>`; }).join("");
  /* the 8 guys at the door (back to front), their suitcases; Faruk (farukT) front centre */
  const GUYS = [
    { id: "gy4", look: "g5", x: 690, z: 1240, s: 1.04 },
    { id: "gy5", look: "g6", x: 880, z: 1240, s: 0.97 },
    { id: "gy3", look: "g4", x: 1070, z: 1240, s: 1.06 },
    { id: "gy2", look: "g3", x: 1250, z: 1240, s: 1.0 },
    { id: "gy6", look: "g7", x: 610, z: 1140, s: 0.95 },
    { id: "gy1", look: "g2", x: 790, z: 1140, s: 1.03 },
    { id: "gy0", look: "farukT", x: 975, z: 1140, s: 1.0 },
    { id: "gy7", look: "g8", x: 1160, z: 1140, s: 0.97 },
  ].map((G) => Object.assign(G, { y: 640 }));
  const BCOL = ["#C8343B", "#2E6F8E", "#3FA37A", "#E7C266", "#7C5EA6", "#E8742E", "#5B6770", "#2E3A5C"];
  /* one speech bubble per head (line 9), small, in the world at the head's depth */
  /* v3: the chorus bubbles in the SAME look + size as the dialogue bubbles (lib/engine2d.js: 60 px type, 70 px lines, 40/22 padding,
     r 32, 6 px stroke, #FBF8F0), two lines, the tail at the bottom centre */
  const CBW = 340, CBH = 178;
  const cBub = (i) => { const w = CBW, h = CBH, r = 32; return `<g id="cb${i}" opacity="0">${path(`M${-w / 2 + r} ${-h} H${w / 2 - r} Q${w / 2} ${-h} ${w / 2} ${-h + r} V${-r} Q${w / 2} 0 ${w / 2 - r} 0 H24 L0 30 L-24 0 H${-w / 2 + r} Q${-w / 2} 0 ${-w / 2} ${-r} V${-h + r} Q${-w / 2} ${-h} ${-w / 2 + r} ${-h}Z`, "#FBF8F0", 'stroke="#141414" stroke-width="6" stroke-linejoin="round"')}<text x="0" y="${-h + 22 + 52.8}" font-family="Plus Jakarta Sans" font-weight="800" font-size="60" fill="#141414" text-anchor="middle" letter-spacing="-0.5">Čuvaš mi</text><text x="0" y="${-h + 22 + 52.8 + 70}" font-family="Plus Jakarta Sans" font-weight="800" font-size="60" fill="#141414" text-anchor="middle" letter-spacing="-0.5">termi<tspan letter-spacing="-6">n</tspan>?</text></g>`; };
  /* which guy says which chorus take (c1 … c8): lead = Faruk */
  const CB_OF = ["gy0", "gy1", "gy2", "gy3", "gy4", "gy5", "gy6", "gy7"];
  const cbPos = { gy0: [0, -470], gy1: [-60, -470], gy2: [-50, -500], gy3: [60, -500], gy4: [-40, -540], gy5: [50, -540], gy6: [-70, -470], gy7: [70, -470] };

  /* montage clients (the 27th, one by one) */
  const MCL = ["g2", "g3", "g7"], CAPE = ["#F7F3E8", "#B7D3E6", "#F2D6A2", "#D7E8C8"];
  const shop = ["shop", {}, "shop"];
  W.SET.shop = () => {
    const L = [];
    L.push({ Z: 1700, html: svgAt(-1500, -1600, 4600, 2600, street()) });
    L.push({ Z: WZ + 60, html: svgAt(560, 0, 700, 700, rect(DOOR.x0 - 20, DOOR.y0, DOOR.x1 - DOOR.x0 + 40, 560, "rgba(40,50,60,.08)")) });
    L.push({ Z: WZ, html: svgAt(-2400, -2400, 5000, 3800, shopWall() + planks(640, 1400, 640, { tones: ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"] })) });
    L.push({ Z: WZ - 2, html: svgAt(DOOR.x0, DOOR.y0, DOOR.x1 - DOOR.x0, DOOR.y1 - DOOR.y0, doorLeaf()) });
    /* suitcases lining up by the door (the 27th): 7 slots along the wall */
    L.push({ Z: WZ - 40, html: svgAt(0, 300, 2000, 400, [0, 1, 2, 3, 4, 5].map((i) => `<g id="lsc${i}" opacity="0">${suitcase("", 1160 + i * 104, 640, BCOL[i], 90, 124, 0)}</g>`).join("")) });
    /* the guys at the door: each at his own depth, with his suitcase + his bubble */
    GUYS.forEach((G) => {
      const bi = CB_OF.indexOf(G.id), bp = cbPos[G.id];
      L.push({ Z: G.z, on: (t) => T0(t, c.door - 0.1, c.look), html: P2.el(G.id, LOOK[G.look], G.x, G.y) + svgAt(G.x - 200, 300, 400, 400, `<g id="scg_${G.id}">${suitcase(`sc_${G.id}`, G.x + (G.z > 1200 ? 0 : 82), 640, BCOL[bi], 92, 128, 1)}</g>`) });
    });
    /* montage: the client walking in through the door (back wall depth) */
    L.push({ Z: WZ - 70, html: ["g2", "g3", "g7", "farukT"].map((k, i) => P2.el(`mIn${i}`, LOOK[k], 900, 640)).join("") + svgAt(660, 300, 600, 400, ["#2E6F8E", "#3FA37A", "#E8742E", "#2E3A5C"].map((col, i) => `<g id="mInS${i}" opacity="0">${suitcase("", 1000, 640, col, 90, 124, 1)}</g>`).join("")) });
    /* the barber chair + the client (Z 1000) */
    L.push({ Z: 1010, html: svgAt(-600, 200, 900, 600, chairBack(CHX)) });
    L.push({ Z: 1000, html: ["cl0", "farukT", ...MCL].map((k, i) => P2.el(`cl${i}`, LOOK[k === "cl0" ? "g6" : k], CHX, FY)).join("") + svgAt(-600, 200, 900, 600, shins(CHX, "#2B2B33") + chairFront(CHX) + CAPE.concat(["#F7F3E8"]).map((col, i) => capeG(`cape${i}`, CHX, col)).join("")) });
    /* Kenan (beside the chair, never behind it) + his arms (scissors in his left hand, the pen / phone in his right) */
    L.push({ Z: 985, html: P2.el("ken", LOOK.kenanA, KX, FY) + svgAt(-700, 0, 1600, 900, `${zArm("kaL", LOOK.kenan.shirt, S.b, 30)}<g id="kScis">${scissG("kSc")}</g>`) });
    /* the counter (in front of Kenan's layer, to his right) */
    L.push({ Z: 975, html: svgAt(CNT.x0 - 30, 280, CNT.x1 - CNT.x0 + 60, 520, counter()) + svgAt(-600, 600, 2000, 800, planks(640, 1400, 640)) });
    /* his right arm (the pen on the sveska, the phone) in front of the counter */
    L.push({ Z: 972, html: svgAt(-700, 0, 1600, 900, `${zArm("kaR", LOOK.kenan.shirt, S.b, 30)}<g id="kPen">${penG("kPn")}</g><g id="kPh">${rect(-32, -58, 64, 116, INK, 11)}${rect(-27, -52, 54, 104, "#F1F2F5", 7)}${rect(-27, -52, 54, 14, "#FFFFFF", 6)}${rect(-23, -32, 34, 10, "#FFFFFF", 5)}${rect(-8, -18, 31, 10, "#2A6FDB", 5)}${rect(-23, -4, 28, 10, "#FFFFFF", 5)}${rect(-4, 10, 27, 10, "#2A6FDB", 5)}${[0, 1, 2, 3].map((i) => rect(22, -14 + i * 15, 18, 13, S.b, 6.5)).join("")}${rect(-42, 4, 18, 34, S.b, 9)}</g>`) });
    L.push({ Z: 970, html: `<svg width="0" height="0" style="position:absolute"><defs><filter id="dmsh" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#000" flood-opacity=".22"/></filter></defs></svg>` + svgAt(DMX - 400, -200, 800, 700, `<g id="dmS">${dmCards()}</g>`) });
    return L;
  };
  W.SETX.shop = {};

  /* ================================================ MUNICH (Faruk's flat) ================================================ */
  const MW = { x0: -420, x1: -120, y0: 40, y1: 360 }, BED = { x0: -80, x1: 560, top: 540 }, SUIT = { x: 300, y: 540 }, FB = { x: 40 }, TB = { x0: -820, x1: -420, top: 560 }, FT = { x: -620 };
  function munWall() {
    const M = MW; let s = `<path fill-rule="evenodd" fill="#DDE3E8" d="M-2400 -2400 H2600 V1400 H-2400Z M${M.x0} ${M.y0} H${M.x1} V${M.y1} H${M.x0}Z"/>`;
    s += rect(-2400, 600, 5000, 40, "#F4F6F8");
    s += line(`M${M.x0} ${M.y0} H${M.x1} V${M.y1} H${M.x0}Z M${(M.x0 + M.x1) / 2} ${M.y0} V${M.y1}`, "#FBFBF7", 18) + rect(M.x0 - 24, M.y1, M.x1 - M.x0 + 48, 24, "#FBFBF7", 6) + path(`M${M.x0 - 16} ${M.y1} Q${(M.x0 + M.x1) / 2} ${M.y1 - 24} ${M.x1 + 16} ${M.y1}Z`, "#FFFFFF");
    s += rect(120, -40, 300, 200, "#F4E9D4", 8) + rect(132, -28, 276, 176, "#7FA6C9", 4) + path("M132 148 L220 60 L300 120 L360 70 L408 148Z", "#F7FAFB") + txt(270, 0, 28, "#FBFBF7", "ALPEN");   // a poster: snowy mountains
    s += rect(-900, -80, 220, 150, "#2E3A5C", 6) + rect(-888, -68, 196, 126, "#FBF8F0", 4) + txt(-790, -22, 22, "#C8343B", "DEZEMBER") + txt(-790, 40, 64, INK, "20");          // a German wall calendar
    return s;
  }
  const outsideSnow = () => { let s = rect(-700, -200, 1100, 800, "#C9D6E0") + rect(-700, 200, 1100, 400, "#F2F5F8"); s += rect(-640, -60, 160, 300, "#AFBDC9") + rect(-420, -120, 140, 360, "#B9C6D1") + rect(-260, -20, 200, 260, "#A6B4C1"); for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) s += rect(-620 + q * 90, -20 + r * 60, 30, 34, "#D9E3EA", 3); s += path("M-700 200 Q-500 180 -300 196 Q-100 182 400 200 V230 H-700Z", "#FFFFFF");
    return s + `<g id="snowF">${Array.from({ length: 26 }, (_, i) => `<circle id="sf${i}" r="${4 + (i * 7) % 5}" fill="#FFFFFF"/>`).join("")}</g>`; };
  function bed() {
    let s = rect(BED.x0 - 30, BED.top - 220, 40, 320, "#7A5234", 12) + rect(BED.x0, BED.top + 10, BED.x1 - BED.x0, 90, "#7A5234", 10);
    s += rect(BED.x0, BED.top - 50, BED.x1 - BED.x0, 70, "#F4F1EA", 20) + path(`M${BED.x0 + 120} ${BED.top - 60} Q${BED.x0 + 300} ${BED.top - 90} ${BED.x1} ${BED.top - 58} L${BED.x1} ${BED.top + 30} L${BED.x0 + 110} ${BED.top + 30}Z`, "#5F7FA6") + rect(BED.x0 + 10, BED.top - 96, 130, 56, "#FBFBF7", 22);
    return s;
  }
  /* the suitcase on the bed: open (the lid up, clothes inside) → closed (zipped) */
  const SC = "#2E3A5C";
  const bedSuit = () => `<g id="bsuit" transform="translate(${SUIT.x} ${SUIT.y})"><g id="bsLid">${rect(-150, -250, 300, 180, "#3A4870", 18)}${rect(-136, -236, 272, 152, "#B7C2D9", 12)}${rect(-120, -200, 240, 18, "#9AA7C2", 6)}${rect(-136, -160, 272, 10, "#9AA7C2", 4)}${rect(-110, -96, 34, 26, "#1E2740", 5)}${rect(76, -96, 34, 26, "#1E2740", 5)}</g><g id="bsBody">${rect(-150, -80, 300, 82, SC, 16)}${rect(-150, -80, 22, 82, "#1E2740", 10)}${rect(128, -80, 22, 82, "#1E2740", 10)}${rect(-40, -28, 80, 14, "#1E2740", 7)}${rect(-30, -24, 60, 6, CHROME2, 3)}<g id="bsClo">${rect(-126, -108, 84, 40, "#C8343B", 12)}${rect(-46, -114, 92, 44, "#F2C230", 14)}${rect(50, -104, 80, 36, "#FBFBF7", 12)}${path("M-110 -108 Q-90 -128 -70 -108Z", "#A82A30")}</g>${rect(-150, -82, 300, 10, "#1E2740", 5)}<g id="bsZip">${rect(-14, -86, 26, 16, CHROME, 5)}</g></g></g>`;
  const munTable = () => rect(TB.x0, TB.top, TB.x1 - TB.x0, 24, "#B07A4C", 8) + rect(TB.x0 + 20, TB.top + 24, 22, 160, "#7A5234", 6) + rect(TB.x1 - 42, TB.top + 24, 22, 160, "#7A5234", 6) + rect(TB.x0 + 40, TB.top - 64, 70, 64, "#FBFBF7", 10) + rect(TB.x0 + 110, TB.top - 46, 16, 26, "#FBFBF7", 6) + rect(TB.x1 - 150, TB.top - 14, 110, 14, "#2E5E7E", 4);
  W.SET.munich = () => [
    { Z: 1600, html: svgAt(-700, -200, 1100, 800, outsideSnow()) },
    { Z: 1300, html: svgAt(-2400, -2400, 5000, 3800, munWall() + planks(640, 1400, 640, { tones: ["#C9B79C", "#BFAE93", "#D2C1A6", "#B8A68A"], ln: "#A08E72" })) },
    { Z: 1040, html: svgAt(-400, 200, 1100, 600, bed()) },
    { Z: 1020, html: svgAt(-400, 200, 1100, 600, bedSuit()) },
    { Z: 1008, html: svgAt(-900, 200, 600, 600, rect(FT.x - 96, 330, 22, 310, "#7A5234", 8) + rect(FT.x + 74, 330, 22, 310, "#7A5234", 8) + rect(FT.x - 100, 330, 200, 30, "#9A6B43", 10) + rect(FT.x - 100, 400, 200, 22, "#9A6B43", 8)) },
    { Z: 1000, html: svgAt(-900, 200, 600, 600, `<g id="fShT">${rect(FT.x - 110, 560, 220, 26, "#9A6B43", 8)}${shins(FT.x, LOOK.faruk.pants)}</g>`) + P2.el("far", LOOK.faruk, FB.x, FY) + P2.el("farT", LOOK.faruk, FT.x, FY) + svgAt(-1000, 200, 1700, 600, `<g id="fShB">${shins(FB.x, LOOK.faruk.pants)}</g><g id="fShS">${shins(0, LOOK.faruk.pants, 0)}</g>${zArm("faR", LOOK.faruk.shirt, S.a, 30)}`) },
    { Z: 990, html: svgAt(-900, 200, 600, 600, munTable() + rect(TB.x0 - 10, TB.top + 24, TB.x1 - TB.x0 + 20, 6, "rgba(0,0,0,.1)")) },
    { Z: 980, html: svgAt(-900, 500, 1600, 900, planks(640, 1400, 640, { tones: ["#C9B79C", "#BFAE93", "#D2C1A6", "#B8A68A"], ln: "#A08E72" })) },
  ];

  /* ================================================ ARRIVALS (Sarajevo, the 26th, evening) ================================================ */
  function arrWall() {
    let s = rect(-2400, -2400, 5000, 3800, "#D3D9DF") + rect(-2400, 560, 5000, 80, "#B9C2CA");
    for (let i = -3; i < 4; i++) s += rect(i * 420 - 180, -300, 360, 560, "#1F2C44", 10) + rect(i * 420 - 172, -292, 344, 544, "#263A5C", 6) + circ(i * 420 + 60, -200, 6, "#F2CE7A") + circ(i * 420 - 90, -120, 4, "#F2CE7A");
    s += rect(-520, -560, 1040, 200, "#141414", 16) + txt(-250, -470, 56, "#F2C230", "DOLASCI", 'letter-spacing="4"') + txt(250, -470, 44, "#FBF8F0", "ARRIVALS", 'letter-spacing="4"') + txt(0, -400, 30, "#9AA3AA", "Međunarodni aerodrom Sarajevo");
    const plane = (x, y, k, col) => `<g transform="translate(${x} ${y}) scale(${k}) rotate(-30)">${path("M-4 -40 Q0 -46 4 -40 L5 -8 L40 10 L40 18 L5 8 L4 30 L14 38 L14 44 L0 40 L-14 44 L-14 38 L-4 30 L-5 8 L-40 18 L-40 10 L-5 -8Z", col)}</g>`;
    s += rect(-340, -232, 680, 140, "#F2C230", 22) + rect(-330, -222, 660, 120, "#141414", 18) + plane(-262, -162, 1.15, "#F2C230") + txt(-40, -144, 52, "#F2C230", "DOLASCI", 'letter-spacing="3"') + txt(205, -148, 38, "#FBF8F0", "ARRIVALS", 'letter-spacing="2"');
    s += rect(500, -260, 420, 300, "#141414", 10) + [["München", "LH 1736", "Sletio"], ["Wien", "OS 755", "Sletio"], ["Stuttgart", "EW 9384", "Sletio"], ["Malmö", "W6 4361", "Kasni"]].map(([a, b, d], i) => `<text x="520" y="${-210 + i * 64}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#FBF8F0">${a}</text><text x="740" y="${-210 + i * 64}" font-family="Plus Jakarta Sans" font-weight="700" font-size="22" fill="#9AA3AA">${b}</text><text x="900" y="${-210 + i * 64}" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="${d === "Sletio" ? "#7CD992" : "#F2C230"}" text-anchor="end">${d}</text>`).join("");
    return s;
  }
  const FA = { x: 0 }, AS = { x: -100, h: 100, arm: 30 };   // v3: the cabin case at his RIGHT side (screen left), his hand on its handle
  W.SET.arrivals = () => [
    { Z: 1400, html: svgAt(-2400, -2400, 5000, 3800, arrWall() + planks(640, 1400, 640, { tones: ["#C9CED3", "#BFC5CB", "#D2D7DB", "#B8BEC4"], ln: "#A6ADB3" })) },
    { Z: 1000, html: P2.el("farA", LOOK.farukT, FA.x, FY) + svgAt(-400, 300, 800, 400, suitcase("aSuit", FA.x + AS.x, 640, SC, 96, AS.h, 1)) },
  ];

  /* ================================================ the camera ================================================ */
  const HEADY = (y, sit = 0) => y - 432 + 106 + sit;
  const HM = Z.held.mun, HA = Z.held.air;
  /* v3 arrivals: after the banner lands ONE gentle camera push ×HA.m about the screen point HA.pivot (lib/film.js scales the phone rig the same) */
  const airM = (t) => 1 + (HA.m - 1) * (0.5 - 0.5 * Math.cos(Math.PI * clamp((t - c.push) / (c.pushE - c.push))));
  const airC = (t) => { const m = airM(t), [px, py] = HA.pivot; return CC(HA.k * m, FA.x + (px - HA.head[0]) / HA.k, HEADY(FY) + (py - HA.head[1]) / HA.k, px, py); };
  const SH = {
    /* the split: top = Faruk on the bed (head big), bottom = Kenan mid-cut + the phone on the counter (fully in frame) */
    topBed: CC(2.0, 170, HEADY(FY, SIT) + 40, 540, 330, -480),
    topBed2: CC(2.1, 180, HEADY(FY, SIT) + 40, 540, 325, -480),
    topZip: CC(2.0, 220, 420, 540, 500, -480),
    topSit: CC(2.05, 250, 420, 540, 500, -480),
    botCut: CC(1.2, 230, 330, 540, 1330, 480),
    botType: CC(1.7, 330, 300, 540, 1270, 480),
    /* the counter: Kenan + the sveska + the phone in the lower part, the DM cards on the clear wall above (no calendar there) */
    wr: CC(2.0, 420, HEADY(FY), 540, 900), wrB: CC(2.06, 425, HEADY(FY), 540, 905),
    svC: CC(2.2, 400, 330, 540, 1000), svC2: CC(2.28, 405, 330, 540, 1000),
    /* the calendar by Kenan (he walked to the chair): Kenan ≥ 40 % of the frame */
    cal: CC(2.3, 10, 200, 540, 760), cal2: CC(2.36, 10, 200, 540, 760),
    /* the eight guys: heads + torsos big, low in the frame (no empty wall) */
    crowd: CC(2.45, 930, 300, 540, 800), crowd2: CC(2.55, 930, 300, 540, 800),
    /* the dead stop: the pen still, he looks down; a gentle push-in on the sveska (≤ 1.2×) */
    look: CC(2.2, 340, 340, 540, 880), look2: CC(2.55, 370, 370, 540, 910),
    /* Munich again: Faruk seated at the table, torso big */
    /* v3: one still framing (his arm is drawn in screen space from it: Z.held.mun); the table at his waist */
    tab: CC(HM.k, FT.x, HEADY(FY, SIT), HM.head[0], HM.head[1]),
    /* v3: head to waist + the sign; the push after the banner is airC(t) */
    air: CC(HA.k, FA.x, HEADY(FY), HA.head[0], HA.head[1]),
    /* the 27th: the chair two-shot (clock + calendar), the door wide (the sign whole) */
    chair: CC(1.75, -10, 300, 540, 840), chair2: CC(1.8, -10, 300, 540, 840),
    dr: CC(1.9, 910, 380, 540, 980), dr2: CC(1.96, 905, 380, 540, 980),
    two: CC(1.75, -10, 300, 540, 840), two2: CC(1.84, -10, 300, 540, 846), twoP: CC(1.95, -20, 310, 540, 850),
    cta: CC(1.7, -10, 300, 540, 860),
  };
  const sharp = [[0, 999]];   // v2: no blur whips anywhere (soft pushes instead)
  const glide = (A, B, t, a, b) => mixC(A, B, sm(a, b, t));
  /* a soft push from the last framing into the next one (0.32 s), instead of a blurred whip */
  const push = (A, B, t, t0, d = 0.32) => mixC(A, B, E(t0, t0 + d, t, eo));
  function shot(t) {
    /* 1. the split, frame 0 */
    if (t < c.sh2) return { s: "shop", C: glide(SH.botCut, Object.assign({}, SH.botCut, { x: SH.botCut.x + 10 }), t, 0, c.sh2), top: { s: "munich", C: glide(SH.topBed, SH.topBed2, t, 0, c.sh2) } };
    if (t < c.sh3) return { s: "shop", C: drift(glide(SH.wr, SH.wrB, t, c.sh2, c.sh3), t, 0.4) };
    if (t < c.sh4) return { s: "shop", C: push(SH.wrB, glide(SH.svC, SH.svC2, t, c.sh3, c.sh4), t, c.sh3) };
    if (t < c.sh5) return { s: "shop", C: push(SH.svC2, glide(SH.wr, SH.wrB, t, c.sh4, c.sh5), t, c.sh4) };
    if (t < c.split2) return { s: "shop", C: push(SH.wrB, glide(SH.svC, SH.svC2, t, c.sh5, c.split2), t, c.sh5) };
    /* 2. the split again */
    if (t < c.cal) { const topC = t < c.zip ? glide(SH.topBed, SH.topBed2, t, c.split2, c.zip) : glide(SH.topZip, SH.topSit, t, c.zip, c.sitS + 0.4);
      return { s: "shop", C: glide(SH.botType, Object.assign({}, SH.botType, { x: SH.botType.x + 8 }), t, c.split2, c.cal), top: { s: "munich", C: topC } }; }
    /* 3. the calendar (27 held crisp), the door opens, the eight guys spill in; the window; back on them */
    if (t < c.door) return { s: "shop", C: glide(SH.cal, SH.cal2, t, c.cal, c.door) };
    if (t < c.look) return { s: "shop", C: glide(SH.crowd, SH.crowd2, t, c.door, c.look) };
    if (t < c.rew) return { s: "shop", C: glide(SH.look, SH.look2, t, c.lookD, c.lookU) };
    if (t < c.mun) return { s: "shop", C: Object.assign({}, SH.look2, { x: SH.look2.x - 400 * E(c.rew + 0.15, c.mun, t, (x) => x * x) }) };
    /* 4. Munich: at the table */
    if (t < c.air) return { s: "munich", C: SH.tab, noBlur: 1 };
    /* 5. arrivals: one shot, the banner + the smirk */
    if (t < c.m[0]) return { s: "arrivals", C: airC(t), noBlur: 1 };
    /* 6. the 27th (r7: 3 shots): door / chair / door / the 14:00 two-shot */
    if (t < c.m[1]) return { s: "shop", C: glide(SH.dr, SH.dr2, t, c.m[0], c.m[1]), noBlur: 1 };
    if (t < c.m[2]) return { s: "shop", C: glide(SH.chair, SH.chair2, t, c.m[1], c.m[2]) };
    if (t < c.k3sh) return { s: "shop", C: glide(SH.dr2, SH.dr, t, c.m[2], c.k3sh) };
    if (t < c.cta) { const C1 = glide(SH.two, SH.two2, t, c.k3sh, c.smk); return { s: "shop", C: t < c.smk ? C1 : push(SH.two2, SH.twoP, t, c.smk, 0.3) }; }
    return { s: "shop", C: drift(glide(SH.twoP, SH.cta, t, c.cta, c.cta + 0.6), t, 1.4) };
  }
  /* no shot opens on a blink */
  const blinkS = (t, ph, t0) => (t - t0 < 0.35 ? 0 : blink(t, ph));

  /* ================================================ the poses ================================================ */
  const DM_Y0 = 240;   // the newest card sits here (above the phone); older ones stack up
  /* the chorus bubbles live in screen space (#cbub): one scale, ≥ 120 px inside the frame, never overlapping, each over its own head */
  const initCB = () => { const h = document.getElementById("cbub"); if (h) h.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g id="cbw${i}" opacity="0"><g id="cbs${i}">${cBub(i).replace(`id="cb${i}" opacity="0"`, `id="cb${i}"`)}</g></g>`).join("")}</svg>`; };
  /* v3 chorus bubble placement (pure functions of t; the slot memo depends only on the cues) */
  const CBM = 120, CBPX = 14, CBPY = 14;
  const cbOn = (bi) => { const a0 = c.chorus[bi], b0 = Math.min(c.look - 0.02, bi === 7 ? c.chorusE[bi] + 0.1 : a0 + 0.62); return [a0, b0]; };
  const cbVis = (bi, t) => { const [a0, b0] = cbOn(bi); return t >= a0 && t < b0; };
  const cbFirst = (bi) => cbOn(bi)[0];
  function cbHead(bi, t, C0) { const gi = GUYS.findIndex((G) => G.id === CB_OF[bi]), G = GUYS[gi], order = [6, 5, 7, 4, 1, 0, 2, 3][gi], t0 = c.door + 0.08 + order * 0.07, q = E(t0, t0 + 0.45, t, eo);
    const px = (905 - G.x) * (1 - q), ftop = 640 - (640 - 250) * G.s * (0.9 + 0.1 * q); const [hx, hy] = proj(G.z, G.x + px, ftop, C0);
    return [clamp(hx + (bi === 0 ? 36 : 0), CBM + CBW / 2, 1080 - CBM - CBW / 2), Math.max(hy - 34, CBM + CBH)]; }   // the lead (Faruk, centre) sits a touch right so the left guy's bubble fits beside it
  const cbSlot = {};
  const cbApply = (b, sl) => [clamp(b[0] + sl[0], CBM + CBW / 2, 1080 - CBM - CBW / 2), Math.max(b[1] + sl[1], CBM + CBH)];
  function slotOf(bi) { if (cbSlot[bi]) return cbSlot[bi];
    const ts = cbFirst(bi) + 0.001, C = shot(ts).C, others = [];
    for (let j = 0; j < bi; j++) if (cbVis(j, ts)) others.push(cbApply(cbHead(j, ts, C), slotOf(j)));
    const base = cbHead(bi, ts, C), hits = (p) => others.some((r) => Math.abs(r[0] - p[0]) < CBW + CBPX && Math.abs(r[1] - p[1]) < CBH + 30 + CBPY);
    let sl = [0, 0];
    if (hits(base)) { const step = CBH + 30 + CBPY + 1, ys = [base[1], ...others.flatMap((r) => [r[1] - step, r[1] - 2 * step])].filter((y) => y <= base[1]), cand = [];
      for (const y of ys) for (const jx of [0, 1, -1]) cand.push([jx * (CBW + CBPX), y - base[1]]);
      cand.sort((p, q) => (Math.abs(p[1]) + Math.abs(p[0]) * 0.8) - (Math.abs(q[1]) + Math.abs(q[0]) * 0.8));   // the nearest free spot over its own head
      const ok = cand.find((s2) => !hits(cbApply(base, s2))); if (ok) sl = ok; }
    return (cbSlot[bi] = sl); }
  const cbAt = (bi, t, C0) => cbApply(cbHead(bi, t, C0), slotOf(bi));
  function poseShop(t, C0) {
    const day27 = t >= c.cal;
    /* the calendar: 26 → 27 (the top page flips up and away) */
    /* the pages tear off fast, 20 → 27 (7 pages in 0.42 s, each flies up and away), 27 lands red */
    const PF = 0.06, np = 7, pi = Math.floor((t - c.flip) / PF), fOn = t >= c.flip && pi < np;
    { const e = byId("cal26").firstChild, v = String(t < c.flip ? 20 : Math.min(26, 21 + pi)); if (e.textContent !== v) e.textContent = v; }
    setO("cal26", t < c.flip || (fOn && pi < np - 1) ? 1 : 0); setO("cal27", t >= c.flip + (np - 1) * PF ? 1 : 0); setO("calF", fOn ? 1 : 0);
    if (fOn) { const q = (t - c.flip - pi * PF) / PF, e = byId("calFt"), v = String(20 + pi); if (e.textContent !== v) e.textContent = v;
      setT("calF", `translate(${f1(30 * q)} ${f1(-70 * q)}) rotate(${f1(-16 * q)} -10 90)`); setO("calF", +(1 - 0.5 * q).toFixed(2)); }
    /* the clock: 14:12 on the hook (the DMs come in), 11:00 on the 27th, through the day to 14:00 */
    let mins = 14 * 60 + 12 + t * 2;
    if (day27) mins = 11 * 60;
    /* the 27th: the big clock STEPS 12 → 13 (in the chair shot; r7) → 14:00 exactly when Faruk sits */
    if (t >= c.m[0]) { const st = (a, b, t0) => a + (b - a) * E(t0, t0 + 0.22, t, eo);
      mins = t < c.m[2] ? st(12 * 60, 13 * 60, c.m[1] + 0.5) : t < c.k3sh ? 13 * 60 : 14 * 60 + Math.max(0, t - c.k3sh - 1.2) * 0.8; }
    poseClock("shc", CLK.x, CLK.y, mins % 720);
    /* the door: shut; it swings open for the eight guys and for each client on the 27th */
    let open = 0;
    if (T0(t, c.door, c.look + 5)) open = E(c.door, c.door + 0.3, t, eo);
    if (t >= c.m[0]) { open = 0; c.mdoor.forEach((d) => { if (t >= d - 0.05 && t < d + 0.95) open = Math.max(open, E(d - 0.05, d + 0.22, t, eo)); }); }
    setT("dLeaf", `translate(${DOOR.x0} 0) scale(${(1 - 0.86 * open).toFixed(3)} 1) translate(${-DOOR.x0} 0)`);
    /* the guys at the door: visible from the door opening to the look; they shuffle, bubbles pop (staggered) */
    const vis = [];
    GUYS.forEach((G, gi) => {
      const on = T0(t, c.door, c.look), order = [6, 5, 7, 4, 1, 0, 2, 3][gi], t0 = c.door + 0.08 + order * 0.07, q = E(t0, t0 + 0.45, t, eo);
      const px = (905 - G.x) * (1 - q), sh = Math.sin(t * 5 + gi * 1.7) * 2 * q;
      pose(G.id, { on, x: px + sh, s: G.s * (0.9 + 0.1 * q), bob: Math.abs(Math.sin((t - t0) * 9)) * 7 * (1 - q) + Math.abs(Math.sin(t * 4 + gi)) * 2, mood: gi === 6 ? "grin" : (gi % 3 === 0 ? "hopeful" : gi % 3 === 1 ? "smile" : "grin"), look: -2 + (gi % 3) * 2, lookY: -1, blink: blinkS(t, gi, c.door) });
      setT(`scg_${G.id}`, `translate(${f1(px)} 0)`);
      const bi = CB_OF.indexOf(G.id), a0 = c.chorus[bi], b0 = Math.min(c.look - 0.02, bi === 7 ? c.chorusE[bi] + 0.1 : a0 + 0.62);
      const v = cbVis(bi, t);
      setO(`cbw${bi}`, v ? 1 : 0);
      if (v) vis.push({ bi, a0 });
    });
    /* v3: each bubble picks its slot (straight over the head, or one tier up / one bubble aside) ONCE, at the moment it first shows,
       against the bubbles already up then, and keeps it (no jumps when another one goes); x/y follow its head. ≥ 120 px inside the frame. */
    vis.forEach(({ bi, a0 }) => { const [bx, by] = cbAt(bi, t, C0);
      /* r8: the pop starts at 0.85 (was 0.2) with a 0.05 s fade: a bubble growing from 0.2 at its tail read as a small duplicate over the sign (v8 13.5 s) */
      const sc = 0.85 + 0.15 * clamp((t - a0) / 0.08), bo = 1 + 0.06 * Math.sin(Math.PI * clamp((t - a0) / 0.2));
      setO(`cbw${bi}`, +clamp((t - a0) / 0.05 + 0.2).toFixed(2));
      setT(`cbw${bi}`, `translate(${f1(bx)} ${f1(by)})`); setT(`cbs${bi}`, `scale(${(sc * bo).toFixed(3)})`); });
    /* the 27th: suitcases lining up by the door (one more per client) */
    const nS = t < c.m[0] ? 0 : t < c.m[0] + 0.6 ? 2 : t < c.m[2] + 0.6 ? 3 : 4;
    for (let i = 0; i < 6; i++) setO(`lsc${i}`, i < nS ? 1 : 0);
    /* montage: the next client stepping in through the door he opens (back wall depth) */
    /* who walks in: at m1 the next client (index 1), at m3 Faruk (index 3); he steps in, sets the suitcase down by the others */
    for (let i = 0; i < 4; i++) { const d = i === 1 ? c.mdoor[0] : i === 3 ? c.mdoor[1] : null; const on = d != null && t >= d && t < d + 1.0;
      const ent = on ? E(d, d + 0.4, t, eo) : 0, walk = on ? E(d + 0.45, d + 0.95, t) : 0;
      pose(`mIn${i}`, { on, x: -160 * walk, y: 26 * (1 - ent), s: 0.94 + 0.06 * ent, bob: on ? Math.abs(Math.sin((t - d) * 9)) * 6 : 0, mood: i === 3 ? "cool" : "smile", blink: blink(t, i + 3), look: -3 });
      setO(`mInS${i}`, on ? 1 : 0); }
    /* the client in the chair: the hook client (cl0) → nobody → montage clients → Faruk from 14:00 */
    let who = 0, capeI = 0;
    if (t >= c.cal) who = -1;
    if (t >= c.m[0]) { who = 3; capeI = 2; }   // r7: the client who walked in at m[0] (g3) is in the chair
    if (t >= c.k3sh) { who = 1; capeI = 4; }
    for (let i = 0; i < 5; i++) pose(`cl${i}`, { on: who === i, sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: i === 1 ? "smile" : "flat", look: i === 1 ? 2 : 2, lookY: i === 1 ? 0 : -1, head: i === 1 ? -2 : -2, blink: blinkS(t, i + 7, i === 1 ? c.k3sh : c.m[0]) });
    for (let i = 0; i < 5; i++) setO(`cape${i}`, who >= 0 && capeI === i ? 1 : 0);
    if (who === 0) setO("cape0", 1);
    /* Kenan */
    const writing = T0(t, c.sh2, c.split2), typing = T0(t, c.split2, c.cal), looking = T0(t, c.look, c.rew + 1), dayCut = t >= c.m[0];
    const nDm = c.dm.filter((d) => t >= d).length;
    let mood = "flat", lookX = 0, lookY = 0, head = 0, headY = 0, phone = 0;
    if (t < c.sh2) { mood = "flat"; lookX = -4; lookY = 2; head = -3; }
    if (writing) { mood = nDm >= 6 ? "dead" : nDm >= 4 ? "disappointed" : "flat"; lookX = 4; lookY = 4; head = 4; headY = 3; }
    if (typing) { phone = 1; lookY = 3; mood = t >= LS("k2") - 0.05 ? "dead" : "flat"; if (t >= LS("f2") && t < LS("k2") - 0.1) { mood = "flat"; } }
    if (t >= c.cal && t < c.look) { mood = "disappointed"; lookX = -3; lookY = -2; head = -3; }
    if (looking) { const d = E(c.lookD, c.lookD + 0.5, t), u = E(c.lookU, c.lookU + 0.4, t), q = d * (1 - u); headY = 10 * q; head = 6 * q; lookY = 5 * q - 0.5 * u; lookX = 4 * q; mood = u > 0.3 ? "dead" : "stunned"; if (u > 0.3) { lookX = 0; lookY = 0; } }
    if (dayCut) { mood = "smile"; lookX = -3; lookY = 1; }
    if (t >= c.k3sh) { mood = t >= c.smk ? "cool" : "flat"; lookX = t >= LS("k3") + 0.2 ? 0 : -3; lookY = 0; head = 0; }
    const atCnt = (t >= c.sh2 && t < c.cal) || (t >= c.look && t < c.m[0]), kx = atCnt ? KX1 : KX;
    pose("ken", { x: kx - KX, mood, look: lookX, lookY, head, headY, noL: 1, noR: 1, phone: 0, blink: looking ? 0 : blinkS(t, 0.3, t >= c.k3sh ? c.k3sh : t >= c.m[0] ? c.m[0] : 0), bob: Math.sin(t * 2.1) * 1.5 + (t >= c.cta ? Math.sin(t * 3.4) * 3 : 0) });
    /* his arms: left = scissors at the client's head (cutting) or held up; right = the pen to the sveska / the phone / free */
    const st = { lean: 0, bob: Math.sin(t * 2.1) * 1.5 };
    const shL = shoulder(kx, FY, 1, st, 0), shR = shoulder(kx, FY, 1, st, 1);
    const cutting = !atCnt && who >= 0, idleCal = T0(t, c.cal, c.look);
    const headC = [CHX + 50, FY - 432 + SIT + 70];
    let hL = cutting ? [headC[0] + 14 * Math.sin(t * 3), headC[1] + 14 * Math.sin(t * 2.3)] : [shL[0] - 40, shL[1] + 60];
    if (idleCal) hL = [shL[0] - 30, shL[1] + 120];
    if (typing) hL = [kx - 6, FY - 432 + 255];
    const hLd = drawArm("kaL", shL, hL, 0, { reach: 175, sleeve: -0.55 });
    setT("kScis", `translate(${f1(hLd[0])} ${f1(hLd[1])}) rotate(${cutting ? -70 : -20})`); snip("kSc", t, cutting ? 1 : 0.2); setO("kScis", typing ? 0 : 1);
    let hR = [shR[0] + 30, shR[1] + 140], penOn = 0, phOn = 0;
    if (writing) { const i = c.wr.findIndex((w) => t >= w - 0.25 && t < w + 0.4); const x0 = SV.x - 130 + 26, base = SV.y - 168 + 30;
      if (i >= 0) { const q = clamp((t - c.wr[i]) / 0.3); hR = [x0 + 6 + 30 * q + 3 * Math.sin(q * 30), base + i * 18 + 2 * Math.cos(q * 30)]; } else { const j = c.wr.filter((w) => w <= t).length; hR = [x0 + 40, base + Math.min(6, j) * 18 - 6]; }
      penOn = 1; }
    if (typing) { hR = [kx + 34, FY - 432 + 250]; phOn = 1; }
    if (looking) { hR = [kx + 60, FY - 432 + 262]; penOn = 1; }                 // the pen STILL, the hand lifted off the page
    if (atCnt && !writing && !typing && !looking) hR = [kx + 80, CNT.top - 8];   // resting ON the counter (never through it)
    if (idleCal) hR = [shR[0] + 34, shR[1] + 120];
    const hRd = drawArm("kaR", shR, hR, 1, { reach: 200, sleeve: -0.55 });
    setO("kPen", penOn); setT("kPen", `translate(${f1(hRd[0] + 4)} ${f1(hRd[1] + 4)}) rotate(28)`);
    setO("kPh", phOn); setT("kPh", `translate(${f1((hLd[0] + hRd[0]) / 2)} ${f1(hRd[1] - 40)})`);
    /* the sveska: "27." written row by row (a clip growing with the pen) */
    for (let i = 0; i < 7; i++) setA(`wcr${i}`, "width", f1(54 * clamp((t - c.wr[i]) / 0.3)));
    /* the phone on the stand lights up on each DM; the DM cards pop out of it and stack upward */
    const lit = (t < 1.4 || c.dm.some((d) => t >= d - 0.05 && t < d + 0.9)) && t < c.cal;
    setO("phLit", lit ? 1 : 0); setO("phStand", typing ? 0 : 1);
    const n = nDm, split = t < c.sh2, scr = split ? 2.0 : 2.05, kL = 1000 / (970 - C0.z), oy = C0.oy || 0;
    const toW = (sx, sy) => [C0.x + (sx - 540) / kL, C0.y + (sy - 960 - oy) / kL];
    const phS = proj(975, PH.x, PH.y - 100, C0);
    for (let i = 0; i < 7; i++) {
      const d = c.dm[i]; if (t < d || t >= c.split2 || t >= c.cal) { setO(`dm${i}`, 0); continue; }
      const age = n - 1 - i, k = clamp((t - d) / 0.24), moveQ = eo(clamp((t - c.dm[n - 1]) / 0.2));
      const pos = (top) => { if (split) return [540, 1072]; let y = 600 - dmH[top] * scr / 2; for (let j = top - 1; j >= i; j--) y -= (dmH[j + 1] + dmH[j]) * scr / 2 + 16; return [585, y]; };
      const [sx0, sy0] = pos(Math.max(i, n - 2)), [sx1, sy1] = pos(n - 1);
      let sx = age === 0 ? lerp(phS[0], sx1, eo(k)) : sx1, sy = age === 0 ? lerp(phS[1], sy1, eo(k)) : lerp(sy0, sy1, moveQ);
      if (d < 0) { sx = sx1; sy = sy1; }
      const op = age === 0 ? (d < 0 ? 1 : Math.min(1, k * 3)) : age > 2 ? +(1 - clamp((t - c.dm[n - 1]) / 0.1)).toFixed(2) : 1;
      const [wx, wy] = toW(sx, sy), sc = (scr / kL) * (age === 0 && d >= 0 ? 0.55 + 0.45 * eb(k) : 1);
      setO(`dm${i}`, split && age > 0 ? 0 : op);
      setT(`dm${i}`, `translate(${f1(wx)} ${f1(wy)}) scale(${sc.toFixed(4)})`);
    }
  }
  function poseMunich(t) {
    for (let i = 0; i < 26; i++) { const a = (i * 0.618) % 1, b = (i * 0.377) % 1, v = 90 * (0.8 + 0.5 * ((i * 0.23) % 1)); const y = ((b * 520 + t * v) % 520) - 180, x = -700 + a * 1100 + 20 * Math.sin(t * 1.3 + i); setA(`sf${i}`, "cx", f1(x)); setA(`sf${i}`, "cy", f1(y)); }
    /* the suitcase: open → the lid comes down on "Pa kad sletim" (zip) → he sits on it on "Zavisi od avio"; closed later */
    const close = t >= c.zip ? E(c.zip, c.zip + 0.3, t) : 0, sitQ = t >= c.sitS ? E(c.sitS, c.sitS + 0.25, t, eo) : 0;
    setT("bsLid", `translate(0 ${f1(-80 + 80 * 0)}) translate(0 80) scale(1 ${(1 - close).toFixed(3)}) translate(0 -80)`); setO("bsLid", close > 0.98 ? 0 : 1);
    setO("bsClo", close > 0.6 ? 0 : 1);
    const zipX = t >= c.zip + 0.3 ? -130 + 260 * E(c.zip + 0.3, c.zip + 0.8, t) : -130;
    setT("bsZip", `translate(${f1(zipX + 130)} 0)`);
    const squash = sitQ * (1 - 0.06 * Math.max(0, Math.sin(Math.min(1, (t - c.sitS) / 0.5) * Math.PI)));
    setT("bsBody", `translate(0 0) scale(1 ${(1 - 0.08 * sitQ).toFixed(3)})`);
    const atTable = t >= c.mun - 0.3;
    /* Faruk on the bed: typing (phone in both hands), then he turns to the suitcase and zips it, then he sits on it */
    const zipping = T0(t, c.zip, c.sitS), onSuit = t >= c.sitS && !atTable;
    const slide = zipping || onSuit ? E(c.zip, c.zip + 0.3, t, eo) : 0, xz = FB.x + 140 * slide;
    const x = onSuit ? lerp(xz, SUIT.x - 10, sitQ) : xz, yUp = onSuit ? -96 * sitQ - hop(t, c.sitS, 0.25, 20) - hop(t, c.react, 0.3, 14) : 0;
    let mood = "smile"; if (T0(t, LS("f2"), LS("f2") + 1.2)) mood = "grin"; if (onSuit) mood = t >= c.react ? "cool" : "grin";
    pose("far", { on: !atTable, x: x - FB.x, y: yUp, sit: SIT, noLegs: 1, phone: zipping ? 0 : 1, noR: zipping ? 1 : 0, lean: zipping ? 10 : 0, mood, look: zipping ? 4 : 0, lookY: zipping ? 3 : 4, head: zipping ? 6 : 3, blink: blink(t, 1.1) });
    setO("fShB", !atTable && !onSuit ? 1 : 0); setO("fShS", onSuit ? 1 : 0); setT("fShS", `translate(${f1(x)} ${f1(FY - 432 + 300 + SIT - 30 + yUp)})`);
    if (zipping && !atTable) { const sh = shoulder(x, FY, 1, { lean: 10, sit: SIT }, 1); drawArm("faR", sh, [SUIT.x - 130 + (zipX + 130) - 14, SUIT.y - 80], 1, { reach: 230, sleeve: -0.7, need: 150 }); } else setO("faR", 0);
    setO("bsuit", 1);
    /* at the table (after the rewind): upright, the phone in his hands (the DOM rig is the phone), looking down at it */
    /* at the table (after the rewind): seated on the chair, shins under the table, the phone in his right hand (the DOM rig, the proven hand);
       "ne piše": he lowers it and shakes his head; "Otvori": he looks at it again */
    const shake = T0(t, c.putDown + 0.1, c.phIn) ? 7 * Math.sin((t - c.putDown - 0.1) * Math.PI * 2 / 0.36) * (1 - clamp((t - c.putDown - 0.1) / 0.9)) : 0;
    const lookingAt = t < c.putDown || t >= c.phIn;
    pose("farT", { on: atTable, sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: t >= c.done ? "smile" : lookingAt ? "flat" : "disappointed", lookY: lookingAt ? 1 : 0, look: lookingAt ? 4 : 0, head: shake, headY: lookingAt ? 3 : 0, blink: blinkS(t, 2.1, c.mun) });
    setO("fShT", atTable ? 1 : 0);
  }
  function poseArr(t) {
    /* v3: the phone is in his LEFT hand (the rig, screen right): he looks down at it; the banner lands → the smirk (still on the phone) */
    pose("farA", { sit: 0, noL: 0, noR: 1, armL: AS.arm, mood: t >= c.smirk ? "cool" : "flat", look: 3, lookY: t >= c.smirk ? 3 : 5, headY: t >= c.smirk ? 1 : 4, blink: blinkS(t, 0.7, c.air) });
  }

  /* ================================================ bubbles + heads ================================================ */
  const BE = (id, x = 0.12) => LE(id) + x;
  const bubbles = [
    { a: LS("k1") - 0.05, b: LS("f2") - 0.02, who: "kenS", lines: ["U koliko?"], top: 1080 },
    { a: LS("f2") - 0.02, b: LS("k2") - 0.02, who: "farS", lines: ["Pa kad sletim."], top: 640 },
    { a: LS("k2") - 0.02, b: LS("f3") - 0.02, who: "kenS", lines: ["Kad slećeš?"], top: 1080 },
    { a: LS("f3") - 0.02, b: Math.min(c.cal, BE("f3", 0.2)), who: "farS", lines: ["Zavisi od avio."], top: 640 },
    { a: LS("k3") - 0.05, b: c.cta, who: "kenC", lines: ["Iz Minhena se zakazuje", "isto ko iz komšiluka."], at: c.smk + 0.35 },   // v4: just over Kenan's head (was parked at the top)
  ];
  const heads = {
    kenS: (t) => ({ Zl: 985, x: KX, y: HEADY(FY) - 20, C: Object.assign({}, shot(t).C, { oy: 480 }) }),
    farS: (t) => { const sh = shot(t); return { Zl: 1000, x: FB.x + 120, y: HEADY(FY, SIT) - 60, C: Object.assign({}, sh.top ? sh.top.C : SH.topBed, { oy: -480 }) }; },
    kenC: (t) => ({ Zl: 985, x: KX, y: HEADY(FY) - 50 }),
  };
  return { sets: [["shop"], ["munich"], ["arrivals"]], shot, pose: { shop: poseShop, munich: poseMunich, arrivals: poseArr }, bubbles, heads, sharp, init: initCB };
};
