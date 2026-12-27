/* episodes/kod-zubara-phones.js: the phones of "Kod zubara" (Z.phones), loaded BEFORE kod-zubara-picture.js, which hands over its world (IN) and takes back { init, pose, PHONE, shots }.
   Four phones: Kenan's "Podijeli salon" with the QR, the dentist's whole booking, the nurse's and the man's "Zakazano". Screens = lib/app-screens.js, hand = HandPhone.grip, both unchanged.
   The arm under each hand is drawn INTO the rig (phone points, origin = the phone's centre), so it can never come off the wrist: skin or glove, then the sleeve, out of the frame at the bottom.
   All times are cues; sizes of the three big phones are screen pixels (BIG), turned into world units through the shot's own camera. */
window.Z.phones = function (IN) {
  const { W, c, L, FY, SH, rigs, RIG, zubAt, sesAt, covAt, kenAt, onHead, shl, armP, put, hide, E, ov, sm3, ease, pick } = IN, { byId, lerp, inW, setO, setA, f1 } = W, GL = CAST.GLOVE, D2R = Math.PI / 180, { backPhone } = KIT(W, FY);

  /* ================= the screens ================= */
  const APP = {
    kenan: ["apK", "share", {}, 64, ["#8d8d92", "#3a3a3e"]],
    zubar: ["apZ", "book", {}, 58, ["#7FA9CF", "#2F5F8E"]],
    sestra: ["apS", "done", { date: "2027-01-18", time: "17:00" }, 81, ["#F7D3DC", "#C98A9C"]],
    covjek: ["apC", "done", { date: "2027-01-19", time: "12:30" }, 37, ["#DE7466", "#8E3327"]],
  };
  /* one clean frame in the owner's colour: only the outer 4 pt of lib/iphone.js, repainted */
  const rim = (id, [a, b]) => { const e = byId(id).querySelector(".iph-rim"); e.style.background = `linear-gradient(#030303,#030303) content-box, linear-gradient(140deg,${a} 0%,${b} 22%,${a} 46%,${b} 78%,${a} 100%) border-box`; e.style.boxShadow = `0 0 0 .75px ${b}, 0 6px 14px rgba(0,0,0,.28)`; };

  /* ================= the forearm of a big phone, in phone points; drawn for a wrist on the right (+112), mirrored with the hand ================= */
  const ARM = "M60 480 C58 540 62 590 78 640 L190 1100 H420 L214 640 C186 590 170 540 168 480Z", SHADE = "M168 480 C170 540 186 590 214 640 L420 1100 H376 L188 640 C166 590 156 540 154 480Z";
  const bare = (sk) => `<path d="${ARM}" fill="${sk}"/><path d="${SHADE}" fill="rgba(90,40,10,.13)"/>`;
  const FORE = {
    zubar: () => bare(L.zubar.skin) + `<path d="M58 480 C56 520 57 548 62 574 L180 560 C172 536 170 510 170 480Z" fill="${GL}"/><path d="M58 581 L186 565" stroke="#5FA3D4" stroke-width="19" stroke-linecap="round"/><path d="M59 577 L184 561" stroke="#A5D3F1" stroke-width="7" stroke-linecap="round"/>`,
    sestra: () => bare(L.sestra.skin),
    covjek: () => `<path d="${ARM}" fill="${L.covjek.skin}"/><path d="M46 566 L190 548 C206 590 222 620 240 660 L440 1100 H170 L62 660 C54 630 48 600 46 566Z" fill="${L.covjek.shirt}"/><path d="M190 548 C206 590 222 620 240 660 L440 1100 H392 L206 660 C188 620 172 590 160 552Z" fill="rgba(0,0,0,.16)"/><path d="M46 566 L190 548 L200 578 L49 597Z" fill="#1F4A33"/><path d="M50 604 L203 585" stroke="rgba(255,255,255,.12)" stroke-width="4" stroke-linecap="round"/>`,
  };
  const under = (n, body) => rigs[n].el.insertAdjacentHTML("afterbegin", `<svg width="1" height="1" style="position:absolute;left:0;top:0;overflow:visible;z-index:0">${rigs[n].mirror ? `<g transform="scale(-1 1)">${body}</g>` : body}</svg>`);

  /* ================= the three bookings: one layout. px = screen pixels per app point; the phone's outer frame is 412 × 866 pt ================= */
  const BIG = { px: 1.69, top: 112, m: 16, face: 180, faceY: 1006 };
  const face = (st) => onHead(st, [80, 106]);
  function booking(t0, k, at, right) {   /* right = the person stands on the right, the phone on the left */
    const F = face(at(t0 + 0.4)), x = F[0] + (540 - (right ? 1080 - BIG.face : BIG.face)) / k, half = 206 * BIG.px, cx = right ? BIG.m + half : 1080 - BIG.m - half, cy = BIG.top + 433 * BIG.px, s = BIG.px / k, toW = (X, Y) => [x + (X - 540) / k, F[1] + (Y - BIG.faceY) / k], P = toW(cx, cy);
    return { shot: SH(t0, x, F[1], BIG.faceY, k), toW, edge: right ? BIG.m + 2 * half : 1080 - BIG.m - 2 * half, place: { at: [P[0] + s * (right ? 112 : -112), P[1] + s * 512], r: 0, s, side: right ? 0 : 1 } };
  }
  const BK = { zubar: booking(c.k15, 2.52, zubAt, 0) };   /* v5: only the dentist's phone fills the screen */

  function init() {
    const st = document.createElement("style"); st.textContent = AppS.css; document.head.appendChild(st);
    for (const n in APP) { const [id, kind, o, bat, col] = APP[n], host = rigs[n].screenHost; host.innerHTML = ""; const ph = IPhone.create(host, { id: "ph_" + n, time: "10:40", battery: bat, glare: false }); ph.content.innerHTML = AppS.html(id, kind, o); rim("ph_" + n, col); if (FORE[n]) under(n, FORE[n]()); }
    const sv = (b) => `<svg width="1" height="1" style="position:absolute;left:0;top:0;overflow:visible">${b}</svg>`;
    byId("phK").insertAdjacentHTML("afterbegin", sv(`<g id="kpA" opacity="0"><path id="kpF" fill="${L.kenan.skin}"/><path id="kpS" fill="none" stroke="${L.kenan.shirt}" stroke-width="${32 * KSC}" stroke-linecap="round"/></g>`));
    byId("phC").insertAdjacentHTML("beforeend", sv(backPhone("qC", L.covjek.skin, "#C8574A") + backPhone("qZ", GL, "#3E6E9E") + backPhone("qS", L.sestra.skin, "#F2C6D0")));
  }

  /* the arm that holds a big phone goes from the shoulder behind the phone; its hand comes up from below in front */
  function behind(id, st, side, b, sl) { const S0 = shl(st, side), m = side ? 1 : -1, El = [S0[0] + m * 62, S0[1] + 58]; armP(id, st, side, [El[0] + m * 40, El[1] - 30], { El, sl }); }
  /* the dentist's face while he books: Friday is full, a glance down at the button, on c.ok it lights up. Eyes on the screen all the time */
  function zubBooks(t) {
    const o = zubAt(t), ok = E(c.ok, c.ok + 0.14, t, ov); o.mood = pick(t, [[-1, "calm"], [c.full, "small"], [c.sat, "curious"], [c.ok, "joy"]]);
    o.look = 9; o.turn = 0.32; o.lookY = ease(t, [[-1, -3], [c.full, 3, 0.12], [c.roll, -3, 0.12], [c.tap - 0.24, 7, 0.1], [c.ok + 0.02, -5, 0.1]]); if (t >= c.ok) { o.by = -5 * ok; o.wide = 1 + 0.12 * ok; } o.blink = 0; return o;
  }
  /* Kenan sits behind the phones here: only a strip of him would show at the frame's edge */
  const KEN = ["ken", "kl0", "kl1", "lapA", "lapB", "k0", "k1", ...["k0", "k1"].flatMap((i) => ["R", "F", "O", "P", "H", "T"].map((h) => i + h))]; let gone = null;
  const kenGone = (v) => { if (v === gone) return; gone = v; KEN.forEach((id) => { const e = byId(id); if (e) e.style.visibility = v ? "hidden" : ""; }); };
  function pose(t) {
    kenGone(inW(t, c.k15, c.k16)); kenArm(t); scan(t);
    if (inW(t, c.k15, c.k16)) { AppS.pose("apZ", t, c); const o = zubBooks(t); P2.pose(byId("zub"), o); hide("z1F", "z1B", "z1R", "z1O"); behind("z1", o, 1, BK.zubar, 0.82); }
  }

  /* ================= Kenan's phone: out of the apron pocket, one path over the cut to beside his face; for the scan a little lower, down to the others ================= */
  const KSC = 1.15, SK = 0.4185, POCK = [48, 217];   /* POCK = the middle of the pocket's mouth, world */
  const T0 = c.pocket + 0.13, KPATH = [[46, 262, 24, 0.125], [32, 203, 14, 0.14], [-174, -41.5, -3, SK], [-170, -18, -3, SK]];   /* centre x, y, tilt, scale */
  const kenC = (t) => { const a = E(T0, T0 + 0.12, t, sm3), b = E(T0 + 0.085, c.k13 + 0.24, t, (x) => x), side = b * (2 - b), up = sm3(W.clamp((b - 0.16) / 0.84)), d = t >= c.sami ? 1 : 0;   /* first out to the side, then up: never across his face */
    return KPATH[0].map((_, i) => lerp(lerp(lerp(KPATH[0][i], KPATH[1][i], a), KPATH[2][i], i === 0 || i === 2 ? side * (2 - side) : up), KPATH[3][i], d)); };
  const loc = ([x, y, rr, s], [u, v]) => { const a = rr * D2R; return [x + s * (u * Math.cos(a) - v * Math.sin(a)), y + s * (u * Math.sin(a) + v * Math.cos(a))]; };   /* phone points → world */
  const kenPhone = (t) => { if (!inW(t, T0, c.k15)) return null; const p = kenC(t); return { at: loc(p, HandPhone.WR), r: p[2], s: p[3], side: 0 }; };
  function kenArm(t) {
    const show = inW(t, T0, c.k15); setO("kpA", show ? 1 : 0); rigs.kenan.el.style.clipPath = "none"; if (!show) return; setO("k0", 0);
    /* the elbow hangs down on his knee and only drifts outward; the forearm comes towards us, so its length on the picture may change */
    const p = kenC(t), S0 = shl(kenAt(t), 0), out = E(T0 + 0.05, T0 + 0.1, t, sm3), sh = E(T0 + 0.06, c.k13 + 0.1, t, sm3), El = [S0[0] + lerp(20, -36, sh), S0[1] + lerp(84, 80, sh)];
    /* as long as the hand is in the pocket the forearm ends at the pocket's mouth */
    let A = loc(p, [60, 505]), B = loc(p, [168, 505]); const mx = (P0, w) => [lerp(POCK[0] + w * 8, P0[0], out), lerp(POCK[1] + 3 + w * 10, P0[1], out)]; A = mx(A, -1); B = mx(B, 1); const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const ex = M[0] - El[0], ey = M[1] - El[1], q = Math.hypot(ex, ey) || 1, n = [-ey / q, ex / q], R = 15.5, m = (A[0] - M[0]) * n[0] + (A[1] - M[1]) * n[1] > 0 ? 1 : -1, P = (k, w) => `${f1(El[0] + ex * k + n[0] * w)} ${f1(El[1] + ey * k + n[1] * w)}`, w2 = Math.hypot(A[0] - B[0], A[1] - B[1]) / 2;
    setA("kpF", "d", `M${f1(A[0])} ${f1(A[1])} C${P(0.72, m * w2 * 0.94)} ${P(0.4, m * lerp(R, w2, 0.45))} ${P(0, m * R)} A${R} ${R} 0 0 ${m > 0 ? 1 : 0} ${P(0, -m * R)} C${P(0.4, -m * lerp(R, w2, 0.45))} ${P(0.72, -m * w2 * 0.94)} ${f1(B[0])} ${f1(B[1])}Z`);
    setA("kpS", "d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], El[0], 0.86))} ${f1(lerp(S0[1], El[1], 0.86))}`);
    /* while it is still in the pocket, the pocket's mouth hides what is below it */
    if (t < T0 + 0.085) { const a = -p[2] * D2R, L2 = ([x, y]) => { const u = (x - p[0]) / p[3], v = (y - p[1]) / p[3]; return `${f1(u * Math.cos(a) - v * Math.sin(a))}px ${f1(u * Math.sin(a) + v * Math.cos(a))}px`; }; rigs.kenan.el.style.clipPath = `polygon(${L2([-300, -300])}, ${L2([300, -300])}, ${L2([300, POCK[1]])}, ${L2([-300, POCK[1]])})`; }
  }

  /* ================= the scan: three phones come up from the hip, one after another, their camera end leaning towards his QR ================= */
  const UP = { sestra: c.sami + 0.16, zubar: c.sami + 0.48, covjek: c.sami + 0.8 };
  const HUP = { sestra: [44, 308, -36], zubar: [-50, 318, -22], covjek: [-170, 211, 1] };   /* the wrist when it is up, the tilt */
  const upq = (n, t) => E(UP[n], UP[n] + 0.32, t, ov);
  function raise(n, id, st, side, box, sl, sx, t) {
    const s = st.s, S0 = shl(st, side), m = side ? 1 : -1, l = 76 * s, q = upq(n, t), dn = [S0[0] + m * 12 * s, S0[1] + 136 * s], T = HUP[n], H1 = [lerp(dn[0], T[0], q) + (n === "zubar" ? 42 : 0) * Math.sin(Math.PI * W.clamp(q)), lerp(dn[1], T[1], q)];
    const dx = T[0] - S0[0], dy = T[1] - S0[1], d = Math.min(Math.hypot(dx, dy), l * 1.97), h = Math.sqrt(l * l - d * d / 4), E1 = [S0[0] + dx / 2 + m * Math.abs(dy) / d * h, S0[1] + dy / 2 + Math.abs(dx) / d * h], E0 = [S0[0] + m * 16 * s, S0[1] + 74 * s];
    const H = armP(id, st, side, H1, { sl, El: [lerp(E0[0], E1[0], q), lerp(E0[1], E1[1], q)] }), rr = lerp(m * -6, T[2], q), a = rr * D2R; put(typeof box === "function" ? box(H) : box, [H[0] + 14 * Math.sin(a), H[1] - 14 * Math.cos(a)], rr, sx, Math.abs(sx));
  }
  function scan(t) {
    const show = inW(t, c.sami, c.k15); ["qZ", "qS", "qC"].forEach((id) => { if (!show) setO(id, 0); }); if (!show) return;
    hide("z1F", "z1B", "s0F", "s1B", "s0Q", "c1F", "c1B", "qC"); raise("zubar", "z1", zubAt(t), 1, "qZ", 0.82, 1.5, t); { const o = sesAt(t), S1 = shl(o, 1), H = armP("s1", o, 1, [S1[0] + 18, S1[1] + 142 * o.s], { sl: 0.82 }); hide("s1P"); put("s1F", H, 180, 1.06); } raise("sestra", "s0", sesAt(t), 0, "qS", 0.82, -1.42, t); raise("covjek", "c1", covAt(t), 1, (H) => (H[1] > 262 ? "c1B" : "qC"), 1.8, 1.5, t);   /* he stands behind the dentist: his phone comes up behind him and passes in front only above his hair */
  }
  const on = (a, b, f) => (t) => (inW(t, a, b) ? f(t) : null);
  return { init, pose, PHONE: { kenan: kenPhone, zubar: on(c.k15, c.k16, () => BK.zubar.place), sestra: () => null, covjek: () => null }, shots: [SH(c.k13, 2 + (540 - 800) / 2.9, 76, 1056, 2.9), SH(c.sami, -44, 304, 1100, 1.8), BK.zubar.shot] };
};
