/* lib/cast/cast.js: the cast of "Sjedi". Kenan = the established Kenan (auto-u-salonu / platio-na-maturi).
   THE STRIP (after platio-na-maturi's stripe): a mask cuts a clipper-wide channel out of ANY hair, from the temple over the side of the head to the crown on the screen-right side,
   so the scalp shows and the silhouette gets a real notch. One path (STRIP) for everybody: same width, place and angle; it lives inside the head group, so it tilts and moves with the head.
   CAST.strip(id, 0…1) grows it from the temple up; CAST.stripPt(k) = the point (head box) where the blade is. */
(function () {
  const S = P2.SKIN, f1 = (v) => Math.round(v * 10) / 10;
  Object.assign(P2.MOOD, {
    terrified: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], hopeful: ["eyesO", "browU", "mS"], small: ["eyesO", "browU", "mP"], beg: ["eyesO", "browS", "mD"], begT: ["eyesO", "browS", "mT"],
    cool: ["eyesO", "lidK", "browK", "mK"], angry: ["eyesO", "browF", "mD"], laugh: ["eyesH", "browU", "mG"], joy: ["eyesO", "browU", "mG"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], proud: ["eyesH", "browU", "mS"],
    dry: ["eyesO", "lidK", "browN", "mF"], tired: ["eyesO", "lidK", "browS", "mF"], hold: ["eyesO", "browU", "mP"], shut: ["eyesC", "browS", "mP"],
    outrage: ["eyesO", "browA", "mT"], panic: ["eyesO", "browU", "mE"], rage: ["eyesO", "browF", "mE"], fume: ["eyesO", "browF", "mP"], roar: ["eyesH", "browU", "mL"],   /* round 3: the "HALO?!" beat */
  });
  /* ---- the strip ---- */
  const P0 = [116, 112], P1 = [117, 56], P2_ = [97, -8], SW = 29, D = `M${P0} Q${P1} ${P2_}`;
  const stripPt = (k) => { const u = 1 - k; return [u * u * P0[0] + 2 * u * k * P1[0] + k * k * P2_[0], u * u * P0[1] + 2 * u * k * P1[1] + k * k * P2_[1]]; };
  const LUT = (() => { const o = [[0, 0]]; let L = 0, p = stripPt(0); for (let i = 1; i <= 60; i++) { const q = stripPt(i / 60); L += Math.hypot(q[0] - p[0], q[1] - p[1]); o.push([i / 60, L]); p = q; } return o.map(([k, l]) => [k, l / L]); })();
  const byLen = (s) => { let i = 0; while (i < 59 && LUT[i + 1][1] < s) i++; const [a, la] = LUT[i], [b, lb] = LUT[i + 1]; return a + (b - a) * Math.max(0, Math.min(1, (s - la) / (lb - la))); };
  const DOTS = [[110, 88], [121, 86], [115, 81], [125, 78], [107, 78], [118, 74], [110, 70], [124, 68], [115, 65], [105, 64], [120, 60], [111, 57], [102, 55], [116, 52], [107, 50]];
  const SKULL = `<circle cx="80" cy="106" r="60"/><ellipse cx="82" cy="82" rx="52" ry="39"/>`;
  const cut = (id, base) => { const n = `cut_${id}`; P2.HAIR[n] = (c, L) => { const bald = "#F7D9BF"; return `<defs>
      <mask id="mk_${id}" maskUnits="userSpaceOnUse" x="-60" y="-80" width="280" height="320"><rect x="-60" y="-80" width="280" height="320" fill="#fff"/><path class="stp_${id}" d="${D}" pathLength="1" stroke-dasharray="0 2" stroke="#000" stroke-width="${SW}" fill="none"/></mask>
      <mask id="mw_${id}" maskUnits="userSpaceOnUse" x="-60" y="-80" width="280" height="320"><path class="stp_${id}" d="${D}" pathLength="1" stroke-dasharray="0 2" stroke="#fff" stroke-width="${SW}" fill="none"/></mask>
      <clipPath id="ck_${id}">${SKULL}</clipPath><linearGradient id="pg_${id}" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="0" y2="101"><stop offset="0" stop-color="${CAST.PALE[id] || bald}"/><stop offset="1" stop-color="${CAST.PALE[id] || bald}" stop-opacity="0"/></linearGradient><linearGradient id="sg_${id}" gradientUnits="userSpaceOnUse" x1="0" y1="72" x2="0" y2="100"><stop offset="0" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
      <g mask="url(#mw_${id})"><g clip-path="url(#ck_${id})"><rect x="60" y="20" width="90" height="100" fill="url(#pg_${id})"/><path d="M108 30 Q121 56 122 102 L141 102 V30Z" fill="url(#sg_${id})"/>${DOTS.map(([x, y]) => `<rect x="${x - 1}" y="${y - 1.6}" width="2" height="3.2" rx="1" fill="${c}" opacity=".5"/>`).join("")}</g></g>
      <g mask="url(#mk_${id})">${base(c)}<path class="ste_${id}" d="${D}" pathLength="1" stroke-dasharray="0 2" stroke="rgba(0,0,0,.3)" stroke-width="${SW + 9}" fill="none" clip-path="url(#hc_${id})"/></g>`; }; return n; };
  /* the edge shade must stay on the hair: it is clipped to the hair's own shape */
  const withClip = (id, shape, extra = "") => (c) => `<defs><clipPath id="hc_${id}">${shape}</clipPath></defs><g fill="${c}">${shape}</g>${extra}`;
  const circles = (a) => a.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
  /* Tarik: a thick brown mop with loose locks on top */
  const tarikH = (id) => withClip(id, `<path d="M15 118 Q2 62 28 34 Q38 14 62 14 Q74 0 92 7 Q122 -3 137 18 Q157 34 153 66 Q156 92 147 118 L132 114 Q137 96 128 84 Q116 92 104 79 Q90 90 74 77 Q58 88 44 77 Q30 86 28 114Z"/>`, `<path d="M34 58 Q42 34 62 28 M70 22 Q84 14 98 20 M46 72 Q48 58 58 50 M78 70 Q82 56 92 48" stroke="rgba(255,255,255,.17)" stroke-width="5.5" fill="none" stroke-linecap="round"/>`);
  /* Edin: tall tight black curls */
  const edinH = withClip("edin", circles([[36, 72, 24], [54, 48, 26], [82, 34, 29], [110, 44, 27], [128, 70, 21], [80, 56, 30], [24, 96, 15], [136, 98, 13], [100, 62, 24], [58, 66, 22], [34, 40, 14], [132, 38, 17], [66, 18, 15], [100, 14, 15], [122, 22, 15], [142, 60, 13]]), `<path d="M36 52 Q44 42 54 42 M68 30 Q78 22 90 26 M104 30 Q114 28 122 36 M34 74 Q40 66 48 66" stroke="rgba(255,255,255,.17)" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  /* Dino: longish straight blond hair, parted on the left, swept over to the right */
  const dinoH = withClip("dino", `<path d="M16 126 Q4 70 26 42 Q46 8 92 8 Q138 6 152 48 Q160 88 149 126 L133 124 Q138 98 128 82 Q96 84 56 60 Q50 82 34 90 Q29 104 30 124Z"/>`, `<path d="M56 60 Q58 40 72 28 M72 62 Q82 40 104 28 M96 72 Q112 54 126 50" stroke="rgba(90,55,15,.28)" stroke-width="4.5" fill="none" stroke-linecap="round"/>`);
  /* Haris: copper hair in neat curtains, parted in the middle: nobody else has the colour or the cut (round 2: he read as Edin) */
  P2.HAIR.harisF = (c) => `<path d="M82 26 Q124 -4 147 42 Q160 80 146 122 L133 119 Q138 94 124 82 Q98 72 83 44 Q68 74 40 82 Q25 94 28 119 L14 122 Q0 80 14 42 Q38 -4 82 26Z" fill="${c}"/><path d="M82 27 Q84 36 83 46" stroke="rgba(90,35,5,.35)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M98 26 Q122 32 134 66 M94 40 Q108 60 126 70 M66 26 Q40 32 27 66 M70 40 Q58 60 38 70" stroke="rgba(255,255,255,.22)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  /* Mirza at 16:48: the screen-right side (Kenan's) already clean, the left still grown out; at 17:00 the finished fade */
  P2.HAIR.mirzaH = (c) => P2.HAIR.fade(c) + `<g fill="${c}"><path d="M82 10 L84 70 L58 82 L30 88 L20 70 L30 30 L58 10Z"/>${circles([[64, 26, 19], [42, 38, 23], [27, 64, 20], [19, 92, 15], [20, 114, 11], [52, 60, 24]])}</g><path d="M36 38 Q46 24 62 24" stroke="rgba(255,255,255,.16)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  P2.HAIR.mirzaF = (c) => `<path d="M22 108 Q20 80 30 64 L34 104Z M138 108 Q140 80 130 64 L126 104Z" fill="${c}" opacity=".32"/><path d="M25 92 Q24 72 32 60 L38 84Z M135 92 Q136 72 128 60 L122 84Z" fill="${c}" opacity=".6"/><path d="M30 78 Q26 46 48 36 Q66 18 98 22 Q134 26 131 60 Q133 70 129 80 Q122 68 112 67 Q80 60 48 67 Q36 68 30 78Z" fill="${c}"/><path d="M50 50 Q70 32 104 38" stroke="rgba(255,255,255,.2)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const STUB = `<path d="M26 122 Q32 164 80 165 Q128 164 134 122 Q124 146 104 150 Q80 156 56 150 Q36 146 26 122Z" fill="#1b1512" opacity=".18"/>`;
  const FRECK = `<g fill="#B9774A" opacity=".7"><circle cx="40" cy="122" r="2.4"/><circle cx="48" cy="126" r="2.4"/><circle cx="120" cy="122" r="2.4"/><circle cx="112" cy="126" r="2.4"/></g>`;
  window.CAST = { PALE: { tarik: "#FBE3CF", tarikO: "#FBE3CF", tarikX: "#FBE3CF", tarikB: "#FBE3CF", dino: "#FBE3CF", edin: "#F2CBA8" } };
  const LOOK = {
    kenan: { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" },
    tarik: { shirt: "#CF4A3C", top: "tee", acc2: "#A83529", pants: "#33405E", skin: S.a, hair: cut("tarik", tarikH("tarik")), hairC: "#7A4A24", browC: "#5A3418", browW: 7, belt: false, faceAdd: FRECK },
    edin: { shirt: "#5E8C62", top: "hoodie", acc2: "#476E4B", pants: "#4A4238", skin: S.b, hair: cut("edin", edinH), hairC: "#1E1613", browC: "#1E1613", browW: 7.5, belt: false, faceAdd: STUB },
    dino: { shirt: "#7566A6", top: "tee", acc2: "#574A85", pants: "#2E3A5C", skin: S.a, hair: cut("dino", dinoH), hairC: "#D0A052", browC: "#A87C3A", browW: 6.5, belt: false },
    mirza: { shirt: "#EDE7DB", top: "tee", acc2: "#CFC8B8", pants: "#33405E", skin: S.a, hair: "mirzaH", hairC: "#4A2D1A", browC: "#3A2212", browW: 6.5, belt: false },
    mirzaF: { shirt: "#EDE7DB", top: "tee", acc2: "#CFC8B8", pants: "#33405E", skin: S.a, hair: "mirzaF", hairC: "#4A2D1A", browC: "#3A2212", browW: 6.5, belt: false },
    haris: { shirt: "#8DB6D9", top: "shirt", pants: "#2B2B33", skin: "#F8D8BE", hair: "harisF", hairC: "#DB6E2A", browC: "#A9531D", browW: 6.5, belt: false },
    girl: { shirt: "#2F7F7A", top: "coat", acc2: "#F4EEE2", pants: "#2B2B33", skin: S.a, hair: "lana", hairC: "#8E3F22", browC: "#7A351C", browW: 4.5, lashes: 1, lipC: "#B8434F", earrings: "#E7C266", belt: false },
  };
  ["tarikO", "tarikX", "tarikB"].forEach((id) => { LOOK[id] = { ...LOOK.tarik, hair: cut(id, tarikH(id)) }; });   /* the same man at another paint depth: outside the door, on the street, in front of the bench */
  const setA = (e, k, v) => { if (e.getAttribute(k) !== v) e.setAttribute(k, v); };
  const strip = (id, k) => { const v = `${Math.max(0, Math.min(1, k)).toFixed(4)} 2`; [...document.getElementsByClassName("stp_" + id), ...document.getElementsByClassName("ste_" + id)].forEach((e) => { setA(e, "stroke-dasharray", v); setA(e, "opacity", k > 0.004 ? "1" : "0"); }); };
  Object.assign(window.CAST, { LOOK, strip, stripPt: (s) => stripPt(byLen(s)), STUB });
})();
