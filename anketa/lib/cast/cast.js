/* the cast (people2d looks, 160 × 440 box, feet at 432). Kenan = dolazim-27's Kenan, unchanged. */
(function () {
  const S = P2.SKIN;
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false, apron: "#2B3036" },
    faruk: { shirt: "#F2EFE6", top: "tee", acc2: "#D8D2C2", hair: "halfcut", hairC: "#3A2716", skin: S.a, pants: "#2E3A5C", browC: "#2A1D15", browW: 6, belt: false },
    mirza: { shirt: "#3E7CC0", top: "puffer", hair: "side", hairC: "#6A4424", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", belt: false },
    dino: { shirt: "#E8742E", top: "sweater", acc2: "#F2D6A2", hair: "shag", hairC: "#1E1A17", skin: S.b, pants: "#2E3A5C", browC: "#1E1A17", belt: false },
    tarik: { shirt: "#3FA37A", top: "hoodie", acc2: "#2F8462", hair: "curly", hairC: "#3A2716", skin: S.c, pants: "#3B4870", browC: "#2A1D15", belt: false },
    edin: { shirt: "#3A4152", top: "coat", acc2: "#F2EFE6", hair: "buzz", hairC: "#1E1A17", skin: S.a, pants: "#23262F", browC: "#1E1A17", belt: false, beard: 1 },
    b1: { shirt: "#7C5EA6", top: "sweater", acc2: "#D9C8F0", hair: "clean", hairC: "#4A2A18", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", belt: false },
    b2: { shirt: "#4A5A3C", top: "hoodie", acc2: "#38452D", hair: "bald", hairC: "#1E1A17", skin: S.c, pants: "#3B4870", browC: "#1E1A17", belt: false, beard: 1 },
    b3: { shirt: "#F2C14E", top: "puffer", hair: "long", hairC: "#2A1D15", skin: S.b, pants: "#2E3A5C", browC: "#2A1D15", belt: false },
    b4: { shirt: "#B0485A", top: "hoodie", acc2: "#8E3646", hair: "fade", hairC: "#1E1A17", skin: S.b, pants: "#2B2B33", browC: "#1E1A17", belt: false, glasses: 1 },
    b5: { shirt: "#2E8C96", top: "sweater", acc2: "#BDE0E2", hair: "quiff", hairC: "#8A5A2E", skin: S.a, pants: "#3A3F4A", browC: "#6A4424", belt: false },
  };
  Object.assign(P2.MOOD, {
    cool: ["eyesO", "lidK", "browK", "mK"], weigh: ["eyesO", "browK", "mF"], dry: ["eyesO", "browN", "mF"], dead: ["eyesO", "lidK", "browN", "mF"], blank: ["eyesO", "browU", "mF"], easy: ["eyesO", "browU", "mS"], proud: ["eyesO", "browK", "mS"], worry: ["eyesO", "browS", "mW"],
  });
  window.CAST = { LOOK };
})();
