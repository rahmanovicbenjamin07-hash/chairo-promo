  /* ================= the people ================= */
  const BLUE = "#3F6C93", ADIH = "#3A2417", LEJH = "#7A3B22";
  const LEJ = { hair: "shoulder", hairC: LEJH, skin: S.a, browC: "#5E2C18", browW: 4.5, lashes: 1, lipC: "#B5483F", earrings: GOLD, pants: "#33363F", belt: false };
  const ADI = { hair: "quiff", hairC: ADIH, beard: true, beardC: ADIH, skin: S.a, browC: "#2E1B10", browW: 8, pants: "#33363F", belt: false };
  const WAI = { shirt: "#F2EFE6", top: "waiter", skin: S.b, browC: "#5E3A1C", browW: 7, pants: "#24282C", belt: false };
  /* the waiter: a black waistcoat over a white shirt, a bow tie */
  P2.TOP.waiter = () => `<path d="M30 218 Q30 188 60 186 L80 246 L100 186 Q130 188 130 218 L128 306 L32 306Z" fill="#2B2F36"/><path d="M60 186 L80 246 L100 186" fill="#F2EFE6"/><path d="M62 186 L80 195 L62 206Z M98 186 L80 195 L98 206Z" fill="#B23A33"/><circle cx="80" cy="196" r="5" fill="#8E2B26"/><circle cx="80" cy="262" r="4" fill="#C9CED3"/><circle cx="80" cy="284" r="4" fill="#C9CED3"/>`;
  const LOOK = {
    lej1: Object.assign({}, LEJ, { shirt: "#E2A63B", top: "sweater", acc2: "#F7E3B4" }),
    lej2: Object.assign({}, LEJ, { shirt: "#D8718A", top: "shirt" }),
    adi1: Object.assign({}, ADI, { shirt: BLUE, top: "shirt" }),
    adi2: Object.assign({}, ADI, { shirt: "#C9733F", top: "shirt" }),
    adiB: Object.assign({}, ADI, { shirt: "#8FA9C4", top: "shirt" }),
    wai1: Object.assign({}, WAI, { hair: "wild", hairC: "#7A4A22" }),
    wai2: Object.assign({}, WAI, { hair: "clean", hairC: "#7A4A22" }),
    vanja: { shirt: "#D9C9A8", top: "tee", acc2: "#B8A67E", apronL: "#3F6C93", hair: "wild", hairC: "#231812", beard: true, beardC: "#231812", skin: S.b, browC: "#231812", browW: 9, pants: "#3F6C93", belt: false },
    sasa: { shirt: "#D9822B", top: "puffer", hair: "long", hairC: "#A4552A", beard: true, beardC: "#A4552A", walrus: "#8E4520", skin: S.a, browC: "#7E3F1D", browW: 9, pants: "#4B5A6B", belt: false },
  };
  LOOK.kenan = LOOK.adi1;   // (the shared portrait code asks for "kenan")
