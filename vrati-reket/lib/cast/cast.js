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
  /* ep2: Tarik with eye bags + the phone light (people2d bags / glow, posed by st.bags / st.glow); Haris after the real fade;
     the three clients of the split-screen timelapse (young guys, each his own colour + hair) */
  LOOK.tarikZ = Object.assign({}, LOOK.tarik, { bags: 1 });
  LOOK.harisF = Object.assign({}, LOOK.haris, { hair: "fade" });
  /* ep2 r2: the fade keeps ep1's stripe as an EMPTY gap down the middle of the short top (pose cut: 1 = empty, 0 = grown back);
     the gap lives inside the fade's cap (y 44–68), so no skin pokes above the hair; it shrinks towards cutBase */
  LOOK.harisF.cutPath = `<path d="M65 69 Q64 52 68 45.5 Q80 41 92 45.5 Q96 52 95 69 Q80 63 65 69Z" fill="${LOOK.haris.cutC}"/><path d="M72 64 V49 M80 63 V45 M88 64 V49" stroke="rgba(60,35,20,.16)" stroke-width="3" stroke-dasharray="2 6" fill="none"/>`;
  LOOK.harisF.cutBase = 69;
  LOOK.cl1 = { shirt: "#3FA37A", top: "tee", acc2: "#2F8A63", hair: "long", hairC: "#3A2716", skin: S.c, pants: "#2B2B33", browC: "#2A1D15", belt: false };
  LOOK.cl2 = { shirt: "#7C5EA6", top: "hoodie", acc2: "#634A88", hair: "wild", hairC: "#1E1A17", skin: S.a, pants: "#3B4870", browC: "#1E1A17", belt: false };
  LOOK.cl3 = { shirt: "#F2C230", top: "tee", acc2: "#D9A81E", hair: "side", hairC: "#6A4424", skin: S.b, pants: "#2E3A5C", browC: "#4A2A18", belt: false, shades: 1 };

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
    confused: ["eyesO", "browK", "mW"],   /* ep2 r2: one brow up, the wobbly mouth (Haris: "A sredina?") */
    suspicious: ["eyesO", "lidK", "browK", "mF"],   /* ep2 r5: half lids, one brow up, a flat mouth (Haris: "Gdje si učio šišat?") */
    annoyed: ["eyesO", "lidK", "browA", "mF"],   /* ep2 r7: half lids, brows pulled down, a flat mouth: a bit annoyed, no smile (Haris paying) */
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
    /* ep4 V2: the grown-out flat-top: stray tufts over the top, a left and a right half (st.tuftL / st.tuftR = 0 … 1 = still there) */
    const tuft = (x0) => [0, 1, 2, 3].map((k) => { const x = x0 + k * 13; return `<path d="M${x} 48 q3 -16 9 -22 q-1 12 4 22Z" fill="${L.hairC}"/>`; }).join("");
    if (L.head === "flat" && !back) s += `<g class="tfL" opacity="0">${tuft(118)}<path d="M116 46 q-8 10 -6 26 l6 0Z" fill="${L.hairC}"/></g><g class="tfR" opacity="0">${tuft(172)}<path d="M224 46 q8 10 6 26 l-6 0Z" fill="${L.hairC}"/></g>`;
    if (L.head === "flat") s += back ? `<path d="M116 98 L116 52 L224 52 L224 98 Q222 130 214 138 L126 138 Q118 130 116 98Z" fill="${L.hairC}"/>` : `<path d="M116 100 L116 46 L224 46 L224 100 L214 100 L214 74 L126 74 L126 100Z" fill="${L.hairC}"/>`;
    if (back) {
      s += `<path d="M132 176 Q170 186 208 176 M136 188 Q170 198 204 188" stroke="rgba(0,0,0,.14)" stroke-width="5" fill="none" stroke-linecap="round"/>`;   // the neck rolls
      s += `<path d="M108 114 L120 112 M232 114 L220 112" stroke="#0B0B0C" stroke-width="6" stroke-linecap="round"/>`;                    // the sunglasses' temples
      return s;
    }
    s += `<path class="brw" d="M124 98 L164 106 M216 98 L176 106" stroke="#2A1D15" stroke-width="8" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M164 128 Q170 146 176 130" stroke="rgba(0,0,0,.22)" stroke-width="4" fill="none" stroke-linecap="round"/>`;         // the nose
    s += `<path class="mth" d="M150 164 Q170 160 190 164" stroke="#5a2a22" stroke-width="6" fill="none" stroke-linecap="round"/><path class="mthS" opacity="0" d="M150 164 Q172 168 192 156" stroke="#5a2a22" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    /* ep4: the eyes under BOTH pairs (hidden until both are off: st.eyes) — small, deadpan, a little tired */
    s += `<g class="bgEyes" opacity="0"><ellipse cx="141" cy="121" rx="12" ry="7.5" fill="#FBF8F0"/><ellipse cx="199" cy="121" rx="12" ry="7.5" fill="#FBF8F0"/><circle cx="143" cy="122" r="5" fill="#1b1b1b"/><circle cx="201" cy="122" r="5" fill="#1b1b1b"/><path d="M127 122 Q141 109 155 122Z M185 122 Q199 109 213 122Z" fill="${sk}"/><path d="M128 121 L154 121 M186 121 L212 121" stroke="rgba(40,20,10,.45)" stroke-width="3" stroke-linecap="round"/></g>`;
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
    p = { upper: q(".upper"), head: q(".head"), legL: q(".bgLegL"), legR: q(".bgLegR"), sh1: q(".sh1"), sh2: q(".sh2"), eyes: q(".bgEyes"), tfL: q(".tfL"), tfR: q(".tfR"), mth: q(".mth"), mthS: q(".mthS"), brw: q(".brw"),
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
    /* ep4: st.sh2 / st.noSh2 (the second pair underneath), st.eyes (the eyes under both), st.sit (px: the upper body drops onto a seat, the legs hide: the scene draws the shins) */
    if (p.sh2) { const s2 = st.sh2 || [0, 0, 0]; sA(p.sh2, "transform", `translate(${f1(s2[0])} ${f1(s2[1])}) rotate(${f1(s2[2])} 170 120)`); sA(p.sh2, "opacity", st.noSh2 ? 0 : 1); }
    if (p.eyes) sA(p.eyes, "opacity", st.eyes ? 1 : 0);
    if (p.tfL) { sA(p.tfL, "opacity", st.tuftL || 0); sA(p.tfR, "opacity", st.tuftR || 0); }   /* ep4 V2 (default off: older episodes unchanged) */
    if (st.sit != null) { sA(p.upper, "transform", `translate(0 ${f1(-(st.bob || 0) + st.sit)}) rotate(${f1(st.lean || 0)} 170 470)`); sA(p.legL, "opacity", st.sit ? 0 : 1); sA(p.legR, "opacity", st.sit ? 0 : 1); }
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
  /* ================= ep2: the THIRD bad guy (BG3), "the investor" =================
     Same all-black family as BG, a DIFFERENT silhouette: very tall and SKINNY, narrow shoulders, a long black leather coat to the knees,
     slicked-back black hair, narrow rectangular sunglasses, a toothpick, pointed shoes. The coat OPENS like a watch dealer's (st.open
     0 … 1: the flaps swing out with his hands, a dark-red lining with clippers hanging inside). The shades can slide down his nose
     (st.peek 0 … 1) so his eyes show for a look (st.look / st.lookY move the pupils). Box 300 × 870, feet at y 860.
     BG3.el(id, x, y) · BG3.pose(box, st) st = { on, x, y, s, flip, bob, lean, head, headX, headY, open, peek, look, lookY, pick (toothpick
     wobble, deg), sit (px: the upper body drops onto a seat; legs hidden: the scene draws them), coat (seated coat length), needL / needR (arm length, default 250), browUp, handL / handR ([x, y] local, override), legL, legR } */
  const B3 = { skin: "#D7A47E", coat: "#17171A", coat2: "#24242A", lining: "#6E1F25", pants: "#141416", shoe: "#0A0A0B", hair: "#0E0E10" };
  const CX = 150;
  const clip3 = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -26 V-8" stroke="#8E979D" stroke-width="3"/><rect x="-11" y="-8" width="22" height="46" rx="8" fill="#C9CED3"/><rect x="-11" y="22" width="22" height="16" rx="6" fill="#2B3036"/><rect x="-12" y="-14" width="24" height="9" rx="2" fill="#E7C266"/><rect x="-3" y="6" width="6" height="10" rx="3" fill="#C8343B"/></g>`;
  function svg3(id) {
    const sk = B3.skin;
    const legs = `<ellipse cx="${CX}" cy="862" rx="62" ry="10" fill="rgba(0,0,0,.16)"/>
      <g class="b3Legs"><g class="b3LegL"><rect x="${CX - 30}" y="600" width="22" height="250" rx="9" fill="${B3.pants}"/><path d="M${CX - 34} 846 Q${CX - 64} 850 ${CX - 70} 860 L${CX - 8} 860 L${CX - 8} 844Z" fill="${B3.shoe}"/></g>
      <g class="b3LegR"><rect x="${CX + 8}" y="600" width="22" height="250" rx="9" fill="${B3.pants}"/><path d="M${CX + 34} 846 Q${CX + 64} 850 ${CX + 70} 860 L${CX + 8} 860 L${CX + 8} 844Z" fill="${B3.shoe}"/></g></g>`;
    /* the inside of the coat: the dark shirt + the lining panels with the clippers (hidden under the closed flaps) */
    const inner = `<path d="M${CX - 50} 214 L${CX + 50} 214 L${CX + 56} 660 L${CX - 56} 660Z" fill="#1E1E22"/>
      <clipPath id="${id}Lc"><path class="b3CpL"/><path class="b3CpR"/></clipPath>
      <g class="b3Lin" clip-path="url(#${id}Lc)" opacity="0"><path d="M${CX - 112} 250 L${CX - 30} 222 L${CX - 26} 650 L${CX - 118} 646Z" fill="${B3.lining}"/><path d="M${CX + 112} 250 L${CX + 30} 222 L${CX + 26} 650 L${CX + 118} 646Z" fill="${B3.lining}"/>
      ${[[-92, 300, -6], [-58, 300, 4], [-92, 420, 5], [-58, 420, -4], [-80, 540, 2], [92, 300, 6], [58, 300, -4], [92, 420, -5], [58, 420, 4], [80, 540, -2]].map(([dx, y, r]) => clip3(CX + dx, y, r)).join("")}</g>
      <path d="M${CX - 14} 214 L${CX} 250 L${CX + 14} 214Z" fill="#F2EFE6" opacity=".14"/>`;
    const flap = (sg) => `<path class="b3Fl${sg < 0 ? "L" : "R"}" fill="${B3.coat}"/><path class="b3Lp${sg < 0 ? "L" : "R"}" fill="${B3.coat2}"/>`;
    const arm = (sg) => `<g class="b3Arm${sg < 0 ? "L" : "R"}"><path class="ua" fill="none" stroke="${B3.coat}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><circle class="hd" r="15" fill="${sk}"/></g>`;
    const neck = `<rect x="${CX - 15}" y="150" width="30" height="64" fill="${sk}"/><path d="M${CX - 26} 196 L${CX} 226 L${CX + 26} 196 L${CX + 34} 214 L${CX} 240 L${CX - 34} 214Z" fill="${B3.coat2}"/>`;
    const head = `<g class="b3Head"><ellipse cx="${CX - 40}" cy="116" rx="9" ry="13" fill="${sk}"/><ellipse cx="${CX + 40}" cy="116" rx="9" ry="13" fill="${sk}"/>
      <path d="M${CX - 40} 92 Q${CX - 42} 52 ${CX} 50 Q${CX + 42} 52 ${CX + 40} 92 L${CX + 38} 140 Q${CX + 30} 172 ${CX} 176 Q${CX - 30} 172 ${CX - 38} 140Z" fill="${sk}"/>
      <path d="M${CX - 30} 150 Q${CX} 178 ${CX + 30} 150 Q${CX + 24} 168 ${CX} 170 Q${CX - 24} 168 ${CX - 30} 150Z" fill="rgba(60,40,30,.14)"/>
      <path d="M${CX - 44} 96 Q${CX - 48} 40 ${CX + 4} 34 Q${CX + 50} 34 ${CX + 46} 92 Q${CX + 40} 66 ${CX + 18} 62 Q${CX - 14} 60 ${CX - 34} 70 Q${CX - 42} 78 ${CX - 44} 96Z" fill="${B3.hair}"/>
      <path d="M${CX - 22} 46 Q${CX + 6} 38 ${CX + 30} 48" stroke="rgba(255,255,255,.28)" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g class="b3Brw"><path d="M${CX - 32} 90 L${CX - 8} 94 M${CX + 32} 90 L${CX + 8} 94" stroke="#141414" stroke-width="5" stroke-linecap="round"/></g>
      <g class="b3Eyes"><ellipse cx="${CX - 17}" cy="108" rx="9" ry="6" fill="#fff"/><ellipse cx="${CX + 17}" cy="108" rx="9" ry="6" fill="#fff"/><g class="b3Pup"><circle cx="${CX - 17}" cy="108" r="4" fill="#1b1b1b"/><circle cx="${CX + 17}" cy="108" r="4" fill="#1b1b1b"/></g></g>
      <g class="b3Sh"><rect x="${CX - 36}" y="98" width="30" height="18" rx="4" fill="#0B0B0C"/><rect x="${CX + 6}" y="98" width="30" height="18" rx="4" fill="#0B0B0C"/><path d="M${CX - 6} 104 H${CX + 6} M${CX - 36} 103 L${CX - 44} 100 M${CX + 36} 103 L${CX + 44} 100" stroke="#0B0B0C" stroke-width="4"/><path d="M${CX - 30} 102 L${CX - 22} 102" stroke="rgba(255,255,255,.4)" stroke-width="3" stroke-linecap="round"/></g>
      <path d="M${CX} 112 Q${CX + 5} 128 ${CX + 1} 134" stroke="rgba(0,0,0,.22)" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path class="b3M" d="M${CX - 14} 150 Q${CX} 147 ${CX + 14} 149" stroke="#5a2a22" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g class="b3Pick"><path d="M${CX + 10} 149 L${CX + 46} 138" stroke="#E2C48E" stroke-width="4" stroke-linecap="round"/></g></g>`;
    /* r3: the arms are no longer inside b3Body, so the seated coat fold (a vertical scale) never squashes an arm */
    return `${legs}<g class="b3Up"><g class="b3Body">${inner}${flap(-1)}${flap(1)}<path d="M${CX - 56} 640 L${CX + 56} 640" stroke="rgba(255,255,255,.05)" stroke-width="4"/></g>${arm(-1)}${arm(1)}${neck}${head}</g>`;
  }
  const el3 = (id, x, y) => `<div class="pp bg3" id="${id}" style="left:${x - 150}px;top:${y - 860}px;width:300px;height:870px;transform-origin:150px 860px"><svg width="300" height="870" viewBox="0 0 300 870" overflow="visible" xmlns="http://www.w3.org/2000/svg">${svg3(id)}</svg></div>`;
  const cache3 = new WeakMap();
  const parts3 = (box) => { let p = cache3.get(box); if (p) return p; const q = (c) => box.querySelector("." + c);
    p = { up: q("b3Up"), body: q("b3Body"), legs: q("b3Legs"), legL: q("b3LegL"), legR: q("b3LegR"), head: q("b3Head"), sh: q("b3Sh"), pup: q("b3Pup"), brw: q("b3Brw"), pick: q("b3Pick"), lin: q("b3Lin"), cp: { L: q("b3CpL"), R: q("b3CpR") },
      fl: { L: q("b3FlL"), R: q("b3FlR") }, lp: { L: q("b3LpL"), R: q("b3LpR") }, arm: { L: q("b3ArmL"), R: q("b3ArmR") } };
    for (const s of ["L", "R"]) { const g = p.arm[s]; p.arm[s] = { ua: g.querySelector(".ua"), hd: g.querySelector(".hd") }; }
    cache3.set(box, p); return p; };
  function pose3(box, st) {
    const p = parts3(box), L = lerp2;
    const tr = `translate(${f1(st.x || 0)}px,${f1(st.y || 0)}px) scale(${f1((st.flip ? -1 : 1) * (st.s || 1))},${f1(st.s || 1)})`;
    if (box.__tr !== tr) { box.style.transform = tr; box.__tr = tr; }
    const vis = st.on === false ? "hidden" : "visible"; if (box.__v !== vis) { box.style.visibility = vis; box.__v = vis; } if (st.on === false) return;
    sA(p.up, "transform", `translate(0 ${f1(-(st.bob || 0) + (st.sit || 0))}) rotate(${f1(st.lean || 0)} ${CX} 600)`);
    sA(p.legs, "opacity", st.sit ? 0 : 1);
    /* seated: the long coat folds onto the lap (the body below the collar is shortened to 0.72), the knees come up in front (the episode's shins) */
    /* r3: st.coat = how much of the coat shows below the collar when seated (default 0.72; the sofa pose uses ~0.52: the hem ends at the lap) */
    sA(p.body, "transform", st.sit ? `translate(0 214) scale(1 ${st.coat || 0.72}) translate(0 -214)` : "");
    sA(p.legL, "transform", `rotate(${f1(st.legL || 0)} ${CX - 19} 600)`); sA(p.legR, "transform", `rotate(${f1(st.legR || 0)} ${CX + 19} 600)`);
    sA(p.head, "transform", `translate(${f1(st.headX || 0)} ${f1(st.headY || 0)}) rotate(${f1(st.head || 0)} ${CX} 160)`);
    sA(p.sh, "transform", `translate(0 ${f1(14 * (st.peek || 0))})`);
    sA(p.pup, "transform", `translate(${f1(st.look || 0)} ${f1(st.lookY || 0)})`);
    sA(p.brw, "transform", `translate(0 ${f1(-(st.browUp || 0))})`);
    sA(p.pick, "transform", `rotate(${f1(st.pick || 0)} ${CX + 10} 149)`);
    const o = Math.max(0, Math.min(1, st.open || 0));
    sA(p.lin, "opacity", o > 0.02 ? 1 : 0);
    for (const s of ["L", "R"]) {
      const sg = s === "L" ? -1 : 1, S0 = [CX + sg * 50, 222];
      const H = st["hand" + s] || [L(CX + sg * 58, CX + sg * 150, o), L(470, 330, o)];
      /* the flap: collar → shoulder → (the hand pulls the front edge out) → the hem; the lapel follows the inner edge */
      const inX = L(CX + sg * 4, CX + sg * 112, o), hemIn = [L(CX + sg * 2, CX + sg * 116, o), L(656, 640, o)], hemOut = [L(CX + sg * 70, CX + sg * 150, o), L(660, 650, o)];
      const d = `M${CX + sg * 10} 200 L${S0[0] + sg * 6} 214 Q${CX + sg * 68} 400 ${f1(hemOut[0])} ${f1(hemOut[1])} L${f1(hemIn[0])} ${f1(hemIn[1])} Q${f1(L(inX, H[0], 0.5 * o))} ${f1(L(450, H[1] + 40, o))} ${f1(L(CX + sg * 6, inX, o))} 240Z`;
      sA(p.fl[s], "d", d);
      /* ep2 r4 (owner: "the clippers show before the coat opens and still after it closes"): the lining is CLIPPED to the open gap,
         the area between the centre line and this flap's inner edge (the same curve as the flap), so it only shows where the flap has
         swung away; at open 0 the gap is a 2–6 px sliver with no lining in it. Pure function of st.open (seek-safe). */
      sA(p.cp[s], "d", `M${CX} 196 L${CX + sg * 10} 200 L${f1(L(CX + sg * 6, inX, o))} 240 Q${f1(L(inX, H[0], 0.5 * o))} ${f1(L(450, H[1] + 40, o))} ${f1(hemIn[0])} ${f1(hemIn[1])} L${CX} ${f1(hemIn[1])}Z`);
      sA(p.lp[s], "d", `M${CX + sg * 10} 200 L${CX + sg * 34} 214 L${f1(L(CX + sg * 18, inX + sg * 26, o))} 330 L${f1(L(CX + sg * 6, inX, o))} 250Z`);
      /* the sleeve: shoulder → elbow (bent out) → the hand at the coat's front edge */
      const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = st["need" + s] || 250, bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6;
      let nx = dy / len, ny = -dx / len; if (nx * sg < 0) { nx = -nx; ny = -ny; }
      const ex = (S0[0] + H[0]) / 2 + nx * bend, ey = (S0[1] + H[1]) / 2 + ny * bend;
      sA(p.arm[s].ua, "d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
      sA(p.arm[s].hd, "transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    }
  }
  window.CAST = { LOOK, BGL, BG: { el, pose, svg, headSvg, parts, SHL, SHR }, BG3: { el: el3, pose: pose3, LOOK: B3 } };
})();
