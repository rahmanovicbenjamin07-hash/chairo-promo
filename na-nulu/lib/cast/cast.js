/* lib/cast/cast.js: the cast of "Na nulu". Kenan, Haris, Edin, Tarik = as in sjedi (no strips); Dino = new: see DINO'S HEAD. */
(function () {
  const S = P2.SKIN, f1 = (v) => Math.round(v * 10) / 10;
  Object.assign(P2.MOOD, {
    terrified: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], hopeful: ["eyesO", "browU", "mS"], small: ["eyesO", "browU", "mP"], beg: ["eyesO", "browS", "mD"], begT: ["eyesO", "browS", "mT"],
    cool: ["eyesO", "lidK", "browK", "mK"], angry: ["eyesO", "browF", "mD"], laugh: ["eyesH", "browU", "mG"], joy: ["eyesO", "browU", "mG"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], proud: ["eyesH", "browU", "mS"],
    dry: ["eyesO", "lidK", "browN", "mF"], tired: ["eyesO", "lidK", "browS", "mF"], hold: ["eyesO", "browU", "mP"], shut: ["eyesC", "browS", "mP"],
    outrage: ["eyesO", "browA", "mT"], panic: ["eyesO", "browU", "mE"], rage: ["eyesO", "browF", "mE"], fume: ["eyesO", "browF", "mP"], roar: ["eyesH", "browU", "mL"],   /* round 3: the "HALO?!" beat */
  });
  /* ---- DINO'S HEAD (the film stands on it): (a) the pompadour, (b) the lane through its middle, (c) the zero cut. All of it lives inside the head group. ----
     (b): a mask takes a clipper-wide channel out of the hair, straight back from the forehead: LANE runs from the middle of the forehead up through the whole pompadour, so the silhouette gets a real notch.
     Behind the front hair stands the darker hair further back (the "inner" hair): it fills the channel until the blade is through, then it is gone too and the wall shows in the notch.
     CAST.lane(id, 0…1) grows it; CAST.lanePt(k) = the point (head box) where the blade is. */
  const LX = (y) => 80 + 5 * Math.pow((84 - y) / 140, 2), Y0 = 86, Y1 = -58, SW = 31;                       // the channel leans a touch with the pompadour
  const lanePt = (k) => { const y = Y0 + (Y1 - Y0) * k; return [LX(y), y]; };
  const LD = `M80 86 Q80.6 14 85.3 -58`;
  const CLIPV = `<path d="M30 80 Q17 54 18 26 Q20 -9 48 -28 Q76 -46 110 -42 Q132 -41 149 -53 Q147 -38 139 -30 Q155 -19 157 0 Q165 1 173 -6 Q169 13 156 21 Q154 52 130 80 Q126 67 112 64 Q80 57 48 64 Q34 67 30 80Z"/>`;   // the volume: rises straight from tight sides, rolls over to the right, two loose tips
  const HC = { d: "#2E1A10", m: "#4A2C1B", l: "#7A4C2E", hi: "#C08A5C" };
  const pompV = (id) => `<g clip-path="url(#hv_${id})"><rect x="0" y="-64" width="180" height="154" fill="url(#hg_${id})"/>
      <path d="M29 82 Q34 66 48 64 Q80 57 112 64 Q126 67 131 82 L136 58 Q112 47 80 47 Q46 47 26 60Z" fill="${HC.d}" opacity=".5"/>
      <path d="M32 68 Q16 28 46 -4 Q70 -26 112 -26 Q134 -26 146 -40 M48 63 Q36 28 62 5 Q86 -12 122 -10 Q142 -10 150 -20 M66 60 Q57 32 80 17 Q102 6 134 10 Q152 11 164 2 M86 59 Q82 40 101 30 Q120 23 150 30 M108 62 Q111 50 123 46 Q134 42 146 45" stroke="${HC.d}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".62"/>
      <path d="M40 65 Q26 28 54 0 Q78 -19 117 -18 Q138 -18 149 -30 M57 61 Q47 30 71 11 Q94 -3 128 0 Q146 1 157 -5 M76 59 Q70 36 90 23 Q110 14 142 20" stroke="${HC.l}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
      <path d="M24 30 Q26 -8 60 -27 Q88 -40 118 -33 Q90 -31 68 -17 Q40 1 35 34 Q33 47 37 58 Q24 46 24 30Z" fill="${HC.hi}" opacity=".5"/>
      <path d="M32 11 Q39 -11 62 -22" stroke="#FFE9D2" stroke-width="5.5" fill="none" stroke-linecap="round" opacity=".66"/><path d="M98 -3 Q114 -6 130 -3" stroke="#FFE9D2" stroke-width="4" fill="none" stroke-linecap="round" opacity=".36"/></g>`;
  const fadeS = (id) => `<path d="M18.4 109 Q16.5 84 30 66 L44 64 Q35 72 34 86 L32.5 111Z M141.6 109 Q143.5 84 130 66 L116 64 Q125 72 126 86 L127.5 111Z" fill="url(#fg_${id})"/>`;
  /* the bare lane: a touch narrower the further back it goes; its stubble = the zero cut's, very fine */
  const TAPER = (() => { const L = [], R = []; for (let y = 90; y >= -62; y -= 8) { const w = 16.6 - 3.4 * (90 - y) / 152; L.push(`${f1(LX(y) - w)} ${y}`); R.unshift(`${f1(LX(y) + w)} ${y}`); } return `M${L.join(" L")} L${R.join(" L")}Z`; })();
  const DOTS = (() => { let o = ""; for (let r = 0; r < 11; r++) for (let q = 0; q < 14; q++) { const x = 63 + q * 2.6 + ((q * 37 + r * 53) % 11 - 5) * 0.2, y = 45.6 + r * 2.2 + ((q * 29 + r * 17) % 9 - 4) * 0.2; o += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width=".75" height="1.35" rx=".37"/>`; } return o; })();
  P2.HAIR.dinoP = (c, L) => { const id = L.hid; return `<defs><clipPath id="hv_${id}">${CLIPV}</clipPath>
      <linearGradient id="hg_${id}" gradientUnits="userSpaceOnUse" x1="50" y1="-46" x2="96" y2="80"><stop offset="0" stop-color="#6B4128"/><stop offset=".5" stop-color="${HC.m}"/><stop offset="1" stop-color="#35200F"/></linearGradient>
      <linearGradient id="fg_${id}" gradientUnits="userSpaceOnUse" x1="0" y1="66" x2="0" y2="110"><stop offset="0" stop-color="#3E2416" stop-opacity="1"/><stop offset=".3" stop-color="#3E2416" stop-opacity=".9"/><stop offset=".62" stop-color="#3E2416" stop-opacity=".42"/><stop offset="1" stop-color="${HC.m}" stop-opacity="0"/></linearGradient>
      <linearGradient id="sc_${id}" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="80"><stop offset="0" stop-color="#FBE3CF" stop-opacity=".42"/><stop offset="1" stop-color="#FBE3CF" stop-opacity="0"/></linearGradient>
      <mask id="mk_${id}" maskUnits="userSpaceOnUse" x="-40" y="-110" width="240" height="260"><rect x="-40" y="-110" width="240" height="260" fill="#fff"/><path class="ln_${id}" d="${LD}" pathLength="1" stroke-dasharray="0 2" stroke="#000" stroke-width="44" fill="none" clip-path="url(#tp_${id})"/></mask>
      <mask id="mw_${id}" maskUnits="userSpaceOnUse" x="-40" y="-110" width="240" height="260"><path class="ln_${id}" d="${LD}" pathLength="1" stroke-dasharray="0 2" stroke="#fff" stroke-width="44" fill="none" clip-path="url(#tp_${id})"/></mask>
      <clipPath id="tp_${id}"><path d="${TAPER}"/></clipPath><linearGradient id="df_${id}" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="71"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="dm_${id}" maskUnits="userSpaceOnUse" x="40" y="30" width="80" height="60"><rect x="40" y="30" width="80" height="60" fill="url(#df_${id})"/></mask><linearGradient id="sd_${id}" gradientUnits="userSpaceOnUse" x1="64" y1="0" x2="97" y2="0"><stop offset="0" stop-color="#5A3420" stop-opacity=".42"/><stop offset=".3" stop-color="#5A3420" stop-opacity="0"/><stop offset=".7" stop-color="#5A3420" stop-opacity="0"/><stop offset="1" stop-color="#5A3420" stop-opacity=".42"/></linearGradient><clipPath id="sk_${id}"><circle cx="80" cy="106" r="60"/></clipPath><clipPath id="fc_${id}"><circle cx="80" cy="106" r="61"/><rect x="0" y="40" width="160" height="42"/></clipPath><clipPath id="in_${id}"><rect class="inr_${id}" x="50" y="-60" width="70" height="120" rx="16"/></clipPath></defs>
      <g clip-path="url(#fc_${id})">${fadeS(id)}</g>
      <g class="inn_${id}" opacity="0" clip-path="url(#in_${id})"><g mask="url(#mw_${id})"><g clip-path="url(#hv_${id})"><rect x="50" y="-64" width="70" height="116" fill="#26150C"/><path d="M69 52 Q62 26 84 8 Q92 2 104 0 M70 24 Q76 6 104 -14 M82 52 Q80 34 102 20 M70 0 Q80 -14 104 -26" stroke="#4A2C1B" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/></g></g></g>
      <g mask="url(#mw_${id})"><g clip-path="url(#sk_${id})"><rect x="50" y="40" width="60" height="30" fill="${S.a}"/><rect x="50" y="40" width="60" height="50" fill="url(#sc_${id})"/><g mask="url(#dm_${id})"><rect x="50" y="40" width="60" height="40" fill="#8A6048" opacity=".2"/><rect x="60" y="40" width="42" height="34" fill="url(#sd_${id})"/><g fill="#3A2217" opacity=".5">${DOTS}</g></g></g></g>
      <g mask="url(#mk_${id})">${pompV(id)}<g clip-path="url(#hv_${id})"><path class="ln_${id}" d="${LD}" pathLength="1" stroke-dasharray="0 2" stroke="#1B0E07" stroke-opacity=".5" stroke-width="${SW + 9}" fill="none"/></g></g>`; };
  /* (c) the zero cut: the same skull, an even cap of very short stubble, a crisp hairline, a small fade at the temples */
  const CAP = `M17.4 107 A62.6 62.6 0 0 1 142.6 107 L133.5 109 Q134.5 92 129.4 82 L125.5 73.5 Q121.5 68.4 112 67.2 Q80 63 48 67.2 Q38.5 68.4 34.5 73.5 L30.6 82 Q25.5 92 26.5 109Z`;
  const SPECK = (() => { let o = ""; for (let r = 0; r < 9; r++) for (let q = 0; q < 24; q++) { const x = 20 + q * 5.2 + (r % 2) * 2.6 + ((q * 7 + r * 5) % 3 - 1) * 0.5, y = 45 + r * 5.6 + ((q * 5 + r * 3) % 3 - 1) * 0.7; o += `<rect x="${f1(x)}" y="${f1(y)}" width="1.5" height="2.7" rx=".7"/>`; } return o; })();
  P2.HAIR.dinoZ = (c, L) => { const id = L.hid; return `<defs><clipPath id="zc_${id}"><path d="${CAP}"/></clipPath><linearGradient id="zg_${id}" gradientUnits="userSpaceOnUse" x1="0" y1="66" x2="0" y2="107"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#fff" stop-opacity=".78"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="zm_${id}" maskUnits="userSpaceOnUse" x="0" y="20" width="160" height="100"><rect x="0" y="20" width="160" height="47" fill="#fff"/><rect x="0" y="66" width="160" height="54" fill="url(#zg_${id})"/></mask></defs>
      <g mask="url(#zm_${id})"><path d="${CAP}" fill="#664635"/><g clip-path="url(#zc_${id})"><g fill="#3A2217" opacity=".5">${SPECK}</g><path d="M110 44 Q142 66 143 108 L128 108 Q130 74 110 44Z" fill="#000" opacity=".12"/></g></g>`; };
  const circles = (a) => a.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
  const plain = (shape, extra) => (c) => `<g fill="${c}">${shape}</g>${extra}`;
  /* Tarik: a thick brown mop with loose locks on top */
  P2.HAIR.tarikF = plain(`<path d="M15 118 Q2 62 28 34 Q38 14 62 14 Q74 0 92 7 Q122 -3 137 18 Q157 34 153 66 Q156 92 147 118 L132 114 Q137 96 128 84 Q116 92 104 79 Q90 90 74 77 Q58 88 44 77 Q30 86 28 114Z"/>`, `<path d="M34 58 Q42 34 62 28 M70 22 Q84 14 98 20 M46 72 Q48 58 58 50 M78 70 Q82 56 92 48" stroke="rgba(255,255,255,.17)" stroke-width="5.5" fill="none" stroke-linecap="round"/>`);
  /* Edin: tall tight black curls */
  P2.HAIR.edinF = plain(circles([[36, 72, 24], [54, 48, 26], [82, 34, 29], [110, 44, 27], [128, 70, 21], [80, 56, 30], [24, 96, 15], [136, 98, 13], [100, 62, 24], [58, 66, 22], [34, 40, 14], [132, 38, 17], [66, 18, 15], [100, 14, 15], [122, 22, 15], [142, 60, 13]]), `<path d="M36 52 Q44 42 54 42 M68 30 Q78 22 90 26 M104 30 Q114 28 122 36 M34 74 Q40 66 48 66" stroke="rgba(255,255,255,.17)" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  /* Haris: copper hair in neat curtains, parted in the middle: nobody else has the colour or the cut (round 2: he read as Edin) */
  P2.HAIR.harisF = (c) => `<path d="M82 26 Q124 -4 147 42 Q160 80 146 122 L133 119 Q138 94 124 82 Q98 72 83 44 Q68 74 40 82 Q25 94 28 119 L14 122 Q0 80 14 42 Q38 -4 82 26Z" fill="${c}"/><path d="M82 27 Q84 36 83 46" stroke="rgba(90,35,5,.35)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M98 26 Q122 32 134 66 M94 40 Q108 60 126 70 M66 26 Q40 32 27 66 M70 40 Q58 60 38 70" stroke="rgba(255,255,255,.22)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const STUB = `<path d="M26 122 Q32 164 80 165 Q128 164 134 122 Q124 146 104 150 Q80 156 56 150 Q36 146 26 122Z" fill="#1b1512" opacity=".18"/>`;
  const FRECK = `<g fill="#B9774A" opacity=".7"><circle cx="40" cy="122" r="2.4"/><circle cx="48" cy="126" r="2.4"/><circle cx="120" cy="122" r="2.4"/><circle cx="112" cy="126" r="2.4"/></g>`;
  const LOOK = {
    kenan: { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" },
    tarik: { shirt: "#CF4A3C", top: "tee", acc2: "#A83529", pants: "#33405E", skin: S.a, hair: "tarikF", hairC: "#7A4A24", browC: "#5A3418", browW: 7, belt: false, faceAdd: FRECK },
    edin: { shirt: "#5E8C62", top: "hoodie", acc2: "#476E4B", pants: "#4A4238", skin: S.b, hair: "edinF", hairC: "#1E1613", browC: "#1E1613", browW: 7.5, belt: false, faceAdd: STUB },
    haris: { shirt: "#8DB6D9", top: "shirt", pants: "#2B2B33", skin: "#F8D8BE", hair: "harisF", hairC: "#DB6E2A", browC: "#A9531D", browW: 6.5, belt: false },
  };
  const DINO = { shirt: "#7566A6", top: "tee", acc2: "#574A85", pants: "#2E3A5C", skin: S.a, hairC: "#4A2C1B", browC: "#3B2214", browW: 7.5, belt: false };
  /* the same man at every paint depth (own mask ids): dino = in the shop, dinT = on the threshold, dinX = on the street; dinZ = after the cut */
  ["dino", "dinT", "dinX"].forEach((id) => { LOOK[id] = { ...DINO, hair: "dinoP", hid: id }; }); LOOK.dinZ = { ...DINO, hair: "dinoZ", hid: "dinZ" };
  const setA = (e, k, v) => { if (e.getAttribute(k) !== v) e.setAttribute(k, v); };
  const lane = (id, k) => { k = Math.max(0, Math.min(1, k)); const v = `${k.toFixed(4)} 2`; [...document.getElementsByClassName("ln_" + id)].forEach((e) => { setA(e, "stroke-dasharray", v); setA(e, "opacity", k > 0.004 ? "1" : "0"); });
    /* the hair further back sinks out of the notch while the blade goes through the last third */
    const q = Math.max(0, (k - 0.66) / 0.34), y = -60 + 122 * q * q, I = document.getElementsByClassName("inn_" + id)[0], R = document.getElementsByClassName("inr_" + id)[0]; if (I) { setA(I, "opacity", k > 0.004 && k < 0.999 ? "1" : "0"); setA(R, "y", y.toFixed(1)); } };
  /* the piece that comes off: the middle of the pompadour, in one lock */
  const LOCK = `<path d="M-17 52 Q-20 10 -13 -44 Q0 -56 15 -47 Q20 0 15 50 Q6 60 0 48 Q-6 62 -17 52Z" fill="${HC.m}"/><path d="M-9 46 Q-12 4 -5 -44 M1 44 Q2 0 4 -48 M9 48 Q13 4 11 -42" stroke="${HC.d}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".6"/><path d="M-13 34 Q-15 0 -9 -34 M5 30 Q7 0 7 -36" stroke="${HC.hi}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".55"/>`;
  window.CAST = { LOOK, lane, lanePt, STUB, LOCK, HC };
})();
