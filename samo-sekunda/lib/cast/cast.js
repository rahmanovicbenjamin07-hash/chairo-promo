/* lib/cast/cast.js: the cast of "Samo sekunda" (people2d looks, 160 × 440 box, feet at 432).
   Kenan = the established Kenan, unchanged (platio-na-maturi / kao-prosli-put / dobro-je): yellow tee, dark quiff, skin b.
   Tarik = one figure for the whole film: hair "halfcut" = both sides finished, the overgrown half still on top of it on the viewer-right (Kenan's) side;
   st.trim 0 → 1 takes it off along the clipper's path (0 = half a haircut, 1 = finished).
   Dino: the beard is two parts: the part on the face (inside the head) + beardLap(id), drawn over the cape by the episode. */
(function () {
  const S = P2.SKIN;
  Object.assign(P2.MOOD, {
    cool: ["eyesO", "lidK", "browK", "mK"], dry: ["eyesO", "browN", "mF"], dead: ["eyesO", "lidK", "browN", "mF"], blank: ["eyesO", "browU", "mF"], easy: ["eyesO", "browN", "mS"],
    panic: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], cross: ["eyesO", "browF", "mD"], puzzled: ["eyesO", "browK", "mF"], chat: ["eyesO", "browU", "mS"], sorry: ["eyesO", "browS", "mS"],
  });
  const GINGER = "#B4582A", GDK = "#97451E";
  /* Dino's face beard: cheeks → chin, a moustache, the mouth stays free */
  const dinoBeard = `<path d="M20 100 Q14 150 34 178 Q56 200 80 200 Q104 200 126 178 Q146 150 140 100 Q134 122 116 126 Q98 122 80 124 Q62 122 44 126 Q26 122 20 100Z" fill="${GINGER}"/><path d="M62 138 Q80 131 98 138 Q100 156 80 157 Q60 156 62 138Z" fill="${S.a}"/>`;
  /* plaster dust: crumbs and thin patches lying on the hair (the cut stays readable), a smudge on the cheek and the nose */
  const plaster = (id) => `<g id="${id}" opacity="0"><g fill="#F7F4EC"><path d="M44 50 l9 -8 12 2 3 8 -10 5 -11 0Z"/><path d="M88 38 l12 -3 9 7 -5 8 -13 -1Z"/><path d="M116 58 l8 -2 5 9 -7 5 -7 -5Z"/><path d="M30 78 l6 -5 7 4 -3 7 -8 1Z"/><path d="M68 34 l8 -4 6 5 -5 5 -8 -1Z"/>${[[38, 62, 3], [60, 60, 2.6], [76, 50, 3], [84, 58, 2.4], [104, 60, 3], [112, 48, 2.6], [54, 38, 2.4], [126, 78, 2.6], [96, 28, 2.6], [28, 92, 2.4], [70, 24, 2], [132, 92, 2.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g><g stroke="#F7F4EC" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M38 136 l10 -4 M42 143 l7 -2 M112 140 l9 3 M78 116 l4 1"/></g></g>`;
  const LOOK = {
    kenan: { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" },
    tarik: { shirt: "#E9E4D8", top: "tee", acc2: "#CFC8B8", hair: "halfcut", hairC: "#6A4022", skin: S.a, pants: "#3B4870", browC: "#4E2E17", browW: 6, belt: false, headTop: plaster("tarDust") },
    haris: { shirt: "#3F8F63", top: "hoodie", acc2: "#33774F", hair: "curly", hairC: "#3A2212", skin: S.b, pants: "#4A4F5C", browC: "#2E1A0E", belt: false },
    adnan: { shirt: "#5A6472", top: "tee", acc2: "#46505c", hair: "long", hairC: "#17120F", skin: S.c, pants: "#2B2B33", browC: "#17120F", browW: 7, belt: false, glasses: 1, stache: "#17120F" },
    dino: { shirt: "#5A6472", top: "tee", acc2: "#46505c", hair: "short", hairC: GINGER, skin: S.a, pants: "#33405E", browC: GDK, browW: 7, belt: false, faceAdd: "" },
    sara: { shirt: "#A8324A", top: "coat", acc2: "#FBF1E4", hair: "lana", hairC: "#7A3B22", skin: S.a, pants: "#2B2B33", browC: "#5E2C18", browW: 5, lashes: 1, lipC: "#B8323F", earrings: "#E7C266", belt: false },
  };
  /* two more clients in the distance (no lines) */
  LOOK.x1 = { shirt: "#5A6472", top: "tee", hair: "side", hairC: "#C79A52", browC: "#A87C3A", skin: S.a, pants: "#2B2B33", belt: false, beard: 1, beardC: "#C79A52" };
  LOOK.x2 = { shirt: "#5A6472", top: "tee", hair: "shag", hairC: "#4A2A18", browC: "#3A2012", skin: S.b, pants: "#33405E", belt: false };
  LOOK.tarikDone = { ...LOOK.tarik, headTop: "" };
  /* the beard goes under the face parts: hair is the last thing drawn before them */
  P2.HAIR.dinoH = (c) => P2.HAIR.short(c) + dinoBeard; LOOK.dino.hair = "dinoH";
  /* the lap beard in Dino's own box coordinates (y 150 = the chin … 372 = the lap), for a <g> placed at his box */
  const beardLap = () => `<g transform="translate(0 154) scale(1 .8) translate(0 -154)"><path d="M30 154 Q26 214 38 262 Q46 312 62 340 Q72 366 84 372 Q90 350 100 336 Q116 300 122 258 Q134 210 130 154 Q108 180 80 180 Q52 180 30 154Z" fill="${GINGER}"/><path d="M56 204 Q54 262 70 318 M80 208 Q78 280 84 338 M104 204 Q106 258 96 304" stroke="${GDK}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  window.CAST = { LOOK, beardLap };
})();
