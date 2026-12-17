/* the cast (people2d looks, 160 × 440 box, feet at 432). Kenan = dolazim-27's Kenan, unchanged. */
(function () {
  const S = P2.SKIN;
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    emir: { shirt: "#F2EFE6", top: "tee", acc2: "#D8D2C2", hair: "half", hairC: "#3A2716", skin: S.a, pants: "#2E3A5C", browC: "#2A1D15", browW: 6, belt: false },
    ona: { shirt: "#C8343B", top: "coat", acc2: "#F2EFE6", hair: "lana", hairC: "#4A2A18", skin: S.a, pants: "#2B2B33", boot: "#141414", browC: "#3A2012", browW: 5, lashes: 1, lipC: "#A8323A", earrings: "#E7C266", belt: false },
    tarik: { shirt: "#3FA37A", top: "hoodie", acc2: "#2F8462", hair: "curly", hairC: "#3A2716", skin: S.c, pants: "#3B4870", browC: "#2A1D15", belt: false },
    dino: { shirt: "#E8742E", top: "sweater", acc2: "#F2D6A2", hair: "side", hairC: "#6A4424", skin: S.b, pants: "#2E3A5C", browC: "#4A2A18", belt: false },
    edin: { shirt: "#24324F", top: "puffer", hair: "buzz", hairC: "#1E1A17", skin: S.a, pants: "#2B2B33", browC: "#1E1A17", belt: false, beard: 1 },
  };
  LOOK.kenanA = Object.assign({}, LOOK.kenan, { apron: "#2B3036" });
  Object.assign(P2.MOOD, {
    scared: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], small: ["eyesO", "browS", "mF"], hopeful: ["eyesO", "browU", "mS"], cool: ["eyesO", "lidK", "browK", "mK"],
    furious: ["eyesO", "browF", "mD"], icy: ["eyesO", "lidK", "browA", "mF"], squint: ["eyesO", "lidK", "browF", "mF"], weigh: ["eyesO", "browK", "mF"], scheme: ["eyesO", "browK", "mK"], dry: ["eyesO", "browN", "mF"], stunnedO: ["eyesO", "browU", "mT"],
  });
  window.CAST = { LOOK };
})();
