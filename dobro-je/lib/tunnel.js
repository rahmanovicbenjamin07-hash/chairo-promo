/* lib/tunnel.js: THE SIGNATURE. One drawing of the shop (Edin, the chair, Kenan, the mirror) exists 10 times: level 0 = the real shop, 1 and 2 = polite reflections, 3 = the third (ODD), 4…9 = small dimmer copies behind him, so the tunnel has no end.
   Level m sits in the glass of level m−1: p(m−1) = F + R·(p(m) − F). F = the one point where all the mirrors meet.
   The camera is { u, x, y, k }: u = how many mirrors deep (float), (x, y) = the point of level u's drawing at the screen centre, k = px per unit of that drawing.
   → level m on screen: scale k·R^(m−u). x, y, k held + u rising = a perfectly self-similar flight: no cut and nothing to hide.
   Every level is its own full-frame <svg> (crisp at any zoom), clipped to the glass of the level above it; only the levels that can be seen are drawn and posed. */
window.TUNL = function (W) {
  const { rect, circ, ell, path, line, svgAt, f1, setA, setT, setO, byId, clamp, INK, CHROME, CHROME2, S, zArm } = W, L = CAST.LOOK;
  const R = 0.5, F = [212, 476], G = { x: -6, y: 283, w: 224, h: 290, r: 12, b: 10 }, N = 9, ODD = 3;
  const EX = -110, EY = 21, FY = 640, SIT = 60, KX = 20, KY = 551;   // Edin's group offset (his own coordinates: x 0 = his middle); Kenan's feet
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`, LEATHER = "#2B2C30", LEATH2 = "#1E1F22";
  const chairBack = (m) => g(`hr${m}`, rect(-50, 320, 100, 58, LEATHER, 24)) + rect(-18, 350, 36, 40, CHROME2, 6) + rect(-128, 378, 256, 216, LEATHER, 44) + rect(-104, 398, 208, 174, LEATH2, 32);
  const chairFront = rect(-134, 566, 268, 48, LEATHER, 22) + rect(-134, 596, 268, 18, LEATH2, 8) + [-1, 1].map((q) => rect(q < 0 ? -166 : 124, 494, 42, 104, LEATHER, 18) + rect(q < 0 ? -172 : 118, 484, 54, 18, CHROME, 9)).join("") + rect(-28, 614, 56, 40, CHROME, 8) + ell(0, 668, 130, 22, CHROME2) + ell(0, 660, 130, 18, CHROME);
  const YS = FY - 432 + SIT, Y = (v) => f1(YS + v);
  const cape = (col) => `<path d="M-38 ${Y(172)} Q-92 ${Y(186)} -112 ${Y(226)} Q-146 ${Y(252)} -150 ${Y(300)} L-142 ${Y(340)} Q-100 ${Y(328)} -72 ${Y(346)} Q-36 ${Y(332)} 0 ${Y(348)} Q36 ${Y(332)} 72 ${Y(346)} Q100 ${Y(328)} 142 ${Y(340)} L150 ${Y(300)} Q146 ${Y(252)} 112 ${Y(226)} Q92 ${Y(186)} 38 ${Y(172)} Q0 ${Y(190)} -38 ${Y(172)}Z" fill="${col}"/><path d="M-70 ${Y(226)} Q-84 ${Y(280)} -72 ${Y(336)} M70 ${Y(226)} Q84 ${Y(280)} 72 ${Y(336)} M0 ${Y(240)} Q-6 ${Y(290)} 0 ${Y(338)}" stroke="rgba(0,0,0,.10)" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-40 ${Y(170)} Q0 ${Y(192)} 40 ${Y(170)} L43 ${Y(187)} Q0 ${Y(209)} -43 ${Y(187)}Z" fill="rgba(255,255,255,.38)"/>`;
  /* the wall is drawn once and reused in every mirror */
  const WN = { x: -236, y: -70, w: 200, h: 330 }, SH = { x: 92, y: 236 };
  const street = (x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${rect(0, 0, w, h, "#BFE1F0")}<g id="skyW" opacity="0">${rect(0, 0, w, h, "#D3DEE6")}</g>${[[0, 0.42, "#D9B8A0", 0.2], [0.4, 0.32, "#C7CFC4", 0.28], [0.68, 0.4, "#E2D2B4", 0.16]].map(([a, b, col, d]) => rect(a * w, d * h, b * w, h, col) + [0, 1, 2].map((r) => [0, 1].map((q) => rect(a * w + 12 + q * b * w / 2, d * h + 26 + r * 70, b * w / 2 - 22, 40, "rgba(40,50,70,.26)", 4)).join("")).join("")).join("")}${rect(0, h * 0.84, w, h * 0.16, "#A3A7AB")}<g id="snowW" opacity="0">${[[0, 0.42, 0.2], [0.4, 0.32, 0.28], [0.68, 0.4, 0.16]].map(([a, b, d]) => rect(a * w - 3, d * h - 9, b * w + 6, 15, "#FFFFFF", 7)).join("")}${rect(0, h * 0.82, w, h * 0.18, "#F4F7FA", 4)}${Array.from({ length: 24 }, (_, i) => circ(0, 0, 3 + (i % 3), "#fff", `id="sn${i}"`)).join("")}</g></svg>`;
  function wall() {
    let s = rect(-2400, -2000, 4800, 2640, "#ECE5D8"); for (let x = 60; x < 1400; x += 34) s += rect(x, -900, 20, 1510, x % 68 > 33 ? "#D9C3A2" : "#CDB492");
    s += rect(-2400, 600, 4800, 40, "#CFC6B6") + rect(-2400, 640, 4800, 900, "#C9A27A") + rect(WN.x - 14, WN.y - 14, WN.w + 28, WN.h + 28, "#8E6A45", 8) + street(WN.x, WN.y, WN.w, WN.h) + rect(WN.x + WN.w / 2 - 5, WN.y, 10, WN.h, "#8E6A45") + rect(WN.x - 24, WN.y + WN.h + 8, WN.w + 48, 16, "#7A5737", 5);
    return s + rect(SH.x, SH.y - 60, 170, 12, "#8E6A45", 5) + rect(SH.x + 14, SH.y - 122, 26, 62, "#2E7A78", 8) + rect(SH.x + 20, SH.y - 134, 14, 14, INK, 3) + rect(SH.x + 50, SH.y - 108, 30, 48, "#C8343B", 8) + rect(SH.x + 92, SH.y - 128, 26, 68, "#E0A93A", 7);
  }
  /* "Dobro je." lives in the drawing, over each Edin, the same size as the film's bubbles when his level fills the frame */
  const bub = `<path d="M-68 243 H56 Q70 243 70 257 V269 Q70 283 56 283 H12 L4 297 L-8 283 H-68 Q-82 283 -82 269 V257 Q-82 243 -68 243Z" fill="#FBF8F0" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><text x="-6" y="271.500" font-family="Plus Jakarta Sans" font-weight="800" font-size="24.800" letter-spacing="-.2" text-anchor="middle" fill="${INK}">Dobro je.</text>`;
  const person = (id, look, x, y) => `<g transform="translate(${x - 80} ${y - 432})"><g id="${id}">${P2.svg(id, look)}</g></g>`;
  const fingers = [0, 1, 2, 3].map((i) => rect(126 + i * 12.5, 263 + (i === 0 || i === 3 ? 2 : 0), 11.5, 19, S.b, 5.5) + rect(127.5 + i * 12.5, 276, 8.500, 4, "rgba(255,255,255,.25)", 2)).join("");
  const mirror = (m) => rect(G.x - G.b, G.y - G.b, G.w + 2 * G.b, G.h + 2 * G.b, "#17171A", G.r + G.b) + rect(G.x - G.b + 2, G.y - G.b + 2, G.w + 2 * G.b - 4, G.h + 2 * G.b - 4, "none", G.r + G.b - 2, 'stroke="rgba(255,255,255,.14)" stroke-width="1.6"') + rect(G.x, G.y, G.w, G.h, m === N ? "url(#emptyG)" : "#CFC7B8", G.r) + (m === N ? path(`M${G.x + 24} ${G.y + G.h} L${G.x + 150} ${G.y} H${G.x + 190} L${G.x + 64} ${G.y + G.h}Z`, "rgba(255,255,255,.10)") : "");
  /* the third: arms free, his cape hangs behind his shoulders, thighs on the seat */
  const capeBk = (col) => path("M-34 446 Q-92 446 -112 486 Q-140 540 -138 622 H138 Q140 540 112 486 Q92 446 34 446Z", col) + line("M-92 480 Q-116 540 -112 612 M92 480 Q116 540 112 612", "rgba(0,0,0,.14)", 8);
  const thighs = rect(-50, 566, 47, 74, L.edin.pants, 20) + rect(3, 566, 47, 74, L.edin.pants, 20) + line("M-27 584 V622 M27 584 V622", "rgba(255,255,255,.06)", 6);
  const collar = `<path d="M-40 438 Q0 460 40 438 L43 455 Q0 477 -43 455Z" fill="#8FC2B6"/>`;
  const mirG = (m) => `<g id="mi${m}">${rect(128, 262, 46, 22, "#CF9A70", 9)}${mirror(m)}${fingers}</g>`, lvl = (id, wid, b) => `<div class="lv" id="${id}"><svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><g id="${wid}">${b}</g></svg></div>`;
  /* in the real shop, over Edin: Kenan's two arms, the clipper, the towel */
  const clipperG = (id) => `<g id="${id}" opacity="0">${rect(-9, -30, 18, 50, "#3d4146", 7)}${rect(-4, -22, 5, 18, "#C8343B", 2.5)}${path("M-10 -30 H10 L8 -41 H-8Z", "#c9ced3")}${line("M-6 -41 V-46 M-2 -41 V-46 M2 -41 V-46 M6 -41 V-46", "#8E979D", 2)}</g>`;
  const towel = (id) => `<g id="${id}" opacity="0">${path("M-50 -48 Q-25 -52 0 -49 Q26 -46 50 -50 Q53 -20 50 0 Q48 26 51 49 Q24 46 0 50 Q-26 53 -51 48 Q-48 20 -50 0 Q-53 -24 -50 -48Z", "#F3EDE0")}${path("M-50.500 30 Q-24 34 0 31 Q26 28 50.300 31 L50.500 35 Q26 32 0 35 Q-24 38 -50.500 34Z", "#5F8F8A")}${path("M-50.500 38 Q-24 42 0 39 Q26 36 50.500 39 L50.600 41 Q26 38 0 41 Q-24 44 -50.600 40Z", "#5F8F8A")}${line("M-26 -46 Q-20 -10 -27 26 M4 -46 Q-2 -6 5 26 M30 -46 Q35 -8 28 24", "rgba(90,70,40,.13)", 2.4)}</g>`;
  const front = ARM.svg("kfL", L.kenan.shirt, S.b, 31) + clipperG("clpF") + ARM.svg("kfR", L.kenan.shirt, S.b, 31);
  const body = (m) => `<use href="#wallD"/>${person(`ke${m}`, L.kenan, KX, KY)}${zArm(`kl${m}`, L.kenan.shirt, S.b, 30)}<g id="ge${m}" transform="translate(${EX} ${EY})">${chairBack(m)}${m === ODD ? g(`cA${m}`, capeBk("#2F7F6E")) + g(`cB${m}`, capeBk("#8C3440"), 'opacity="0"') : ""}${person(`ed${m}`, L.edin, 0, FY)}${chairFront}${m === ODD ? thighs + collar + ARM.svg("a3L", L.edin.shirt, S.a, 34) + ARM.svg("a3R", L.edin.shirt, S.a, 34) : g(`cA${m}`, cape("#2F7F6E")) + g(`cB${m}`, cape("#8C3440"), 'opacity="0"') + ARM.svg(`ap${m}`, "#8C3440", S.a, 34)}</g>
    ${m ? mirG(m) : ""}<g id="ge2${m}" transform="translate(${EX} ${EY})"><g id="bu${m}" opacity="0">${bub}</g></g>${m ? rect(-2400, -2000, 4800, 4400, "#CFE3D2", 0, `opacity="${(1 - Math.pow(0.984, m)).toFixed(3)}"`) + (m > ODD ? rect(-2400, -2000, 4800, 4400, "#22302B", 0, 'opacity="0.2"') : "") + path("M-230 700 L-20 60 H60 L-150 700Z", "rgba(255,255,255,.05)") : ""}`;
  const html = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="emptyG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B9CDC6"/><stop offset="1" stop-color="#8FA9A2"/></linearGradient><g id="wallD">${wall()}</g></defs></svg>` + lvl("lv0", "lw0", body(0)) + lvl("lvF", "lwF", towel("twS") + front) + `<div id="mirIn">${lvl("lvM", "lwM", mirG(0))}${Array.from({ length: N }, (_, i) => lvl(`lv${i + 1}`, `lw${i + 1}`, body(i + 1))).join("")}</div><div id="mirBk"></div>` + lvl("lvX", "lwX", ARM.svg("a2R", "#348271", "#F0C9A8", 34)) + `<div id="edgeV"></div>`;
  /* level m on screen: q → [ax + s·q.x, ay + s·q.y] */
  const M = (C, m) => { const s = C.k * Math.pow(R, m - C.u); return { s, ax: 540 + C.k * (F[0] - C.x) - s * F[0], ay: 960 + C.k * (F[1] - C.y) - s * F[1] }; };
  const at = (C, m, x, y) => { const q = M(C, m); return [q.ax + q.s * x, q.ay + q.s * y]; };
  /* which levels can be seen: returns the list, and lays them out */
  const st = {}; const sty = (e, k, v) => { const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };
  function layout(C) {
    const on = []; for (let m = 0; m <= N; m++) {
      let ok = true, clip = "none";
      if (m) { const q = M(C, m - 1), x0 = q.ax + q.s * G.x, y0 = q.ay + q.s * G.y, x1 = x0 + q.s * G.w, y1 = y0 + q.s * G.h; ok = x1 - x0 > 1.5 && x1 > 0 && x0 < 1080 && y1 > 0 && y0 < 1920; const r = q.s * G.r;
        if (ok && x0 <= -r && y0 <= -r && x1 >= 1080 + r && y1 >= 1920 + r) on.length = 0; else if (ok) clip = `inset(${f1(y0)}px ${f1(1080 - x1)}px ${f1(1920 - y1)}px ${f1(x0)}px round ${f1(Math.min(r, 900))}px)`; }
      if (ok) on.push([m, clip]); else break; }
    for (let m = 0; m <= N; m++) { const o = on.find((q) => q[0] === m), e = st[m] || (st[m] = byId(`lv${m}`)); sty(e, "display", o ? "block" : "none"); if (!m) sty(byId("lvM"), "display", o ? "block" : "none"); if (o) { sty(e, "clipPath", o[1]); const q = M(C, m); setT(`lw${m}`, `translate(${q.ax.toFixed(2)} ${q.ay.toFixed(2)}) scale(${q.s.toFixed(5)})`); } }
    { const q = M(C, 0); if (on[0] && on[0][0] === 0) setT("lwM", `translate(${q.ax.toFixed(2)} ${q.ay.toFixed(2)}) scale(${q.s.toFixed(5)})`); }
    return on.map((q) => q[0]);
  }
  /* the real mirror as one object in Kenan's hand: o = { dx, dy (screen px), s (size), f (0 = glass to us … 1 = turned over, its dark back to us) } or null = held in place; o.off = away */
  function mirrorAt(C, o) {
    const e = byId("mirIn"), bk = byId("mirBk"); if (!o) { sty(e, "transform", "none"); sty(e, "display", "block"); sty(bk, "display", "none"); return; }
    const q = M(C, 0), cx = q.ax + q.s * (G.x + G.w / 2), cy = q.ay + q.s * (G.y + G.h / 2), c = Math.cos(Math.PI * (o.f || 0)); sty(e, "display", o.off || c <= 0.004 ? "none" : "block"); sty(e, "transformOrigin", `${f1(cx)}px ${f1(cy)}px`); sty(e, "transform", `translate(${f1(o.dx || 0)}px,${f1(o.dy || 0)}px) scale(${(o.s || 1).toFixed(4)},${((o.s || 1) * Math.max(0.004, c)).toFixed(4)})`);
    sty(bk, "display", !o.off && c < -0.004 ? "block" : "none"); const w = q.s * (G.w + 2 * G.b), h = q.s * (G.h + 2 * G.b); sty(bk, "width", `${f1(w)}px`); sty(bk, "height", `${f1(h)}px`); sty(bk, "borderRadius", `${f1(q.s * (G.r + G.b))}px`); sty(bk, "transform", `translate(${f1(cx - w / 2 + (o.dx || 0))}px,${f1(cy - h / 2 + (o.dy || 0))}px) scale(${(o.s || 1).toFixed(4)},${((o.s || 1) * -c).toFixed(4)})`);
  }
  function front0(C, v) { sty(byId("lvF"), "display", v ? "block" : "none"); if (v) { const q = M(C, 0); setT("lwF", `translate(${q.ax.toFixed(2)} ${q.ay.toFixed(2)}) scale(${q.s.toFixed(5)})`); } }
  /* what crosses a mirror's plane: drawn over all levels, in level m's own coordinates */
  function over(C, m, v) { sty(byId("lvX"), "display", v ? "block" : "none"); if (v) { const q = M(C, m); setT("lwX", `translate(${q.ax.toFixed(2)} ${q.ay.toFixed(2)}) scale(${q.s.toFixed(5)})`); } }
  /* during a flight only: what leaves at the edges goes soft and a little dark, so the eye stays on the third. v 0 … 1, (x, y) = him on screen */
  function edge(v, x, y) { const e = byId("edgeV"); sty(e, "display", v > 0.004 ? "block" : "none"); if (v <= 0.004) return; const g = `radial-gradient(ellipse 760px 900px at ${f1(x)}px ${f1(y)}px, rgba(0,0,0,0) 50%, #000 100%)`; sty(e, "opacity", v.toFixed(3)); sty(e, "webkitMaskImage", g); sty(e, "maskImage", g); }
  return { html, edge, ODD, layout, over, mirrorAt, front0, towel, clipperG, M, at, R, F, G, N, EX, EY, FY, SIT, KX, KY, SH, WN };
};
