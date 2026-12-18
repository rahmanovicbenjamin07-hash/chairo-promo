/* the cast of "Ubaci malog" (people2d looks, 160 × 440 box, feet at 432). Punac and otac: older, drawn modern and dry (no boomer props). */
(function () {
  const S = P2.SKIN;
  const LOOK = {
    mirza: { shirt: "#F2EFE6", top: "tee", acc2: "#D8D2C2", hair: "fade", hairC: "#1E1A17", skin: S.b, pants: "#2B2B33", browC: "#1E1A17", browW: 6, belt: false, beard: 1, apron: "#2B3036" },
    lik: { shirt: "#E8742E", top: "hoodie", acc2: "#C65F22", hair: "short", hairC: "#2A1D15", skin: S.a, pants: "#2E3A5C", browC: "#2A1D15", belt: false, beard: 1, cap: "#2E6F8E", capB: "#1E3F52" },
    ajdin: { shirt: "#3FA37A", top: "tee", acc2: "#2F8462", hair: "short", hairC: "#3A2716", skin: S.a, pants: "#3B4870", browC: "#3A2716", belt: false },
    punac: { shirt: "#3A4152", top: "tee", acc2: "#2B3040", hair: "buzz", hairC: "#9A9590", skin: S.a, pants: "#2B2B33", browC: "#7A746E", belt: false, beard: 1, glasses: 1 },
    otac: { shirt: "#4A5A3C", top: "sweater", acc2: "#38452D", hair: "clean", hairC: "#B5AFA6", skin: S.b, pants: "#2B2B33", browC: "#8A847C", belt: false },
    zena: { shirt: "#7C5EA6", top: "sweater", acc2: "#D9C8F0", hair: "lana", hairC: "#4A2A18", skin: S.a, pants: "#2B2B33", browC: "#3A2012", browW: 5, lashes: 1, lipC: "#A8323A", earrings: "#E7C266", belt: false },
  };
  Object.assign(P2.MOOD, {
    cool: ["eyesO", "lidK", "browK", "mK"], weigh: ["eyesO", "browK", "mF"], dry: ["eyesO", "browN", "mF"], dead: ["eyesO", "lidK", "browN", "mF"], blank: ["eyesO", "browU", "mF"],
    easy: ["eyesO", "browU", "mS"], crash: ["eyesO", "browF", "mD"],   /* round 1: Mirza crashing out on line 4 (furious brows, the mouth pulled down; no smirk) */ icy: ["eyesO", "lidK", "browA", "mF"], sus: ["eyesO", "lidK", "browK", "mF"],   /* round 2: "Pa kako da ga ubacim?": narrowed lids, one brow up, mouth flat (all head parts) */ shut: ["eyesC", "browN", "mF"], stun: ["eyesO", "browU", "mF"],
  });
  window.CAST = { LOOK };
})();
