/* episodes/peskir-picture.js: the camera, THE MOVE through the two towels, the bubbles, Kenan's phone. Z.picture = a pure function of t. Places and people: peskir-room.js, under the towel: peskir-inside.js, the cloth: peskir-cloth.js. */
window.Z.picture = function (W) {
  const { c, LINES, LS, LE, E, eo, e3, lerp, clamp, inW, cam, f1, byId } = W, M = window.PE(W), T = window.CLOTH(W, M), inside = window.INSIDE(W, M), room = window.ROOM(W, M, T), { hp, bp, mv, sm3, pulse } = M, w = (i, n) => LINES[i].words[n], lin = (x) => x;
  W.near = 40;   /* THE MOVE goes nearer than any other shot */
  /* ================= the shop camera: x, y, k; moves, no cuts ================= */
  const CAM = [[0, [584, 965, 0.95]], [c.out, [560, 975, 1.02], 0.02], [c.up, [540, 955, 1.08], 0.14, eo], [c.rip, [540, 978, 1.13], 0.3], [c.lie - 0.02, [548, 905, 1.24], 0.12, eo], [c.pho, [540, 1095, 0.98], 0.36], [c.kph - 0.04, [312, 1088, 0.72], 0.42], [c.kdn - 0.02, [474, 905, 1.4], 0.42], [c.slit - 0.06, "slit", 0.5], [c.slip - 0.36, [490, 880, 1.38], 0.34], [c.turn - 0.16, [568, 965, 1.12], 0.5], [c.own - 0.02, [706, 930, 1.46], 0.35], [c.bell + 0.02, [600, 940, 1.04], 0.36], [c.pan, [1016, 900, 0.8], 0.42], [c.back - 0.04, [540, 915, 1], 0.3], [c.nemaN, [540, 846, 0.98], 0.1, eo]];
  function camA(t) { const br = hp(room.st(t).H, 92, 88), p = mv(t, CAM.map((q) => (q[1] === "slit" ? [q[0], [br[0], br[1] - 112, 3.8], q[2], q[3]] : q))), hit = (t0, a) => (t > t0 && t < t0 + 0.3 ? a * (1 - (t - t0) / 0.3) * Math.sin((t - t0) * 56) : 0); return cam(p[0], p[1] + hit(c.up, 8) + hit(c.lie + 0.02, 9) + hit(c.slaps[0], 5) + hit(c.slaps[2], 5) + hit(c.nemaN + 0.02, 11), p[2]); }
  const kOf = (C) => 1000 / (1000 - C.z);

  /* ================= THE MOVE: one number, the zoom k, runs from the shop to KM (one gap of the weave is larger than the frame) and back ================= */
  const KM = 122, KF = 2.5, AIM = T.AIM;
  /* starts slowly, then an even speed: the same share of the way in every frame */
  const run = (u, a = 0.42) => { const m = 1 / (1 - a / 2); return u <= 0 ? 0 : u >= 1 ? 1 : u < a ? (m * u * u) / (2 * a) : m * (u - a / 2); };
  function move(t) {
    if (t <= c.dive || t >= c.still) return null; const inn = t < c.inH, mid = !inn && t < c.out, S = room.st(t), st = t < (c.inH + c.out) / 2 ? S.H : S.D, a = hp(st, ...AIM), CA = camA(t), k0 = kOf(CA), P0 = [540 + k0 * (a[0] - CA.x), 960 + k0 * (a[1] - CA.y)];
    const u = inn ? run((t - c.dive) / (c.inH - c.dive)) : mid ? 1 : run((c.still - t) / (c.still - c.out)), k = mid ? KM : k0 * Math.exp(u * Math.log(KM / k0)), g = sm3(clamp(u / 0.62)), P = [lerp(P0[0], 540, g), lerp(P0[1], 960, g)];
    /* the way behind the cloth: d = how far the cloth still is in front of us; under it we glide on a little */
    const dep = mid ? -0.026 * sm3(clamp((t - c.inH) / 0.5)) * (1 - sm3(clamp((t - c.out + 0.4) / 0.4))) : 1 / k - 1 / KM, kf = 1 / (Math.max(-0.06, dep) + 1 / KF), y = 960 + 340 * E(c.weave - 0.05, c.inH + 0.22, t, sm3) * (1 - E(c.out - 0.2, c.out + 0.5, t, sm3)), go = E(c.go, c.inD, t, sm3), hA = hp(S.H, ...AIM), dA = hp(S.D, ...AIM);
    const fx = 270 + inside.GAP * (inn ? 0 : mid ? go : 1), fx0 = inn ? P[0] : mid ? 540 : P[0], Cin = cam(fx - (fx0 - 540) / kf, 1097.8 - (y - 960) / kf, kf), Croom = cam(a[0] - (P[0] - 540) / k, a[1] - (P[1] - 960) / k, k);
    const q0 = hp(st, 0, 0), q1 = hp(st, 100, 0), q2 = hp(st, 0, 100), pr = (p) => [540 + k * (p[0] - Croom.x), 960 + k * (p[1] - Croom.y)], o = pr(q0), A = [((q1[0] - q0[0]) / 100) * k, ((q1[1] - q0[1]) / 100) * k, ((q2[0] - q0[0]) / 100) * k, ((q2[1] - q0[1]) / 100) * k, o[0], o[1]];
    return { k, mid, A, Cin, Croom, who: st === S.H ? "H" : "D" };
  }
  const outline = (t, m) => { const st = room.st(t); return T.closed(T.on(m.who === "H" ? st.H : st.D, {}).p.map(([x, y]) => [540 + m.k * (x - m.Croom.x), 960 + m.k * (y - m.Croom.y)])); };
  let cv, cx;
  function rope(t) {
    const m = move(t), on = m && !m.mid && m.k > 1.3; if (cv.__on !== !!on) { cv.style.display = on ? "block" : "none"; cv.__on = !!on; } if (!on) return; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, 1080, 1920);
    T.weave(cx, m.A, m.k, m.k < 14 ? outline(t, m) : null);
  }

  function shot(t) {
    const m = move(t); if (!m) return { s: "room", C: camA(t), noBlur: true };
    if (m.mid) return { s: "inside", C: m.Cin, views: [["inside", m.Cin, "none"]] };
    const v = []; if (m.k < 14) v.push(["room", m.Croom, "none"]); if (m.k > 4) v.push(["inside", m.Cin, m.k < 14 ? `path("${outline(t, m)}")` : "none"]); return { s: "room", C: m.k < 14 ? m.Croom : m.Cin, views: v };
  }
  /* ================= bubbles: px on the screen, dead still, beside or above the speaker's head ================= */
  const L = (id, who, lines, cx0, top, kk = 0.9, o = {}) => ({ who, a: LS(id) - 0.04, b: LE(id) + 0.07, lines, cx: cx0, top, kk, ...o });
  const bubbles = [
    L("l1", "H", ["Kenane, ja sam Dini", "ogrebao auto."], 330, 440, 0.92, { b: w("l1", 6) - 0.06 }), L("l1", "H", ["Nemoj mu reć."], 262, 522, 0.92, { a: w("l1", 6) - 0.05 }), L("l2", "K", ["Harise, pametno", "je šutit."], 396, 425, 0.9),
    L("l3", "H", ["Ma kakvi, misli", "da je komšinica!"], 330, 430, 0.98, { b: w("l3", 6) - 0.06 }), L("l3", "H", ["Dvije godine", "s njom ne priča!"], 330, 430, 0.98, { a: w("l3", 6) - 0.05 }),
    L("l4", "D", ["Nema veze, brate."], 760, 462, 0.94), L("l5", "H", ["DINO?!"], 262, 466, 1.15, { burst: 1 }), L("l6", "D", ["Bicikl ti nije", "ukraden."], 858, 425, 0.9, { b: c.sold }), L("l6", "D", ["Prodao sam ga."], 826, 470, 0.9, { a: c.sold }),
    L("l7", "H", ["Gledam filmove", "na tvoj račun!"], 256, 430, 0.86, { b: c.four }), L("l7", "H", ["Četiri godine!"], 262, 472, 0.92, { a: c.four }), L("l8", "D", ["Potrošio sam", "ti parfem!"], 858, 425, 0.86, { b: w("l8", 4) - 0.05 }), L("l8", "D", ["Unutra je voda!"], 830, 432, 0.86, { a: w("l8", 4) - 0.05, b: c.rip + 0.02 }),
    L("l9", "H", ["Brkovi ti", "ne stoje!"], 250, 358, 0.94), L("l10", "D", ["Rek'o si", "da mi stoje!"], 902, 366, 0.8, { b: c.lie - 0.02 }), L("l11", "H", ["LAGAO SAM!"], 326, 398, 0.84, { burst: 1 }),
    L("l12", "D", ["Nikad više", "pored tebe!"], 878, 362, 0.82), L("l13", "H", ["Ja ću u pet!"], 230, 408, 0.9, { b: c.kph + 0.02 }), L("l14", "D", ["A ja u sedam!"], 880, 457, 0.86),
    L("l15", "K", ["Kad smo već", "iskreni…"], 856, 440, 0.8, { b: w("l15", 4) - 0.1 }), L("l15", "K", ["Harise, ona crta", "na obrvi."], 640, 420, 0.9, { a: w("l15", 4) - 0.08, b: w("l15", 9) - 0.12 }), L("l15", "K", ["Nije to", "bila moda."], 600, 420, 0.9, { a: w("l15", 9) - 0.1 }),
    L("l16", "D", ["A moja?!"], 850, 604, 0.95, { b: c.bell + 0.06 }), L("l17", "K", ["Komšinice!"], 344, 538, 0.94, { b: LS("l18") - 0.02 }), L("l18", "N", ["Ima li šta novo?"], 606, 436, 0.94, { b: c.back - 0.04 }), L("l19", "K", ["NEMA!"], 540, 424, 1.85, { burst: 1 }),
  ];
  const off = cam(540, 960, 1), at = (f) => (t) => { const m = move(t); const [x, y] = f(room.st(t), t); if (m && m.mid) return { Zl: 1000, x, y, C: m.Cin }; return { Zl: 1000, x, y, C: m ? m.Croom : camA(t) }; };
  /* in THE MOVE the tail points at where he lies (left, below); under the towel at his head, and it stays at the left edge when we leave him */
  const inH = (t) => { const m = move(t), C = m.Cin, k = kOf(C), p = hp(room.st(t).H, 80, 40), x = 540 + k * (p[0] - C.x), y = 960 + k * (p[1] - C.y); return [Math.max(-30, x), y]; };
  const tailH = (t) => { const m = move(t), q = E(c.weave, c.inH, t), p = m && t < c.out + 0.3 && q > 0 ? inH(t) : [-30, 1000]; return { Zl: 1000, x: lerp(250, p[0], q), y: lerp(900, p[1], q), C: off }; };
  const heads = { H: (t) => (move(t) ? tailH(t) : at((s) => hp(s.H, 80, 14))(t)), D: at((s) => hp(s.D, 80, 26)), K: (t) => (inW(t, c.slit + 0.05, c.slip - 0.2) ? { Zl: 1000, x: 1080, y: 720, C: off } : inW(t, c.iskr - 0.3, w("l15", 4) - 0.09) ? at((s) => hp(s.K, 124, 84))(t) : inW(t, w("l15", 4) - 0.09, c.slip - 0.1) ? at((s) => hp(s.K, 74, 74))(t) : at((s) => hp(s.K, 80, 2))(t)), N: (t) => ({ Zl: 1000, x: 1330, y: 640, C: camA(t) }) };

  /* ================= Kenan's phone: held out to us ================= */
  let rig, arm; const PK = 1.2, PX = [364, 1178], WRI = [HandPhone.WR[0], HandPhone.WR[1] - 150];
  /* a limb that gets thicker towards us: the hull of two circles */
  const hull = (A, ra, B, rb) => { const d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, a = Math.atan2(B[1] - A[1], B[0] - A[0]), b = Math.acos(clamp((ra - rb) / d, -1, 1)), q = (P, r, g) => `${f1(P[0] + r * Math.cos(g))} ${f1(P[1] + r * Math.sin(g))}`; return `M${q(A, ra, a + b)} A${f1(ra)} ${f1(ra)} 0 1 1 ${q(A, ra, a - b)} L${q(B, rb, a - b)} A${f1(rb)} ${f1(rb)} 0 1 1 ${q(B, rb, a + b)}Z`; };
  function phone(t) {
    const up = E(c.kph, c.kph + 0.4, t, sm3), dn = E(c.kdn, c.kdn + 0.3, t, (x) => x * x), on = t > c.kph && t < c.kdn + 0.3; rig.el.style.visibility = byId("hK").style.visibility = on ? "visible" : "hidden"; if (!on) return;
    /* out of his pocket, towards us; then it is held still; it goes back down the same way, out of the picture */
    const C = camA(t), kc = kOf(C), scr = (p) => [540 + kc * (p[0] - C.x), 960 + kc * (p[1] - C.y)], K = room.st(t).K, sh = scr(bp(K, 45, 220)), hip = scr(bp(K, 26, 322)), bz = t > c.n2 && t < c.n2 + 0.3 ? 5 * Math.sin((t - c.n2) * 130) * (1 - (t - c.n2) / 0.3) : 0;
    const k = PK * lerp(0.1, 1, up), P = [lerp(hip[0], PX[0], up) + bz - 60 * dn, lerp(hip[1] - 20, PX[1], up) + 1250 * dn], ro = lerp(16, -1, up) - 6 * dn, a = ro * Math.PI / 180;
    rig.el.style.transform = `translate(${P[0].toFixed(2)}px,${P[1].toFixed(2)}px) rotate(${ro.toFixed(2)}deg) scale(${k.toFixed(4)})`;
    const loc = (x, y) => [P[0] + k * (x * Math.cos(a) - y * Math.sin(a)), P[1] + k * (x * Math.sin(a) + y * Math.cos(a))], W0 = loc(WRI[0] + 6, WRI[1] - 6), g = clamp(k / PK), el = [lerp(sh[0] - 30, sh[0] + 74, up * (1 - dn)), lerp((sh[1] + W0[1]) / 2 + 40, sh[1] + 420, up * (1 - dn))], cu = [lerp(sh[0], el[0], 0.56), lerp(sh[1], el[1], 0.56)], r0 = 14.5 * kc * 2.05 * 1.12;
    arm[0].setAttribute("d", hull(cu, r0 * 0.78, el, lerp(r0 * 0.76, 37, g)) + hull(el, lerp(r0 * 0.76, 37, g), W0, lerp(20, 54, g))); arm[1].setAttribute("d", hull(sh, r0, cu, r0 * lerp(1, 1.16, g)));
    arm[2].setAttribute("d", `M${f1(el[0] - 20 * g)} ${f1(el[1] + 30 * g)} Q${f1(el[0] + 14 * g)} ${f1(el[1] + 34 * g)} ${f1(el[0] + 30 * g)} ${f1(el[1] + 4)}`);
    const back = (x) => 1 + 2.1 * Math.pow(x - 1, 3) + 1.1 * Math.pow(x - 1, 2), A1 = clamp((t - c.n1) / 0.26), B1 = clamp((t - c.n2) / 0.26);
    const set = (id, v, y0) => { const e = byId(id); e.style.opacity = clamp(v * 3 - (id === "nD" ? 0.7 : 0)).toFixed(3); e.style.transform = `translateY(${(y0 + 10 * (1 - v)).toFixed(1)}px) scale(${(0.9 + 0.1 * (v > 0 ? back(v) : 0)).toFixed(3)})`; }; set("nH", A1, 96 * (B1 > 0 ? back(B1) : 0)); set("nD", B1, 0);
  }
  function init() {
    byId("glwrap").style.background = "#3A170E"; cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920; cv.style.cssText = "position:absolute;left:0;top:0;display:none"; byId("wipe").style.visibility = "visible"; byId("wipe").appendChild(cv); cx = cv.getContext("2d");
    ChairoNotif.inject(); rig = HandPhone.grip({ skin: ["#E4AE84", "#C08558"] }); const ph = IPhone.create(rig.screenHost, { id: "kp", time: "", battery: 64, glare: false });
    ph.content.innerHTML = `<div style="position:absolute;inset:0;background:linear-gradient(168deg,#23405A 0%,#3F6B7C 45%,#C08B62 86%,#7A4C38 100%)"></div><div style="position:absolute;left:0;right:0;top:62px;text-align:center;color:#fff;font:600 17px Inter,sans-serif;opacity:.9">utorak, 12. januar</div><div style="position:absolute;left:0;right:0;top:82px;text-align:center;color:#fff;font:700 82px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-3px">14:20</div>` + ChairoNotif.html({ id: "nH", title: "Novi termin", body: "Haris: Fade, uto 26.1. u 17:00", top: 178 }) + ChairoNotif.html({ id: "nD", title: "Novi termin", body: "Dino: Fade, uto 26.1. u 19:00", top: 178 });
    /* the hand holds it higher than in the first film with this grip: the same drawing, moved along the phone */
    rig.el.querySelectorAll(":scope > svg").forEach((e) => { e.style.top = "-150px"; }); const sv = document.createElementNS("http://www.w3.org/2000/svg", "svg"); sv.setAttribute("width", 1080); sv.setAttribute("height", 1920); sv.style.cssText = "position:absolute;left:0;top:0;overflow:visible"; sv.innerHTML = `<path fill="#E4AE84"/><path fill="${M.KEN.shirt}"/><path fill="none" stroke="#000" stroke-opacity=".13" stroke-width="6" stroke-linecap="round"/>`; arm = sv.children; byId("hK").appendChild(sv); byId("hK").appendChild(rig.el); (window.__frameHooks = window.__frameHooks || []).push(rope, phone);
  }
  return { sets: [["room", {}], ["inside", {}]], shot, pose: { room: room.pose, inside: inside.pose }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
