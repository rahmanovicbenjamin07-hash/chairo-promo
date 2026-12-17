/* the cast (people2d looks, 160 × 440 box, feet at 432). Kenan = vjeran-frizeru's Kenan, unchanged. Adnan + Amar are new: the look is what
   is UNDER the jacket; the jacket itself is an overlay (CAST.jacket) that slides off and on (st.jk 1 = on, 0 = off). */
(function () {
  const S = P2.SKIN;
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    adnan: { shirt: "#F2EFE6", top: "tee", acc2: "#D8D2C2", hair: "crop", hairC: "#8A5A30", skin: S.a, pants: "#3A3F4A", browC: "#6B4423", browW: 6, belt: false },
    amar: { shirt: "#4A4E57", top: "sweater", acc2: "#6A6F7A", hair: "curlTop", hairC: "#1B1512", skin: S.c, pants: "#2E3A5C", browC: "#1B1512", browW: 5, belt: false, glasses: "#141414" },
    c1: { shirt: "#2F8462", top: "tee", hair: "side", hairC: "#3A2716", skin: S.b, pants: "#3B4870", browC: "#2A1D15", belt: false },
    c2: { shirt: "#7C5EA6", top: "tee", hair: "buzz", hairC: "#1E1A17", skin: S.a, pants: "#2B2B33", browC: "#1E1A17", belt: false, beard: 1 },
    c3: { shirt: "#24324F", top: "hoodie", acc2: "#34466C", hair: "fade", hairC: "#4A2A18", skin: S.c, pants: "#2B2B33", browC: "#3A2012", belt: false },
  };
  const JK = { adnan: { c: "#A63D35", d: "#8A2F29", l: "#C9574C" }, amar: { c: "#6488B0", d: "#4D6E95", l: "#8FB0D2" } };
  /* an open jacket over the TORSO path: two front panels, collar, hem, pocket lines */
  const jacket = (k) => { const J = JK[k], side = (f) => `<g transform="${f ? "translate(160 0) scale(-1 1)" : ""}"><path d="M28 222 Q28 186 58 183 L66 186 Q60 214 64 250 L64 309 L30 309Z" fill="${J.c}"/><path d="M28 222 Q28 196 44 188 L46 309 L30 309Z" fill="${J.d}" opacity=".55"/><path d="M56 181 L70 188 Q66 206 60 222 L48 200Z" fill="${k === "amar" ? J.l : J.d}"/><path d="M30 296 H64 V310 H30Z" fill="${J.d}"/>${k === "amar" ? `<rect x="42" y="226" width="19" height="20" rx="3" fill="none" stroke="${J.l}" stroke-width="2.5" stroke-dasharray="4 3"/>` : `<path d="M44 262 L58 254" stroke="${J.l}" stroke-width="4" stroke-linecap="round"/>`}</g>`; return side(0) + side(1) + (k === "amar" ? `<g class="zp" opacity="0"><path d="M62 188 L98 188 L97 310 L63 310Z" fill="${J.c}"/><path d="M80 190 V309" stroke="${J.d}" stroke-width="5"/><path d="M80 190 V309" stroke="#C9CED3" stroke-width="2" stroke-dasharray="3 3"/></g>` : ""); };
  Object.assign(P2.MOOD, {
    scared: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], small: ["eyesO", "browS", "mF"], hopeful: ["eyesO", "browU", "mS"], cool: ["eyesO", "lidK", "browK", "mK"],
    weigh: ["eyesO", "browK", "mF"], dry: ["eyesO", "browN", "mF"], squint: ["eyesO", "lidK", "browF", "mF"], stunnedO: ["eyesO", "browU", "mT"], fed: ["eyesO", "browA", "mF"],
  });
  window.CAST = { LOOK, JK, jacket };
})();
