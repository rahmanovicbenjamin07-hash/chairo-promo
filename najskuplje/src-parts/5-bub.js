
  /* ================= the SPEECH BUBBLES (only the two men speak in them; the narrator has none) ================= */
  const HEAD = {
    kenan: () => ({ Zl: 1000, x: 62, y: 8 }), mirza: () => ({ Zl: 1000, x: 0, y: 226 }), run: () => ({ Zl: 985, x: -262, y: 14 }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "kenan", a: LS("k1") - 0.05, b: c.home, lines: ["Mirza, gdje si?"], at: LS("k1") + 0.4 },
    { who: "mirza", a: LS("m1") - 0.03, b: wT("m1", "Zaboravio") - 0.03, lines: ["Joj!"], at: c.joj + 0.3 },
    { who: "mirza", a: wT("m1", "Zaboravio") - 0.03, b: c.back, lines: ["Zaboravio!"], at: c.joj + 0.6 },
    { who: "run", a: LS("m2") - 0.03, b: c.cut, lines: ["Stigao sam!"], at: c.inn + 0.4 },
  ];
