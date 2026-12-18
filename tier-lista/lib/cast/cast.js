/* the cast (people2d looks, 160 × 440 box, feet at 432). Recurring looks copied unchanged: Kenan (dolazim-27 / anketa), Haris (platio-na-maturi),
   Tarik + Dino (vjeran-frizeru, same shop bench), Mirza (anketa). New in Tier lista: Faruk (a dad) + his son, Edin (long hair), Adnan. */
(function () {
  const S = P2.SKIN;
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false, apron: "#2B3036" },
    haris: { shirt: "#4C7FC9", top: "tee", acc2: "#3A68AA", hair: "curly", hairC: "#3A2212", skin: S.b, pants: "#2B2B33", browC: "#2E1A0E", belt: false },
    tarik: { shirt: "#3FA37A", top: "hoodie", acc2: "#2F8462", hair: "curly", hairC: "#3A2716", skin: S.c, pants: "#3B4870", browC: "#2A1D15", belt: false },
    dino: { shirt: "#E8742E", top: "sweater", acc2: "#F2D6A2", hair: "side", hairC: "#6A4424", skin: S.b, pants: "#2E3A5C", browC: "#4A2A18", belt: false },
    mirza: { shirt: "#3E7CC0", top: "puffer", hair: "side", hairC: "#6A4424", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", belt: false },
    faruk: { shirt: "#7A5C44", top: "coat", acc2: "#E9E4D8", hair: "clean", hairC: "#2A1D15", skin: S.a, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false, stache: "#3A2716" },
    sin: { shirt: "#E2493F", top: "puffer", hair: "bowl", hairC: "#5A3418", skin: S.a, pants: "#3B4870", browC: "#5A3418", browW: 5, belt: false },
    edin: { shirt: "#5B6B7E", top: "hoodie", acc2: "#4A5868", hair: "long", hairC: "#2A1D15", skin: S.a, pants: "#2B2B33", browC: "#2A1D15", belt: false },
    adnan: { shirt: "#B0485A", top: "hoodie", acc2: "#8E3646", hair: "fade", hairC: "#1E1A17", skin: S.c, pants: "#2E3A5C", browC: "#1E1A17", belt: false },
    noshow: { shirt: "#6B7A8F", top: "hoodie", acc2: "#56647A", hair: "short", hairC: "#3A2716", skin: S.a, pants: "#2B2B33", browC: "#2A1D15", belt: false },
    fadeRef: { shirt: "#2B2B33", top: "tee", acc2: "#1E1A17", hair: "skinfade", hairC: "#1E1A17", skin: S.a, pants: "#2B2B33", browC: "#1E1A17", belt: false },
  };
  Object.assign(P2.MOOD, {
    cool: ["eyesO", "lidK", "browK", "mK"], weigh: ["eyesO", "browK", "mF"], dry: ["eyesO", "browN", "mF"], dead: ["eyesO", "lidK", "browN", "mF"], blank: ["eyesO", "browU", "mF"], easy: ["eyesO", "browU", "mS"], proud: ["eyesO", "browK", "mS"], worry: ["eyesO", "browS", "mW"],
    nervous: ["eyesO", "browS", "mW"], small: ["eyesO", "browS", "mF"], hopeful: ["eyesO", "browU", "mS"], squint: ["eyesO", "lidK", "browF", "mF"], stunnedO: ["eyesO", "browU", "mT"], tired: ["eyesO", "lidK", "browS", "mT"],
  });
  window.CAST = { LOOK };
})();
