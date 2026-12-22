/* lib/cast/cast.js: the cast of "Ovo niste vi".
   Tarik = skin a, near-black brown hair, heavy brows, a mole on the cheek at every age. 2016: THE HAIRCUT (home scissors: a fringe that climbs like stairs,
   the side above his left ear cut away, one strand forgotten, toilet paper on the ear). Then he only gets better: 2018 grown out, 2021 a real side cut. */
(function () {
  const S = P2.SKIN;
  Object.assign(P2.MOOD, {
    nervous: ["eyesO", "browS", "mW"], cringe: ["eyesO", "browU", "mW"], terrified: ["eyesO", "browU", "mD"], cool: ["eyesO", "lidK", "browK", "mK"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"],
    laugh: ["eyesH", "browU", "mG"], joy: ["eyesO", "browU", "mG"], bored: ["eyesO", "lidK", "browN", "mF"], polite: ["eyesO", "browU", "mF"], fed: ["eyesO", "lidK", "browS", "mD"],
  });
  /* the head is a circle (80, 106) r 60 */
  /* 2016, the home cut in four states. One silhouette, a fringe of slanted scissor bites (each lock = one bad diagonal cut), so a snip swaps only the locks it cut.
     f = the fringe from the viewer's right to the left; R = how the right side ends. */
  const cutG = (right, f, extra = "") => (c) => `${extra.replace(/COL/g, c)}<path d="M15 126 Q5 78 25 50 Q30 34 46 30 Q58 14 80 19 Q104 9 120 27 Q136 34 ${right} ${f} L36 122 Q24 131 15 126Z" fill="${c}"/><path d="M37 58 Q50 38 72 35 M90 31 Q108 32 119 44" stroke="rgba(255,255,255,.17)" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;
  const SHORN = `<path d="M117 56 Q137 68 141 102 L131 104 Q129 84 114 68Z" fill="COL" opacity=".24"/><path d="M126 70 l3 6 M132 81 l2 6 M121 65 l2 4 M135 92 l1 5" stroke="COL" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>`;
  const LONGR = "146 60 Q154 92 145 124 Q136 132 128 124";
  P2.HAIR.shaggy = cutG(LONGR, "L125 98 L115 104 L108 90 L97 102 L90 88 L78 103 L71 89 L58 104 L52 91 L41 107 L38 98");
  P2.HAIR.snipA = cutG(LONGR, "L125 98 L115 104 L108 90 L99 98 L96 70 L82 80 L79 73 L65 92 L61 84 L48 106 L44 95 L37 112");
  P2.HAIR.snipB = cutG(LONGR, "L128 74 L121 66 L113 71 L110 59 L98 71 L94 66 L81 82 L78 73 L64 94 L61 84 L48 107 L44 95 L37 113");
  P2.HAIR.stairs = cutG("131 44 Q134 50 132 56", "L118 62 L115 54 L111 70 L107 58 L97 77 L92 65 L80 87 L76 73 L63 98 L59 84 L48 109 L44 95 L37 114", SHORN);
  /* 2026: ten years later: grown out again before the cut, then Kenan's fade */
  P2.HAIR.over = (c) => `<path d="M19 120 Q6 66 32 42 Q50 16 86 20 Q128 18 142 54 Q152 88 142 120 L131 114 Q135 92 124 74 Q108 84 96 72 Q82 88 66 74 Q52 88 40 78 Q30 92 30 114Z" fill="${c}"/><path d="M38 60 Q52 38 80 34 M102 34 Q122 42 130 60" stroke="rgba(255,255,255,.16)" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  P2.HAIR.fresh = (c) => `<path d="M20 112 Q17 84 27 66 L36 66 L34 100Z M140 112 Q143 84 133 66 L124 66 L126 100Z" fill="${c}" opacity=".2"/><path d="M22 92 Q21 72 30 58 L40 62 L36 86Z M138 92 Q139 72 130 58 L120 62 L124 86Z" fill="${c}" opacity=".5"/><path d="M29 74 Q22 46 42 32 Q50 16 74 18 Q100 6 124 22 Q142 32 135 58 Q134 68 130 74 Q126 62 116 58 Q86 64 54 50 Q38 58 29 74Z" fill="${c}"/><path d="M52 46 Q84 58 122 50 M56 32 Q84 20 118 30 M66 40 Q92 32 124 40" stroke="rgba(255,255,255,.2)" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  P2.HAIR.grown = (c) => `<path d="M17 122 Q6 66 34 40 Q56 18 90 20 Q130 24 142 60 Q149 88 142 120 L131 116 Q134 92 122 76 Q112 88 97 78 Q86 90 70 79 Q56 90 42 80 Q30 90 29 116Z" fill="${c}"/><path d="M36 62 Q50 38 78 34 M100 34 Q122 42 130 62" stroke="rgba(255,255,255,.16)" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  P2.HAIR.neat = (c) => `<path d="M21 106 Q17 74 32 58 L38 92Z M139 106 Q143 74 128 58 L122 92Z" fill="${c}" opacity=".5"/><path d="M27 86 Q20 52 44 36 Q72 14 112 22 Q144 28 141 60 Q140 74 134 86 Q128 72 118 66 Q86 66 56 54 Q40 62 27 86Z" fill="${c}"/><path d="M58 52 Q84 62 122 60 M62 36 Q90 24 122 36" stroke="rgba(255,255,255,.18)" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;
  P2.HAIR.reception = (c) => `<path d="M21 108 Q16 60 42 42 Q74 22 116 38 Q144 54 139 108 L131 98 Q132 78 122 68 Q84 72 50 60 Q34 72 29 98Z" fill="${c}"/><path d="M50 54 Q80 40 118 50" stroke="rgba(255,255,255,.2)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const MOLE = `<circle cx="112" cy="124" r="3" fill="#7A4A30"/>`;
  const PAPER = `<g transform="translate(139 101) rotate(14)"><path d="M-10 -9 L-2 -12 L5 -9 L11 -11 L12 1 L9 10 L0 8 L-7 11 L-11 3Z" fill="#FFFFFF" stroke="#D9D5CB" stroke-width="1.6" stroke-linejoin="round"/><circle cx="1" cy="0" r="4.2" fill="#C8343B"/></g>`;
  const STUB = (o) => `<path d="M24 108 Q24 170 80 170 Q136 170 136 108 Q128 128 112 134 Q96 126 80 128 Q64 126 48 134 Q32 128 24 108Z" fill="#33241B" opacity="${o}"/>`;
  const VEIL = `<path d="M30 58 Q4 96 -10 190 Q-16 236 -4 250 Q20 236 26 190 Q28 120 34 74Z M130 58 Q156 96 170 190 Q176 236 164 250 Q140 236 134 190 Q132 120 126 74Z" fill="#fff" opacity=".82"/><path d="M34 52 Q80 26 126 52" stroke="#FBF8F0" stroke-width="9" fill="none" stroke-linecap="round"/>${[46, 63, 80, 97, 114].map((x, i) => `<circle cx="${x}" cy="${[44, 38, 36, 38, 44][i]}" r="6.5" fill="#fff"/><circle cx="${x}" cy="${[44, 38, 36, 38, 44][i]}" r="2.6" fill="#E7C266"/>`).join("")}`;
  const BADGE = (hair) => `<ellipse cx="25" cy="100" rx="6" ry="13" fill="${hair}"/><ellipse cx="135" cy="100" rx="6" ry="13" fill="${hair}"/><path d="M80 44 l7 5 -2 9 h-10 l-2 -9Z" fill="#E7C266"/>`;
  const T = { hairC: "#33241B", skin: S.a, browC: "#2B1D15", browW: 7.5, belt: false };
  const LOOK = {
    t20: { ...T, shirt: "#D9563F", top: "tee", acc2: "#B8432F", hair: "stairs", pants: "#33405E", faceAdd: MOLE, headTop: PAPER },
    t22: { ...T, shirt: "#3E6C9C", top: "hoodie", acc2: "#2F557D", hair: "grown", pants: "#2B2B33", faceAdd: MOLE },
    t25: { ...T, shirt: "#6E8B5B", top: "cardiganM", acc2: "#F4EEE2", hair: "neat", pants: "#33405E", faceAdd: MOLE },
    salter: { shirt: "#8C4A5E", top: "cardiganM", acc2: "#EFE6D6", hair: "bun", hairC: "#6B3B22", browC: "#5A301B", browW: 4.5, skin: S.a, glasses: 1, lashes: 1, lipC: "#A8434F", earrings: "#E7C266", belt: false, pants: "#3A3B40" },
    banka: { shirt: "#27424F", top: "coat", acc2: "#FBF8F0", hair: "shoulder", hairC: "#C79A52", browC: "#A87C3A", browW: 4.5, skin: S.a, lashes: 1, lipC: "#B8434F", scarf: null, belt: false, pants: "#27424F" },
    banka2: { shirt: "#27424F", top: "coat", acc2: "#FBF8F0", hair: "lana", hairC: "#1b1512", browC: "#1b1512", browW: 4.5, skin: S.c, lashes: 1, lipC: "#B8434F", belt: false, pants: "#27424F" },
    recep: { shirt: "#5B2E3C", top: "coat", acc2: "#FBF8F0", tie: "#E0A93A", hair: "reception", hairC: "#8A5A30", browC: "#6B421F", browW: 5.5, skin: S.b, belt: false, pants: "#2B2B33" },
  };
  /* the film's other ages and people */
  Object.assign(LOOK, {
    t20a: { ...LOOK.t20, hair: "shaggy", headTop: "" }, t20b: { ...LOOK.t20, hair: "snipA", headTop: "" }, t20c: { ...LOOK.t20, hair: "snipB", headTop: "" }, t20d: { ...LOOK.t20, headTop: "" },
    t21: { ...T, shirt: "#C98A3A", top: "coat", acc2: "#FBF8F0", hair: "side", pants: "#33405E", faceAdd: MOLE },
    t28: { ...T, shirt: "#25304A", top: "suit", acc2: "#FBF8F0", hair: "clean", pants: "#25304A", faceAdd: STUB(0.26) + MOLE },
    t30: { ...T, shirt: "#3F7A68", top: "hoodie", acc2: "#2F6153", hair: "over", pants: "#2B2B33", faceAdd: STUB(0.4) + MOLE },
    t30f: { ...T, shirt: "#3F7A68", top: "hoodie", acc2: "#2F6153", hair: "fresh", pants: "#2B2B33", faceAdd: STUB(0.26) + MOLE },
    t30n: { ...T, shirt: "#2E5C8A", top: "shirt", hair: "fresh", pants: "#2B2B33", faceAdd: STUB(0.26) + MOLE },
    t31: { ...T, shirt: "#5B4636", top: "coat", acc2: "#FBF8F0", hair: "fresh", pants: "#33405E", faceAdd: STUB(0.26) + MOLE },
    pol: { shirt: "#7FA6C9", top: "shirt", tie: "#1E2C47", hair: "short", hairC: "#3A2A1E", browC: "#2B1D15", browW: 8, skin: S.b, cap: "#1E2C47", capB: "#101a2c", stache: "#3A2A1E", headTop: BADGE("#3A2A1E"), belt: false, pants: "#1E2C47" },
    salter26: { ...LOOK.salter, shirt: "#4F6B7A", hairC: "#A79C93", browC: "#8A7F77" },
    mat: { shirt: "#3A3B40", top: "coat", acc2: "#FBF8F0", tie: "#8C4A5E", hair: "bald", hairC: "#C9C5BC", browC: "#A9A59C", browW: 7, skin: S.a, glasses: 1, stache: "#C9C5BC", belt: false, pants: "#3A3B40" },
    lejB: { shirt: "#FBF8F0", top: "dress", acc2: "#E7C266", hair: "lady", hairC: "#6B2F1C", browC: "#5A2817", browW: 4.5, skin: S.a, lashes: 1, lipC: "#C0434F", earrings: "#E7C266", headTop: VEIL, belt: false },
    lej: { shirt: "#D9A53A", top: "sweater", acc2: "#F4EEE2", hair: "lady", hairC: "#6B2F1C", browC: "#5A2817", browW: 4.5, skin: S.a, lashes: 1, lipC: "#C0434F", earrings: "#E7C266", belt: false, pants: "#33405E" },
    kenan: { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" },
  });
  LOOK.pol26 = { ...LOOK.pol, glasses: 1, stache: "#D5D2CB", browC: "#BDB9B0", headTop: BADGE("#D5D2CB") };
  const G = (shirt, hair, hairC, skin, x = {}) => ({ shirt, hair, hairC, browC: hairC, skin, top: "tee", belt: false, browW: 5, pants: "#2B2B33", ...x });
  LOOK.guests = [G("#6B4FA0", "lady", "#C79A52", S.a, { lashes: 1, lipC: "#B8434F" }), G("#2E7A78", "short", "#33241B", S.b, { top: "coat", acc2: "#FBF8F0" }), G("#B8394A", "curly", "#4a2a1a", S.a, { lashes: 1 }), G("#33405E", "bald", "#8E8A82", S.b, { top: "coat", acc2: "#FBF8F0", stache: "#8E8A82" })];
  LOOK.work = [G("#3F6FB0", "fresh", "#33241B", S.a), G("#C8553D", "buzz", "#2A1D15", S.b), G("#5E8F4A", "side", "#8A5A30", S.a), G("#6B4FA0", "curly", "#2A1D15", S.c), G("#E0A93A", "fade", "#1b1512", S.b), G("#2E7A78", "clean", "#6B421F", S.a)];
  Object.assign(P2.MOOD, { shut: ["eyesC", "browN", "mF"], bite: ["eyesO", "browU", "mW"], serious: ["eyesO", "browN", "mF"], worry: ["eyesO", "browS", "mF"], proud: ["eyesO", "browU", "mS"], done: ["eyesH", "browU", "mS"], pleased: ["eyesO", "browN", "mS"] });
  window.CAST = { LOOK };
})();
