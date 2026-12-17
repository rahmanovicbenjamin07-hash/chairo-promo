/* lib/cast/cast.js: the cast of "Platio je na maturi".
   Kenan = the established Kenan (evo-me-za-pet): yellow tee, quiff, skin b. At 16: same face + brows + hair colour, a flat home-cut fringe, two spots, an apron.
   Mirza = skin a, brown hair, freckles + thick straight brows at every age. At 18: a thick mop (the stripe needs hair), then a buzz, 23 = side, 28 = fade + stubble.
   THE STRIPE: a mask cuts a clipper-wide channel out of the mop, so the head's own scalp shows and the silhouette gets a real notch at the crown
   (never more scalp than there was hair). CAST.stripe(id, 0…1): it grows from the brow back over the crown. CAST.cap(id, 0…1): 1 = cap lifted off. */
(function () {
  const S = P2.SKIN, f1 = (v) => Math.round(v * 10) / 10;
  Object.assign(P2.MOOD, {
    terrified: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], disappointed: ["eyesO", "lidK", "browS", "mD"], hopeful: ["eyesO", "browU", "mS"],
    cool: ["eyesO", "lidK", "browK", "mK"], angry: ["eyesO", "browF", "mD"], laugh: ["eyesH", "browU", "mG"], joy: ["eyesO", "browU", "mG"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"],
  });
  const MOP = "M17 116 Q6 58 32 34 Q52 10 84 12 Q120 10 136 38 Q154 60 143 116 L132 112 Q136 86 124 72 Q112 84 98 73 Q84 85 69 74 Q54 85 40 76 Q27 86 28 112Z";
  P2.HAIR.kid = (c) => `<path d="M20 110 Q14 46 78 38 Q142 38 140 108 L130 106 Q132 86 124 74 L108 80 L100 72 L86 81 L74 72 L60 81 L48 73 L36 82 Q29 92 30 108Z" fill="${c}"/><path d="M66 42 Q62 24 78 20 Q76 32 90 40Z" fill="${c}"/><path d="M44 60 Q60 48 84 48" stroke="rgba(255,255,255,.14)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const mop = (id, stripe) => { P2.HAIR[`mop_${id}`] = (c) => (stripe ? `<defs><mask id="mk_${id}" maskUnits="userSpaceOnUse" x="-40" y="-40" width="240" height="260"><rect x="-40" y="-40" width="240" height="260" fill="#fff"/><rect id="st_${id}" x="64" y="110" width="32" height="0" fill="#000"/></mask><clipPath id="ck_${id}"><circle cx="80" cy="106" r="60"/></clipPath></defs>
      <g id="sc_${id}" opacity="0" clip-path="url(#ck_${id})"><rect x="60" y="40" width="40" height="44" fill="#F8DAC0"/><path d="M69 52 v3 M78 50 v3 M88 53 v3 M73 61 v3 M83 62 v3 M91 64 v3 M69 70 v3 M79 71 v3 M88 73 v3" stroke="${c}" stroke-width="2" opacity=".45"/></g>` : "")
      + `<g ${stripe ? `mask="url(#mk_${id})"` : ""}><path d="${MOP}" fill="${c}"/><path d="M36 58 Q44 34 62 26 M112 26 Q128 34 134 58" stroke="rgba(255,255,255,.2)" stroke-width="6" fill="none" stroke-linecap="round"/><path id="ln_${id}" d="M0 0" stroke="rgba(0,0,0,.28)" stroke-width="5"/></g>`; return `mop_${id}`; };
  const capG = (id) => `<g id="cap_${id}"><path d="M14 84 Q10 14 80 8 Q150 14 146 84Z" fill="#C8343B"/><path d="M80 10 V70 M48 18 Q38 44 40 72 M112 18 Q122 44 120 72" stroke="rgba(0,0,0,.16)" stroke-width="4" fill="none"/><circle cx="80" cy="9" r="6" fill="#A82A31"/><path d="M8 84 Q80 58 152 84 Q156 98 146 98 Q80 78 14 98 Q4 98 8 84Z" fill="#A82A31"/></g>`;
  const FRECK = `<g fill="#B9774A" opacity=".75"><circle cx="40" cy="122" r="2.4"/><circle cx="48" cy="126" r="2.4"/><circle cx="42" cy="131" r="2.2"/><circle cx="120" cy="122" r="2.4"/><circle cx="112" cy="126" r="2.4"/><circle cx="118" cy="131" r="2.2"/></g>`;
  const STUB = `<path d="M26 122 Q32 164 80 165 Q128 164 134 122 Q124 146 104 150 Q80 156 56 150 Q36 146 26 122Z" fill="#6B4020" opacity=".2"/>`;
  const SPOTS = `<g fill="#D8705E" opacity=".7"><circle cx="112" cy="140" r="3"/><circle cx="44" cy="138" r="2.6"/></g>`;
  const M = { hairC: "#7A4A24", skin: S.a, browC: "#5A3418", browW: 7.5, belt: false };
  const K = { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false };
  const LOOK = {
    kenan: { ...K, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" },
    kenan21: { ...K, shirt: "#4E7F78", top: "hoodie", acc2: "#3C655F", hair: "short", pants: "#2E3A5C" },
    kenan16: { ...K, shirt: "#8FB8D8", top: "tee", acc2: "#6E9CC0", hair: "kid", pants: "#3B4870", faceAdd: SPOTS, apronL: "#54606E" },
    haris: { shirt: "#4C7FC9", top: "tee", acc2: "#3A68AA", hair: "curly", hairC: "#3A2212", skin: S.b, pants: "#2B2B33", browC: "#2E1A0E", belt: false },
    novi: { shirt: "#6B4FA0", top: "hoodie", acc2: "#553D84", hair: "short", hairC: "#C79A52", browC: "#A87C3A", browW: 6, skin: S.a, pants: "#33405E", belt: false },
    m18: (id, o = {}) => ({ ...M, shirt: o.suit ? "#2E3B5E" : "#E9E4D8", top: o.suit ? "coat" : "tee", acc2: o.suit ? "#FBF8F0" : "#CFC8B8", tie: o.suit ? "#C8343B" : null, hair: mop(id, true), pants: o.suit ? "#2E3B5E" : "#4A5570", faceAdd: FRECK, headTop: o.cap ? capG(id) : "" }),
    m18b: { ...M, shirt: "#E9E4D8", top: "tee", acc2: "#CFC8B8", hair: "buzz", pants: "#4A5570", faceAdd: FRECK },
    m23: { ...M, shirt: "#B8543E", top: "hoodie", acc2: "#96422F", hair: "side", pants: "#2E3A5C", faceAdd: FRECK },
    m28: { ...M, shirt: "#6E8B5B", top: "cardiganM", acc2: "#F4EEE2", hair: "clean", pants: "#33405E", faceAdd: FRECK + STUB },
  };
  /* the class: 11 classmates, all different, formal clothes */
  const suit = (c, tie, o) => ({ shirt: c, top: "coat", acc2: "#FBF8F0", tie, pants: c, belt: false, ...o }), girl = (c, o) => ({ shirt: c, top: "tee", acc2: "#E7C266", pants: c, lashes: 1, lipC: "#B8434F", browW: 4.5, belt: false, ...o });
  LOOK.klas = [
    suit("#2B2C33", "#3E7CC0", { hair: "curly", hairC: "#2A1D15", browC: "#2A1D15", skin: S.b }),
    girl("#B8395A", { hair: "lady", hairC: "#3A2216", browC: "#3A2216", skin: S.a }),
    suit("#5A6472", "#2B2C33", { hair: "short", hairC: "#C79A52", browC: "#A87C3A", skin: S.a, glasses: 1 }),
    girl("#2E7A78", { hair: "shoulder", hairC: "#8A4A22", browC: "#6B3818", skin: S.a, earrings: "#E7C266" }),
    suit("#6E4B3A", "#E7C266", { hair: "fade", hairC: "#14100e", browC: "#14100e", skin: S.c }),
    girl("#E0A93A", { hair: "bun", hairC: "#1b1512", browC: "#1b1512", skin: S.b, earrings: "#FBF8F0" }),
    suit("#27424F", "#B8543E", { hair: "side", hairC: "#1b1512", browC: "#1b1512", skin: S.b }),
    girl("#6B4FA0", { hair: "lady", hairC: "#D2A65C", browC: "#A87C3A", skin: S.a }),
    suit("#3F3F46", "#6B4FA0", { hair: "buzz", hairC: "#3A2716", browC: "#3A2716", skin: S.a, stache: "#5A3A22" }),
    girl("#3F6FB0", { hair: "lana", hairC: "#1b1512", browC: "#1b1512", skin: S.c }),
    suit("#7A2F3A", "#FBF8F0", { hair: "long", hairC: "#4A2A18", browC: "#4A2A18", skin: S.b }),
  ];
  const at = (id, k, v) => { const e = document.getElementById(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const stripe = (id, k) => { const y = 110 - 122 * k; at(`st_${id}`, "y", f1(y)); at(`st_${id}`, "height", f1(Math.max(0, 110 - y))); at(`sc_${id}`, "opacity", k > 0.02 ? 1 : 0); const ly = Math.max(18, y); at(`ln_${id}`, "d", k > 0.02 && ly < 80 ? `M62 ${f1(ly)} V82 M98 ${f1(ly)} V82` : "M0 0"); };
  const cap = (id, k, dx = 60) => { at(`cap_${id}`, "transform", `translate(${f1(dx * k)} ${f1(-150 * k)}) rotate(${f1(24 * k)} 80 60)`); at(`cap_${id}`, "opacity", k >= 1 ? 0 : 1); };
  window.CAST = { LOOK, stripe, cap };
})();
