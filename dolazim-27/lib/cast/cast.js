/* lib/cast/cast.js: the "Dolazim 27." cast (people2d looks, 160 × 440 box, feet at 432). Kenan = jesi-budan / jaran-bez-reda's
   2D Kenan, unchanged (yellow tee, the quiff; the dark apron in the shop). Faruk + the seven other guys from abroad: winter jackets,
   each his own colour + hair so the crowd reads as eight people. pillow = the neck pillow (lib/people2d.js, dolazim-27). */
(function () {
  const S = P2.SKIN;
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    /* Faruk (Minhen): side part, short beard, a blue sweater at home, a navy puffer + the grey neck pillow on the trip */
    faruk: { shirt: "#3E7CC0", top: "sweater", acc2: "#2F64A0", hair: "side", hairC: "#3A2716", skin: S.a, pants: "#2E3A5C", browC: "#2A1D15", browW: 6, beard: 1, beardC: "#3A2716", belt: false },
    /* the other seven (Haris, Emir, Dino, Adnan, Tarik, Senad, Edin) */
    g2: { shirt: "#C8343B", top: "puffer", hair: "fade", hairC: "#1E1A17", skin: S.b, pants: "#2B2B33", browC: "#1E1A17", belt: false },
    g3: { shirt: "#3FA37A", top: "coat", hair: "curly", hairC: "#3A2716", skin: S.c, pants: "#2B2B33", browC: "#2A1D15", belt: false, scarf: "#E7C266" },
    g4: { shirt: "#E8742E", top: "puffer", hair: "buzz", hairC: "#2A1D15", skin: S.a, pants: "#3B4870", browC: "#2A1D15", belt: false, pillow: "#8E979D" },
    g5: { shirt: "#7C5EA6", top: "puffer", hair: "short", hairC: "#5A3418", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", belt: false, beanie: "#2E5E7E" },
    g6: { shirt: "#5B6770", top: "coat", hair: "quiff", hairC: "#151210", skin: S.c, pants: "#2B2B33", browC: "#151210", belt: false, beard: 1 },
    g7: { shirt: "#F2C230", top: "puffer", hair: "side", hairC: "#6A4424", skin: S.b, pants: "#2E3A5C", browC: "#4A2A18", belt: false },
    g8: { shirt: "#2E6F8E", top: "puffer", hair: "shag", hairC: "#4A2A18", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", belt: false, cap: "#141414" },
  };
  LOOK.kenanA = Object.assign({}, LOOK.kenan, { apron: "#2B3036" });
  LOOK.farukT = Object.assign({}, LOOK.faruk, { shirt: "#24324F", top: "puffer", acc2: "#1A253C", pillow: "#9AA3AA" });   // on the trip
  /* the moods (vrati-reket cast, owner: "smirk ONLY when things go his way or he is being cool") */
  Object.assign(P2.MOOD, {
    terrified: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], disappointed: ["eyesO", "lidK", "browS", "mD"],
    hopeful: ["eyesO", "browU", "mS"], cool: ["eyesO", "lidK", "browK", "mK"], angry: ["eyesO", "browF", "mD"],
  });
  window.CAST = { LOOK };
})();
