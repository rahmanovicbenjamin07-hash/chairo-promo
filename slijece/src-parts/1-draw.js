  /* ================= the people ================= */
  const CAMEL = "#C08A4A", SCARF = "#B5443A", DK = "#2A1D15", BR = "#5A3420", TAXB = "#4E6B8C", MINT = "#6FA58F";
  const HAR = { shirt: CAMEL, top: "coat", acc2: "#F2EFE6", scarf: SCARF, skin: S.b, pants: "#33415C", browC: BR, belt: false };
  const LOOK = {
    harW: Object.assign({}, HAR, { hair: "wild", hairC: BR, beard: "wild", beardC: BR, browW: 9 }),
    harC: Object.assign({}, HAR, { hair: "quiff", hairC: BR, beard: true, beardC: BR, browW: 7 }),
    taksi: { shirt: TAXB, top: "cardiganM", acc2: "#F4EEE2", hair: "bald", hairC: "#9C958A", stache: "#8E877C", glasses: 1, skin: S.a, pants: "#4A4038", browC: "#7E776C", browW: 8, belt: false },
    kemo: { shirt: "#B5563C", top: "tee", acc2: "#8F4029", hair: "fade", hairC: "#1B1512", beard: true, beardC: "#1B1512", apronL: "#E9DFC8", skin: S.d, pants: "#2B2B33", browC: "#1B1512", browW: 8, belt: false },
    minaH: { shirt: MINT, top: "puffer", hair: "shoulder", hairC: "#8A4A2A", beanie: "#E2A93B", scarf: "#F2EFE6", lashes: 1, skin: S.a, pants: "#33415C", browC: "#6B3A20", browW: 5, lipC: "#A8574F", belt: false },
    minaB: { shirt: MINT, top: "puffer", hair: "bangs", hairC: "#8A4A2A", scarf: "#F2EFE6", lashes: 1, skin: S.a, pants: "#33415C", browC: "#6B3A20", browW: 5, lipC: "#A8574F", belt: false },
    ded: { shirt: "#7A6A8E", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#C9C3B8", lashes: 1, skin: S.b, pants: "#4A4038", browC: "#8E877C", browW: 7, belt: false },
  };
  LOOK.kenan = LOOK.kemo;   // (the shared portrait code asks for "kenan")
