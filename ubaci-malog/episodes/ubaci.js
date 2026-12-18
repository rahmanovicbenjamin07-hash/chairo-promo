/* episodes/ubaci.js: "Ubaci malog" (owner's idea, script v2 approved 2026-12-18, NARACIJA.md).
   Part 1 (node + browser): lines, cues, music stops, sfx.  Part 2 (browser): Z.picture: one set (Brko Barber), one camera track, every pose a pure function of t.
   World: feet on y 640. Wall + door Z 1300 (door x -360…-170), bench + otac Z 1230 (x -560), Lik Z 1160 (rests at x -150), Ajdin Z 1150,
   wife behind the counter Z 1080 (x 440), chair + punac Z 1000 (x 0), Mirza Z 985 (x 205).
   People who come in or go out walk through the door: on their way they are drawn at the door's depth (scale + place matched each frame
   to the camera), so they really come out of the doorway. Freeze: everyone but Mirza is held at c.frz until c.unf (Lik moves again on line 5). */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "mirza", gap: 0.06, say: "Zamisli da si frizer i uleti ti lik u salon." },
    { id: "l2", who: "lik", gap: 0.08, say: "E Mirza, kad ćeš mi ubacit malog?" },
    { id: "l4", who: "mirza", gap: 0.86,   /* round 2: no silent PAUZA: line 4 starts on the rewind's fade tail (rw + 0.85) */ say: "Je l' ovaj lik normalan?", speak: "Jel ovaj lik normalan?" },
    /* round 3 (owner note 2): a slight pause while Mirza lowers his hands, then the rest. l4 + l4b = the v5 take cut in its digital silence (2.10 s) */
    { id: "l4b", who: "mirza", gap: 0.3,   /* round 5 (owner on v7): the pause after "normalan?" 0.3 s shorter */ say: "Sad mi punac, otac i žena misle da sam gej.", speak: "Sad mi punac, otac i žena misle da sam gej!" },
    { id: "l5", who: "mirza", gap: 0.4, say: "Koji je tebi, brate?", speak: "Koji je tebi brate?" },
    { id: "l6", who: "lik", gap: 0.08, say: "Što, šta je problem?" },
    { id: "l7", who: "ajdin", gap: 0.04, say: "Tata!" },
    { id: "l8", who: "mirza", gap: 1.1,   /* round 2: room for the shop's "aaah" (aah-fade.wav, ~-15 dB under its peak when the line starts) */ say: "Subota je puna." },
    { id: "l9", who: "lik", gap: 0.08, say: "Pa kako da ga ubacim?" },
    { id: "l10", who: "mirza", gap: 0.1, say: "Ubaci ga sam.", speak: "Ubaci ga, sam." },
    { id: "l11", who: "lik", gap: 0.5, squeeze: { maxPause: 0.34, keep: 0.3 }, say: "Ajdin… dječije… odmah poslije mene." },
    { id: "l12", who: "lik", gap: 1.8,   /* round 1: +0.5 s = the confirmed screen held after "Zakaži sve" (v4: voiceless stretch ≤ 1.8 s) */ say: "Fala, Mirza, ubacio sam ga!", speak: "Fala Mirza, ubacio sam ga!" },
    { id: "l14", who: "mirza", gap: 1.05, say: "Zamisli." },   /* round 4: +0.2 so PAUZA 2 stays ~0.78 s with the real takes (the walk-out now outlasts l12) */
    /* round 1 (owner's new outro words); "frizer - u": the dash keeps the TTS from saying "frizeru" (Whisper-checked) */
    { id: "cta", who: "mirza", gap: 0.22, duck: -4, say: "Nek ti ga ubace sami preko aplikacije. Napiši FRIZER u komentar i dobiješ je besplatno.", speak: "Nek ti ga ubace sami preko aplikacije. Napiši frizer u komentar i dobiješ je besplatno." }   /* round 4: ElevenLabs (Ivan) says it plainly; the "frizer - u" dash was an edge-tts fix */,
  ],
  /* the owner's dead stops: PAUZA (every sound + the music) from the end of line 2 to "Tata!"; PAUZA 2 from the end of line 12 to "Zamisli." */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["frz", "unf"], ["frz2", "back2"]], endFade: "mend", endFadeLen: 1.6, endGain: 0.3 } }),
  cues: (L) => {
    const c = {}, s = (i) => L.s(`l${i}`), e = (i) => L.e(`l${i}`), w = (i, x) => L.w(`l${i}`, x);
    c.open = 0;
    c.door = w(1, "uleti") - 0.06; c.in0 = c.door + 0.06; c.in1 = c.in0 + 0.95; c.dc1 = c.in1 + 0.1;          // the door flies open, Lik walks in
    c.wave = s(2) + 0.05; c.shk = w(2, "malog") - 0.12;                                                          // the shop hears "malog"
    c.frz = e(2) + 0.04;                                                                                           // PAUZA: all sound stops
    c.rw = e(2) + 0.01; c.rwEnd = c.rw + 0.95;                                                                    // round 1: the DJ spin-back right on the end of line 2, music stopped under it; then silence
    c.kcr = c.frz + 0.1;                                                                                         // round 2: Mirza crashes out at once, under the rewind, while the camera pushes in (both hands up)
    c.lw = e(4) + 0.02; c.lwEnd = Math.max(c.lw + 0.24, L.s("l4b") - 0.04);   /* round 3: the pause after "normalan?": Mirza lowers his hands, the shot stays on his face. round 5: the pause is 0.3 s shorter, so the drop fills it (≈0.26 s, was 0.45) and lands just before the cut */
    c.pun = Math.max(L.s("l4b") - 0.5, c.lwEnd + 0.04); c.bk4 = L.w("l4b", "gej") + 0.24; c.ota = c.pun + (c.bk4 - c.pun) / 3; c.zen = c.pun + 2 * (c.bk4 - c.pun) / 3;   // round 3: punac after the hands are down; back to Mirza on "gej" as in v5, the three cutaways share the time between
    c.pt5 = s(5) - 0.1;                                                                                            // Mirza turns to Lik, clipper pointed
    c.up6 = s(6) + 0.02; c.door2 = s(6) + 0.3; c.aj0 = c.door2 + 0.05; c.aj1 = Math.max(c.aj0 + 0.55, s(7) + 0.05); c.dc2 = c.aj1 + 0.15;
    c.unf = s(7) - 0.02; c.hug = s(7) + 0.06;                                                                      // "Tata!": music back, the shop moves again
    c.aah = s(7) + 0.18;   /* round 2: the shop's relieved "aaah" on the last syllable of "Tata!" */
    c.sip = c.unf + 0.25; c.flat = e(7) + 0.03; c.cut8 = s(8) - 0.05;
    c.hand9 = w(9, "kako") - 0.1; c.sus = w(9, "kako") + 0.05;   // round 2: the shop turns sus on "kako da ga ubacim" (relaxes once the phone is out)
    c.phR = s(11) - 1.0; c.phU = s(11) - 0.7; c.on = c.phU + 0.1; c.sus1 = c.phU + 0.2;   /* round 2: the sus looks end once the phone is out */                                               // the phone comes out of his pocket
    c.t1 = Math.max(c.phU + 0.6, w(11, "Ajdin") - 0.1);                                                           // "+ Dodaj osobu"
    c.letters = [0, 1, 2, 3, 4].map((i) => c.t1 + 0.22 + i * 0.07);
    c.t2 = c.t1 + 0.7; c.t3 = c.t2 + 0.6;                                       // name → Nastavi · Mirza → Nastavi
    c.t4 = Math.max(c.t3 + 0.65, w(11, "dječije") + 0.3); c.t5 = Math.max(c.t4 + 0.7, w(11, "poslije") + 0.15);   // Dječije šišanje · Odmah poslije
    c.t6 = Math.max(c.t5 + 0.75, e(11) + 0.15); c.done = c.t6 + 0.03; c.ok = c.t6 + 0.05; c.phD = c.t6 + 0.95;   // round 1: the confirmed screen (built by +0.4, readable ~0.8 s until the phone is down)                        // Zakaži sve · 32 KM
    c.out0 = Math.max(s(12) + 0.25, c.phD + 0.4); c.out1 = Math.max(c.out0 + 0.9, e(12) - 0.05); c.door3 = c.out1 - 0.4; c.dc3 = c.out1 + 0.15;
    c.frz2 = Math.max(e(12) + 0.04, c.out1 + 0.05); c.trn2 = c.frz2 + 0.05; c.back2 = s(14) - 0.02;                                        // PAUZA 2: everyone turns to Mirza
    c.cta = L.s("cta") + 0.1; c.filmEnd = L.e("cta") + 0.7; c.mend = c.filmEnd - 1.7; c.brand = c.filmEnd; c.endCard = c.cta;
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur] */
  fxFloorDb: -31,
  sfx: [
    ["open", "clipper-on.wav", 0, 0.12, 0, "frz"], ["rw", "assets/sfx/dl/rewind-b.mp3", 0, 0.4, 0, 0.95], ["door", "door-bell.mp3", 0, 0.55, 0, 1.6],
    ["pun", "whoosh-short.mp3", 0, 0.08, 0.07], ["ota", "whoosh-short.mp3", 0, 0.08, 0.07], ["zen", "whoosh-short.mp3", 0, 0.08, 0.07],
    ["door2", "door-bell.mp3", 0, 0.45, 0, 1.4], ["hug", "assets/sfx/dl/cloth.mp3", 0, 1.4, 0.27, 0.5], ["aah", "assets/sfx/aah-fade.wav", 0, 0.3, 0], ["sip", "tick.wav", 0, 0.5, 0.035, 0.4],
    ["cut8", "clipper-on.wav", 0, 0.1, 0, "phR"], ["phR", "assets/sfx/dl/cloth.mp3", 0, 1.2, 0.27, 0.5],
    ["t1", "click-soft.mp3", 0, 0.45, 0.045], ["t2", "click-soft.mp3", 0, 0.45, 0.045], ["t3", "click-soft.mp3", 0, 0.45, 0.045], ["t4", "click-soft.mp3", 0, 0.45, 0.045], ["t5", "click-soft.mp3", 0, 0.45, 0.045],
    ["t6", "click-soft.mp3", 0, 0.5, 0.05], ["done", "chime-tight.wav", 0, 0.7, 0.02], ["phD", "assets/sfx/dl/cloth.mp3", 0, 1.2, 0.27, 0.5],
    ["door3", "door-bell.mp3", 0, 0.45, 0, "frz2"],
  ],
  ambience: [],
  sfxLists: [["letters", "key-press.mp3", 0.3, 0.073]],
});

window.Z.picture = function (W) {
  const { c, LS, LE, E, eb, e3, clamp, lerp, f1, setA, setT, setO, cam, mixC, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, INK, GOLD, CHROME, CHROME2, byId } = W;
  const S = P2.SKIN, LOOK = window.CAST.LOOK, FY = 640, SIT = 70, KX = 205, s = (i) => LS(`l${i}`), e = (i) => LE(`l${i}`);
  const at = (t, arr) => { let v = arr[0][1]; for (const [a, q] of arr) if (t >= a) v = q; return v; };
  const soft = (x) => 0.5 - 0.5 * Math.cos(Math.PI * x);
  const tw = (t, arr, d = 0.22, f) => { let v = arr[0][1]; for (let i = 1; i < arr.length; i++) { const [a, q, dd] = arr[i]; v = lerp(v, q, E(a, a + (dd || d), t, f)); } return v; };
  const pose = (id, st) => { const el = byId(id); if (el) P2.pose(el, st); };
  const G = (id, body) => `<g id="${id}">${body}</g>`;
  const noArms = (id) => ["armL", "armR"].forEach((a) => { const q = byId(id).querySelector("." + a); if (q) q.setAttribute("opacity", 0); });
  const br = (t, p, a = 1.6) => a * Math.sin(t * 2.1 + p), sway = (t, p, a = 1.2) => a * Math.sin(t * 1.3 + p);
  const talk = (t, id, a = 2.2) => (t >= LS(id) && t < LE(id) ? a * Math.sin((t - LS(id)) * 15) : 0);
  const bk = (t, arr) => (arr.some((a) => t >= a && t < a + 0.1) ? 1 : 0);
  /* the freeze: the shop's clock for everyone but Mirza (and Lik once he talks again) */
  const fz = (t) => (t >= c.frz && t < c.unf ? c.frz : t);
  /* round 2: the sus look on line 9 (0 … 1): a slow small turn toward Lik, off again once the phone is out */
  const sq = (t) => E(c.sus, c.sus + 0.4, t, soft) * (1 - E(c.sus1, c.sus1 + 0.4, t, soft));

  /* ================= props ================= */
  const LEATHER = "#B4533C", LEATH2 = "#96412E";
  const chairBack = rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairFront = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  const cape = (() => { const y = FY - 432 + SIT; return `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#B7D3E6"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/>`; })();
  const shins = (x, col, y0 = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y0, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y0 + 86, 21, 10, "#1c1c1c"); }).join("");
  const clipperG = rect(-13, -20, 26, 84, "#23262B", 10) + rect(-13, 10, 26, 8, GOLD) + rect(-15, -34, 30, 18, CHROME, 4) + [-11, -5, 1, 7].map((x) => rect(x, -42, 4, 10, CHROME2)).join("");
  const phoneBack = rect(-23, -44, 46, 88, "#23262B", 11) + rect(-18, -39, 18, 22, "#15171A", 6) + circ(-9, -33, 4, "#4A5058") + circ(-9, -23, 4, "#4A5058");
  const cupG = path("M-15 -16 H15 L12 14 Q0 20 -12 14Z", "#F7F3E8") + ell(0, -16, 15, 4, "#6B4226") + `<path d="M14 -9 Q26 -8 24 2 Q22 9 12 7" stroke="#F7F3E8" stroke-width="5" fill="none"/>`;
  /* round 1: Mirza's crash-out hands. openG: an open hand, palm to us, fingers up (wrist at 0 10, his left = viewer-right, thumb to the inside);
     gripG: the clipper hand closed round the handle (finger bands across it, thumb along it), in the clipper's own frame */
  const SKB = S.b, SKD = "#C98E66";
  const cap = (x1, y1, x2, y2, w, col = SKB) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const openG = cap(-12.6, -18, -13.6, -46, 8.6) + cap(-4.2, -18, -4.4, -52, 8.8) + cap(4.2, -18, 4.6, -51, 8.8) + cap(12.6, -18, 13.8, -43, 8.2)
    + rect(-17.5, -24, 35, 36, SKB, 13) + cap(-14, -2, -29, -20, 10) + `<path d="M-8 -6 Q0 0 9 -8" stroke="${SKD}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`;
  /* round 4: the same open hand with the thumb relaxed along the fingers: used from the tip-over on, so the hanging hand has no thumb sticking in */
  const relaxG = cap(-12.6, -18, -13.6, -46, 8.6) + cap(-4.2, -18, -4.4, -52, 8.8) + cap(4.2, -18, 4.6, -51, 8.8) + cap(12.6, -18, 13.8, -43, 8.2)
    + rect(-17.5, -24, 35, 36, SKB, 13) + cap(-15, -4, -21, -26, 9.5) + `<path d="M-8 -6 Q0 0 9 -8" stroke="${SKD}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`;
  const gripG = rect(-18, -12, 36, 30, SKB, 12) + [-5, 3, 11].map((y) => `<path d="M-16 ${y} H16" stroke="${SKD}" stroke-width="2" stroke-linecap="round"/>`).join("") + cap(-17, -14, -17, 6, 10) + `<path d="M-21 6 Q-17 10 -13 6" stroke="${SKD}" stroke-width="1.6" fill="none" opacity=".6"/>`;
  const ballG = circ(0, 0, 30, "#F7F3E8") + path("M0 -12 L11 -4 L7 9 L-7 9 L-11 -4Z", INK) + path("M0 -30 L0 -12 M11 -4 L28 -9 M7 9 L17 24 M-7 9 L-17 24 M-11 -4 L-28 -9", "none", `stroke="${INK}" stroke-width="3"`);
  const bArm = (id, shirt, skin, sl) => `<g id="${id}" data-sl="${sl}" opacity="0"><path class="u" fill="none" stroke="${sl < 1 ? skin : shirt}" stroke-width="${sl < 1 ? 24 : 30}" stroke-linecap="round"/><path class="f" fill="${skin}"/><path class="s" fill="${shirt}"/><path class="k" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="3.5" stroke-linecap="round"/><path class="t" fill="none" stroke="${shirt}" stroke-width="31" stroke-linecap="round"/></g>`;
  const taper = (A, a, B, b) => { const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, P = (C, r, q) => `${f1(C[0] + nx * r * q)} ${f1(C[1] + ny * r * q)}`; return `M${P(A, a, 1)} L${P(B, b, 1)} A${f1(b)} ${f1(b)} 0 0 0 ${P(B, b, -1)} L${P(A, a, -1)} A${f1(a)} ${f1(a)} 0 0 0 ${P(A, a, 1)}Z`; };
  const poseB = (id, A, El, Wr, r) => { W.ARMS[id] = { S: A, E: El, H: Wr, side: -1 }; const g = byId(id), long = +g.dataset.sl > 1, q = (k, v) => g.querySelector(k).setAttribute("d", v), m = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
    g.setAttribute("opacity", 1); q(".u", `M${f1(A[0])} ${f1(A[1])} L${f1(El[0])} ${f1(El[1])}`); q(".f", taper(El, 12, Wr, r));
    if (long) { const C = m(El, Wr, 0.62); q(".s", taper(El, 15, C, lerp(15, r + 4, 0.62))); q(".k", ""); q(".t", `M${f1(A[0])} ${f1(A[1])} L${f1(El[0])} ${f1(El[1])}`); }
    else { q(".s", ""); q(".k", ""); const C = m(A, El, +g.dataset.sl); q(".t", `M${f1(A[0])} ${f1(A[1])} L${f1(C[0])} ${f1(C[1])}`); } };

  /* ================= the shop ================= */
  const WZ = 1300, BZ = 1230, LZ = 1160, AZ = 1150, WFZ = 1080, CZ = 1050, BC = -820, BX = -760, LX = -320, AX = -258, DX = -465, WX = 410, CNT0 = 270, CNT1 = 610, WALL = "#EADCBF";
  function wall() {
    let q = rect(-2400, -2400, 5000, 3800, WALL);
    for (let x = -2400; x < 2600; x += 120) q += rect(x, -2400, 40, 3040, "rgba(255,255,255,.22)");
    q += rect(-92, -254, 464, 92, INK, 20) + txt(140, -192, 46, GOLD, "BRKO BARBER", 'letter-spacing="3"');
    q += rect(-60, 40, 400, 330, "#CFC6B4", 26) + rect(-42, 58, 364, 294, "#DCE8EC", 18) + path("M0 84 L90 84 L0 250Z", "rgba(255,255,255,.55)");
    q += rect(-90, 400, 460, 24, "#5E3E26", 8) + [[-60, "#2E6F8E", 60], [-28, "#E7C266", 44], [4, "#C8343B", 54], [270, "#3FA37A", 62], [304, "#F7F3E8", 46], [334, "#7C5EA6", 56]].map(([x, col, h]) => rect(x, 400 - h, 24, h, col, 6) + rect(x + 7, 400 - h - 12, 10, 14, INK, 3)).join("");
    q += rect(560, 60, 250, 210, INK, 16) + txt(685, 112, 29, GOLD, "CJENOVNIK") + [["Fade", "20 KM"], ["Dječije", "12 KM"]].map(([a, b], i) => `<text x="582" y="${170 + i * 52}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="#FBF8F0">${a}</text><text x="790" y="${170 + i * 52}" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="${GOLD}" text-anchor="end">${b}</text>`).join("");
    for (const [x, col] of [[-960, "#B7D3E6"], [-840, "#F2D6A2"]]) q += rect(x - 46, 60, 92, 116, "#5E3E26", 6) + rect(x - 38, 68, 76, 100, col, 4) + circ(x, 118, 22, "#E4AE84") + path(`M${x - 23} 120 Q${x - 26} 88 ${x} 88 Q${x + 26} 88 ${x + 23} 120 Q${x} 102 ${x - 23} 120Z`, "#2A1D15") + path(`M${x - 30} 168 Q${x - 28} 142 ${x} 142 Q${x + 28} 142 ${x + 30} 168Z`, "#2E5E7E");
    /* the door: frame, the street outside, the leaf (#doorL swings on its left hinge), the little bell */
    q += rect(-578, 90, 226, 556, "#5E3E26", 8) + rect(-560, 108, 190, 532, "#CFE3EE") + rect(-560, 300, 190, 260, "#D8A878") + [[-540, 330], [-480, 330], [-420, 330]].map(([x, y]) => rect(x, y, 34, 46, "#8FA9BC", 3)).join("") + rect(-560, 560, 190, 80, "#B9B2A6");
    q += G("doorL", rect(-560, 108, 190, 532, "#7A5234", 6) + rect(-540, 134, 150, 230, "#9DB6C4", 6) + path("M-540 134 H-462 L-540 260Z", "rgba(255,255,255,.3)") + rect(-544, 400, 158, 6, "rgba(0,0,0,.12)") + circ(-390, 420, 10, GOLD));
    q += circ(-465, 82, 11, GOLD) + rect(-467, 60, 4, 14, "#5E3E26");
    return q;
  }
  const bench = rect(BC - 230, 572, 468, 26, "#9A6B43", 8) + rect(BC - 230, 590, 468, 12, "#7A5234", 4) + [-214, -4, 206].map((x) => rect(BC + x, 600, 16, 42, "#5E3E26", 3)).join("");
  const lap = (x, col) => rect(x - 48, 556, 96, 34, col, 15) + [-1, 1].map((q) => rect(x + q * 24 - 15, 568, 30, 62, col, 11) + ell(x + q * 26, 634, 20, 9, "#1c1c1c")).join("");
  W.SET.shop = () => {
    const L = [], add = (z, html, on) => L.push({ Z: z, html, on });
    add(WZ, svgAt(-2400, -2400, 5000, 3800, wall() + planks(640, 2600, 640)));
    add(BZ + 4, svgAt(-1400, 0, 1400, 700, bench));
    add(BZ, P2.el("ota", LOOK.otac, BX, FY) + svgAt(-1400, 0, 1400, 700, lap(BX, LOOK.otac.pants) + zArm("oL", LOOK.otac.shirt, LOOK.otac.skin, 28) + zArm("oR", LOOK.otac.shirt, LOOK.otac.skin, 28) + G("oCup", cupG)));
    /* Lik: the arm that takes the phone (behind the body) + the phone rig, the figure, the other arm; both arm groups scale with him at the door */
    add(LZ, svgAt(-1400, 0, 1800, 900, G("likG0", bArm("lP", LOOK.lik.shirt, LOOK.lik.skin, 2))) + `<div id="likP"></div>` + P2.el("lik", LOOK.lik, LX, FY) + svgAt(-1400, 0, 1800, 900, G("likG1", zArm("lB", LOOK.lik.shirt, LOOK.lik.skin, 30))));
    add(AZ, P2.el("ajd", LOOK.ajdin, AX, FY) + svgAt(-1400, 0, 1800, 900, G("ball", ballG)));
    add(WFZ, P2.el("zen", LOOK.zena, WX, FY) + svgAt(0, 0, 1000, 900, zArm("zB", LOOK.zena.shirt, LOOK.zena.skin, 26) + G("zPh", phoneBack)));
    add(CZ, svgAt(200, 200, 700, 800, rect(CNT0, 520, CNT1 - CNT0, 140, "#8A5E3A", 8) + rect(CNT0 - 12, 504, CNT1 - CNT0 + 24, 22, "#5E3E26", 8) + rect(CNT0 + 40, 548, 120, 90, "#7A5234", 6) + rect(CNT0 + 180, 548, 120, 90, "#7A5234", 6)));
    add(1010, svgAt(-300, 200, 600, 600, chairBack));
    add(1000, P2.el("pun", LOOK.punac, 0, FY) + svgAt(-400, 0, 800, 900, shins(0, "#2E3A5C") + chairFront + cape));
    add(985, P2.el("mir", LOOK.mirza, KX, FY) + svgAt(-400, 0, 1200, 900, G("kTool", clipperG) + zArm("kL", LOOK.mirza.shirt, S.b, 30) + zArm("kR", LOOK.mirza.shirt, S.b, 30) + G("kGrip", gripG) + G("kOpen", openG) + G("kOpen2", relaxG)));
    return L;
  };

  /* ================= the camera: [time, C, move duration (0 = cut), slow push to C2 until the next shot] ================= */
  const P = (X, Y, k, sx, sy, Zr = 1000) => cam(X - (sx - 540) / k, Y - (sy - 960) / k, k, 0, Zr), CUT = 0;
  const WIDE = (k) => P(-210, 330, k, 540, 900);
  const MIR = (k) => P(KX, 300, k, 600, 820, 985);
  const LIKS = (k) => P(LX, 314, k, 470, 820, LZ);
  const PH = (k) => P(LX - 151, 300, k, 380, 1010, LZ);   // the phone left of his head, the rows near the frame centre
  const SH = [
    [-1, MIR(2.55), CUT, MIR(2.62)],                                                       // 1 Mirza big, cutting punac, eyes on us
    [c.door - 0.05, P(-130, 330, 1.4, 540, 860), 0.6, P(-130, 330, 1.45, 540, 860)],       //   "uleti": the door flies open, Lik walks in
    [s(2) - 0.05, LIKS(2.15), 0.5, LIKS(2.25)],                                            // 2 Lik, loud, from the door
    [c.frz, P(KX, 300, 3.0, 520, 760, 985), 0.8, P(KX, 300, 3.08, 520, 760, 985)],   // 4 round 2: with the rewind, one eased push from Lik onto Mirza crashing out (no PAUZA wide)
    [c.pun, P(0, 384, 2.6, 540, 900), CUT, P(0, 384, 2.68, 540, 900)],                    //   "punac"
    [c.ota, P(BX, 384, 2.3, 540, 900, BZ), CUT, P(BX, 384, 2.36, 540, 900, BZ)],          //   "otac"
    [c.zen, P(WX, 314, 2.4, 540, 860, WFZ), CUT, P(WX, 314, 2.46, 540, 860, WFZ)],        //   "žena"
    [c.bk4, MIR(2.5), CUT, MIR(2.56)],                                                     //   back to Mirza
    [c.pt5, P(-60, 320, 1.6, 540, 860), 0.55, P(-60, 320, 1.66, 540, 860)],                  // 5 Mirza turns to Lik
    [s(6) - 0.05, P(LX - 20, 330, 1.9, 600, 860, LZ), 0.5, P(LX - 20, 330, 1.96, 600, 860, LZ)], // 6-7 Lik, the door behind him, Ajdin
    [c.flat, MIR(2.45), 0.45, MIR(2.5)],                                                    //   Mirza's flat look · 8
    [s(9) - 0.08, P(-25, 340, 1.72, 540, 1010), CUT, P(-25, 340, 1.76, 540, 1010)], // 9 round 2: Lik + Ajdin with the shop's sus faces (punac, Mirza) in frame
    [s(10) - 0.06, MIR(2.6), 0.4, MIR(2.64)],                                               // 10 "Ubaci ga sam."
    [c.phU - 0.1, PH(3.15), 0.6, PH(3.2)],                                                  // 11 the phone beside his head
    [c.phD, P(LX - 40, 340, 1.5, 540, 880, LZ), 0.6, P(LX - 60, 340, 1.4, 540, 880, LZ)],         // 12 out through the door
    [c.frz2, P(205, 330, 1.75, 540, 880), CUT, P(205, 330, 1.8, 540, 880)],                                                  // PAUZA 2: everyone turns to Mirza
    [s(14) - 0.1, MIR(2.7), 0.4, MIR(2.75)],                                               // 14 "Zamisli."
    [c.cta + 0.3, MIR(2.2), 1.2, MIR(2.1)],                                                 // outro, behind the glass
  ];
  const shotAt = (i, t) => { const [a, A, , B] = SH[i], b = i + 1 < SH.length ? SH[i + 1][0] : W.DUR; return mixC(A, B, clamp((t - Math.max(0, a)) / Math.max(0.1, b - Math.max(0, a)))); };
  function shot(t) {
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    let C = shotAt(i, t); const [a, , d] = SH[i]; if (d && t < a + d) C = mixC(shotAt(i - 1, t), C, e3(clamp((t - a) / d)));
    return { s: "shop", C: W.drift(C, t, 0.3) };
  }

  /* someone on their way through the door: drawn in their own layer (Zl) as if at depth Zv (scale + place matched to the camera) */
  const kOf = (Z, C) => 1000 / (Z - C.z);
  function atDepth(x, Zv, Zl, C) { const kv = kOf(Zv, C), kl = kOf(Zl, C), sx = 540 + kv * (x - C.x), sy = 960 + kv * (FY - C.y); return { x: C.x + (sx - 540) / kl, y: C.y + (sy - 960) / kl, s: kv / kl }; }

  /* ================= the phone: the proven anketa rig (pocket ↔ low ↔ up beside the head) ================= */
  let rL; const SC = 0.372, WR = HandPhone.WR;
  function mountPhones() {
    const st = document.createElement("style"); st.textContent = AppS.css; document.head.appendChild(st);
    const R = HandPhone.grip({ skin: [S.a, "#E0AE86"] }), ph = IPhone.create(R.screenHost, { id: "pl", time: "16:40", battery: 72, glare: false });
    ph.content.innerHTML = AppS.group("pg"); R.el.style.zIndex = 0; byId("likP").appendChild(R.el); rL = R.el;
  }
  const rig = (el, on, x, y, sc, r) => { const v = on ? "visible" : "hidden"; if (el.style.visibility !== v) el.style.visibility = v; if (on) el.style.transform = `translate(${f1(x)}px,${f1(y)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`; };
  const wrist = (x, y, sc, deg) => { const a = deg * Math.PI / 180, wx = WR[0] * sc, wy = WR[1] * sc; return [x + wx * Math.cos(a) - wy * Math.sin(a), y + wx * Math.sin(a) + wy * Math.cos(a)]; };
  const PKT = [-14, 455, 0.125, 6, -82, 474], LOW = [-100, 430, 0.138, -5, -86, 470], UP = [-151, 302, SC, -2, -76, 524], mixP = (A, B, q) => A.map((v, i) => lerp(v, B[i], q));
  /* the phone arm (viewer-left): u > 0 = the phone is in the hand at P; else the empty hand at `rest`, reach 0…1 towards the pocket */
  function phoneArm(X, Y, st, P, u, reach, rest, elR) {
    const on = u > 0.001, w0 = wrist(X + P[0], Y - FY + P[1], P[2], P[3]), w = on ? w0 : [lerp(rest[0], w0[0], reach), lerp(rest[1], w0[1], reach)], A = shoulder(X, Y, 1, st, 0);
    rig(rL, on, X + P[0], Y - FY + P[1], P[2], P[3]); const dd = on ? 0 : 1 - reach;
    poseB("lP", A, [lerp(X + P[4], elR[0], dd), lerp(Y - FY + P[5], elR[1], dd)], w, lerp(14, 19.5, clamp((P[2] - 0.125) / (SC - 0.125)))); }

  /* ================= Mirza + punac ================= */
  function chair(t) {
    const cutting = t < c.frz || (t >= c.cut8 && t < c.frz2), tf = fz(t);
    /* punac: relaxed under the clipper → "malog": eyes up and over to Lik, frozen → closes his eyes → PAUZA 2: turns to Mirza */
    const shk = E(c.shk, c.shk + 0.25, t), t2 = E(c.trn2, c.trn2 + 0.45, t);
    const q9 = sq(t), pl = lerp(lerp(3, -7, shk), 8, t2) - 2 * q9, pm = at(t, [[0, "dry"], [c.shk, "stun"], [c.unf + 0.3, "shut"], [c.flat + 1.4, "dry"], [c.sus, "sus"], [c.sus1, "dry"], [c.frz2, "stun"]]);
    pose("pun", { sit: SIT, noLegs: true, head: lerp(lerp(2, -3, shk), 4, t2) + sway(tf, 1, 0.8) - 4 * q9, look: pl, lookY: lerp(lerp(3, -4, shk), 0, t2), faceX: pl * 0.5, mood: pm, wide: 1 + 0.18 * shk * (t < c.unf ? 1 : 0) + 0.18 * t2, bob: br(tf, 0, 1.1), blink: bk(t, [1.3, c.flat + 0.6, s(9) + 0.4, s(11) + 1.2]) }); noArms("pun");
    /* Mirza */
    const toCam = t < e(1) + 0.15 || (t >= c.frz + 0.1 && t < c.pt5) || (t >= c.flat && t < c.cut8 + 0.2) || t >= s(14) - 0.2;
    const lk = toCam ? 0 : t >= c.pt5 && t < c.flat ? -9 : t >= e(1) && t < c.frz ? -9 : -7;
    const mood = at(t, [[0, "dry"], [c.frz, "dead"], [c.kcr, "crash"], [c.pt5, "icy"], [c.flat, "dead"], [c.cut8, "dry"], [c.sus, "sus"], [s(10), "dead"], [c.frz2, "dry"], [s(14), "dead"], [c.cta, "cool"]]);
    const look = tw(t, [[0, 0], [e(1) + 0.1, -9, 0.2], [c.frz + 0.15, 0, 0.5], [c.pt5, -9, 0.3], [c.flat, 0, 0.2], [c.cut8 + 0.15, -7, 0.2], [c.frz2 + 0.1, 0, 0.45]], 0.2);
    void lk;
    const lookY = tw(t, [[0, 0], [e(1) + 0.1, -1], [c.frz + 0.15, 0, 0.5], [c.cut8 + 0.15, 5], [s(9), 1], [s(10) - 0.05, 5], [s(11), 2], [c.frz2 + 0.1, 0, 0.45]], 0.2);
    const head = tw(t, [[0, -2], [e(1) + 0.1, -6, 0.3], [c.frz + 0.15, 0, 0.6], [c.pt5, -7, 0.35], [c.flat, 0, 0.25], [c.cut8 + 0.15, -5, 0.3], [c.frz2 + 0.1, 0, 0.5]], 0.25);
    /* round 1 (owner note 2): the crash-out. Both hands up (0.35 s), open hand + the clipper hand, a little toward us; held through line 4,
       kept alive by a slow sway (period > 1 s, no twitch); into the line-5 point at Lik */
    const cr = (t >= c.pun && t < c.bk4 ? 0 : 1) * E(c.kcr, c.kcr + 0.35, t, soft) * (1 - E(c.lw, c.lwEnd, t, soft)) * (1 - E(c.pt5 - 0.05, c.pt5 + 0.35, t, soft)),   /* round 3: down in the pause, and they stay down */   /* v4: hands down (off his own shot) on the punac / otac / wife cutaways */ cw = (ph, a) => cr * a * Math.sin(t * 4.2 + ph);
    const kst = { x: 0, head: head + cw(0.4, 2.2) + sway(t, 2, 0.8) + ["l5", "l8", "l10"].reduce((v, i) => v + talk(t, i, 1.2), 0), look, lookY, faceX: look * 0.7, mood, bob: br(t, 1.4), lean: tw(t, [[0, -2], [c.pt5, -4, 0.35], [c.flat, -2]]), blink: bk(t, [1.7, c.frz + 0.9, s(5) + 0.6, c.flat + 0.5, s(9) + 0.5, s(11) + 0.9, c.cta + 1.0, c.cta + 3.0]) };
    pose("mir", kst); noArms("mir");
    const K0 = shoulder(KX, FY, 1, kst, 0), K1 = shoulder(KX, FY, 1, kst, 1), jit = cutting ? 1.5 * Math.sin(t * 46) : 0, stk = cutting ? 22 * Math.abs(Math.sin(t * 3.1)) : t < c.unf ? 22 * Math.abs(Math.sin(c.frz * 3.1)) : t >= c.frz2 ? 22 * Math.abs(Math.sin(c.frz2 * 3.1)) : 0;
    /* viewer-left hand: cuts (the clipper at punac's temple); line 5: up and pointed at Lik; then down to the side until line 8 */
    const pt = E(c.pt5, c.pt5 + 0.4, t, soft) * (1 - E(c.flat, c.flat + 0.45, t, soft)), rest = t >= c.flat && t < c.cut8 ? E(c.flat, c.flat + 0.3, t, soft) * (1 - E(c.cut8 - 0.3, c.cut8, t, soft)) : 0;
    const cutP = [104 + jit, 392 - stk], ptP = [KX - 150, 372], dnP = [KX - 82, 470];
    let H = [lerp(lerp(cutP[0], ptP[0], pt), dnP[0], rest), lerp(lerp(cutP[1], ptP[1], pt), dnP[1], rest)];
    const under = (A, Hh, n) => { const dx = Hh[0] - A[0], dy = Hh[1] - A[1], l = Math.hypot(dx, dy) || 1, b = l < n ? Math.sqrt(n * n - l * l) / 2 : 6; return [Math.min(A[0] - 16, (A[0] + Hh[0]) / 2 + dy / l * b), (A[1] + Hh[1]) / 2 - dx / l * b]; };
    const mix2 = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
    /* high on "normalan?", then (off screen, on the punac cut) they settle to shoulder height, still up and open, clear of the wife's face behind him */
    const lo = E(c.pun, c.pun + 0.6, t, soft), cL = [KX - 126 - 2 * lo + cw(1, 3), 316 + 22 * lo + cw(2.1, 4)], cR = [lerp(KX + 100, KX + 150, lo) + cw(2.6, 3), lerp(306, 446, lo) + cw(0.9, 4)];
    const elL = mix2(under(K0, H, 132), [KX - 120, 428 + 14 * lo], cr); H = mix2(H, cL, cr);
    H = drawArm("kL", K0, H, 0, { el: elL, reach: 285, sleeve: -0.75 });
    let HR = mix2([KX + 62, 512 + br(t, 1, 1)], cR, cr), elR = mix2([KX + 66, 462], [lerp(KX + 122, KX + 86, lo), lerp(420, 500, lo)], cr), fl = 1, uL = -1;
    /* round 4 (owner on v6: "fix hands"): the open hand drops straight down at his side. The elbow leads (down and out, swung round the
       shoulder, never inside it), the hand falls just outside the apron edge, and the hand turns fingers-down the way a real hand does seen
       from the front: it tips over toward us (a vertical flip through foreshortening, back of the hand at the end), never sideways, so the
       fingers never point in across the apron (or out to the side) */
    if (t >= c.lw && t < c.pun) {
      const x = clamp((t - c.lw) / (c.lwEnd - c.lw)), uh = soft(x), ue = soft(clamp(x / 0.6)), rH = [KX + 62, 512 + br(t, 1, 1)];
      HR = [lerp(cR[0], rH[0], uh) + 12 * Math.sin(Math.PI * uh), lerp(cR[1], rH[1], uh)];
      const pol = (Q) => [Math.atan2(Q[1] - K1[1], Q[0] - K1[0]), Math.hypot(Q[0] - K1[0], Q[1] - K1[1])], [a0, l0] = pol([KX + 122, 420]), [a1, l1] = pol([KX + 66, 462]);
      elR = [K1[0] + lerp(l0, l1, ue) * Math.cos(lerp(a0, a1, ue)), K1[1] + lerp(l0, l1, ue) * Math.sin(lerp(a0, a1, ue))]; fl = Math.cos(Math.PI * soft(clamp((uh - 0.32) / 0.4))); uL = uh;
    }
    drawArm("kR", K1, HR, 1, { el: elR, sleeve: -0.75 });
    const tr = lerp(lerp(lerp(-62, -100, pt), -168, rest), -34, cr); setO("kTool", 1); setT("kTool", `translate(${f1(H[0])} ${f1(H[1] + 4)}) rotate(${f1(tr)})`);
    /* the open hand along the forearm (fingers up, tipped 10° out), the grip round the clipper; both only while the hands are up */
    const ang = (El, Hh) => Math.atan2(Hh[0] - El[0], El[1] - Hh[1]) * 180 / Math.PI, ho = clamp(((t >= c.lw && t < c.pun ? 1 : cr) - 0.15) / 0.45);   /* round 3: no see-through hands while they come down: open hand + grip stay solid until the cut to punac */
    const sy = 1.2 * Math.sign(fl || 1) * Math.max(0.42, Math.abs(fl));   /* round 4: the tip-over flip (fl 1 → -1), never thinner than 0.42 */
    const rlx = uL >= 0 && fl < 0.6, oT = `translate(${f1(HR[0])} ${f1(HR[1] + 6)}) rotate(${f1(uL < 0 ? ang(elR, HR) + 24 : lerp(ang([KX + 122, 420], cR) + 24, -6, uL))}) scale(1.2 ${sy.toFixed(3)})`;   /* round 4: the relaxed-thumb hand from the tip-over on */
    setO("kOpen", rlx ? 0 : ho); setT("kOpen", oT); setO("kOpen2", rlx ? ho : 0); setT("kOpen2", oT);
    setO("kGrip", ho); setT("kGrip", `translate(${f1(H[0])} ${f1(H[1] + 4)}) rotate(${f1(tr)}) scale(1.05)`);
  }
  const w4 = (x) => { try { return W.Z.T.lines.l4.times[W.Z.T.lines.l4.text.indexOf(x)]; } catch (_) { return 0; } };

  /* ================= otac + the wife (frozen in the PAUZA, turn to Mirza in PAUZA 2) ================= */
  function family(t) {
    const tf = fz(t), shk = E(c.shk, c.shk + 0.25, t), t2 = E(c.trn2, c.trn2 + 0.45, t);
    /* otac: the coffee comes up slowly on line 2, stops halfway on "malog"; after "Tata!" he sips and puts it down */
    const lift = E(s(2) - 0.4, c.shk + 0.3, tf, soft) * 0.55, sip = E(c.sip, c.sip + 0.4, t, soft) * (1 - E(c.sip + 1.0, c.sip + 1.5, t, soft)), down = t >= c.sip + 1.0 ? E(c.sip + 1.0, c.sip + 1.5, t, soft) : 0;
    const cupU = t >= c.unf ? Math.max(lerp(0.55, 1, sip), down ? lerp(0.55, 0, down) : 0) : lift;
    const q9 = sq(t), ol = lerp(lerp(4, 8, shk), 10, t2) + 2 * q9, ost = { x: 0, sit: 62, noLegs: true, head: lerp(lerp(-2, 4, shk), 6, t2) + sway(tf, 3, 1) - 6 * sip + 4 * q9, look: ol, lookY: lerp(lerp(3, -2, shk), 0, t2) - 2 * sip, faceX: 4, mood: at(t, [[0, "dry"], [c.shk, "stun"], [c.unf + 0.2, "dry"], [c.sus, "sus"], [c.sus1, "dry"], [c.frz2, "stun"]]), wide: 1 + 0.16 * shk * (t < c.unf ? 1 : 0) + 0.16 * t2, bob: br(tf, 2, 1.2), blink: bk(t, [2.2, c.flat + 0.9, s(10) + 0.3]) };
    pose("ota", ost); noArms("ota");
    const OR = shoulder(BX, FY, 1, ost, 1), OL = shoulder(BX, FY, 1, ost, 0), cupH = [lerp(BX + 42, BX + 22, cupU), lerp(552, 420, cupU)];
    drawArm("oR", OR, cupH, 1, { need: 118, sleeve: 0.8, el: [lerp(BX + 74, BX + 66, cupU), lerp(520, 470, cupU)] });
    drawArm("oL", OL, [BX - 20, 552], 0, { need: 112, sleeve: 0.8 });
    setT("oCup", `translate(${f1(cupH[0] + 4)} ${f1(cupH[1] - 18)})`);
    /* the wife: on her phone; on "malog" she lowers it and looks over; after "Tata!" back to it */
    const low = t < c.unf ? shk : 1 - E(c.unf + 0.3, c.unf + 0.8, t, soft), zl = t >= c.frz2 ? lerp(-2, -9, t2) : lerp(lerp(2, -9, low), -9, q9);
    const zst = { x: 0, head: lerp(-3, -5, low) + sway(tf, 4, 1) + lerp(0, -3, t2) - 4 * q9, look: zl, lookY: t >= c.frz2 ? lerp(5, 0, t2) : lerp(lerp(6, -1, low), 0, q9), faceX: zl * 0.5, mood: at(t, [[0, "flat"], [c.shk, "stun"], [c.unf + 0.4, "flat"], [c.sus, "sus"], [c.sus1, "flat"], [c.frz2, "stun"]]), wide: 1 + 0.16 * (t < c.unf ? shk : 0) + 0.16 * t2, bob: br(tf, 4, 1.2), blink: bk(t, [1.1, c.flat + 0.3, s(12) + 0.2]) };
    pose("zen", zst); noArms("zen"); const Z0 = shoulder(WX, FY, 1, zst, 1), ph = [lerp(WX + 34, WX + 52, low), lerp(452, 498, low)];
    drawArm("zB", Z0, ph, 1, { need: 112, sleeve: 0.82, el: [WX + 70, lerp(472, 488, low)] });
    setT("zPh", `translate(${f1(ph[0] - 10)} ${f1(ph[1] - 26)}) rotate(${f1(lerp(-8, 12, low))}) scale(.8)`);
  }

  /* ================= Lik + Ajdin ================= */
  const likWhere = (t) => {   // x, the depth he is drawn at, visible?
    if (t < c.in0) return { x: DX, Zv: 1295, on: false, walk: 0 };
    if (t < c.in1) { const u = E(c.in0, c.in1, t, (v) => v); return { x: lerp(DX, LX, u), Zv: lerp(1295, LZ, Math.min(1, u * 1.3)), on: true, walk: 1, fade: clamp((t - c.in0) / 0.12) }; }
    if (t < c.out0) return { x: LX, Zv: LZ, on: true, walk: 0 };
    if (t < c.out1) { const u = E(c.out0, c.out1, t, (v) => v); return { x: lerp(LX, DX + 10, u), Zv: lerp(LZ, 1295, Math.max(0, u * 1.3 - 0.3)), on: true, walk: 1, fade: 1 - clamp((t - c.out1 + 0.12) / 0.12) }; }
    return { x: DX, Zv: 1295, on: false, walk: 0 };
  };
  function people(t, C) {
    const lw = likWhere(t), lt = t >= c.frz && t < c.pt5 ? c.frz : t;   // Lik is frozen in the PAUZA and through line 4
    const D = atDepth(lw.x, lw.Zv, LZ, C), box = byId("lik"), ph = (lt - c.in0) * 9.5;
    if (!lw.on) { pose("lik", { on: false }); ["likG0", "likG1"].forEach((g) => setO(g, 0)); rig(rL, false); }
    else {
      const up6 = E(c.up6, c.up6 + 0.3, t, soft) * (1 - E(e(6) + 0.15, e(6) + 0.5, t, soft)), hug = E(c.hug, c.hug + 0.3, t);
      const ph11 = t >= c.phR - 0.1 && t < c.phD + 0.9;
      const look = t < c.in1 ? 2 : t < c.pt5 ? tw(lt, [[0, 6], [s(2) + 0.2, 7]]) : t < c.hug ? 8 : t < c.hug + 0.7 ? 7 : ph11 && t > c.phU && t < c.phD ? -7 : t >= c.out0 ? -6 : 8;
      const lookY = t >= c.hug && t < c.hug + 0.7 ? 7 : ph11 && t > c.phU && t < c.phD ? 2 : 0;
      const st = { x: D.x - LX, y: D.y - FY, s: D.s, head: tw(lt, [[0, 2], [s(2), -4, 0.2], [c.pt5, 2], [c.up6, 6, 0.2], [e(6) + 0.2, 0], [c.hug, 5], [c.hug + 0.7, 0]]) + sway(lt, 1, 1) + talk(lt, "l2", 1.8) + talk(t, "l6", 1.5) + talk(t, "l9", 1.4) + talk(t, "l12", 1.6),
        look, lookY, faceX: look * 0.5, lean: lw.walk ? 3 * Math.sin(ph) : tw(lt, [[0, 0], [s(2), -3], [c.frz, -3], [c.pt5, 0]]), bob: br(lt, 1) + (lw.walk ? 7 * Math.abs(Math.sin(ph)) : 0) + 6 * up6,
        legL: lw.walk ? 16 * Math.sin(ph) : 0, legR: lw.walk ? -16 * Math.sin(ph) : 0,
        mood: at(t, [[0, "grin"], [c.pt5, "blank"], [c.up6, "blank"], [c.hug, "easy"], [s(9), "weigh"], [c.phU + 0.3, "easy"], [c.done, "grin"], [c.frz2, "grin"]]), blink: bk(t, [s(5) + 0.3, s(8) + 0.4, s(10) + 0.3]) };
      pose("lik", st); noArms("lik"); if (box.style.opacity !== String(lw.fade ?? 1)) box.style.opacity = lw.fade ?? 1;
      const fx = LX + st.x, fy = FY + st.y, gT = `translate(${f1(fx)} ${f1(fy)}) scale(${D.s.toFixed(4)}) translate(${f1(-fx)} ${f1(-fy)})`;
      ["likG0", "likG1"].forEach((g) => { setT(g, gT); setO(g, lw.fade ?? 1); });
      const X = fx, sw = lw.walk ? 18 * Math.sin(ph) : 0, ls = { ...st, x: 0, y: 0 };
      /* the phone arm (viewer-left): hangs / swings → hands up on line 6 → phone out on line 11 */
      const reach = E(c.phR, c.phU, t, soft) * (1 - E(c.phD + 0.5, c.phD + 0.75, t, soft));
      const pu = t >= c.phU && t < c.phD + 0.5 ? E(c.phU, c.phU + 0.55, t, soft) * (1 - E(c.phD, c.phD + 0.5, t, soft)) : 0, pDn = t >= c.phD ? E(c.phD, c.phD + 0.5, t, soft) : 0;
      const P = t < c.phD ? mixP(LOW, UP, pu) : mixP(UP, PKT, pDn);
      const restL = [lerp(X - 62 - sw, X - 112, up6), lerp(516, 404, up6)], elL = [lerp(X - 66, X - 104, up6), lerp(468, 466, up6) + st.y];
      restL[1] += st.y;
      phoneArm(X, fy, ls, P, t >= c.phU && t < c.phD + 0.5 ? 1 : 0, reach, restL, elL);
      if (t >= c.phU && t < c.phD + 0.5) AppS.poseGroup("pg", t, { on: c.on, t1: c.t1, t2: c.t2, t3: c.t3, t4: c.t4, t5: c.t5, t6: c.t6, letters: c.letters, ok: c.ok });
      /* the other hand (viewer-right): hello on line 2 → hands up on line 6 → open hand on line 9 → holds Ajdin's hand */
      const wave = E(c.wave, c.wave + 0.3, lt, soft) * (1 - E(c.frz + 0.0, c.frz + 0.01, t) * 0) * (1 - E(c.pt5, c.pt5 + 0.4, t, soft));
      const h9 = E(c.hand9, c.hand9 + 0.3, t, soft) * (1 - E(e(9), e(9) + 0.35, t, soft)), kid = E(c.hug + 0.4, c.hug + 0.8, t, soft) * (1 - E(c.phR - 0.3, c.phR, t, soft)) + (t >= c.done ? E(c.done + 0.2, c.done + 0.55, t, soft) : 0);
      let R = [X + 62 + sw, 516 + st.y]; const mixH = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
      R = mixH(R, [X + 92, 352 + st.y], wave); R = mixH(R, [X + 112, 404 + st.y], up6); R = mixH(R, [X + 92, 440 + st.y], h9); R = mixH(R, [X + 74, 548 + st.y], Math.min(1, kid));
      drawArm("lB", shoulder(LX, FY, 1, st, 1), R, 1, { need: 132, sleeve: 0.82 });
    }
    /* Ajdin: through the door on line 6, "Tata!" at his dad's side, then holds his hand; out with him on line 12 */
    let ax, aZv, aon = false, afade = 1, awalk = 0;
    if (t >= c.aj0 && t < c.aj1) { const u = E(c.aj0, c.aj1, t, (v) => v); ax = lerp(DX, AX, u); aZv = lerp(1295, AZ, Math.min(1, u * 1.25)); aon = true; afade = clamp((t - c.aj0) / 0.1); awalk = 1; }
    else if (t >= c.aj1 && t < c.out0) { ax = AX; aZv = AZ; aon = true; }
    else if (t >= c.out0 && t < c.out1 + 0.05) { const u = E(c.out0, c.out1 + 0.05, t, (v) => v); ax = lerp(AX, DX + 40, u); aZv = lerp(AZ, 1295, Math.max(0, u * 1.3 - 0.3)); aon = true; afade = 1 - clamp((t - c.out1 - 0.05 + 0.12) / 0.12); awalk = 1; }
    if (!aon) { pose("ajd", { on: false }); setO("ball", 0); }
    else {
      const D2 = atDepth(ax, aZv, AZ, C), ks = 0.52 * D2.s, ph2 = (t - c.aj0) * 13, hug = t >= c.hug && t < c.out0 ? Math.sin(Math.PI * clamp((t - c.hug) / 0.7)) : 0, hold = t >= c.hug + 0.5 && t < c.phR ? 1 : t >= c.done + 0.3 ? 1 : 0;
      const ast = { x: D2.x - AX, y: D2.y - FY, s: ks, head: -6 * hug + sway(t, 2, 1.5) + talk(t, "l7", 2), look: t < c.aj1 ? 4 : -7, lookY: t >= c.aj1 && t < c.out0 ? -5 : 0, faceX: -3, lean: awalk ? 3 * Math.sin(ph2) : -8 * hug, bob: br(t, 2, 1) + (awalk ? 8 * Math.abs(Math.sin(ph2)) : 0) + 6 * hug,
        legL: awalk ? 20 * Math.sin(ph2) : 0, legR: awalk ? -20 * Math.sin(ph2) : 0, armL: hold ? 38 : 26 * hug + (awalk ? 14 * Math.sin(ph2) : 0), armR: 8, mood: at(t, [[0, "happy"], [c.aj1 + 0.6, "smile"]]), blink: bk(t, [s(9) + 0.8, s(12) + 0.3]) };
      pose("ajd", ast); const ab = byId("ajd"); if (ab.style.opacity !== String(afade)) ab.style.opacity = afade;
      /* the ball under his right arm (viewer-right), for the whole scene */
      const bx = AX + ast.x + 74 * ks, by = FY + ast.y - (205 - (ast.bob || 0)) * ks;
      setO("ball", afade); setT("ball", `translate(${f1(bx)} ${f1(by)}) scale(${(ks * 2.1).toFixed(3)})`);
    }
  }

  /* ================= the door leaf ================= */
  function door(t) {
    const o1 = E(c.door, c.door + 0.15, t, (v) => 1 - (1 - v) ** 3) * (1 - E(c.dc1, c.dc1 + 0.45, t, soft));
    const o2 = E(c.door2, c.door2 + 0.2, t, (v) => 1 - (1 - v) ** 3) * (1 - E(c.dc2, c.dc2 + 0.45, t, soft));
    const o3 = E(c.door3, c.door3 + 0.25, t, (v) => 1 - (1 - v) ** 3) * (1 - E(c.dc3, c.dc3 + 0.45, t, soft));
    const o = Math.max(o1, o2, o3), sx = lerp(1, 0.1, o); setT("doorL", `translate(-560 0) scale(${sx.toFixed(3)} 1) translate(560 0)`);
  }

  /* ================= bubbles (dialogue only; Mirza's lines to us have none) ================= */
  const B = (id, who, cx, top, ...lines) => ({ a: LS(id) - 0.03, b: LE(id) + 0.12, who, cx, top, lines }), O = Object.assign;
  const bubbles = [
    O(B("l2", "lik", 480, null, "E Mirza, kad ćeš", "mi ubacit malog?"), { b: c.frz + 0.02, min: 120 }),
    O(B("l5", "mirza", 700, null, "Koji je tebi, brate?"), { max: 1040 }),
    O(B("l6", "lik", 560, null, "Što, šta je problem?"), { b: s(7) - 0.02 }),
    O(B("l7", "ajdin", 930, 950, "Tata!"), { b: c.flat }),
    O(B("l8", "mirza", 640, null, "Subota je puna."), {}),
    O(B("l9", "lik", 480, null, "Pa kako da", "ga ubacim?"), {}),
    O(B("l10", "mirza", 640, null, "Ubaci ga sam."), {}),
    O(B("l11", "lik", 780, 430, "Ajdin… dječije…", "odmah poslije mene."), { b: c.t6, min: 400, max: 1040 }),
    O(B("l12", "lik", 420, null, "Fala, Mirza,", "ubacio sam ga!"), { b: c.frz2 }),
  ];
  return {
    sets: [["shop"]], shot, pose: { shop: (t, C) => { door(t); chair(t); family(t); people(t, C); } }, bubbles, sharp: [[0, 99]], init: mountPhones,
    heads: { lik: (t) => ({ x: likWhere(t).x, y: 226, Zl: LZ }), ajdin: () => ({ x: AX, y: 430, Zl: AZ }), mirza: () => ({ x: KX, y: 226, Zl: 985 }) },
  };
};
