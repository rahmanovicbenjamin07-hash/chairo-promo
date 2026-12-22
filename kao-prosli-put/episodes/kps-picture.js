/* episodes/kps-picture.js: the shop (Z.picture), a pure function of t. Emir in the seat at x 0, Kenan behind it at KX. The archive + the drawer: lib/arhiva.js. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, txt, svgAt, setA, setT, setO, byId, INK, GOLD, CHROME, CHROME2, planks, zArm, drawArm, shoulder, S, cam, mixC } = W;
  const L = CAST.LOOK, FY = 640, SIT = 60, KX = 150, KY = 622, PI = Math.PI, sin = Math.sin, d2 = c.day2;
  const pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0);
  const talkN = (W.tk = (t, id) => (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) : 0));
  const headC = (x, y, st, s = 1) => { const a = (st.lean || 0) * PI / 180, dy = 106 - 300; return [x + (st.x || 0) + s * (-dy * sin(a) + (st.headX || 0)), y + (st.y || 0) + s * (300 - 432 + dy * Math.cos(a) - (st.bob || 0) + (st.sit || 0) + (st.headY || 0))]; };
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`;
  /* ---- props ---- */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22";
  const trimmer = () => `${rect(-15, -16, 30, 70, "#2B3036", 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`;
  const comb = () => rect(-6, -62, 12, 70, "#2B2C30", 5) + Array.from({ length: 9 }, (_, i) => rect(-20, -58 + i * 6, 16, 3, "#2B2C30", 1)).join("");
  /* scissors: the pivot at 0 0, blades up, finger rings under it (inside the hand) */
  const blade = (k) => `<path d="M${-3 * k} 12 L${-6 * k} -46 Q${-1 * k} -52 ${3 * k} -44 L${5 * k} 8Z" fill="${CHROME}" stroke="#7C868C" stroke-width="1.6"/><circle cx="${9 * k}" cy="26" r="9" fill="none" stroke="${INK}" stroke-width="6"/>`;
  const scis = (id) => `<g id="${id}a">${blade(1)}</g><g id="${id}b">${blade(-1)}</g>${circ(0, 0, 3.4, "#7C868C")}`;
  const chairBack = (n) => g(`hr${n}`, rect(-50, 320, 100, 58, LEATHER, 24) + rect(-18, 350, 36, 40, CHROME2, 6)) + `<rect id="bo${n}" x="-128" y="378" width="256" height="216" rx="44" fill="${LEATHER}"/><rect id="bi${n}" x="-104" y="398" width="208" height="174" rx="32" fill="${LEATH2}"/>`;
  const chairFront = (n) => rect(-134, 566, 268, 48, LEATHER, 22) + rect(-134, 596, 268, 18, LEATH2, 8) + g(`al${n}`, rect(-166, 494, 42, 104, LEATHER, 18) + rect(-172, 484, 54, 18, CHROME, 9)) + g(`ar${n}`, rect(124, 494, 42, 104, LEATHER, 18) + rect(118, 484, 54, 18, CHROME, 9)) + rect(-28, 614, 56, 40, CHROME, 8) + ell(0, 668, 130, 22, CHROME2) + ell(0, 660, 130, 18, CHROME);
  const shins = (col, y0 = 566) => [-1, 1].map((q) => { const x0 = q < 0 ? -40 : 10; return rect(x0, y0, 30, 636 - y0 + 8, col, 12) + ell(x0 + 15 + q * 4, 646, 21, 10, "#1c1c1c"); }).join("");
  const capeD = (y) => { const Y = (v) => f1(y + v); return `M-38 ${Y(172)} Q-92 ${Y(186)} -112 ${Y(226)} Q-146 ${Y(252)} -150 ${Y(300)} L-142 ${Y(340)} Q-100 ${Y(328)} -72 ${Y(346)} Q-36 ${Y(332)} 0 ${Y(348)} Q36 ${Y(332)} 72 ${Y(346)} Q100 ${Y(328)} 142 ${Y(340)} L150 ${Y(300)} Q146 ${Y(252)} 112 ${Y(226)} Q92 ${Y(186)} 38 ${Y(172)} Q0 ${Y(190)} -38 ${Y(172)}Z`; };
  const YS = FY - 432 + SIT, cape = (col) => `<path d="${capeD(YS)}" fill="${col}"/><path d="M-70 ${YS + 226} Q-84 ${YS + 280} -72 ${YS + 336} M70 ${YS + 226} Q84 ${YS + 280} 72 ${YS + 336} M0 ${YS + 240} Q-6 ${YS + 290} 0 ${YS + 338}" stroke="rgba(0,0,0,.10)" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-40 ${YS + 170} Q0 ${YS + 192} 40 ${YS + 170} L43 ${YS + 187} Q0 ${YS + 209} -43 ${YS + 187}Z" fill="rgba(255,255,255,.38)"/>`;
  /* ---- the shop: a window to the street behind the chair (snow in January), the tool shelf by Kenan ---- */
  const WN = { x: -184, y: -60, w: 238, h: 400 }, SH = { x: 206, y: 372 };
  const street = (x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${rect(0, 0, w, h, "#BFE1F0")}<g id="skyW" opacity="0">${rect(0, 0, w, h, "#D3DEE6")}</g>${[[0, 0.42, "#D9B8A0", 0.2], [0.4, 0.32, "#C7CFC4", 0.28], [0.68, 0.4, "#E2D2B4", 0.16]].map(([a, b, col, d]) => rect(a * w, d * h, b * w, h, col) + [0, 1, 2, 3].map((r) => [0, 1].map((q) => rect(a * w + 12 + q * b * w / 2, d * h + 26 + r * 70, b * w / 2 - 22, 40, "rgba(40,50,70,.26)", 4)).join("")).join("")).join("")}${rect(0, h * 0.84, w, h * 0.16, "#A3A7AB")}<g id="snowW" opacity="0">${[[0, 0.42, 0.2], [0.4, 0.32, 0.28], [0.68, 0.4, 0.16]].map(([a, b, d]) => rect(a * w - 3, d * h - 9, b * w + 6, 15, "#FFFFFF", 7)).join("")}${rect(0, h * 0.82, w, h * 0.18, "#F4F7FA", 4)}${Array.from({ length: 26 }, (_, i) => circ(0, 0, 3 + (i % 3), "#fff", `id="sn${i}"`)).join("")}</g></svg>`;
  function wall() {
    let s = rect(-2400, -2000, 4800, 2640, "#ECE5D8"); for (let x = 74; x < 1400; x += 34) s += rect(x, -900, 20, 1510, x % 68 > 33 ? "#D9C3A2" : "#CDB492");
    s += rect(-2400, 600, 4800, 40, "#CFC6B6") + rect(WN.x - 14, WN.y - 14, WN.w + 28, WN.h + 28, "#8E6A45", 8) + street(WN.x, WN.y, WN.w, WN.h) + rect(WN.x + WN.w / 2 - 5, WN.y, 10, WN.h, "#8E6A45") + rect(WN.x - 24, WN.y + WN.h + 8, WN.w + 48, 16, "#7A5737", 5);
    s += rect(-420, 40, 150, 190, "#F7F3E8", 8) + rect(-408, 52, 126, 166, "#2E7A78", 5) + circ(-345, 130, 38, GOLD);
    s += rect(SH.x, 228, 230, 12, "#8E6A45", 5) + rect(SH.x + 12, 166, 26, 62, "#2E7A78", 8) + rect(SH.x + 18, 154, 14, 14, INK, 3) + rect(SH.x + 46, 180, 30, 48, "#C8343B", 8) + rect(SH.x + 86, 160, 26, 68, "#E0A93A", 7);
    return s;
  }
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58" };
  W.SET.shop = () => [
    { Z: 1000, html: svgAt(-2400, -2000, 4800, 2640, g("sWall", wall())) },
    { Z: 1000, html: svgAt(-2400, 560, 4800, 900, planks(600, 1400, 640, FLOOR) + ell(0, 664, 170, 22, "rgba(60,35,15,.16)")) },
    { Z: 1000, html: svgAt(100, 300, 500, 400, rect(SH.x, SH.y, 260, 14, "#8E6A45", 5) + rect(SH.x, SH.y + 14, 260, 5, "#6E5033", 2) + g("shPh", rect(0, -9, 62, 9, "#141414", 4) + rect(3, -9, 56, 2.6, "#5c5c60", 1), `transform="translate(${SH.x + 6} ${SH.y})"`) + g("shCl", trimmer(), `transform="translate(${SH.x + 150} ${SH.y - 15}) rotate(90)"`) + g("shSc", scis("s3"), `opacity="0" transform="translate(${SH.x + 98} ${SH.y - 11}) rotate(78)"`)) },
    { Z: 1000, html: P2.el("ken", L.kenan, KX, KY) },
    { Z: 1000, html: svgAt(-200, 100, 600, 700, g("chB", chairBack("a") + chairFront("a"))) },
    { Z: 1000, html: P2.el("emi", L.emir, 0, FY) },
    { Z: 1000, html: svgAt(-300, 100, 900, 700, g("chF", chairFront("b") + shins(L.emir.pants) + g("cpR", cape("#C8343B")) + g("cpB", cape("#3F6FB0")) + g("chK", chairBack("k"), `opacity="0"`))) },
    { Z: 1000, html: svgAt(-300, -100, 900, 900, g("drW", "") + zArm("eH", "#B52D35", S.a, 34) + g("kCl", trimmer()) + g("kSc", scis("s1")) + g("kPh", rect(-15, -44, 30, 58, "#141414", 6) + rect(-12, -41, 24, 52, "#3a3a3e", 4)) + g("kCo", comb()) + g("kS2", scis("s2")) + zArm("kL", L.kenan.shirt, S.b, 30) + zArm("kR", L.kenan.shirt, S.b, 30) + g("clumps", Array.from({ length: 9 }, (_, i) => `<g id="hc${i}">${path("M-20 3 Q-23 -12 -7 -13 Q3 -20 13 -10 Q25 -7 20 7 Q8 15 -5 10 Q-17 13 -20 3Z", "#5B3A22")}${line("M-11 -3 Q-3 -8 5 -3", "rgba(255,255,255,.2)", 2.5)}</g>`).join(""))) },
  ];
  /* ---- camera ---- */
  const track = (t, keys) => { let C0 = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, C1, d, f] = keys[i]; if (t < a) break; C0 = mixC(C0, C1, E(a, a + d, t, f || e3)); } return C0; };
  const S0 = cam(56, 414, 2.42), S1 = cam(54, 410, 2.54), KEN = cam(150, 296, 4.3), EMI = cam(26, 392, 2.95);
  const FH = [KX, KY - 432 + 60];   // the forehead (the drawer's centre)
  function shopCam(t) {
    if (t < c.back) { const C0 = track(t, [[0, S0], [0.02, S1, c.usA, lin], [c.usA, KEN, 0.34], [c.usA + 0.4, cam(150, 293, 4.45), 1.4, lin]]); return C0; }
    if (t < d2) return track(t, [[0, cam(150, 293, 4.45)], [c.back + 0.02, S0, 0.36], [LS("l12") - 0.1, cam(76, 372, 2.75), 0.5], [LS("l13") - 0.08, cam(100, 366, 2.85), 0.32], [c.lean, cam(44, 384, 2.75), 0.4], [LE("l14") + 0.06, cam(56, 398, 2.55), 0.5], [LS("l15"), cam(58, 392, 2.72), 2.6, lin], [LS("l17") - 0.08, cam(110, 356, 2.95), 0.36], [c.spin - 0.06, cam(6, 408, 2.5), 0.34], [LS("l18") - 0.12, cam(8, 394, 3.1), 0.4], [LS("l19") - 0.05, cam(120, 380, 2.6), 0.36], [c.phUp - 0.05, cam(104, 652, 2.0), 0.42]]);
    return track(t, [[0, S0], [d2 + 0.02, S1, 2.8, lin], [c.creep2 - 0.1, cam(112, 350, 3.0), 0.3], [c.ph2, cam(104, 652, 2.0), 0.34], [c.ph2D - 0.02, cam(24, 392, 2.95), 0.34], [LS("l26") - 0.06, cam(120, 372, 2.62), 0.34], [LE("l27"), cam(30, 394, 2.8), 0.4], [LS("l28"), cam(30, 392, 2.92), 1.4, lin], [c.cta, cam(56, 414, 2.42), 0.8]]);
  }
  function shot(t) {
    let C0 = shopCam(t); W.near = 190;
    const p = t > c.din && t < c.back ? ARH.PUSH(t) : 0;
    if (p > 0) { const k0 = 1000 / (1000 - C0.z), k = k0 * Math.pow(72 / k0, p), q = clamp(p * 1.6); const fy = 960 + k0 * (FH[1] - C0.y); C0 = cam(FH[0] - (FH[0] - C0.x) * k0 / k * (1 - q), FH[1] - (fy - 960) / k * (1 - q), k); W.near = 1; }
    return { s: "shop", C: C0 };
  }
  /* ---- the scissors' pulse ---- */
  const ALL = c.snips.concat(c.sn).sort((a, b) => a - b);
  const open = (t) => { let o = 1; for (const a of ALL) if (t > a - 0.02 && t < a + 0.12) o = Math.min(o, Math.abs(t - a) < 0.03 ? 0 : (t - a - 0.03) / 0.09); return clamp(o); };
  /* ---- figures ---- */
  const base = (t, ph, o) => Object.assign({ bob: 1.2 * sin(t * 1.9 + ph), head: 1.1 * sin(t * 1.1 + ph * 2), blink: blink(t, ph), look: 0, lookY: 0, mood: "calm" }, o);
  const cutT = (t) => t >= c.spin && t < c.spinE;
  function kenAt(t) {
    const o = base(t, 2.1, { noL: 1, noR: 1, mood: "warm", look: -7, lookY: 5, head: -4 });
    const us = (a, b) => E(a, a + 0.1, t, eo) * (1 - E(b, b + 0.12, t, eo));
    if (t < c.din + 1.3 && t >= c.usA) { const u = us(c.usA, 99); return Object.assign(o, { mood: "flat2", look: lerp(-7, 0, u), lookY: lerp(5, 0, u), head: lerp(-4, 0, E(c.usA, c.din, t, e3)), bob: 0, blink: 0 }); }
    if (inW(t, c.dout - 0.1, c.back + 0.6)) { const q = E(c.back + 0.22, c.back + 0.5, t, e3); return Object.assign(o, { mood: q > 0.5 ? "warm" : "flat2", look: -7 * q, lookY: 5 * q, head: -4 * q, bob: -5 * pulse(t, c.back, 0.14), blink: 0 }); }
    if (inW(t, LS("l12"), c.lean)) return Object.assign(o, { mood: t < c.worry ? "warm" : "nervous", head: lerp(-4, 0, E(c.creep - 0.2, c.creep, t, e3)), look: t < c.worry ? -7 : lerp(-7, -4, E(c.worry, c.worry + 0.12, t, eo)), lookY: 3, bob: 0, blink: 0, wide: 1 + 0.14 * E(c.worry, c.worry + 0.14, t, eo), headY: -3 * pulse(t, c.worry, 0.2), sweat: E(c.sweat, c.sweatE, t, lin), sweatS: 1.55 });
    if (inW(t, c.lean, LS("l17") - 0.05)) return Object.assign(o, { mood: t > LS("l15") ? "calm" : "uneasy", wide: 1 + 0.14 * (1 - E(LS("l14") + 0.3, LS("l14") + 0.5, t, e3)), look: lerp(-4, -9, E(c.lean, c.lean + 0.2, t, e3)), lookY: 5, head: -6 + (t > LS("l15") ? 2 * talkN(t, "l15") : 0), blink: inW(t, c.freeze, LS("l15")) ? 0 : o.blink });
    if (inW(t, LS("l17") - 0.05, c.spin)) return Object.assign(o, { mood: "smirk", look: -6, lookY: 3, head: 2 + 1.5 * talkN(t, "l17") });
    if (cutT(t)) return Object.assign(o, { mood: "cool", look: -8, lookY: 5, head: -4 + 3 * E(c.rot, c.k2, t, e3) - 3 * E(c.swap, c.sn[0], t, e3), blink: 0 });
    if (inW(t, LS("l18") - 0.1, c.grab)) return Object.assign(o, { mood: "smirk" });
    if (inW(t, c.grab, c.phUp)) return Object.assign(o, { mood: "smirk", look: lerp(-6, 8, pulse(t, c.grab, 0.6)), lookY: 5, head: 2 });
    if (inW(t, c.phUp, d2)) return Object.assign(o, { mood: "warm", look: -3, lookY: 9, head: -4 });
    if (inW(t, c.creep2 - 0.1, c.ph2)) return Object.assign(o, { mood: "cool", look: -7 * (1 - E(c.creep2, c.creep2 + 0.12, t, eo)), lookY: t < c.fing - 0.1 ? -4 : 0, head: 0, bob: 0, blink: 0 });
    if (inW(t, c.ph2, c.ph2D)) return Object.assign(o, { mood: "warm", look: 3, lookY: 9, head: 3 });
    if (inW(t, c.ph2D, LE("l27"))) return Object.assign(o, { mood: "cool", look: -7, lookY: 4, head: -2 + 1.4 * (talkN(t, "l26") + talkN(t, "l27")) });
    if (inW(t, LE("l27"), c.clip4)) return Object.assign(o, { mood: "stunned", look: -8, lookY: 4, head: -6, blink: 0 });
    if (t >= c.clip4) return Object.assign(o, { mood: "smirk" });
    return o;
  }
  function emAt(t) {
    const o = base(t, 0.6, { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "warm", look: 4, lookY: -2 });
    const settle = (a) => ({ mood: "closed", headY: 5 * E(a + 0.1, a + 0.45, t, e3), sit: SIT + 4 * E(a + 0.2, a + 0.5, t, e3), head: -3 * E(a + 0.1, a + 0.5, t, e3) + 1.2 * sin(t * 1.1), blink: 0 });
    const l2 = LS("l2"), l23 = LS("l23");
    if (t < l2) return Object.assign(o, { look: 7, lookY: -5, head: 3 }); if (t < LS("l12")) return Object.assign(o, settle(l2));
    if (t < c.lean) return Object.assign(o, settle(l2), { mood: "half", look: 9, lookY: -4, head: lerp(settle(l2).head, 4, E(LS("l12"), LS("l12") + 0.28, t, e3)) + 2 * talkN(t, "l12"), turn: 0.2 * E(LS("l12"), LS("l12") + 0.28, t, e3) });
    if (t < LS("l17")) { const q = E(c.lean, c.lean + 0.3, t, e3), b = E(LS("l15") - 0.2, LS("l15") + 0.1, t, e3); return Object.assign(o, { mood: t < c.freeze ? "warm" : t < LS("l16") ? "stunned" : "surprised", look: 9, lookY: -5, turn: 0.3, lean: 7 * q * (1 - 0.6 * b), head: 6 * q + 2 * (talkN(t, "l14") + talkN(t, "l16")), blink: inW(t, c.freeze, LS("l15")) ? 0 : o.blink }); }
    if (t < c.spin) return Object.assign(o, { mood: "surprised", look: 9, lookY: -5, turn: 0.25, head: 4 });
    if (cutT(t)) return Object.assign(o, { mood: t < c.sn[2] ? "closed" : "warm", blink: 0, look: 0, lookY: 0, bob: 0, head: 0 });
    if (t < d2) { const u = t - LS("l18"); return Object.assign(o, { mood: t < LS("l19") ? "joy" : "warm", look: t < LS("l19") ? 2 : 6, lookY: t < LS("l19") ? 1 : -2, turn: t < LS("l19") ? 0.6 * sin(clamp(u / 1.5) * 2 * PI) : 0.1, head: t < LS("l19") ? 5 * sin(clamp(u / 1.5) * 2 * PI) : 0 }); }
    if (t < l23) return Object.assign(o, { look: 7, lookY: -5, head: 3 }); if (t < LS("l25") - 0.06) return Object.assign(o, settle(l23));
    if (t < LS("l27")) return Object.assign(o, { mood: t < LE("l25") + 0.1 ? "stunnedS" : "surprised", wide: 1.12, look: 7, lookY: -5, turn: 0.25, head: 5 + 2 * talkN(t, "l25"), bob: 5 * pulse(t, LS("l25") - 0.06, 0.24), blink: 0 });
    if (t < LE("l27")) return Object.assign(o, { mood: "warm", look: 6, lookY: -4, turn: 0.15, head: 3 });
    const u = E(LE("l27") + 0.12, LE("l27") + 0.3, t, e3); return Object.assign(o, { mood: t < LS("l28") ? "stunned" : t < c.clip4 ? "stunned" : "warm", look: lerp(6, -3, u), lookY: lerp(-4, -9, u), head: lerp(3, -5, u) + 1.5 * talkN(t, "l28"), blink: 0 });
  }
  /* Emir's head at an angle: face slides round and is clipped by the head, ears + nose go with it, hair = CAST.hairAt */
  let hKey = "", T0 = null;
  function turnHead(ang, ca, sa, t, day2) {
    const box = byId("emi"); if (!T0) { const f = box.querySelector(".facemv"), wr = document.createElementNS("http://www.w3.org/2000/svg", "g"); f.parentNode.insertBefore(wr, f); wr.appendChild(f); T0 = { wr, f, e: box.querySelector(".ears"), c: [...box.querySelectorAll(".ears circle")] };
      box.querySelector("svg").insertAdjacentHTML("afterbegin", `<defs><clipPath id="emClip"><circle cx="80" cy="106" r="60"/></clipPath></defs>`); T0.e.insertAdjacentHTML("beforeend", `<circle id="emNose" cx="80" cy="116" r="9" fill="${S.a}" opacity="0"/>`); }
    const on = Math.abs(ang) > 0.01 && ang > -359.99;
    if (on) { T0.wr.setAttribute("clip-path", "url(#emClip)"); T0.f.setAttribute("transform", `translate(${f1(80 + 60 * sa)} 0) scale(${Math.max(0.02, ca).toFixed(3)} 1) translate(-80 0)`); } else T0.wr.removeAttribute("clip-path");
    T0.f.style.visibility = on && ca < 0.08 ? "hidden" : "";
    [[0, -1, 12, 58], [1, 1, 12, 58], [2, -1, 6, 60], [3, 1, 6, 60]].forEach(([i, s, r, d]) => { const x = 80 + s * d * ca; T0.c[i].setAttribute("cx", on ? f1(x) : s < 0 ? (i === 0 ? 22 : 20) : (i === 1 ? 138 : 140)); });
    setA("emNose", "opacity", on && Math.abs(sa) > 0.45 ? 1 : 0); setA("emNose", "cx", f1(80 + 57 * sa));
    /* what is clipped: the clipper stands still on Kenan's side, the head goes round under it: from az 44 to the side that faces him now */
    const cut = day2 || t < c.k1 ? 0 : t < c.rot ? 44 + 50 * E(c.k1, c.k1 + 0.3, t, e3) : 94 - ang, edge = !day2 && t >= c.swap ? 400 : cut, top = day2 ? 0 : c.sn.filter((q) => t >= q).length / 3;
    const key = `${ang.toFixed(1)}|${edge.toFixed(1)}|${top.toFixed(2)}`; if (key === hKey) return; hKey = key;
    byId("emHair").innerHTML = CAST.hairAt(ang, (az) => (edge <= 0 ? 0 : clamp((edge - az) / 14)), top, CAST.EMC);
  }
  /* ---- the frame ---- */
  const tool = (id, H, r, on = 1) => { setO(id, on ? 1 : 0); if (on) setT(id, `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)})`); };
  function poseShop(t, C) {
    const day2 = t >= d2, ks = kenAt(t), es = emAt(t); setO("snowW", day2 ? 1 : 0); setO("skyW", day2 ? 1 : 0);
    if (day2) for (let i = 0; i < 26; i++) { const y = ((i * 61) % 400 + (t - d2) * (52 + (i % 4) * 11)) % 410 - 5; setT(`sn${i}`, `translate(${f1((i * 83) % WN.w + 8 * sin(t * 1.3 + i))} ${f1(y)})`); }
    setO("cpR", day2 ? 0 : 1); setO("cpB", day2 ? 1 : 0);
    /* the turn: the chair and Emir go round ONCE, on one eased move, away from us and back. The head is a sphere: hair, ears and face go round it */
    const ang = cutT(t) ? -360 * E(c.rot, c.rotE, t, (x) => 0.5 - 0.5 * Math.cos(PI * x)) : 0, ar = ang * PI / 180, ca = Math.cos(ar), sa = sin(ar);
    P2.pose(byId("emi"), es); turnHead(ang, ca, sa, t, day2);
    { const wd = 256 * Math.abs(ca) + 58 * Math.abs(sa), X = -96 * sa, top = 378 + 34 * (1 - ca), h = 594 - top;
      for (const n of ["a", "k"]) { setA(`bo${n}`, "x", f1(X - wd / 2)); setA(`bo${n}`, "width", f1(wd)); setA(`bo${n}`, "y", f1(top)); setA(`bo${n}`, "height", f1(h)); setA(`bo${n}`, "rx", f1(Math.min(44, wd / 2.6))); const iw = Math.max(0, wd - 48 - 20 * Math.abs(sa)); setA(`bi${n}`, "x", f1(X - iw / 2)); setA(`bi${n}`, "width", f1(iw)); setA(`bi${n}`, "y", f1(top + 20)); setA(`bi${n}`, "height", f1(h - 42)); setA(`bi${n}`, "rx", f1(Math.min(32, iw / 2.6))); const hq = Math.max(0, ca); setO(`hr${n}`, hq > 0.02 ? 1 : 0); setT(`hr${n}`, `translate(${f1(X)} ${f1(top + 6)}) scale(${(0.4 + 0.6 * hq).toFixed(3)} ${hq.toFixed(3)}) translate(0 -384)`); }
      for (const n of ["a", "b"]) { setT(`al${n}`, `translate(${f1(145 * (1 - ca))} 0)`); setT(`ar${n}`, `translate(${f1(-145 * (1 - ca))} 0)`); }
      setO("chK", ca < 0 ? 1 : 0); }
    const src = [[62, 350, c.k1 + 0.1], [66, 340, c.k1 + 0.36], [68, 356, c.k2 + 0.02], [64, 346, c.k2 + 0.24], [-30, 312, c.sn[0]], [6, 302, c.sn[1]], [36, 312, c.sn[2]]];
    for (let i = 0; i < 9; i++) { const s = src[i], u = s ? (t - s[2]) / 0.62 : -1, on = u > 0 && u < 1; setO(`hc${i}`, on ? 1 : 0); if (on) { const dir = s[0] < 0 ? -1 : 1; setT(`hc${i}`, `translate(${f1(s[0] + dir * (26 + 70 * u))} ${f1(s[1] - 40 * u + 390 * u * u)}) rotate(${f1(dir * 160 * u)})`); } }
    /* Kenan's hands */
    P2.pose(byId("ken"), ks); const A = shoulder(KX, KY, 1, ks, 0), B = shoulder(KX, KY, 1, ks, 1), o1 = open(t), H = headC(0, FY, es), dx = H[0], dy = H[1] - 374;
    const stroke = (a) => { const u = ((t - a) % 0.92 + 0.92) % 0.92 / 0.92; return u < 0.6 ? e3(u / 0.6) : 1 - e3((u - 0.6) / 0.4); };
    let run = ALL.some((a) => Math.abs(t - a) < 0.95), k = run ? stroke(0) : 0; const frz = E(c.freeze, c.freeze + 0.14, t, eo) * (1 - E(LS("l17") - 0.2, LS("l17"), t, e3)), usQ = E(c.usA, c.usA + 0.2, t, e3) * (1 - E(c.back + 0.1, c.back + 0.3, t, e3));
    let HL = [48 + dx + 10 * k, 322 + dy - 26 * k - 34 * frz], HR = [108 + dx * 0.5, 360 + dy * 0.5 - 10 * o1 * (run ? 1 : 0) - 24 * frz], rL = -44 + 10 * k, rR = -38; HL = [lerp(HL[0], 50, usQ), lerp(HL[1], 330, usQ)];
    let R = "sc", Lh = "co";   // what each hand holds
    const shelf = [SH.x + 14, SH.y - 14], go = (a, b, H0, t0) => { const u = E(a, (a + b) / 2, t0, e3), v = E((a + b) / 2, b, t0, e3); return (P1, P2x, P3) => [lerp(lerp(P1[0], P2x[0], u), P3[0], v), lerp(lerp(P1[1], P2x[1], u), P3[1], v)]; };
    /* the pushing back of the drawer with the comb (l13) */
    { const p = E(c.creep + 0.1, c.click1 - 0.12, t, e3) * (1 - E(c.click1 + 0.06, c.click1 + 0.3, t, e3)); if (p > 0 && t < c.lean + 0.3) { HL = [lerp(HL[0], 112, p), lerp(HL[1], 290, p)]; rL = lerp(rL, 38, p); } }
    /* clipper from the shelf, scissors over to the comb hand; the cut */
    const gA = LS("l17") - 0.05, gB = c.clipOn + 0.1;
    if (t >= gA && t < d2) {
      /* the scissors go down on the shelf, the clipper comes up; the comb stays in the other hand all along */
      const SHF = [SH.x + 116, SH.y - 18], hold = [B[0] - 40, B[1] + 46], m1 = (gA + gB) / 2, sA = c.swap, sB = c.sn[0] - 0.06, m2 = (sA + sB) / 2, edge = [72, 372]; R = t < m1 ? "sc" : "cl"; HL = [72, 316]; rL = -42; rR = t < m1 ? lerp(-38, -272, E(gA, m1, t, e3)) : lerp(60, 10, E(m1, gB, t, e3));
      HR = t < gB ? go(gA, gB, 0, t)(HR, SHF, hold) : hold; if (t < gB) HR[1] += 90 * sin(clamp((t - gA) / (m1 - gA)) * PI);
      if (t >= c.spin) {
        const near = E(c.spin, c.k1, t, e3), up1 = E(c.k1, c.k1 + 0.3, t, e3), wob = t > c.k1 + 0.3 ? 7 * sin((t - c.k1 - 0.3) * 13) : 0, clp = [edge[0] + 2, lerp(396, 356, up1) + wob];
        HR = [lerp(hold[0], clp[0], near), lerp(hold[1], clp[1], near)]; rR = lerp(10, -36, near);
        const sx0 = lerp(-26, 22, E(c.sn[0], c.sn[2], t, lin)), scP = [sx0 + 50, 318 - 6 * o1], rest = [B[0] + 4, B[1] + 92];
        if (t >= sA) { HR = t < sB ? go(sA, sB, 0, t)(clp, SHF, [24, 318]) : scP; if (t < sB) HR[1] += 84 * sin(clamp((t - sA) / (sB - sA)) * PI); if (t >= sB) HR = [lerp(24, scP[0], E(sB, c.sn[0] + 0.02, t, e3)), scP[1]]; R = t < m2 ? "cl" : "sc"; rR = t < m2 ? lerp(-36, 60, E(sA, m2, t, e3)) : lerp(60, -74, E(m2, sB, t, e3)); }
        const dn = E(c.sn[2] + 0.06, c.spinE, t, e3); HR = [lerp(HR[0], rest[0], dn), lerp(HR[1], rest[1], dn) + 80 * sin(dn * PI)]; rR = lerp(rR, -192, dn);
        /* the free hand turns the chair by its back, then the comb lifts the hair on top for the scissors */
        const onC = E(c.spin, c.rot, t, e3), lift = E(c.rot + 0.95, c.sn[0] - 0.05, t, e3), chairP = [118, 390 + 34 * (1 - ca) * (t < c.rot + 0.95 ? 1 : 1)], topP = [40 + sx0 * 0.4, 268]; HL = [lerp(HL[0], chairP[0], onC), lerp(HL[1], chairP[1], onC)]; rL = lerp(-42, 166, E(c.rot - 0.12, c.rot + 0.12, t, e3));
        HL = [lerp(HL[0], topP[0], lift), lerp(HL[1], topP[1], lift)]; rL = lerp(rL, -78, lift); HL = [lerp(HL[0], A[0] - 8, dn), lerp(HL[1], A[1] + 92, dn)]; rL = lerp(rL, 192, dn); }
      if (t >= c.spinE) { HL = [A[0] - 8, A[1] + 92]; rL = 192; HR = [B[0] + 4, B[1] + 92]; rR = 168; }
      if (t >= c.grab - 0.3) { const a = c.grab - 0.3, b = c.phUp + 0.06, m = (a + b) / 2; HR = go(a, b, 0, t)(HR, [SH.x + (t < m ? 98 : 30), SH.y - 18], [B[0] - 50, B[1] + 40]); R = t < m ? "sc" : "ph"; rR = t < m ? lerp(168, 78, E(a, m, t, e3)) : -8; }
    }
    if (day2) {
      if (t >= c.creep2 - 0.05) { const dq = E(c.creep2 - 0.05, c.creep2 + 0.25, t, e3); HR = [lerp(HR[0], B[0] - 34, dq), lerp(HR[1], B[1] + 66, dq)]; rR = lerp(rR, -14, dq); }
      const a = c.creep2 + 0.16; { const p = E(a, c.click2 - 0.12, t, e3) * (1 - E(c.click2 + 0.04, c.click2 + 0.24, t, e3)); if (p > 0) { HL = [lerp(HL[0], 113, p), lerp(HL[1], 251, p)]; rL = lerp(rL, -70, p); } }
      const g1 = c.ph2 - 0.3, g2 = c.ph2 + 0.2, m = (g1 + g2) / 2; if (t >= g1) { HR = go(g1, g2, 0, t)(HR, [SH.x + 20, SH.y - 18], [B[0] - 50, B[1] + 40]); R = t < m ? "sc" : "ph"; Lh = "co"; if (t > c.click2 + 0.24) { HL = [54 + dx, 318 + dy]; rL = -40; } }
      const p1 = c.put - 0.28, p2 = c.clip3 - 0.04; if (t >= p1) { HR = t < c.put ? [lerp(B[0] - 50, SH.x + 22, E(p1, c.put, t, e3)), lerp(B[1] + 40, SH.y - 18, E(p1, c.put, t, e3))] : [lerp(SH.x + 22, 80 + dx, E(c.put + 0.1, p2 + 0.1, t, e3)), lerp(SH.y - 18, 372 + dy, E(c.put + 0.1, p2 + 0.1, t, e3))]; R = t < c.put ? "ph" : "cl"; rR = t < c.put ? 40 : -30;
        if (t >= p2 + 0.1) { const on = inW(t, c.clip3, c.clip3E) || t >= c.clip4, h2 = t >= c.clip4 ? 1 : 0, mv = on ? 18 * Math.abs(sin((t - (h2 ? c.clip4 : c.clip3)) * 2.6)) : 0, awayQ = E(c.clip3E, c.clip3E + 0.16, t, e3) * (1 - E(c.clip4 - 0.14, c.clip4 + 0.04, t, e3)); HR = [80 + dx + 26 * awayQ, 372 + dy - mv]; } }
    }
    HL = drawArm("kL", A, HL, 0, { sleeve: -0.75, reach: 172, need: lerp(84, 118, sm(A[1] - 10, A[1] + 50, HL[1])), down: HL[1] < A[1] + 60 }); HR = drawArm("kR", B, HR, 1, { sleeve: -0.75, reach: 176, need: 122, down: HR[1] < B[1] + 60 });
    const an = 13 * o1; for (const s of ["s1", "s2", "s3"]) { setT(`${s}a`, `rotate(${f1(an)})`); setT(`${s}b`, `rotate(${f1(-an)})`); }
    const up = (P, r, d) => [P[0] + d * sin(r * PI / 180), P[1] - d * Math.cos(r * PI / 180)];
    tool("kCo", HL, rL, Lh === "co" || Lh === "both" || Lh === "coF"); tool("kS2", up(HL, rL + 18, 22), rL + 18, Lh === "both"); tool("kSc", up(HR, rR, 24), rR, R === "sc"); tool("kCl", up(HR, rR, 14), rR, R === "cl"); tool("kPh", HR, rR, R === "ph" && !(inW(t, c.phUp, d2) || inW(t, c.ph2, c.ph2D + 0.28)));
    setO("shPh", (t < (c.grab - 0.3 + c.phUp + 0.06) / 2) || (day2 && t < c.ph2 - 0.05) || t >= c.put ? 1 : 0); const mSw = (c.swap + c.sn[0] - 0.06) / 2, mPh = (c.grab - 0.3 + c.phUp + 0.06) / 2; setO("shCl", t < (gA + gB) / 2 || (day2 ? t < c.put : t >= mSw) ? 1 : 0); setO("shSc", inW(t, (gA + gB) / 2, mSw) || inW(t, mPh, d2) || t >= c.ph2 - 0.05 ? 1 : 0);
    /* Emir's hand: under the chin at l18 */
    if (inW(t, LS("l18") - 0.05, LS("l19") + 0.1)) { const u = E(LS("l18") - 0.05, LS("l18") + 0.2, t, eo) * (1 - E(LS("l19") - 0.15, LS("l19") + 0.1, t, e3)), s0 = shoulder(0, FY, 1, es, 0); drawArm("eH", [s0[0] + 6, s0[1] + 60], [lerp(-60, -20, u), lerp(520, 440, u)], 0, { sleeve: 0.4, need: 104 }); } else drawArm("eH", [0, 0], [0, 0], 0, { off: 1 });
    ARH.render(t, C, FH);
  }
  /* ---- bubbles ---- */
  const hd = (fn, x, y, up = 66) => (t) => { const p = fn(t), q = headC(x, y, p); return { Zl: 1000, x: q[0], y: q[1] - up }; };
  const heads = { kenan: hd(kenAt, KX, KY, 84), emir: hd(emAt, 0, FY, 92), arh: (t) => ARH.head(t) };
  const B = (id, who, lines, o = {}) => { const at = o.at ?? LS(id) + 0.35; return Object.assign({ who, a: LS(id) - 0.02, b: LE(id) + 0.06, lines, at, fx: 1 }, o); };
  const w = (id, n) => W.T.lines[id].words[n];
  const bubbles = [
    B("l1", "kenan", ["Kao prošli put?"], { a: -0.3 }), B("l2", "emir", ["Kao prošli put."]), B("l3", "kenan", ["Pojma nemam", "šta sam mu radio."], { at: LS("l3") + 0.6 }),
    B("l5", "arh", ["Fade."], { b: w("l5", 1) - 0.03 }), B("l5", "arh", ["Fade."], { a: w("l5", 1) - 0.02, b: w("l5", 2) - 0.03, at: w("l5", 1) + 0.2 }), B("l5", "arh", ["Opet fade."], { a: w("l5", 2) - 0.02, at: w("l5", 2) + 0.2 }),
    B("l6", "arh", ["Emir! Evo ga."]), B("l7", "arh", ["Pao vozački triput."], { b: w("l7", 3) - 0.03 }), B("l7", "arh", ["Ispitivač izašao", "na semaforu."], { a: w("l7", 3) - 0.02, at: w("l7", 3) + 0.3 }), B("l8", "arh", ["Frizure nigdje."]),
    B("l12", "emir", ["Ti to sve pamtiš?"], { at: LS("l12") + 0.5 }), B("l13", "kenan", ["Normalno."]),
    B("l14", "emir", ["Dobro je."], { b: w("l14", 2) - 0.03 }), B("l14", "emir", ["Jer ni ja", "pojma nemam."], { a: w("l14", 2) - 0.02, at: w("l14", 2) + 0.4 }), B("l15", "kenan", ["Pa što kažeš", "„kao prošli put”?"]), B("l16", "emir", ["Ti si me pitao."]),
    B("l17", "kenan", ["Pošteno."], { b: w("l17", 1) - 0.03 }), B("l17", "kenan", ["Danas ja biram."], { a: w("l17", 1) - 0.02, at: w("l17", 1) + 0.3 }), B("l18", "emir", ["E, ovo hoću", "svaki put."], { at: LS("l18") + 0.5 }), B("l19", "kenan", ["Onda se zapisuje."], { b: Math.min(LE("l19") + 0.06, c.phUp - 0.02) }),
    B("l22", "kenan", ["Kao prošli put?"]), B("l23", "emir", ["Kao prošli put."]), B("l25", "emir", ["Ti to stvarno", "pamtiš?!"], { a: LS("l25") + 0.03, at: LS("l25") + 0.5 }), B("l26", "kenan", ["Normalno."]), B("l27", "kenan", ["Jesi položio", "vozački?"], { at: LS("l27") + 0.4 }), B("l28", "emir", ["Kao prošli put."], { at: LS("l28") + 0.3 }),
  ];
  return { sets: [["shop", {}]], shot, bubbles, heads, pose: { shop: poseShop }, init: () => ARH.init(), sharp: [[0, 99]] };
};
