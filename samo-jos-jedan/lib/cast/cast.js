/* lib/cast/cast.js: the cast of "Samo još jedan". Kenan = the established Kenan (platio-na-maturi / auto-u-salonu), the same object in every year.
   TARIK at every age = one base (T): skin, thick straight brows, ears, nose (people2d's), the mole on his left cheek. Only hair / beard / clothes change.
   THE BUSH (his 2026 hair; also the son's and the grandson's): CAST.bush(id, { k, q }) k = spring scale (1 = at rest), q = 1 squeezed under the cap (puffs out at the sides).
   THE CAP: one drawing for the whole film. CAST.capG(id) → markup, CAST.cap(id, { d, on, sx, sy, tf }) d 0 = up on the forehead … 1 = pulled over the eyes. The worn one, the one in a hand and the one on the bench are the same group. */
(function () {
  const S = P2.SKIN, f1 = (v) => Math.round(v * 10) / 10, lerp = (a, b, p) => a + (b - a) * p;
  const at = (id, k, v) => { const e = document.getElementById(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  Object.assign(P2.MOOD, {
    terrified: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], hopeful: ["eyesO", "browU", "mS"], disappointed: ["eyesO", "lidK", "browS", "mD"],
    cool: ["eyesO", "lidK", "browK", "mK"], angry: ["eyesO", "browF", "mD"], laugh: ["eyesH", "browU", "mG"], joy: ["eyesO", "browU", "mG"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], proud: ["eyesH", "browU", "mS"],
    dry: ["eyesO", "lidK", "browN", "mF"], call: ["eyesO", "browN", "mT"], annoyed: ["eyesO", "browA", "mP"], side: ["eyesO", "browK", "mF"], sleepy: ["eyesO", "lidK", "browN", "mS"], doubt: ["eyesO", "browK", "mW"], love: ["eyesO", "browS", "mS"], ask: ["eyesO", "browU", "mT"], know: ["eyesO", "browK", "mS"], raised: ["eyesO", "browK", "mF"], buried: ["eyesO", "browU", "mW"],
  });

  /* ---------- the bush ---------- */
  const lump = (cx, cy, rx, ry, a0, a1, n, r, w) => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180, q = r + w * Math.sin(i * 2.4 + 1); return `<circle cx="${f1(cx + rx * Math.cos(a))}" cy="${f1(cy + ry * Math.sin(a))}" r="${f1(q)}"/>`; }).join("");
  const curl = (x, y, r, a, c, w = 4.5) => { const q = a * Math.PI / 180, p = (u) => `${f1(x + r * Math.cos(q + u))} ${f1(y + r * Math.sin(q + u))}`; return `<path d="M${p(-1.15)} A${r} ${r} 0 0 1 ${p(1.15)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
  const HI = "rgba(255,226,190,.20)", LO = "rgba(0,0,0,.20)";
  const bushBack = (id, c) => `<g id="bB_${id}"><g fill="${c}">${lump(80, 62, 86, 70, -218, 38, 13, 26, 4)}<ellipse cx="80" cy="66" rx="92" ry="74"/></g>${[[2, 40, 15, 200], [22, 6, 15, 235], [58, -14, 16, 260], [100, -14, 16, 285], [138, 8, 15, 310], [160, 44, 15, 345]].map((q) => curl(...q, HI)).join("")}${[[30, 40, 13, 215], [66, 14, 14, 255], [108, 14, 14, 290], [136, 44, 13, 325], [-4, 84, 12, 180], [164, 86, 12, 0]].map((q) => curl(...q, LO, 4)).join("")}</g>`;
  const bushFront = (id, c) => `<g id="bF_${id}"><g fill="${c}">${lump(80, 98, 60, 52, -172, -8, 9, 14, 2.4)}<path d="M24 78 Q30 34 80 30 Q130 34 136 78 Q122 60 104 66 Q92 56 78 66 Q62 56 50 68 Q36 62 24 78Z"/></g>${[[46, 52, 11, 240], [80, 42, 12, 265], [114, 52, 11, 300]].map((q) => curl(...q, HI, 4)).join("")}</g>`;
  const bush = (id, { k = 1, q = 0 } = {}) => (at(`bB_${id}`, "transform", `translate(80 ${f1(lerp(100, 134, q))}) scale(${f1(100 * lerp(k, 0.9 * k, q)) / 100} ${f1(100 * lerp(k, 0.68 * k, q)) / 100}) translate(-80 -96)`), at(`bF_${id}`, "transform", `translate(80 100) scale(${f1(100 * lerp(0.5 + 0.5 * k, 0.9, q)) / 100} ${f1(100 * lerp(0.4 + 0.6 * k, 0.8, q)) / 100}) translate(-80 -100)`));
  const HAIRC = "#3B2417";
  const bushLook = (id, o) => { P2.HAIR[`bush_${id}`] = () => bushFront(id, HAIRC); return { hair: `bush_${id}`, hairC: HAIRC, headBack: bushBack(id, HAIRC), browC: "#2E1B10", ...o }; };

  /* ---------- the red knitted cap ---------- */
  const RED = "#CB3A40", RED2 = "#A92A33";
  const capG = (id) => `<g id="cp_${id}"><path id="cpD_${id}" fill="${RED}"/><path id="cpR_${id}" fill="none" stroke="rgba(0,0,0,.14)" stroke-width="3.6" stroke-linecap="round"/><path id="cpL_${id}" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="4" stroke-linecap="round"/><path id="cpB_${id}" fill="none" stroke="${RED2}" stroke-width="27" stroke-linecap="round"/><path id="cpC_${id}" fill="none" stroke="rgba(255,255,255,.17)" stroke-width="20" stroke-dasharray="4.4 6.2"/><g id="cpP_${id}">${[[0, -13], [11, -7], [12, 5], [0, 11], [-12, 5], [-11, -7]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="#F2EFE6"/>`).join("")}<circle r="13.5" fill="#F2EFE6"/><path d="M-6 -7 Q-1 -11 4 -8 M-9 3 Q-3 8 4 5 M5 -1 Q9 1 11 -3" stroke="rgba(120,100,80,.30)" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></g>`;
  /* d: 0 up … 1 over the eyes; flop −1…1 leans the top; tall scales the dome */
  function cap(id, o = {}) {
    const d = o.d || 0; at(`cp_${id}`, "opacity", o.on === false ? 0 : 1); if (o.on === false) return;
    const by = lerp(62, 108, d), ce = lerp(8, 0.5, d), hw = lerp(56, 63, d), top = lerp(-6, 20, d) + (o.sink || 0), fl = (o.flop || 0) * 26, B = (u, y0 = 0) => by + y0 + ce * (2 * u * u - 1);
    const X = (u) => 80 + u * hw, tip = 80 + fl;
    at(`cpD_${id}`, "d", `M${f1(X(-1) + 1)} ${f1(B(-1))} C${f1(X(-1.03))} ${f1(lerp(B(0), top, 0.62))} ${f1(tip - 40)} ${f1(top)} ${f1(tip)} ${f1(top)} C${f1(tip + 40)} ${f1(top)} ${f1(X(1.03))} ${f1(lerp(B(0), top, 0.62))} ${f1(X(1) - 1)} ${f1(B(1))}Z`);
    at(`cpR_${id}`, "d", [-0.62, -0.22, 0.22, 0.62].map((u) => `M${f1(X(u))} ${f1(B(u) - 16)} Q${f1(X(u * 1.06))} ${f1(lerp(B(0), top, 0.6))} ${f1(tip + u * 18)} ${f1(top + 9)}`).join(" "));
    at(`cpL_${id}`, "d", [-0.42, 0.42].map((u) => `M${f1(X(u))} ${f1(B(u) - 16)} Q${f1(X(u * 1.06))} ${f1(lerp(B(0), top, 0.6))} ${f1(tip + u * 18)} ${f1(top + 11)}`).join(" "));
    const br = `M${f1(X(-1) + 4)} ${f1(B(-1))} Q80 ${f1(by - 3 * ce)} ${f1(X(1) - 4)} ${f1(B(1))}`; at(`cpB_${id}`, "d", br); at(`cpC_${id}`, "d", br);
    at(`cpP_${id}`, "transform", `translate(${f1(tip + fl * 0.5)} ${f1(top - 5 + Math.abs(fl) * 0.3)})`); if (o.tf) at(`cp_${id}`, "transform", o.tf);
  }

  /* ---------- Tarik ---------- */
  const MOLE = `<circle cx="118" cy="127" r="3" fill="#6B4028"/>`;
  const T = { skin: S.a, browC: "#2E1B10", browW: 8, belt: false, hairC: HAIRC, faceAdd: MOLE };
  const W1 = "rgba(150,92,58,.42)";
  const crow = `<path d="M37 101 L30 97 M37 107 L29 108 M123 101 L130 97 M123 107 L131 108" stroke="${W1}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
  const BEARD30 = `<path d="M23 112 Q22 168 80 170 Q138 168 137 112 Q133 128 122 131 Q104 122 80 126 Q56 122 38 131 Q27 128 23 112Z" fill="${HAIRC}"/><path d="M36 146 Q42 156 54 161 M124 146 Q118 156 106 161" stroke="rgba(255,226,190,.16)" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  const STACHE = (c, hi, y = 0) => `<g transform="translate(0 ${y})"><path d="M80 126 Q66 119 52 128 Q42 136 38 145 Q52 148 64 142 Q74 140 80 134 Q86 140 96 142 Q108 148 122 145 Q118 136 108 128 Q94 119 80 126Z" fill="${c}"/><path d="M70 129 Q60 131 50 141 M76 133 Q68 137 62 140 M90 129 Q100 131 110 141 M84 133 Q92 137 98 140" stroke="${hi}" stroke-width="2.8" fill="none" stroke-linecap="round"/></g>`;
  const GREYSTUB = `<path d="M27 124 Q33 163 80 164.5 Q127 163 133 124 Q123 146 104 151 Q80 157 56 151 Q37 146 27 124Z" fill="#4A4038" opacity=".18"/>`;
  P2.HAIR.bald70 = () => `<path d="M41 82 Q46 66 61 58" stroke="#fff" stroke-width="8.5" stroke-linecap="round" fill="none" opacity=".6"/><circle cx="73" cy="54.5" r="4.2" fill="#fff" opacity=".6"/><path d="M60 72 Q80 67 100 72" stroke="${W1}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M66 64 Q80 61 94 64" stroke="${W1}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>`;
  P2.HAIR.under = () => "";   // under the cap: nothing shows (45), sideburns run into the beard at 30
  P2.HAIR.side30 = (c) => `<path d="M21 112 Q19 88 27 74 L33 92 L31 118Z M139 112 Q141 88 133 74 L127 92 L129 118Z" fill="${c}"/>`;
  /* the bow tie + shirt front under a dark coat (70), the groom's suit (30) */
  const bow = (c, y = 193) => `<path d="M80 ${y} L60 ${y - 11} Q57 ${y} 60 ${y + 11}Z M80 ${y} L100 ${y - 11} Q103 ${y} 100 ${y + 11}Z" fill="${c}"/><circle cx="80" cy="${y}" r="5.4" fill="${c}"/><path d="M66 ${y - 4} L73 ${y} L66 ${y + 4} M94 ${y - 4} L87 ${y} L94 ${y + 4}" stroke="rgba(255,255,255,.22)" stroke-width="2" fill="none"/>`;
  P2.TOP.groom = (id, L) => `<path d="M58 186 L80 244 L102 186 Q80 194 58 186Z" fill="#FBF8F0"/><path d="M80 206 V240" stroke="rgba(0,0,0,.12)" stroke-width="2.4"/><circle cx="80" cy="216" r="2.4" fill="rgba(0,0,0,.25)"/><circle cx="80" cy="229" r="2.4" fill="rgba(0,0,0,.25)"/><path d="M58 186 L49 214 L60 220 L54 230 L80 262 L80 246Z M102 186 L111 214 L100 220 L106 230 L80 262 L80 246Z" fill="${L.acc2}"/>${bow("#14161F")}<path d="M80 262 V306" stroke="rgba(0,0,0,.3)" stroke-width="3"/><circle cx="87" cy="276" r="3.2" fill="rgba(0,0,0,.35)"/><path d="M112 236 q-2 10 3 14" stroke="#5B8A4E" stroke-width="3.4" fill="none" stroke-linecap="round"/><g fill="#FBF8F0">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${f1(113 + 6.4 * Math.cos(a / 57.3))}" cy="${f1(230 + 6.4 * Math.sin(a / 57.3))}" r="5"/>`).join("")}</g><circle cx="113" cy="230" r="3.6" fill="#E7C266"/>`;
  P2.TOP.dapper = (id, L) => `<path d="M58 186 L80 240 L102 186 Q80 194 58 186Z" fill="#FBF8F0"/><path d="M80 206 V236" stroke="rgba(0,0,0,.12)" stroke-width="2.4"/><path d="M58 186 L46 204 L50 236 L80 268 L80 238Z M102 186 L114 204 L110 236 L80 268 L80 238Z" fill="${L.acc2}"/>${bow("#B32F38")}<path d="M80 268 V306" stroke="rgba(0,0,0,.3)" stroke-width="3"/><circle cx="89" cy="280" r="4" fill="rgba(0,0,0,.42)"/><circle cx="89" cy="298" r="4" fill="rgba(0,0,0,.42)"/><path d="M104 240 l16 -3 l1 9 l-16 2Z" fill="#F2EFE6"/>`;
  P2.LONG.groom = 1; P2.LONG.dapper = 1; P2.LONG.gown = 1; P2.LONG.elegant = 1; P2.LONG.jacket = 1;
  P2.SLEEVE.groom = P2.SLEEVE.suit; P2.SLEEVE.dapper = P2.SLEEVE.coat; P2.SLEEVE.gown = (x) => `<path d="M${x + 2} 288 q3 7 5.5 0 q3 7 5.5 0 q3 7 5.5 0 q3 7 5.5 0" stroke="#D9D6E2" stroke-width="2.6" fill="none"/>`; P2.SLEEVE.elegant = (x) => `<rect x="${x}" y="280" width="26" height="15" rx="6" fill="#0B4A38"/>`; P2.SLEEVE.jacket = P2.SLEEVE.puffer;
  /* the red scarf (Amra, both times): round the neck, one end down the front */
  const SCARF = "#C22F38", scarf = `<path d="M46 184 Q46 170 62 172 L98 172 Q114 170 114 184 Q114 204 80 207 Q46 204 46 184Z" fill="${SCARF}"/><path d="M50 188 Q80 202 110 186 M56 178 Q80 188 104 177" stroke="rgba(0,0,0,.16)" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M56 200 L48 262 L71 266 L77 204Z" fill="${SCARF}"/><path d="M51 250 L72 253 M50 256 L71 259.5" stroke="rgba(255,255,255,.45)" stroke-width="2.6"/><path d="M50 263 v8 M56 264 v8 M62 265 v8 M68 266 v8" stroke="${SCARF}" stroke-width="3.6" stroke-linecap="round"/>`;
  P2.TOP.gown = () => `<path d="M58 186 Q80 214 102 186" fill="none" stroke="#DAD7E4" stroke-width="3"/><path d="M36 214 Q58 230 80 222 Q102 230 124 214" fill="none" stroke="#DAD7E4" stroke-width="3"/><g fill="#DAD7E4">${[[50, 240], [66, 246], [94, 246], [110, 240], [58, 258], [80, 260], [102, 258]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join("")}</g><path d="M32 294 Q80 304 128 294" stroke="#C22F38" stroke-width="9" fill="none"/>`;
  P2.TOP.elegant = (id, L) => `<path d="M42 192 Q48 176 80 178 Q112 176 118 192 Q124 214 106 236 L80 262 L54 236 Q36 214 42 192Z" fill="#1E8765"/><path d="M50 206 Q58 214 54 224 M110 206 Q102 214 106 224 M66 236 Q72 240 72 248" stroke="rgba(255,255,255,.18)" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M80 262 V306" stroke="rgba(0,0,0,.3)" stroke-width="3"/><circle cx="90" cy="276" r="4.4" fill="#E7C266"/><circle cx="90" cy="296" r="4.4" fill="#E7C266"/>`;
  P2.TOP.jacket = (id, L) => P2.TOP.puffer(id, L);
  /* the veil (behind the head) and the flowers in her hair */
  const VEIL = `<path d="M80 22 Q138 20 149 74 Q157 150 174 256 Q163 268 152 258 Q141 269 130 260 L118 120 L42 120 L30 260 Q19 269 8 258 Q-3 268 -14 256 Q3 150 11 74 Q22 20 80 22Z" fill="#FBFBFD" stroke="#D3D8E4" stroke-width="3" stroke-linejoin="round"/><path d="M8 128 Q4 190 -3 246 M22 120 Q20 190 14 252 M152 128 Q156 190 163 246 M138 120 Q140 190 146 252" stroke="#D9DDE8" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const CROWN = `<g>${[[38, 58], [54, 46], [74, 39], [95, 39], [114, 46], [128, 58]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g fill="${i % 2 ? "#FBF8F0" : "#F3C9CF"}">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${f1(5.6 * Math.cos(a / 57.3))}" cy="${f1(5.6 * Math.sin(a / 57.3))}" r="4.6"/>`).join("")}</g><circle r="3.2" fill="#E7C266"/></g>`).join("")}</g>`;
  P2.HAIR.amra = (c) => `<path d="M17 116 Q8 40 80 35 Q152 40 143 116 L143 150 Q134 156 127 148 Q130 110 122 88 Q104 78 92 60 Q74 84 42 88 Q31 104 33 148 Q26 156 17 150Z" fill="${c}"/><path d="M92 60 Q96 48 92 38 M36 66 Q48 50 66 46" stroke="rgba(255,255,255,.20)" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  P2.HAIR.amra70 = (c) => `<circle cx="80" cy="24" r="25" fill="${c}"/><path d="M62 20 Q80 6 98 20 M66 32 Q80 22 94 32" stroke="rgba(90,95,110,.35)" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M19 112 Q14 42 80 40 Q146 42 141 112 Q134 88 122 80 Q104 74 92 58 Q74 80 40 84 Q26 92 19 112Z" fill="${c}"/><path d="M92 58 Q96 50 94 42 M38 68 Q52 54 72 50 M112 56 Q126 62 132 78" stroke="rgba(90,95,110,.35)" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;

  const M = { belt: false, browW: 6 };
  const LOOK = {
    /* Kenan: identical to platio-na-maturi / auto-u-salonu */
    kenan: { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" },
    t18: { ...T, ...bushLook("t18", { browW: 8 }), shirt: "#2F7F86", top: "hoodie", acc2: "#246469", pants: "#3A4666", headTop: capG("t18") },
    t30: { ...T, hair: "side30", shirt: "#2B3350", top: "groom", acc2: "#38426A", pants: "#2B3350", lipC: "#D98F7C", faceAdd: BEARD30 + MOLE, headTop: capG("t30") },
    t45: { ...T, hair: "under", shirt: "#8A6B4E", top: "cardiganM", acc2: "#E6EAF0", pants: "#5A6072", faceAdd: GREYSTUB + crow.replace(/\.42/g, ".30") + MOLE, faceTop: STACHE(HAIRC, "#A79A90"), headTop: capG("t45") },
    t70: { ...T, hair: "bald70", browC: "#FBF9F4", browW: 9.5, shirt: "#2F3140", top: "dapper", acc2: "#3F4256", pants: "#23242E", faceAdd: `<path d="M46 120 Q52 125 60 125 M114 120 Q108 125 100 125" stroke="${W1}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` + crow + MOLE, faceTop: STACHE("#FBF9F4", "#CFC9BF"), headTop: capG("t70") },
    amra: { ...M, skin: S.a, hair: "amra", hairC: "#5B2F1C", browC: "#4A2716", browW: 5, lashes: 1, lipC: "#C22F3E", shirt: "#FAF8F4", top: "gown", pants: "#FAF8F4", boot: "#FAF8F4", headBack: VEIL, headTop: CROWN, bodyAdd: scarf },
    amra70: { ...M, skin: S.a, hair: "amra70", hairC: "#D3D5DC", browC: "#8E8F9A", browW: 5, lashes: 1, lipC: "#C22F3E", earrings: "#E7C266", shirt: "#0F6A4F", top: "elegant", pants: "#2A2733", boot: "#1c1c1c", bodyAdd: scarf, faceAdd: crow + `<path d="M50 122 Q58 126 66 124 M110 122 Q102 126 94 124" stroke="${W1}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` },
    sin: { ...M, skin: S.a, ...bushLook("sin", { browW: 7 }), shirt: "#5E8F52", top: "puffer", pants: "#3C4C74", boot: "#6B4A2E" },
    unuk: { ...M, skin: S.a, ...bushLook("unuk", { browW: 7.5 }), shirt: "#4A7FC4", top: "hoodie", acc2: "#38659F", pants: "#2E3550", boot: "#F2EFE6" },
    /* the bench, 2026 */
    n1: { ...M, skin: S.b, hair: "long", hairC: "#6E625A", browC: "#4F453E", browW: 7, stache: "#6E645C", shirt: "#7A5B78", top: "sweater", acc2: "#E7D3A8", pants: "#4B4640" },
    n2: { ...M, skin: S.b, hair: "shag", hairC: "#B7793D", browC: "#8A5628", browW: 7, shirt: "#C9704A", top: "puffer", pants: "#4A5570" },
    n3: { ...M, skin: S.c, hair: "side", hairC: "#1b1512", browC: "#1b1512", shirt: "#4D6E8F", top: "coat", acc2: "#E9E4D8", pants: "#2B2B33" },
    /* 2038: the man in the tulle */
    tul: { ...M, skin: S.b, hair: "side", hairC: "#6A5142", browC: "#4F3A2E", browW: 6, glasses: 1, shirt: "#6E8B5B", top: "shirt", pants: "#4B4640" },
    /* the clients in the chair; the same three leave in their winter coats */
    k26: { ...M, skin: S.a, hair: "fade", hairC: "#7A4A24", browC: "#5A3418", browW: 7, shirt: "#333", pants: "#33405E" },
    k38: { ...M, skin: S.c, hair: "clean", hairC: "#1b1512", browC: "#1b1512", browW: 7, beard: 1, beardC: "#241812", lipC: "#C97F6C", shirt: "#333", pants: "#4B4640" },
    k53: { ...M, skin: S.b, hair: "side", hairC: "#C08A42", browC: "#8F6228", browW: 6, glasses: 1, stache: "#B07C38", shirt: "#333", pants: "#3A3D45" },
  };
  LOOK.mini30 = { ...LOOK.t30, headTop: capG("mini") }; LOOK.miniA = { ...LOOK.amra, headBack: VEIL };
  const CAPE = { k26: "#3E8E7E", k38: "#C8553D", k53: "#6B5AA6", unuk: "#3F7FB8" };
  window.CAST = { LOOK, CAPE, HAIRC, bush, cap, capG, scarf, SCARF };
})();
