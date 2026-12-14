  /* ================= the people ================= */
  const DK = "#33241C", TN = "#9A6534";
  const LOOK = {
    sam: { shirt: "#D8453C", top: "puffer", hair: "shagB", hairC: DK, skin: S.a, pants: "#2B3A55", browC: "#241812", browW: 7, belt: false },
    samC: { shirt: "#D8453C", top: "puffer", hair: "clean", hairC: DK, skin: S.a, pants: "#2B3A55", browC: "#241812", browW: 7, belt: false },
    tar: { shirt: "#6FA3CF", top: "hoodie", acc2: "#4F83B0", hair: "wild", hairC: TN, beard: "wild", beardC: TN, skin: S.a, pants: "#3A3F4A", browC: "#7A4A22", browW: 8, belt: false },
    tarC: { shirt: "#6FA3CF", top: "hoodie", acc2: "#4F83B0", hair: "clean", hairC: TN, skin: S.a, pants: "#3A3F4A", browC: "#7A4A22", browW: 8, belt: false },
    edo: { shirt: "#F4F1EA", top: "tee", hair: "buzz", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#2B2B33", apron: "#2E2E33", browC: "#1F1A18", browW: 8, belt: false },
    maj: { shirt: "#F4F1EA", top: "tee", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", skin: S.a, pants: "#2B2B33", apron: "#7A4A5A", browC: "#A9B1B7", browW: 7, belt: false },
    lej: { shirt: "#8E6AAE", top: "sweater", acc2: "#F4EEE2", hair: "mbun", hairC: "#5A2E1E", skin: S.a, pants: "#2B3A55", browC: "#4A2416", lashes: 1, lipC: "#B5483F", earrings: "#E7C266", browW: 5, belt: false },
    teen: { shirt: "#7C6BB5", top: "hoodie", acc2: "#6455A0", hair: "bowl", hairC: "#C98A3A", skin: S.a, pants: "#2B2B33", boot: "#F7F3E8", browC: "#8A5A20", belt: false },
    w1: { shirt: "#8A5A3B", top: "coat", acc2: "#E9E4D8", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", glasses: 1, skin: S.b, pants: "#3A3F4A", browC: "#A9B1B7", belt: false },
    w2: { shirt: "#E7B23C", top: "hoodie", acc2: "#C99A2A", hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#2B3A55", browC: "#A04A20", belt: false },
    w3: { shirt: "#2F5FA8", top: "sweater", acc2: "#D9CFF0", hair: "side", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#2B2B33", browC: "#1F1A18", browW: 7, belt: false },
    w4: { shirt: "#5B8C5A", top: "cardigan", acc2: "#F4EEE2", hair: "bald", hairC: "#8A8F93", beard: 1, beardC: "#8A8F93", skin: S.b, pants: "#3A3F4A", browC: "#777E83", belt: false },
  };
  const GY = 600;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  const fingers = (id, sk) => `<g id="${id}">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g>`;
  /* the red rose for tonight: the head hangs lower with every attempt */
  const rose = (id) => `<g id="${id}">${line("M0 34 Q2 4 0 -26", "#3F8A58", 6)}${ell(12, 6, 13, 6, "#3F8A58", 'transform="rotate(-28 12 6)"')}<g id="${id}T">${line("M0 -26 Q0 -44 0 -52", "#3F8A58", 6)}${circ(0, -66, 19, "#F08BA6")}${path("M-19 -68 Q-10 -92 0 -80 Q10 -92 19 -68 Q10 -52 0 -50 Q-10 -52 -19 -68Z", "#F9C4D1")}${line("M-7 -70 Q0 -80 8 -70 Q6 -60 -2 -62", "#D8607F", 4)}${path("M-12 -50 Q0 -42 12 -50 L0 -40Z", "#3F8A58")}</g></g>`;
  const petals = (id) => [0, 1, 2].map((i) => ell(0, 0, 8, 5, "#F9C4D1", `id="${id}${i}" opacity="0"`)).join("");
  const comb = (id) => `<g id="${id}">${rect(-34, -8, 68, 13, "#2F7FA8", 5)}${Array.from({ length: 9 }, (_, i) => rect(-31 + i * 7.2, 3, 4, 17, "#2F7FA8", 2)).join("")}</g>`;
  const miniPhone = (id) => `<g id="${id}">${rect(-21, -40, 42, 80, "#16181B", 9)}${circ(-9, -28, 5, "#3A4048")}${circ(3, -28, 5, "#3A4048")}</g>`;
  const pigeon = (id) => `<g id="${id}">${path("M-38 -8 Q-60 -14 -72 -4 Q-56 2 -40 6Z", "#7C8794")}${ell(-8, -8, 36, 22, "#98A4B0")}${path("M-34 -12 Q-10 -34 14 -12 Q-8 4 -34 -2Z", "#7C8794")}<g id="${id}H">${path("M12 -14 Q14 -42 30 -44 Q44 -42 40 -26 Q34 -8 20 2Z", "#6E8F8A")}${circ(31, -36, 13, "#8793A0")}${path("M42 -38 L56 -33 L42 -30Z", "#E7B23C")}${circ(34, -39, 4, "#E8703A")}${circ(34, -39, 2, INK)}</g>${line("M-6 12 V22 M6 12 V22", "#D8573F", 4)}</g>`;
  const clipperG = (id) => `<g id="${id}">${rect(-15, -34, 30, 92, "#1E1E24", 11)}${rect(-15, 4, 30, 9, GOLD)}${path("M-17 -34 H17 L13 -52 H-13Z", "#C9CED3")}${Array.from({ length: 6 }, (_, i) => rect(-12 + i * 4.4, -60, 2.6, 9, "#8E979D")).join("")}</g>`;
  /* a big evergreen leaf: the base at 0,0, the tip at L */
  const leaf = (L, W, f, d) => `${path(`M0 0 Q${f1(L * 0.42)} ${-W} ${L} 0 Q${f1(L * 0.42)} ${W} 0 0Z`, f)}${path(`M0 0 Q${f1(L * 0.42)} ${W} ${L} 0Z`, d)}${line(`M6 0 H${f1(L * 0.86)}`, "rgba(255,255,255,.18)", 4)}`;
