  /* ================= the people ================= */
  const DHAIR = "#1B1512", LEATHERJ = "#2A2A30", MUST = "#D99A2B", NAVY = "#2B3A55";
  const LOOK = {
    /* Dado: the seller. Before: an oily mop + a thin moustache + (a layer) the sunglasses and the chain. After: a side part; the moustache and the chain stay, so nobody loses him */
    dado: { shirt: LEATHERJ, top: "coat", acc2: "#8C2F39", hair: "long", hairC: DHAIR, stache: DHAIR, skin: S.b, pants: NAVY, browC: DHAIR, browW: 8, belt: false },
    dadoN: { shirt: LEATHERJ, top: "coat", acc2: "#FBF8F0", hair: "clean", hairC: DHAIR, stache: DHAIR, skin: S.b, pants: NAVY, browC: DHAIR, browW: 6, belt: false },
    /* Senad: the buyer, a mustard winter jacket (the one yellow thing in the film) */
    senad: { shirt: MUST, top: "puffer", hair: "short", hairC: "#6B4A2C", beard: true, beardC: "#6B4A2C", skin: S.a, pants: "#3C4A52", browC: "#5A3D24", browW: 6, belt: false },
    senadN: { shirt: MUST, top: "puffer", hair: "fade", hairC: "#6B4A2C", beard: true, beardC: "#6B4A2C", skin: S.a, pants: "#3C4A52", browC: "#5A3D24", browW: 6, belt: false },
    braco: { shirt: "#3D8C84", top: "tee", acc2: "#2E6E69", hair: "bald", hairC: "#3a2418", beard: true, beardC: "#3a2418", apronL: "#E9DFC8", skin: S.c, pants: "#2B2B33", browC: "#3a2418", browW: 7, belt: false },
    baka: { shirt: "#7A4A78", top: "coat", acc2: "#F6E3BE", hair: "bun", hairC: "#D8D3CA", glasses: 1, skin: S.a, pants: "#4A3A55", browC: "#B9B2A6", browW: 4, lipC: "#A8574F", scarf: "#C8443B", belt: false },
  };
  LOOK.kenan = LOOK.braco;   // (the shared portrait code asks for "kenan")
