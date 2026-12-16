/* lib/cast/cast.js: the "Vrati reket" cast. Keep every recurring character IDENTICAL across episodes (memory: never re-style).
   People2d looks (lib/people2d.js, 160 × 440 box, feet at 432):
     tarik    the hero, mid-20s: curly dark hair, ORANGE hoodie, dark jeans (his silhouette = the curly top + the orange hoodie)
     tarikKid Tarik in 8th grade (the framed photo): r4 his botched SELF-cut (people2d HAIR.botched: crooked jagged fringe, one side buzzed, a bald gouge)
     mama     cardigan, bun, pearls        haris  first client: big shaggy mop, blue tee, light stubble
     amra     the girl: long hair, yellow top          driver  the sushi delivery guy: red helmet, red jacket
   The BAD GUYS (BG): their own figure (owner's exact ask): very tall, VERY wide shoulders, a small head, NORMAL skinny legs, all black,
   sunglasses always on. Menacing but comedic. BG.el(id, look, x, y, back) → a box (340 × 820, feet at y 810);
   BG.pose(box, st) sets one frame (seek-safe); BG.headSvg(look) = the head alone (faces pressed against a window). */
(function () {
  const S = P2.SKIN;
  const LOOK = {
    tarik: { shirt: "#E8742E", top: "hoodie", acc2: "#C85E20", hair: "curly", hairC: "#2A1D15", skin: S.b, pants: "#2E3A5C", browC: "#2A1D15", browW: 6, belt: false },
    tarikKid: { shirt: "#5B7BC0", top: "tee", acc2: "#46649F", hair: "botched", hairC: "#3A2716", skin: S.b, pants: "#2E3A5C", browC: "#2A1D15", browW: 5, belt: false },
    mama: { shirt: "#7C5EA6", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#5A3A26", skin: S.a, pants: "#4A3F5C", browC: "#5A3A26", lipC: "#A8434F", lashes: 1, browW: 4.5, belt: false },
    haris: { shirt: "#4C7FC9", top: "tee", acc2: "#3A68AA", hair: "shag", hairC: "#5A3418", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", belt: false, cutC: "#E7B794" },
    amra: { shirt: "#F2C230", top: "tee", acc2: "#D9A81E", hair: "lady", hairC: "#3A2216", skin: S.a, pants: "#3B5BA0", browC: "#3A2216", lashes: 1, lipC: "#B8434F", browW: 4.5, belt: false },
    driver: { shirt: "#C8343B", top: "puffer", hair: "short", hairC: "#2A1D15", skin: S.c, pants: "#2B2B33", helmet: "#D8463C", belt: false },
  };

  /* ================= the series MOODS (r3, owner: "smirk ONLY when things go his way or he is being cool") =================
     Map the hero's face to every beat; reuse these names in later episodes (P2.pose(box, { mood: "…" })).
       terrified     wide eyes, brows up, the mouth turned down (held by the bad guys; pass wide: 1.1 for more)
       scared        wide eyes, brows up, the mouth pressed tight (after a disaster: the botched cut)
       nervous       worried brows (inner ends up), the wobbly mouth (a nervous lie; add sweat: 0 … 1 for the drop)
       disappointed  heavy lids, worried brows, the mouth turned down (a sad truth about himself)
       hopeful       eyes open, brows up, a small closed smile (an idea that might work)
       cool          the smirk (half lids, one brow up, the crooked mouth): ONLY when it goes his way / he plays it cool
       angry         r9: the scowl: steep brows pulled down, the mouth turned down (listening, fuming; Haris from "Sad se tako nosi")
       furious       (people2d) steep brows + the open shouting mouth: while he yells (Haris's "Ma nosi se…", Tarik after the scooter) */
  Object.assign(P2.MOOD, {
    terrified: ["eyesO", "browU", "mD"],
    nervous: ["eyesO", "browS", "mW"],
    disappointed: ["eyesO", "lidK", "browS", "mD"],
    hopeful: ["eyesO", "browU", "mS"],
    cool: ["eyesO", "lidK", "browK", "mK"],
    angry: ["eyesO", "browF", "mD"],
  });

  /* ================= the BAD GUYS ================= */
  const BGL = {
    bad1: { skin: "#D9A27C", head: "bald", shirt: "#1D1D21", pants: "#18181B", shoe: "#0B0B0C", stub: "rgba(60,40,30,.18)" },
    bad2: { skin: "#B98058", head: "flat", hairC: "#151210", shirt: "#2C2C33", pants: "#18181B", shoe: "#0B0B0C", stub: "rgba(40,25,15,.16)" },
  };
  const f1 = (v) => Math.round(v * 10) / 10;
  const SHL = [58, 236], SHR = [282, 236];         // the shoulder joints (local)
  const shades = (cls) => `<g class="${cls}"><path d="M110 112 L230 112" stroke="#0B0B0C" stroke-width="7"/><path d="M118 108 Q116 104 122 103 L162 103 Q168 104 166 110 L162 132 Q160 140 150 140 L130 140 Q120 140 119 132Z M222 108 Q224 104 218 103 L178 103 Q172 104 174 110 L178 132 Q180 140 190 140 L210 140 Q220 140 221 132Z" fill="#0B0B0C"/>
      <path d="M128 110 L140 110 L128 128Z M186 110 L198 110 L186 128Z" fill="rgba(255,255,255,.28)"/><path d="M162 112 Q170 106 178 112" stroke="#0B0B0C" stroke-width="6" fill="none"/></g>`;
  function headSvg(L, back) {
    const sk = L.skin;
    let s = `<g class="ears">${`<ellipse cx="114" cy="128" rx="13" ry="17" fill="${sk}"/><ellipse cx="226" cy="128" rx="13" ry="17" fill="${sk}"/>`}</g>`;
    s += `<path d="M118 92 Q118 52 170 50 Q222 52 222 92 L222 150 Q218 186 170 190 Q122 186 118 150Z" fill="${sk}"/>`;               // a square-ish skull, heavy jaw
    s += `<path d="M126 150 Q130 182 170 186 Q210 182 214 150 Q200 172 170 174 Q140 172 126 150Z" fill="${L.stub}"/>`;              // the jaw stubble
    if (L.head === "bald") s += `<path d="M138 62 Q160 52 186 56" stroke="rgba(255,255,255,.35)" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    if (L.head === "flat") s += back ? `<path d="M116 98 L116 52 L224 52 L224 98 Q222 130 214 138 L126 138 Q118 130 116 98Z" fill="${L.hairC}"/>` : `<path d="M116 100 L116 46 L224 46 L224 100 L214 100 L214 74 L126 74 L126 100Z" fill="${L.hairC}"/>`;
    if (back) {
      s += `<path d="M132 176 Q170 186 208 176 M136 188 Q170 198 204 188" stroke="rgba(0,0,0,.14)" stroke-width="5" fill="none" stroke-linecap="round"/>`;   // the neck rolls
      s += `<path d="M108 114 L120 112 M232 114 L220 112" stroke="#0B0B0C" stroke-width="6" stroke-linecap="round"/>`;                    // the sunglasses' temples
      return s;
    }
    s += `<path class="brw" d="M124 98 L164 106 M216 98 L176 106" stroke="#2A1D15" stroke-width="8" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M164 128 Q170 146 176 130" stroke="rgba(0,0,0,.22)" stroke-width="4" fill="none" stroke-linecap="round"/>`;         // the nose
    s += `<path class="mth" d="M150 164 Q170 160 190 164" stroke="#5a2a22" stroke-width="6" fill="none" stroke-linecap="round"/><path class="mthS" opacity="0" d="M150 164 Q172 168 192 156" stroke="#5a2a22" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    s += shades("sh2") + shades("sh1");
    return s;
  }
  function svg(L, back) {
    const sk = L.skin, sh = L.shirt;
    const legs = `<ellipse cx="170" cy="812" rx="86" ry="12" fill="rgba(0,0,0,.16)"/>
      <g class="bgLegL"><rect x="140" y="470" width="26" height="324" rx="11" fill="${L.pants}"/><ellipse cx="${back ? 154 : 148}" cy="802" rx="28" ry="12" fill="${L.shoe}"/></g>
      <g class="bgLegR"><rect x="174" y="470" width="26" height="324" rx="11" fill="${L.pants}"/><ellipse cx="${back ? 186 : 192}" cy="802" rx="28" ry="12" fill="${L.shoe}"/></g>`;
    const torso = `<path d="M128 438 L212 438 L216 486 L124 486Z" fill="${L.pants}"/><rect x="124" y="438" width="92" height="16" rx="4" fill="#0B0B0C"/>${back ? "" : `<rect x="160" y="440" width="20" height="12" rx="3" fill="#8E979D"/>`}
      <path d="M22 250 Q18 206 74 196 L266 196 Q322 206 318 250 L304 306 Q266 384 218 446 L122 446 Q74 384 36 306Z" fill="${sh}"/>
      ${back ? `<path d="M170 210 V430" stroke="rgba(255,255,255,.06)" stroke-width="6"/><path d="M70 250 Q120 300 150 380 M270 250 Q220 300 190 380" stroke="rgba(0,0,0,.25)" stroke-width="5" fill="none"/>`
        : `<path d="M92 282 Q170 318 248 282" stroke="rgba(255,255,255,.07)" stroke-width="6" fill="none"/><path d="M170 300 V420" stroke="rgba(255,255,255,.05)" stroke-width="5"/>`}
      <path d="M128 192 Q170 ${back ? 196 : 214} 212 192" stroke="rgba(255,255,255,.12)" stroke-width="6" fill="none"/>`;
    /* the arms are posed paths (a huge sleeve over the biceps, a thick forearm, a fist) */
    const arm = (side) => `<g class="bgArm${side}"><path class="ua" fill="none" stroke="${sh}" stroke-width="86" stroke-linecap="round"/><path class="fa" fill="none" stroke="${sk}" stroke-width="58" stroke-linecap="round"/><path class="ua2" fill="none" stroke="${sh}" stroke-width="86" stroke-linecap="round"/><g class="fist"><circle r="33" fill="${sk}"/><path d="M-20 -8 H18 M-20 6 H18" stroke="rgba(0,0,0,.12)" stroke-width="4" stroke-linecap="round"/></g></g>`;
    const neck = `<path d="M134 150 L206 150 L214 204 L126 204Z" fill="${sk}"/><path d="M126 196 Q100 200 82 204 L258 204 Q240 200 214 196Z" fill="${sh}"/>`;
    return `${legs}<g class="upper">${back ? "" : ""}${torso}${neck}<g class="head">${headSvg(L, back)}</g>${arm("L")}${arm("R")}</g>`;
  }
  const el = (id, look, x, y, back) => `<div class="pp bg" id="${id}" style="left:${x - 170}px;top:${y - 810}px;width:340px;height:820px;transform-origin:170px 810px"><svg width="340" height="820" viewBox="0 0 340 820" overflow="visible" xmlns="http://www.w3.org/2000/svg">${svg(BGL[look], back)}</svg></div>`;
  const cache = new WeakMap();
  const parts = (box) => { let p = cache.get(box); if (p) return p; const q = (s) => box.querySelector(s);
    p = { upper: q(".upper"), head: q(".head"), legL: q(".bgLegL"), legR: q(".bgLegR"), sh1: q(".sh1"), sh2: q(".sh2"), mth: q(".mth"), mthS: q(".mthS"), brw: q(".brw"),
      arm: { L: q(".bgArmL"), R: q(".bgArmR") } };
    for (const s of ["L", "R"]) { const g = p.arm[s]; p.arm[s] = { ua: g.querySelector(".ua"), ua2: g.querySelector(".ua2"), fa: g.querySelector(".fa"), fist: g.querySelector(".fist") }; }
    cache.set(box, p); return p; };
  const sA = (e, k, v) => { if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  /* st: { x, y (box offset), s, flip, bob, lean, head (deg), headY, handL / handR ([x, y] local; default = hanging), sh1: [dx, dy, rot] (the
     outer sunglasses travel with the hand), noSh1, smirk, browUp, legL, legR, sq (a squash 0 … 1) } */
  function pose(box, st) {
    const p = parts(box);
    const tr = `translate(${f1(st.x || 0)}px,${f1(st.y || 0)}px) scale(${f1((st.flip ? -1 : 1) * (st.s || 1))},${f1(st.s || 1)})`;
    if (box.__tr !== tr) { box.style.transform = tr; box.__tr = tr; }
    const vis = st.on === false ? "hidden" : "visible"; if (box.__v !== vis) { box.style.visibility = vis; box.__v = vis; } if (st.on === false) return;
    sA(p.upper, "transform", `translate(0 ${f1(-(st.bob || 0))}) rotate(${f1(st.lean || 0)} 170 470)`);
    sA(p.head, "transform", `translate(${f1(st.headX || 0)} ${f1(st.headY || 0)}) rotate(${f1(st.head || 0)} 170 196)`);
    sA(p.legL, "transform", `rotate(${f1(st.legL || 0)} 153 470)`); sA(p.legR, "transform", `rotate(${f1(st.legR || 0)} 187 470)`);
    if (p.mth) { sA(p.mth, "opacity", st.smirk ? 0 : 1); sA(p.mthS, "opacity", st.smirk ? 1 : 0); }
    if (p.brw) sA(p.brw, "transform", `translate(0 ${f1(-(st.browUp || 0))})`);
    if (p.sh1) { const s1 = st.sh1 || [0, 0, 0]; sA(p.sh1, "transform", `translate(${f1(s1[0])} ${f1(s1[1])}) rotate(${f1(s1[2])} 170 120)`); sA(p.sh1, "opacity", st.noSh1 ? 0 : 1); }
    for (const s of ["L", "R"]) {
      const A = p.arm[s], S0 = s === "L" ? SHL : SHR, sg = s === "L" ? -1 : 1;
      const rest = [S0[0] + sg * 14, 520 + 3 * Math.sin((st.tt || 0) * 1.6 + (sg > 0 ? 1 : 0))];
      const H = st["hand" + s] || rest;
      const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = 300;
      const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 8;
      let nx = dy / len, ny = -dx / len; if (nx * sg < 0) { nx = -nx; ny = -ny; }
      const ex = (S0[0] + H[0]) / 2 + nx * bend, ey = (S0[1] + H[1]) / 2 + ny * bend;
      sA(A.ua, "d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)}`);
      sA(A.fa, "d", `M${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
      sA(A.ua2, "d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp2(S0[0], ex, 0.62))} ${f1(lerp2(S0[1], ey, 0.62))}`);   // the sleeve over the top of the forearm joint
      sA(A.fist, "transform", `translate(${f1(H[0])} ${f1(H[1])})${st["rot" + s] ? ` rotate(${f1(st["rot" + s])})` : ""}`);
    }
  }
  const lerp2 = (a, b, q) => a + (b - a) * q;
  window.CAST = { LOOK, BGL, BG: { el, pose, svg, headSvg, parts, SHL, SHR } };
})();
