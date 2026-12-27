/* lib/cast/cast.js: the cast of "Hrabar". Kenan = as in na-nulu; Haris = the same face, skin, copper and shirt, plus a short beard; Šef = new.
   HARIS'S HAIR (five states + the wreck, all in the head group, one drawing driven by numbers): CAST.hair(boxId, { cut1, mid, cut2, up, wind, fl })
     awful    all 0                        a mop: over the ears, tufts sticking out, a strand over the screen-right eye
     side     cut1 1                       Kenan's side (screen left) is a clean fade, the rest is still the mop. cut1 0 … 1 = the clipper goes up from the ear
     decent   mid 1                        the mop is gone, forehead and both eyes free: a tidy side part, the other side still thick over the ear. mid 0 … 1 = a ragged edge runs across the forehead from screen right to screen left (frontX = where the blade is)
     clean    cut2 1                       the other side is faded too
     perfect  up 1, wind 0                 the same top grows into the quiff: up 0 … 1 = one outline, no swap (up may overshoot a little)
     ruined   wind 1                       the wreck of the quiff: the same locks, torn out in every direction, one across the face. wind 0 … 1 is a real morph; fl = flutter (deg)
   up > 0 always means mid 1.
   CAST.body(boxId, s): his shoulders, chest and neck from his size: tiny = narrow and sloping, 1 = straight, BIG = wide, the shirt a bit tight. shoulderX(s), shoulderY(s) = how far out and how much lower the arm starts.
   CAST.face(boxId, turn): keeps the beard inside the jaw when the face turns. Call all of them after P2.pose. */
(function () {
  const S = P2.SKIN, f1 = (v) => Math.round(v * 10) / 10, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, q) => a + (b - a) * q, PI = Math.PI;
  Object.assign(P2.MOOD, {
    terrified: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], small: ["eyesO", "browS", "mP"], beg: ["eyesO", "browS", "mD"], begT: ["eyesO", "browS", "mT"], hopeful: ["eyesO", "browU", "mS"],
    cool: ["eyesO", "lidK", "browK", "mK"], joy: ["eyesO", "browU", "mG"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], proud: ["eyesH", "browU", "mS"], bliss: ["eyesC", "browU", "mS"],
    dry: ["eyesO", "lidK", "browN", "mF"], dryS: ["eyesO", "lidK", "browN", "mS"], tired: ["eyesO", "lidK", "browS", "mF"], panic: ["eyesO", "browU", "mE"], roar: ["eyesH", "browU", "mL"],
    shockO: ["eyesO", "browU", "mT"], sureT: ["eyesO", "browK", "mT"], sureS: ["eyesO", "browK", "mK"], bossT: ["eyesO", "browF", "mT"], half: ["eyesO", "browU", "mK"], caught: ["eyesO", "browU", "mW"], shut: ["eyesC", "browF", "mW"],
    waitU: ["eyesO", "lidK", "browK", "mF"], boredT: ["eyesO", "lidK", "browN", "mT"], glad: ["eyesO", "browU", "mG"], gladH: ["eyesH", "browU", "mG"],   /* round 3: he waits, one brow up · "Opet ovaj." · "E, to može." */
  });

  /* ================= copper ================= */
  const CU = { d: "#A5481A", m: "#DB6E2A", l: "#F0924C", hi: "#FFC792", ink: "#7E3210" };
  /* ---- (1) awful: an uneven mop over both ears, a tuft on the crown, one sticking out on the right ---- */
  const SAD = "M21 152 Q11 149 13 138 Q5 142 2 130 Q8 126 5 114 Q-5 110 -3 94 Q0 62 20 46 Q14 36 18 24 Q28 34 40 31 Q50 22 64 21 Q56 6 63 -11 Q71 6 84 17 Q93 7 107 6 Q104 14 109 21 Q128 27 140 43 Q154 42 167 31 Q167 50 153 62 Q162 80 160 98 Q169 108 166 124 Q158 121 158 131 Q162 145 151 153 Q144 147 143 138 Q136 148 129 139 Q132 120 128 104 Q121 92 110 90 Q101 97 93 87 Q84 95 76 86 Q66 93 59 80 Q52 93 44 87 Q35 98 34 110 Q37 130 32 142 Q27 146 21 152Z";
  const SADD = "M109 21 Q128 27 140 43 Q154 42 167 31 Q167 50 153 62 Q162 80 160 98 Q169 108 166 124 Q158 121 158 131 Q162 145 151 153 Q144 147 143 138 Q148 104 138 78 Q128 46 109 21Z";
  const SADL = "M58 42 Q28 52 18 84 Q12 104 17 128 M62 48 Q36 62 28 92 M66 36 Q98 38 120 58 Q138 76 141 108 Q142 124 146 138 M68 48 Q98 54 116 72 Q129 86 132 116 M82 28 Q122 32 140 62 Q152 84 151 118 M62 -2 Q64 12 74 24 M160 38 Q152 48 142 52 M24 32 Q30 42 38 46 M70 60 Q88 66 98 80 M60 58 Q50 66 46 80";
  /* the line between Kenan's side and the rest: a round shoulder, not a straight cut */
  const PARTX = "V74 Q47 46 60 28 L68 -40";
  /* ---- the clean fade on the sides ---- */
  const FADE = [`M18 112 Q15 82 31 61 Q38 52 49 47 L49 64 Q37 70 34.5 86 L32.5 113Z`, `M142 112 Q145 82 129 61 Q122 52 111 47 L111 64 Q123 70 125.5 86 L127.5 113Z`];
  /* ---- (3) → (4): the quiff's outline, wind 0 and wind 1 (same commands) ---- */
  const Q0 = [[30, 81], [15, 58], [13, 26], [27, 2], [40, -21], [68, -38], [104, -39], [126, -39], [142, -47], [154, -62], [159, -43], [154, -29], [145, -20], [158, -13], [161, 14], [151, 40], [147, 58], [139, 72], [130, 81]];
  const Q1 = [[30, 81], [19, 70], [14, 54], [22, 38], [27, 22], [44, 22], [58, 14], [72, 6], [84, 20], [98, 14], [116, 8], [122, 24], [134, 26], [146, 30], [140, 42], [148, 52], [152, 62], [140, 72], [130, 81]];
  /* ---- (2b) decent: the same outline, low and combed to the side. up 0 = this, up 1 = the quiff ---- */
  const D0 = [[30, 81], [25, 74], [25, 62], [32, 52], [38, 42], [47, 34], [62, 31], [80, 27], [98, 28], [112, 34], [122, 38], [131, 44], [136, 51], [139, 55], [141, 60], [140, 66], [139, 72], [136, 77], [130, 81]];
  const DSIDE = "M104 38 Q130 40 145 58 Q157 78 156 102 Q157 113 150 119 Q144 122 138 116 Q133 110 132 98 Q130 84 122 76 Q114 68 104 66Z", DSIDEL = "M124 50 Q142 66 146 92 Q147 104 145 114 M116 54 Q132 66 138 90 Q139 100 139 110 M136 54 Q150 72 152 98";
  const DL = "M48 42 Q45 54 49 65", DLL = "M54 40 Q92 34 126 58 M52 49 Q86 42 122 66 M53 57 Q80 51 106 64 M66 34 Q104 34 134 56", DLH = "M58 38 Q88 32 116 44 M58 46 Q82 41 104 50";
  const LINE = "C126 68 116 65 110 64 C92 59 68 59 50 64 C40 66 33 71 30 81Z";
  const body = (w, up = 1) => { const P = Q0.map((p, i) => [mix(mix(D0[i][0], p[0], up), Q1[i][0], w), mix(mix(D0[i][1], p[1], up), Q1[i][1], w)]); let d = `M${f1(P[0][0])} ${f1(P[0][1])}`; for (let i = 1; i < P.length; i += 3) d += ` C${[P[i], P[i + 1], P[i + 2]].map((q) => q.map(f1).join(" ")).join(" ")}`; return d + LINE; };
  /* locks: [root, control, tip, half width] at wind 0 (combed into the flow) and at wind 1 (torn out); col 0 dark, 1 mid, 2 light */
  const LK = [
    { a: [[34, 58], [20, 26], [40, 0], 7], b: [[36, 54], [-2, 44], [-6, 96], 10], c: 0 }, { a: [[128, 62], [146, 34], [146, 4], 7], b: [[126, 50], [170, 34], [164, 88], 10], c: 0 },
    { a: [[46, 40], [34, 8], [62, -16], 9], b: [[42, 42], [10, 38], [-24, 18], 11], c: 1 }, { a: [[120, 40], [128, 2], [142, -18], 9], b: [[118, 38], [150, 30], [180, 6], 10], c: 1 },
    { a: [[60, 26], [58, -8], [96, -26], 10], b: [[54, 32], [20, 6], [44, -30], 12], c: 0 }, { a: [[104, 22], [104, -12], [136, -26], 10], b: [[104, 28], [146, 4], [118, -34], 12], c: 0 },
    { a: [[72, 40], [66, -8], [112, -30], 11], b: [[74, 44], [92, -14], [54, -62], 12], c: 1 }, { a: [[92, 44], [86, -6], [128, -30], 11], b: [[96, 46], [74, -4], [126, -36], 11], c: 2 }, { a: [[56, 50], [40, 10], [70, -14], 8], b: [[60, 54], [44, 6], [12, 0], 10], c: 2 },
  ];
  /* single hairs, only in the wind */
  const FLY = "M38 34 Q22 4 2 -8 M70 14 Q66 -34 78 -56 M112 18 Q132 -14 158 -20 M136 44 Q164 46 186 38 M26 58 Q4 62 -14 58 M88 10 Q104 -30 96 -52";
  /* in front of the face: one long lock across it, one short one at the right temple */
  const LF = [{ a: [[66, 62], [60, 34], [70, 10], 8], b: [[52, 50], [104, 66], [100, 134], 10.5], c: 1 }, { a: [[112, 62], [118, 40], [122, 16], 6], b: [[104, 54], [140, 62], [132, 102], 8], c: 0 }, { a: [[46, 64], [40, 44], [44, 20], 6], b: [[52, 52], [26, 66], [42, 96], 7], c: 0 }];
  const lockD = (L, w, fl, i, half = 1) => { const p = L.a.map((q, k) => (Array.isArray(q) ? [mix(q[0], L.b[k][0], w), mix(q[1], L.b[k][1], w)] : mix(q, L.b[k], w))); let [R, C, T, W] = p; if (fl) { const a = fl * Math.sin(i * 2.1 + 0.7) * PI / 180, rot = (P, m) => { const x = P[0] - R[0], y = P[1] - R[1], q = a * m; return [R[0] + x * Math.cos(q) - y * Math.sin(q), R[1] + x * Math.sin(q) + y * Math.cos(q)]; }; C = rot(C, 0.6); T = rot(T, 1); }
    W *= half; const n1 = Math.hypot(C[0] - R[0], C[1] - R[1]) || 1, nx = -(C[1] - R[1]) / n1, ny = (C[0] - R[0]) / n1, n2 = Math.hypot(T[0] - R[0], T[1] - R[1]) || 1, mx = -(T[1] - R[1]) / n2, my = (T[0] - R[0]) / n2, k = 1.5, z = 0.34;
    return [`M${f1(R[0] - z * W * nx)} ${f1(R[1] - z * W * ny)} Q${f1(C[0] - W * k * mx)} ${f1(C[1] - W * k * my)} ${f1(T[0])} ${f1(T[1])} Q${f1(C[0] + W * k * mx)} ${f1(C[1] + W * k * my)} ${f1(R[0] + z * W * nx)} ${f1(R[1] + z * W * ny)}Z`, `M${f1(mix(R[0], C[0], 0.45))} ${f1(mix(R[1], C[1], 0.45))} Q${f1(mix(C[0], (R[0] + T[0]) / 2, 0.1))} ${f1(mix(C[1], (R[1] + T[1]) / 2, 0.1))} ${f1(mix(C[0], T[0], 0.62))} ${f1(mix(C[1], T[1], 0.62))}`]; };
  const lockG = (cls, i, c) => `<path class="${cls}${i}" fill="${[CU.d, "#C95F20", CU.m][c]}"/><path class="${cls}${i}s" fill="none" stroke="${c ? CU.l : "#CF6826"}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;

  P2.HAIR.haris = (c, L) => { const id = L.hid; return `<defs>
      <linearGradient id="fg_${id}" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="112"><stop offset="0" stop-color="#B9541E"/><stop offset=".36" stop-color="${CU.d}" stop-opacity=".9"/><stop offset=".68" stop-color="${CU.d}" stop-opacity=".36"/><stop offset="1" stop-color="${CU.d}" stop-opacity="0"/></linearGradient>
      <linearGradient id="hg_${id}" gradientUnits="userSpaceOnUse" x1="42" y1="-40" x2="104" y2="80"><stop offset="0" stop-color="#EE8A40"/><stop offset=".5" stop-color="${CU.m}"/><stop offset="1" stop-color="#A84A1A"/></linearGradient>
      <clipPath id="hv_${id}"><path class="hB"/></clipPath><clipPath id="hc_${id}"><circle cx="80" cy="106" r="62.5"/></clipPath>
      <clipPath id="s1_${id}"><path class="hS1"/></clipPath><clipPath id="s2_${id}"><path class="hS2"/></clipPath><clipPath id="s3_${id}"><path class="hS3"/></clipPath><clipPath id="s4_${id}"><path class="hS4"/></clipPath>
      <clipPath id="sl_${id}"><path d="M-60 200 H48.6 ${PARTX.replace("47 46 60 28 L68", "47.6 46 60.6 28 L68.6")} H-60Z"/></clipPath><clipPath id="sr_${id}"><path d="M240 200 H48 ${PARTX} H240Z"/></clipPath></defs>
    <g clip-path="url(#hc_${id})"><path class="hF0" d="${FADE[0]}" fill="url(#fg_${id})"/><path class="hF1" d="${FADE[1]}" fill="url(#fg_${id})"/></g>
    <g class="hD" clip-path="url(#s3_${id})"><g class="hDR" clip-path="url(#s4_${id})"><path d="${DSIDE}" fill="#C95F20"/><path d="${DSIDEL}" stroke="${CU.d}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".6"/></g>
    <g class="hQ">${LK.slice(0, 6).map((q, i) => lockG("hL", i, q.c)).join("")}<path class="hB" fill="url(#hg_${id})"/>
      <g clip-path="url(#hv_${id})"><path d="M26 84 Q34 66 50 64 Q80 58 110 64 Q126 67 134 84 L140 56 Q112 45 80 45 Q46 45 20 58Z" fill="${CU.d}" opacity=".5"/>
        <g class="hDs"><path d="${DLL}" stroke="${CU.d}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".62"/><path d="${DLH}" stroke="${CU.hi}" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".8"/><path d="${DL}" stroke="${CU.ink}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>
        <g class="hQs"><path d="M34 70 Q15 28 42 -1 Q66 -25 106 -26 Q130 -27 146 -44 M50 63 Q35 26 60 3 Q84 -14 118 -12 Q136 -12 146 -18 M68 60 Q56 30 78 14 Q100 3 130 6 Q146 7 156 0 M88 59 Q81 38 98 27 Q118 19 150 26 M109 62 Q110 48 122 43 Q134 38 148 42" stroke="${CU.d}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".62"/>
        <path d="M42 66 Q25 27 51 1 Q75 -19 112 -18 Q134 -18 147 -32 M59 61 Q46 28 69 9 Q92 -5 124 -3 Q142 -2 152 -8 M78 59 Q69 34 88 21 Q109 11 140 16" stroke="${CU.l}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".95"/>
        <path d="M23 34 Q22 -6 56 -26 Q84 -40 114 -35 Q86 -31 64 -16 Q38 2 33 36 Q32 50 37 60 Q24 50 23 34Z" fill="${CU.hi}" opacity=".5"/><path d="M30 16 Q36 -10 60 -22" stroke="#FFF1E0" stroke-width="6.5" fill="none" stroke-linecap="round" opacity=".85"/><path d="M96 -4 Q112 -8 128 -5" stroke="#FFF1E0" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".5"/></g></g>
      <g class="hMs" opacity="0" clip-path="url(#hv_${id})"><path d="M28 66 Q40 34 62 46 M50 60 Q64 26 90 40 M84 60 Q104 28 124 44 M112 62 Q128 44 142 54 M36 40 Q58 30 70 18 M96 28 Q112 34 128 24" stroke="${CU.d}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".62"/><path d="M40 58 Q54 36 72 44 M98 50 Q112 36 128 38" stroke="${CU.l}" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".8"/></g>${LK.slice(6).map((q, i) => lockG("hL", i + 6, q.c)).join("")}<path class="hFly" d="${FLY}" stroke="${CU.m}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity="0"/></g></g>
    <g class="hSad" clip-path="url(#s2_${id})"><g clip-path="url(#sl_${id})"><g clip-path="url(#s1_${id})">${mop}</g></g><g clip-path="url(#sr_${id})">${mop}</g></g>`; };
  const mop = `<path d="${SAD}" fill="${CU.m}"/><path d="${SADD}" fill="${CU.d}" opacity=".34"/><path d="${SADL}" stroke="${CU.d}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".6"/>`;
  /* over the face (L.headTop): the sad strand over the eye; the wind's locks */
  const strand = (id) => `<g class="hSadF" clip-path="url(#s2_${id})"><path d="M70 62 Q100 68 110 92 Q117 114 107 137 Q104 128 100 121 Q99 130 94 134 Q96 104 68 78Z" fill="${CU.m}"/><path d="M96 70 Q122 78 126 100 Q128 116 121 130 Q117 110 110 96Z" fill="#C95F20"/><path d="M82 72 Q102 82 106 102 Q108 116 105 127 M78 78 Q95 92 97 114" stroke="${CU.d}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".6"/></g>`;
  const windF = `<g class="hWF" opacity="0">${LF.map((q, i) => lockG("hW", i, q.c)).join("")}</g>`;

  /* the lower edge of what is left while the clipper goes up: loose ends of different length, never a straight line. From x0 to x1 at height y */
  const RAG = [9, -3, 12, 1, -9, 6, -5, 10, -2, 7, 0];
  const rag = (x0, x1, y, k) => { const n = 10, a = k > 0.01 && k < 0.99 ? 1.25 : 0; let d = `V${f1(y + a * RAG[0])}`; for (let i = 1; i <= n; i++) d += ` L${f1(mix(x0, x1, i / n))} ${f1(y + a * RAG[i])}`; return d + ` V-20`; };
  /* the same for the edge that runs across the forehead (from the top to the bottom at x; the fringe goes first, the crown a moment later) */
  const RAGV = [4, -8, 10, -3, 12, -10, 5, 13, -7, 9, -12, 6, -4], frontX = (q) => mix(184, 22, q), ragV = (x, k, dx = 0) => { const a = k > 0.01 && k < 0.99 ? 1 : 0; return RAGV.map((v, i) => { const y = -60 + i * 21; return `${i ? "L" : "H"}${f1(x + dx - 0.36 * (y - 80) + a * v)}${i ? " " + y : ""}`; }).join(" "); };
  const parts = new WeakMap(), at = (e, k, v) => { if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  function hair(boxId, h) {
    const box = document.getElementById(boxId); if (!box) return; let p = parts.get(box); if (!p) { const q = (s) => [...box.querySelectorAll(s)]; p = { sad: q(".hSad")[0], sadF: q(".hSadF")[0], S1: q(".hS1")[0], S2: q(".hS2")[0], S3: q(".hS3")[0], S4: q(".hS4")[0], D: q(".hD")[0], DR: q(".hDR")[0], Ds: q(".hDs")[0], F: [q(".hF0")[0], q(".hF1")[0]], Q: q(".hQ")[0], B: q(".hB"), Qs: q(".hQs")[0], Ms: q(".hMs")[0], Fly: q(".hFly")[0], L: LK.map((_, i) => [q(".hL" + i)[0], q(`.hL${i}s`)[0]]), WF: q(".hWF")[0], W: LF.map((_, i) => [q(".hW" + i)[0], q(`.hW${i}s`)[0]]) }; parts.set(box, p); }
    const c1 = cl(h.cut1 || 0), c2 = cl(h.cut2 || 0), up = Math.max(0, h.up || 0), w = cl(h.wind || 0), md = up > 0 ? 1 : cl(h.mid || 0), sad = md < 1;
    at(p.sad, "opacity", sad ? 1 : 0); at(p.sadF, "opacity", sad ? 1 : 0); at(p.D, "opacity", md > 0 ? 1 : 0);
    /* the mop: Kenan's side is gone below y1, everything right of the front is gone */
    if (sad) { const x = frontX(md); at(p.S1, "d", `M-60 -60 H80 ${rag(80, -60, mix(176, -24, c1), c1).replace(/ V-20$/, "")}Z`); at(p.S2, "d", md > 0 ? `M-60 -60 ${ragV(x, md)} H-60Z` : "M-60 -60 H240 V200 H-60Z"); }
    at(p.S3, "d", sad ? `M240 -60 ${ragV(frontX(md), md, -3)} H240Z` : "M-80 -120 H260 V220 H-80Z");
    at(p.F[0], "opacity", c1 > 0.02 ? 1 : 0); at(p.F[1], "opacity", c2 > 0.02 ? 1 : 0);
    if (md > 0) { at(p.DR, "opacity", c2 < 1 && up < 0.02 ? 1 : 0); at(p.S4, "d", `M90 -40 H200 ${rag(200, 90, mix(176, 30, c2), c2).replace(/ V-20$/, "")}Z`);
      const d = body(w, up), k = Math.max(0.02, 0.3 + 0.7 * up), sq = up === 1 ? "" : `translate(0 ${f1(68 * (1 - k))}) scale(1 ${k.toFixed(3)})`; p.B.forEach((e) => at(e, "d", d)); at(p.Ds, "opacity", cl(1 - up * 4).toFixed(3)); at(p.Qs, "transform", sq); at(p.Qs, "opacity", (cl(1 - 1.25 * w) * cl(up * 4 - 0.2)).toFixed(3)); at(p.Ms, "opacity", cl(1.6 * w - 0.6).toFixed(3)); at(p.Fly, "opacity", cl(3 * w - 2).toFixed(3));
      LK.forEach((L, i) => { const [a, b] = lockD(L, w, h.fl, i); at(p.L[i][0], "d", a); at(p.L[i][1], "d", b); const o = i < 6 ? cl(up * 4 - 2) : cl(w * 8); p.L[i].forEach((e) => at(e, "transform", sq)); at(p.L[i][0], "opacity", o.toFixed(2)); at(p.L[i][1], "opacity", (cl(w * 3) * 0.8).toFixed(2)); }); }
    at(p.WF, "opacity", w > 0.03 ? 1 : 0); if (w > 0.03) LF.forEach((L, i) => { const [a, b] = lockD(L, w, h.fl, i + 3); at(p.W[i][0], "d", a); at(p.W[i][1], "d", b); });
  }

  /* ================= beards: clipped to the jaw, whatever the face does ================= */
  const jaw = (id, b) => `<defs><clipPath id="jw_${id}"><circle class="jwC" cx="80" cy="106" r="60"/></clipPath></defs><g clip-path="url(#jw_${id})">${b}</g>`;
  /* Haris: short, well kept, darker copper than his hair. It starts as a fade at the ear, the mouth stays free; the mouths are painted on top of it */
  const BRD = { m: "#A9501D", d: "#7E3511", l: "#CC7434" }, BR = "M10 92 L25 98 Q28 119 43 130 Q50 135 57 131 Q67 123 80 126.5 Q93 123 103 131 Q110 135 117 130 Q132 119 135 98 L150 92 V186 H10Z M80 134 Q61 131 59 142 Q58 154 80 155.5 Q102 154 101 142 Q99 131 80 134Z";
  const HAIRS = (() => { let o = ""; for (let r = 0; r < 3; r++) for (let q = 0; q < 17; q++) { const a = (18 + q * 9 + r * 4.4) * PI / 180, R = 57.5 - r * 7.6, x = 80 + R * Math.cos(a), y = 106 + R * Math.sin(a); if (y < 118 + r * 6 || (r === 2 && Math.abs(x - 80) < 24)) continue; o += `M${f1(x)} ${f1(y)} l${f1(-3.4 * Math.sin(a) * -0.4 + 1.6 * Math.cos(a))} ${f1(4.6)} `; } return o; })();
  const stub = (id) => `<defs><clipPath id="jw_${id}"><circle class="jwC" cx="80" cy="106" r="62.5"/></clipPath><linearGradient id="sg_${id}" gradientUnits="userSpaceOnUse" x1="0" y1="96" x2="0" y2="120"><stop offset="0" stop-color="${BRD.m}" stop-opacity="0"/><stop offset="1" stop-color="${BRD.m}"/></linearGradient></defs><g clip-path="url(#jw_${id})"><path fill-rule="evenodd" d="${BR}" fill="url(#sg_${id})"/><path d="${HAIRS}" stroke="${BRD.d}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/><path d="M61 131.5 Q69 127 77 129.6 M99 131.5 Q91 127 83 129.6 M70 160.5 Q80 163 90 160.5" stroke="${BRD.l}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/></g>`;
  const beard = (id) => jaw(id, `<path fill-rule="evenodd" d="M8 104 L27 104 Q30 124 43 130 Q58 122 80 123 Q102 122 117 130 Q130 124 133 104 L152 104 V182 H8Z M80 132 Q59 132 58 143 Q58 155 80 156 Q102 155 102 143 Q101 132 80 132Z" fill="#3B2C25"/><path d="M46 158 Q60 166 80 167 Q100 166 114 158 M50 134 Q62 128 74 129 M86 129 Q98 128 110 134" stroke="#5B463A" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`);
  /* ================= his body: one outline from three key drawings (tiny, normal, giant). [neck half width, collar x, collar y, shoulder curve x, y, shoulder x, y, chest x, y, waist x, y, hem x] ================= */
  const BD = { t: [10.5, 16, 190, 36, 194, 43, 226, 43, 250, 44.5, 284, 46], n: [13, 21, 186, 50, 187, 51, 218, 51.5, 244, 49.5, 282, 48], g: [22, 33, 180, 68, 182, 73, 214, 75, 244, 63, 284, 54] };
  const key = (s, a, b, d) => (s <= 1 ? mix(a, b, (s - 0.5) / 0.5) : mix(b, d, (s - 1) / 0.6)), shoulderX = (s) => key(s, 39, 48, 59), shoulderY = (s) => key(s, 9, 1, 4);
  function body2(boxId, s) { const b = document.getElementById(boxId); if (!b) return; const q = (c) => b.querySelector(c), [nk, nx, ny, tx, ty, sx, sy, cx, cy, wx, wy, hx] = BD.n.map((v, i) => key(s, BD.t[i], v, BD.g[i])), R = (x, y) => `${f1(80 + x)} ${f1(y)}`, L = (x, y) => `${f1(80 - x)} ${f1(y)}`, big = cl((s - 1) / 0.6);
    const side = `Q${R(tx, ty)} ${R(sx, sy)} Q${R(cx, cy)} ${R(wx, wy)} L${R(hx, 306)}`; at(q(".tors"), "d", `M${L(sx, sy)} Q${L(tx, ty)} ${L(nx, ny)} L${R(nx, ny)} ${side} L${L(hx, 306)} L${L(wx, wy)} Q${L(cx, cy)} ${L(sx, sy)}Z`);
    at(q(".tshd"), "d", `M${R(mix(mix(nx, tx, 0.45), mix(tx, sx, 0.45), 0.45), mix(mix(ny, ty, 0.45), mix(ty, sy, 0.45), 0.45))} Q${R(mix(tx, sx, 0.45), mix(ty, sy, 0.45))} ${R(sx, sy)} Q${R(cx, cy)} ${R(wx, wy)} L${R(hx, 306)} L${R(hx * 0.58, 306)}Z`); const n = q(".neck"); at(n, "x", f1(80 - nk)); at(n, "width", f1(2 * nk));
    const c = q(".col"); if (c) at(c, "d", `M${L(nx * 0.72, ny)} L80 ${f1(ny + 18 + 3 * big)} L${R(nx * 0.72, ny)}`); const f = q(".tight"); if (f) at(f, "opacity", (0.85 * big).toFixed(2)); }
  const face = (boxId, turn) => { const b = document.getElementById(boxId), e = b && b.querySelector(".jwC"); if (e) at(e, "cx", f1(80 - 20 * (turn || 0))); };

  /* ================= Šef: about 40; dark hair, grey at the temples, blown to pieces ================= */
  const BK = { d: "#1D1715", m: "#2E2521", l: "#51433B", g: "#9A948D" };
  const SL = [[[38, 60], [0, 54], [-4, 98], 11, 0], [[124, 58], [158, 46], [172, 76], 11, 0], [[44, 48], [16, 44], [-16, 22], 12, 1], [[116, 46], [156, 40], [164, 4], 12, 1], [[58, 40], [22, 18], [44, -16], 12, 0], [[104, 38], [116, 4], [150, -22], 12, 0], [[76, 50], [94, 6], [62, -34], 12, 1], [[94, 50], [78, 14], [110, -26], 12, 1], [[58, 54], [48, 18], [16, 6], 10, 1]];
  const sl = ([R, C, T, W, c]) => { const [a, b] = lockD({ a: [R, C, T, W], b: [R, C, T, W] }, 0, 0, 0); return `<path d="${a}" fill="${c ? BK.m : BK.d}"/><path d="${b}" stroke="${BK.l}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>`; };
  P2.HAIR.sef = () => `<path d="M17 118 Q10 86 26 62 L42 60 Q33 74 32 92 L31 120Z M143 118 Q150 86 134 62 L118 60 Q127 74 128 92 L129 120Z" fill="${BK.g}"/><path d="M19 98 Q18 80 28 66 M24 108 Q22 90 30 76 M141 98 Q142 80 132 66 M136 108 Q138 90 130 76" stroke="#6E6862" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + SL.slice(0, 6).map(sl).join("") + `<path d="M24 82 Q14 52 40 34 Q60 20 88 24 Q122 22 138 46 Q146 62 136 82 Q132 68 120 60 Q112 70 104 58 Q92 66 80 56 Q70 68 58 58 Q48 70 40 62 Q28 68 24 82Z" fill="${BK.m}"/><path d="M38 52 Q48 36 66 32 M60 48 Q72 36 90 34 M92 46 Q108 38 124 48" stroke="${BK.l}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>` + SL.slice(6).map(sl).join("");
  const sefTop = sl([[50, 48], [88, 60], [72, 100], 9, 1]) + sl([[102, 50], [128, 62], [118, 90], 8, 0]);
  /* white shirt, the collar open, the tie pulled loose and to one side */
  const TIE = "#7A2632", TIE2 = "#5C1B26";
  P2.TOP.sef = () => `<path d="M64 186 L80 214 L96 186Z" fill="${S.a}"/><path d="M80 212 V304" stroke="rgba(0,0,0,.13)" stroke-width="3"/><path d="M58 184 Q60 206 79 222 L85 218 Q70 204 67 185Z M102 184 Q102 206 84 222 L79 217 Q92 204 94 185Z" fill="${TIE2}"/><path d="M71 214 L90 217 L86 232 L74 231Z" fill="${TIE}"/><path d="M75 231 L85 232 L82 284 L67 298 L58 281Z" fill="${TIE}"/><path d="M73 244 L83 250 M69 260 L81 268 M65 276 L77 284" stroke="#A8485A" stroke-width="3" stroke-linecap="round"/><path d="M62 184 L50 200 L66 212 L71 200Z M98 184 L110 200 L95 212 L89 200Z" fill="#fff" stroke="rgba(40,50,70,.18)" stroke-width="2" stroke-linejoin="round"/><path d="M30 262 Q40 268 36 282 M126 246 Q116 254 118 268" stroke="rgba(40,50,70,.16)" stroke-width="3" fill="none" stroke-linecap="round"/>`;

  /* Haris's shirt: collar, placket, two buttons; .tight = the cloth pulls at the buttons and the armpits when he is big */
  P2.TOP.haris = () => `<path d="M80 204 V252" stroke="rgba(0,0,0,.16)" stroke-width="3"/><path class="tight" opacity="0" d="M74 216 L63 212 M74 220 L62 223 M86 216 L97 212 M86 220 L98 223 M74 238 L65 241 M86 238 L95 241 M24 250 Q31 258 29 270 M136 250 Q129 258 131 270" stroke="rgba(30,60,95,.24)" stroke-width="2.6" fill="none" stroke-linecap="round"/><path class="col" d="M66 186 L80 204 L94 186" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="4"/><circle cx="80" cy="218" r="3" fill="rgba(0,0,0,.24)"/><circle cx="80" cy="236" r="3" fill="rgba(0,0,0,.24)"/>`;

  const LOOK = {
    kenan: { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" },
    SEFX: { shirt: "#EEF0F2", top: "sef", pants: "#3A4152", skin: S.a, hair: "sef", hairC: BK.m, browC: "#2A211D", browW: 7.5, belt: true, beltC: "#2A2320", boot: "#5A3A26" },
  };
  const HARIS = { shirt: "#8DB6D9", top: "haris", pants: "#2B2B33", skin: "#F8D8BE", hair: "haris", hairC: CU.m, browC: "#A04A18", browW: 7.5, belt: false, boot: "#EFE9DC", sole: "#A9A294" };
  const haris = (hid) => ({ ...HARIS, hid, faceAdd: stub(hid), headTop: strand(hid) + windF });   /* the same man at every paint depth needs his own ids */
  const SEF = LOOK.SEFX; delete LOOK.SEFX; const sef = (hid) => ({ ...SEF, hid, faceAdd: beard(hid), headTop: sefTop });
  window.CAST = { LOOK, haris, sef, SEF, hair, face, body: body2, shoulderX, shoulderY, frontX, CU, SK: HARIS.skin };
})();
