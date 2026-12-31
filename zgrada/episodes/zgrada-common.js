/* episodes/zgrada-common.js: the people, the clipper in the hand and the small movement helpers, copied from samo-upalim-masinicu/episodes/masinica-common.js (Kenan and Haris 1:1). MA(W) → everything the picture files use.
   Everything is drawn in SCREEN PX of the camera (540, 960, k 1). A person stands by the middle of the head: stand(X, Y, s); sits in the chair: seat(X, Y, s). */
window.MA = function (W) {
  const { c, LINES, LS, LE, E, e3, eo, lerp, clamp, inW, f1, blink, rect, circ, ell, path, txt, setT, setO, byId, S } = W, FY = 640, R = ARMS(W, FY), K = KIT(W, FY), sin = Math.sin, cos = Math.cos, D2R = Math.PI / 180;
  const { g, sm3, base, say } = K, LK = CAST.LOOK, KEN = LK.kenan;
  Object.assign(P2.MOOD, { calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], glad: ["eyesO", "browU", "mS"], joy: ["eyesO", "browU", "mG"], joyC: ["eyesH", "browU", "mG"], small: ["eyesO", "browS", "mP"], pity: ["eyesO", "browS", "mF"], moved: ["eyesO", "browS", "mS"], movedW: ["eyesO", "browS", "mW"], really: ["eyesO", "browK", "mF"], dry: ["eyesO", "lidK", "browN", "mF"], asks: ["eyesO", "browU", "mF"], stern: ["eyesO", "browN", "mP"], shockO: ["eyesO", "browU", "mT"], proud: ["eyesH", "browU", "mS"], dead: ["eyesO", "browU", "mP"], yell: ["eyesO", "browA", "mL"], yellU: ["eyesO", "browU", "mL"], stare: ["eyesO", "browA", "mP"], ouch: ["eyesC", "browS", "mW"], guilt: ["eyesO", "browS", "mW"], chat: ["eyesO", "browU", "mG"], tellS: ["eyesO", "browN", "mS"] });

  /* ================= the people of this film ================= */
  const GREEN = "#2F7059", CAPE = P2.TOP.capeC; P2.TOP.capeG = (id, L) => CAPE(id, L).split(CAST.CAPE).join(GREEN); P2.LONG.capeG = P2.LONG.jackO = P2.LONG.crew = 1;
  /* HARIS (new): sandy brown, grown out, a tuft that never lies down, ears that stand off */
  P2.HAIR.harM = (c) => `<path d="M17 118 Q4 88 16 64 Q18 38 46 32 Q58 14 88 19 Q124 12 138 42 Q157 60 147 92 Q150 106 143 118 L133 112 Q137 94 128 79 Q116 88 103 77 Q88 87 71 75 Q55 86 40 79 Q28 92 27 114Z" fill="${c}"/><path d="M82 24 Q76 4 92 -9 Q91 3 99 9 Q106 -3 121 -3 Q109 8 113 25Z" fill="${c}"/><path d="M40 58 Q50 42 68 40 M82 34 Q104 30 120 44 M30 82 Q32 68 42 62 M94 62 Q108 60 118 68" stroke="rgba(255,255,255,.24)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  P2.TOP.crew = (id, L) => `<path d="M60 186 Q80 201 100 186" fill="none" stroke="${L.acc2}" stroke-width="9" stroke-linecap="round"/><path d="M32 297 H128" stroke="${L.acc2}" stroke-width="13"/><path d="M33 236 H127" stroke="${L.band || "rgba(255,255,255,.55)"}" stroke-width="12"/>`;
  const EARS = (sk) => `<circle cx="13" cy="110" r="17" fill="${sk}"/><circle cx="147" cy="110" r="17" fill="${sk}"/><circle cx="11" cy="111" r="8.5" fill="rgba(110,45,15,.18)"/><circle cx="149" cy="111" r="8.5" fill="rgba(110,45,15,.18)"/>`;
  const HSK = "#F4CDA8", HAR = { skin: HSK, hair: "harM", hairC: "#A8743F", browC: "#7A4F26", browW: 6.5, belt: false, pants: "#3B4256", boot: "#EDE6D6", headBack: EARS(HSK), shirt: "#3D5C94", top: "crew", acc2: "#2C4573", band: "#E9E1CF", cheekO: 0.5 };
  const HARC = { ...HAR, shirt: GREEN, top: "capeG" };
  P2.TOP.capeM = (id, L) => CAPE(id, L).split(CAST.CAPE).join("#B4453F"); P2.TOP.capeL = (id, L) => CAPE(id, L).split(CAST.CAPE).join("#EADFC8") + `<path d="M50 178 L80 192 L50 207Z M110 178 L80 192 L110 207Z" fill="#141414"/><circle cx="80" cy="192" r="7" fill="#141414"/>`; P2.TOP.capeP = (id, L) => CAPE(id, L).split(CAST.CAPE).join("#EADFC8"); P2.LONG.capeM = P2.LONG.capeL = P2.LONG.capeP = 1;
  /* MIRZA (17:30): blond, glasses. THE GROOM (18:00): black hair, bow tie over the cape, a white flower on the suit */
  const MIR = { ...LK.mirza, boot: "#7A4A2B" }, MIRC = { ...MIR, shirt: "#B4453F", top: "capeM" }, GRM = { ...LK.dino, skin: "#DDA479", hairC: "#1E1714", browC: "#1E1714", shirt: "#26304A", top: "suit", acc2: "#F2EFE6", pants: "#26304A", boot: "#15171C" }, GRMC = { ...GRM, shirt: "#EADFC8", top: "capeL" };
  /* THE CLIENT with the investment: black hair combed back, goatee, sunglasses pushed up, a gold watch */
  P2.HAIR.slick = (c) => `<path d="M20 108 Q12 58 40 38 Q80 14 120 38 Q148 58 140 108 L133 108 Q134 86 122 70 Q80 50 38 70 Q26 86 27 108Z" fill="${c}"/><path d="M50 62 Q56 40 76 28 M68 56 Q74 38 90 26 M90 56 Q96 40 108 32 M110 62 Q114 48 122 42" stroke="rgba(255,255,255,.2)" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const GOAT = `<path d="M60 131 Q70 125 80 130 Q90 125 100 131 L104 146 Q102 164 80 168 Q58 164 56 146Z" fill="#1E1714"/><path d="M66 139 Q80 133 94 139 Q93 152 80 153 Q67 152 66 139Z" fill="#D79E74"/>`;
  const SHAD = `<g transform="translate(0 -52) scale(1 1)"><path d="M24 98 Q80 88 136 98" stroke="#1A1A1E" stroke-width="6" fill="none"/><path d="M34 94 H75 Q77 122 55 122 Q35 122 34 94Z M85 94 H126 Q125 122 105 122 Q83 122 85 94Z" fill="#1A1A1E"/><path d="M42 101 L56 99 M93 101 L107 99" stroke="rgba(255,255,255,.45)" stroke-width="4" stroke-linecap="round"/></g>`;
  const INV = { skin: "#DDA479", hair: "slick", hairC: "#1E1714", browC: "#1E1714", browW: 8, belt: false, pants: "#2D2B33", shirt: GREEN, top: "capeG", faceAdd: GOAT, headTop: SHAD, cheekO: 0.3 }, INVA = { shirt: "#7B3F61", skin: "#DDA479", acc2: "#E7C266" };
  /* THE WIFE: long black hair, a side parting, a coral jumper */
  P2.HAIR.zenaB = (c) => `<path d="M19 116 Q8 42 80 33 Q152 42 141 116 Q138 90 124 76 Q96 74 64 52 Q54 78 32 88 Q22 98 19 116Z" fill="${c}"/><path d="M66 46 Q94 62 126 66 M54 54 Q48 70 34 78" stroke="rgba(255,255,255,.16)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  P2.HAIRBK.zenaB = (c) => `<path d="M9 116 Q2 28 80 24 Q158 28 151 116 L158 212 Q150 228 128 219 L119 168 H41 L32 219 Q10 228 2 212Z" fill="${c}"/><path d="M14 150 Q12 184 16 208 M146 150 Q148 184 144 208" stroke="rgba(255,255,255,.12)" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const ZEN = { skin: S.a, hair: "zenaB", hairC: "#2B2230", browC: "#2B2230", browW: 5.5, lashes: 1, lipC: "#B8434A", shirt: "#E07A5F", top: "crew", acc2: "#BF5F47", band: "#E07A5F", pants: "#46506B", boot: "#E9D9C0", belt: false, earrings: "#E7C266" };
  /* Kenan at home: an open jacket over the same yellow tee */
  P2.TOP.jackO = (id, L) => `<path d="M62 186 Q80 196 98 186 L106 306 H54Z" fill="${KEN.shirt}"/><path d="M62 187 Q80 200 98 187" fill="none" stroke="${KEN.acc2}" stroke-width="7" stroke-linecap="round"/><path d="M60 180 Q46 184 46 198 L62 226 L66 190Z M100 180 Q114 184 114 198 L98 226 L94 190Z" fill="${L.acc2}"/><path d="M62 226 L54 306 M98 226 L106 306" stroke="rgba(0,0,0,.24)" stroke-width="4"/><path d="M36 264 H52 M108 264 H124" stroke="rgba(0,0,0,.28)" stroke-width="5" stroke-linecap="round"/>`;
  const KENJ = { ...KEN, shirt: "#4E6A5C", top: "jackO", acc2: "#3B5347" };

  /* ================= the clipper in the hand: fingers behind and over the edge, the thumb on top; origin = the middle of the fist, blade up ================= */
  const TIP = 86;
  const clipG = (id, sk) => g(id, rect(-20, -20, 36, 44, sk, 13)
    + `<g id="${id}B"><path d="M-14 -56 H14 Q17 -20 15 24 Q14 40 0 40 Q-14 40 -15 24 Q-17 -20 -14 -56Z" fill="#2B3036"/><path d="M-9 -50 Q-11 -12 -10 28" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-17 -54 H17 L14 -74 H-14Z" fill="#C9CED3"/><path d="M-12 -74 v-9 M-6 -74 v-9 M0 -74 v-9 M6 -74 v-9 M12 -74 v-9" stroke="#8E979D" stroke-width="3.500" stroke-linecap="round"/><rect x="-6" y="-38" width="12" height="25" rx="6" fill="#15181C"/><g id="${id}S"><rect x="-5" y="-26" width="10" height="12" rx="4" fill="#E0453B"/></g></g>`
    + [0, 1, 2, 3].map((i) => rect(4 - [0, 2, 1, -2][i], -20 + i * 10.6, 17, 11.4, sk, 5.6)).join("") + [0, 1, 2].map((i) => rect(7, -9.8 + i * 10.6, 12, 1.7, "rgba(0,0,0,.2)")).join("")
    + `<g id="${id}T"><path id="${id}P" d="M-16 14 Q-20 -6 0 -18" stroke="rgba(0,0,0,.26)" stroke-width="15.500" fill="none" stroke-linecap="round"/><path id="${id}Q" d="M-16 14 Q-20 -6 0 -18" stroke="${sk}" stroke-width="12.500" fill="none" stroke-linecap="round"/></g>`, 'opacity="0"');
  /* H = where the fist is, r = degrees, k = scale; o.on = it runs (the switch is up, it shivers), o.th 0 … 1 = the thumb lies on the switch */
  const clip = (id, t, H, r, k, o = {}) => { setO(id, o.off ? 0 : 1); if (o.off) return; const on = o.on ? 1 : 0, j = on ? [1.5 * sin(t * 188), 1.2 * cos(t * 251)] : [0, 0], th = o.th ?? 1, y = -18 - 7 * on; setT(id, `translate(${f1(H[0] + j[0])} ${f1(H[1] + j[1])}) rotate(${f1(r)}) scale(${k.toFixed(3)})`); setT(id + "S", `translate(0 ${-9 * on})`);
    const d = `M-16 14 Q${f1(lerp(-24, -20, th))} ${f1(lerp(4, -6, th))} ${f1(lerp(-19, 0, th))} ${f1(lerp(-12, y, th))}`; W.setA(id + "P", "d", d); W.setA(id + "Q", "d", d); };
  const tipOf = (H, r, k) => [H[0] + sin(r * D2R) * TIP * k, H[1] - cos(r * D2R) * TIP * k], handOf = (tip, r, k) => [tip[0] - sin(r * D2R) * TIP * k, tip[1] + cos(r * D2R) * TIP * k];

  /* ================= BZZZZ: drawn letters that shiver, only while the clipper runs; hard on, hard off ================= */
  const bzG = (id) => g(id, [0, 1, 2, 3, 4].map((i) => `<text id="${id}${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="104" fill="#141414" stroke="#FBF8F0" stroke-width="20" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">${i ? "Z" : "B"}</text>`).join(""), 'opacity="0"');
  const bz = (id, t, on, x, y, r = -8, k = 1) => { setO(id, on ? 1 : 0); if (!on) return; const n = Math.floor(t * 30); setT(id, `translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${k})`); for (let i = 0; i < 5; i++) { const a = sin(n * 2.1 + i * 1.9), b = cos(n * 2.7 + i * 2.3); setT(id + i, `translate(${f1(-134 + i * 67 + 2.5 * b)} ${f1(5 * a + (i % 2 ? -4 : 4))}) rotate(${f1(3 * a)})`); } };
  

  /* ================= people: numbers move one after another; words (mood) change at a third of the move ================= */
  const flow = (t, st, ks) => { for (const [t0, d, o, f] of ks) { if (t < t0) continue; const q = d > 0 ? E(t0, t0 + d, t, f || eo) : 1; for (const k in o) { const v = o[k]; if (typeof v === "number") st[k] = lerp(st[k] || 0, v, q); else if (q > 0.3) st[k] = v; } } return st; };
  const body = (t, ph, o, ks) => { const b = base(t, ph), sway = b.head; Object.assign(b, { mood: "calm", lean: 0 }, o); b.head = o.head || 0; if (ks) flow(t, b, ks); b.head += sway * 0.7; return b; };
  const place = (st, up) => { st.x = st.X; st.y = st.Y + up * st.s - FY; return st; }, stand = (st) => place(st, 326), seat = (st) => { st.sit = 60; st.noLegs = 1; return place(st, 266); };
  /* no moving mouths (the style of platio-na-maturi): who speaks nods on the voice, the mood holds the mouth */
  const talk = (st, t, ...ids) => { ids.forEach((id) => { if (t > LS(id) && t < LE(id)) { const q = Math.min(1, (t - LS(id)) / 0.1, (LE(id) - t) / 0.1), a = sin((t - LS(id)) * 13); st.headY = (st.headY || 0) + 2.6 * q * a; st.bob = (st.bob || 0) + 1.5 * q * a; } }); return st; };
  /* a mouth that goes on without a sound (under the noise, behind Kenan's back) */
  const mute = (st, t, a = 1) => { st.talk = clamp((0.45 + 0.4 * sin(t * 21) + 0.18 * sin(t * 8.3)) * a, 0.1, 1); return st; };
  const nods = (t, a, b, f = 2.1, amp = 7) => (t < a || t > b ? 0 : amp * (0.5 - 0.5 * cos((t - a) * f * 2 * Math.PI)) * Math.min(1, (b - t) / 0.12));
  const mv = (t, ks, f = sm3) => { let p = ks[0][1]; for (let i = 1; i < ks.length; i++) { const [a, b, d] = ks[i]; if (t < a) break; p = p.map((v, q) => lerp(v, b[q], E(a, a + (d || 0.25), t, f))); } return p; };

  /* ================= the chair ================= */
  const LEA = "#2B2C30", LEA2 = "#1E1F22", CH = W.CHROME, CH2 = W.CHROME2;
  const chair = (id) => g(id, ell(0, 668, 130, 22, CH2) + ell(0, 660, 130, 18, CH) + rect(-28, 606, 56, 48, CH, 8) + rect(-128, 380, 256, 214, LEA, 40) + rect(-104, 398, 208, 174, LEA2, 30) + path("M-92 391 Q0 383 92 391", "none", 'stroke="rgba(255,255,255,.16)" stroke-width="5" stroke-linecap="round"') + rect(-134, 566, 268, 48, LEA, 22) + rect(-134, 596, 268, 18, LEA2, 8) + [-1, 1].map((q) => rect(q * 145 - 21, 494, 42, 104, LEA, 18) + rect(q * 145 - 27, 484, 54, 18, CH, 9)).join(""));
  /* the shins and shoes of whoever sits in it, under the hem of the cape, on the foot plate */
  const plate = rect(-78, 686, 156, 15, CH2, 7) + rect(-78, 683, 156, 11, CH, 5), shins = (id, pants, boot, bare) => g(id, [-34, 34].map((x) => rect(x - 17, 560, 34, 112, pants, 10) + path(`M${x + 6} 610 V664`, "none", 'stroke="rgba(255,255,255,.12)" stroke-width="3"')).join("") + (bare ? "" : plate) + [-36, 36].map((x) => ell(x, 676, 27, 14, boot)).join(""));
  const poseChair = (id, X, Y, s) => setT(id, `translate(${X} ${f1(Y + 266 * s - 640 * s)}) scale(${s})`);


  const css = ".snowH{display:none}" + ["Regular:400", "Medium:500", "SemiBold:600", "Bold:700"].map((f) => { const [n, w] = f.split(":"); return `@font-face{font-family:ChInter;font-weight:${w};src:url(assets/fonts/app/Inter-${n}.ttf)}`; }).join("");
  const div = (h, st = "") => `<div style="position:absolute;left:0;top:0;${st}">${h}</div>`;
  return { ...R, FY, K, g, sm3, KEN, KENJ, HAR, HARC, INV, INVA, ZEN, MIR, MIRC, GRM, GRMC, GREEN, HSK, clipG, clip, TIP, tipOf, handOf, bzG, bz, flow, body, place, stand, seat, talk, mute, nods, mv, chair, plate, shins, poseChair, css, div, D2R };
};
