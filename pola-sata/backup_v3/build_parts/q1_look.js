  /* ================= the comic look: every shape has an ink line; shade = halftone dots ================= */
  const K = { teal: "#2FA39B", tealD: "#1F7F7A", yel: "#F8C93B", red: "#E0483E", blue: "#2F5FA8", pink: "#F3A6A0", paper: "#FBF3DF", or: "#F08A3C", sky: "#7CC6E0", vio: "#7C6BB5", grn: "#5FA45A" };
  const OL = 5;
  const ir = (x, y, w, h, f, rx = 0, ex = "") => rect(x, y, w, h, f, rx, `stroke="${INK}" stroke-width="${OL}" ${ex}`);
  const ic = (x, y, r, f, ex = "") => circ(x, y, r, f, `stroke="${INK}" stroke-width="${OL}" ${ex}`);
  const ie = (x, y, rx, ry, f, ex = "") => ell(x, y, rx, ry, f, `stroke="${INK}" stroke-width="${OL}" ${ex}`);
  const ip = (d, f, ex = "") => path(d, f, `stroke="${INK}" stroke-width="${OL}" stroke-linejoin="round" ${ex}`);
  const il = (d, w = OL, ex = "") => line(d, INK, w, ex);
  /* dots(x, y, w, h, colour, up): rows of dots that get smaller upwards (up = 1) or downwards */
  const dots = (x, y, w, h, col, up = 1, st = 17, r0 = 6.4) => { let s = ""; const n = Math.ceil(h / st); for (let j = 0; j < n; j++) { const q = up ? (j + 1) / n : 1 - j / n, r = r0 * q; for (let i = 0; i < Math.ceil(w / st); i++) s += `<circle cx="${f1(x + i * st + (j % 2) * st / 2)}" cy="${f1(y + j * st)}" r="${f1(r)}"/>`; } return `<g fill="${col}">${s}</g>`; };
  /* a star burst with a sound word in it */
  const burst = (x, y, r, word, fs, col = K.yel, tc = K.red) => { const P = Array.from({ length: 28 }, (_, i) => { const a = i * Math.PI / 14, q = i % 2 ? r * 0.72 : r * (1 + 0.12 * Math.sin(i * 5)); return `${f1(x + q * 1.25 * Math.cos(a))} ${f1(y + q * 0.8 * Math.sin(a))}`; }); return ip(`M${P.join(" L")}Z`, col) + `<text x="${x}" y="${y + fs * 0.35}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${fs}" text-anchor="middle" fill="${tc}" stroke="${INK}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${word}</text>`; };

  /* an arm with an ink line (the same drawArm poses it: .sk / .sl / .hd / .fg; .ol follows .sk) */
  const iArm = (id, sl, sk = S.a, w = 27) => `<g id="${id}"><path class="ol" fill="none" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/><g class="hdo">${circ(0, 0, w / 2 + 3, INK)}</g><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5, `stroke="${INK}" stroke-width="3"`)).join("")}</g></g>`;
  function arm(id, S0, H, side, o = {}) { drawArm(id, S0, H, side, o); const g = byId(id); if (!g || o.off) return; g.querySelector(".ol").setAttribute("d", g.querySelector(".sk").getAttribute("d")); g.querySelector(".hdo").setAttribute("transform", g.querySelector(".hd").getAttribute("transform")); }

  /* ================= the people ================= */
  const DK = "#33241C";
  const LOOK = {
    mz: { shirt: K.blue, top: "sweater", acc2: K.paper, hair: "capt", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    mzS: { shirt: K.blue, top: "sweater", acc2: K.paper, hair: "shagB", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    mzC: { shirt: K.blue, top: "sweater", acc2: K.paper, hair: "clean", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    sa: { shirt: K.red, top: "sweater", acc2: K.paper, hair: "shoulder", hairC: "#3A2118", skin: S.a, pants: "#2B3A55", lashes: 1, lipC: "#B8323B", browC: "#2A1811", browW: 6, earrings: GOLD, belt: false },
    ke: { shirt: "#F4F1EA", top: "tee", hair: "buzz", hairC: "#8A8F93", stache: "#8A8F93", skin: S.b, pants: "#2B2B33", apron: "#2E2E33", browC: "#777E83", browW: 7, belt: false },
    keC: { shirt: K.or, top: "coat", acc2: "#F4F1EA", hair: "buzz", hairC: "#8A8F93", stache: "#8A8F93", skin: S.b, pants: "#2B2B33", browC: "#777E83", browW: 7, belt: false },
    dad: { shirt: K.grn, top: "sweater", acc2: K.paper, hair: "curly", hairC: "#C4602C", stache: "#C4602C", skin: S.a, pants: "#3A3F4A", browC: "#A04A20", belt: false },
    son: { shirt: K.grn, top: "sweater", acc2: K.paper, hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#3A3F4A", browC: "#A04A20", belt: false },
    q1: { shirt: "#8A5A3B", top: "coat", acc2: "#E9E4D8", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", glasses: 1, skin: S.b, pants: "#3A3F4A", browC: "#A9B1B7", belt: false },
    q2: { shirt: K.yel, top: "hoodie", acc2: "#D9A520", hair: "shag", hairC: "#6A3F22", skin: S.a, pants: "#2B3A55", browC: "#5A3218", belt: false },
    q3: { shirt: K.vio, top: "sweater", acc2: "#D9CFF0", hair: "side", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#2B2B33", browC: "#1F1A18", browW: 7, belt: false },
    q4: { shirt: K.red, top: "puffer", hair: "wild", hairC: "#D8A24A", skin: S.a, pants: "#3A3F4A", browC: "#A97A2A", belt: false },
    q5: { shirt: "#E9E4D8", top: "cardigan", acc2: "#F4EEE2", hair: "bald", hairC: "#8A8F93", beard: 1, beardC: "#8A8F93", skin: S.b, pants: "#3A3F4A", browC: "#777E83", belt: false },
    q6: { shirt: K.or, top: "hoodie", acc2: "#C96A22", hair: "curly", hairC: "#1F1A18", skin: S.b, pants: "#2B3A55", browC: "#1F1A18", browW: 7, belt: false },
  };

  /* ================= the panels on the page (page units; w, h; the corners are a little off, like a pen) ================= */
  const PN = {
    A: { x: 0, y: 0, w: 500, h: 880, oy: -48, j: [2, -3, -2, 3, 3, 2, -3, -2] }, B: { x: 644, y: 0, w: 740, h: 880, j: [-2, 2, 3, -3, -2, 3, 2, -2] },
    D: { x: 60, y: 904, w: 620, h: 880, j: [3, 2, -3, 2, 2, -3, -2, 2] }, C: { x: 704, y: 904, w: 620, h: 880, j: [-2, -2, 2, 2, -3, 2, 3, -3] },
    E: { x: 0, y: 1808, w: 500, h: 880, oy: -48, j: [-3, 2, 2, -2, 3, 3, -2, 2] }, F: { x: 644, y: 1808, w: 740, h: 880, j: [2, 3, -2, -3, 2, 2, -3, -3] },
    H: { x: 120, y: 2712, w: 740, h: 880, oy: -24, j: [-2, 3, 3, 2, -2, -3, 2, 3] }, I: { x: 764, y: 2712, w: 500, h: 880, oy: -48, j: [2, -2, -3, 3, 3, -2, -2, 3] },
  };
  const PAGE = { x0: -290, y0: -480, x1: 1054, y1: 3192 };
