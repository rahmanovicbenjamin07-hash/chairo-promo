  /* ================= the people ================= */
  const BR = "#5A3420", BLUE = "#3F6C93", GREEN = "#5C9A63", GREEND = "#33674F", SK = S.a, MS = S.b;
  const MEHO = { shirt: BLUE, top: "tee", acc2: "#2E5271", skin: MS, pants: "#33363F", noseC: "#D99C72", browW: 10, belt: false };
  const LOOK = {
    /* the boy, the teenager, the barber: always in green, always the same brown hair */
    kid0: { shirt: GREEN, top: "sweater", acc2: "#CFE4C4", hair: "long", hairC: BR, skin: SK, pants: "#4B6A9B", browC: "#4A2A18", browW: 6, belt: false },
    kid1: { shirt: GREEN, top: "sweater", acc2: "#CFE4C4", hair: "clean", hairC: BR, skin: SK, pants: "#4B6A9B", browC: "#4A2A18", browW: 6, belt: false },
    teenL: { shirt: GREEN, top: "hoodie", acc2: "#3E7046", hair: "wild", hairC: BR, skin: SK, pants: "#3A4254", browC: "#4A2A18", browW: 7, belt: false },
    teenC: { shirt: GREEN, top: "hoodie", acc2: "#3E7046", hair: "quiff", hairC: BR, skin: SK, pants: "#3A4254", browC: "#4A2A18", browW: 7, belt: false },
    tarik: { shirt: GREEND, top: "tee", acc2: "#24493A", hair: "quiff", hairC: BR, beard: true, beardC: BR, apronL: "#2B3036", skin: SK, pants: "#2B2B33", browC: "#4A2A18", browW: 8, belt: false },
    /* Meho: always in blue, always the big moustache */
    meho0: Object.assign({}, MEHO, { hair: "side", hairC: "#2A1D15", walrus: "#2A1D15", browC: "#2A1D15", apronL: "#E9DFC8" }),
    meho1: Object.assign({}, MEHO, { hair: "side", hairC: "#7B756D", walrus: "#6E675F", browC: "#5F5952", apronL: "#E9DFC8" }),
    mehoX: Object.assign({}, MEHO, { hair: "hack", hairC: "#7B756D", walrus: "#6E675F", browC: "#5F5952" }),
    old: Object.assign({}, MEHO, { top: "cardiganM", acc2: "#F4EEE2", hair: "dome", hairC: "#D6D2CA", walrus: "#D6D2CA", browC: "#B5B0A6", glasses: 1, pants: "#5A5046" }),
    cust: { shirt: "#B5743C", top: "shirt", hair: "curly", hairC: "#1B1512", skin: S.c, pants: "#3C4A52", browC: "#1B1512", browW: 7, belt: false },
    cust2: { shirt: "#B5743C", top: "shirt", hair: "curly", hairC: "#1B1512", beard: true, beardC: "#1B1512", skin: S.c, pants: "#3C4A52", browC: "#1B1512", browW: 7, belt: false },
    kid2: { shirt: "#D9A441", top: "sweater", acc2: "#F7E7BE", hair: "long", hairC: "#B5622D", skin: SK, pants: "#4B6A9B", browC: "#8E4A20", browW: 6, belt: false },
  };
  LOOK.teenA = Object.assign({}, LOOK.teenC, { apronL: "#E9DFC8" });
  LOOK.kenan = LOOK.tarik;   // (the shared portrait code asks for "kenan")
