/* episodes/pola-sest.js: "Pola šest" (NARACIJA.md, approved, outro A).
   Part 1 (node + browser): lines, cues, music stops, sfx.  Part 2 (browser): Z.picture: one shop + six small sets for the panels; every pose a pure function of t.
   Shop world: feet on y 640 at Z 1000. Chair x 0, Kenan x 205, the door left (x −400…−130) in the wall (Z 1300), the clock and the calendar right of it. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "nar", gap: 0.1, say: "Zamisli da si frizer, petak je, pun si, i u pola šest ti neko otkaže." },
    { id: "l2", who: "dino", gap: 0.06, pan: -0.15, say: "Brate, ne mogu u šest!" },
    { id: "l3", who: "kenan", gap: 0.06, say: "Sad mi javljaš?!" },
    { id: "l4", who: "nar", gap: 0.14, say: "Imaš pola sata." },
    { id: "l5", who: "nar", gap: 0.12, say: "Pišeš Harisu." },
    { id: "l6", who: "amar", gap: 0.1, pan: -0.3, from: 0.585, say: "Radim do osam." },
    { id: "l7", who: "nar", gap: 0.08, say: "Pišeš Mirzi, ne čita." },
    { id: "l8", who: "faruk", gap: 0.3, pan: -0.1, say: "A ja?!" },
    { id: "l9", who: "nar", gap: 0.16, say: "Staviš na story. Javi se neko u devet.", speak: "Staviš na stori. Javi se neko u devet." },
    { id: "l10", who: "tarik", gap: 0.1, say: "Je l' još slobodno?", speak: "Jel još slobodno?" },
    { id: "l11", who: "kenan", gap: 0.4, say: "Bilo je." },
    { id: "l12", who: "nar", gap: 0.42, say: "A u srijedu si petorici rekao da je petak pun." },
    { id: "l13a", who: "amar", gap: 0.06, pan: -0.3, say: "Ima l' šta u petak?", speak: "Ima li šta u petak?" },
    { id: "l13b", who: "tarik", gap: -0.62, pan: 0.3, db: -4, say: "Može petak?" },
    { id: "l13c", who: "senad", gap: -0.42, pan: 0.05, db: -4, say: "Petak, brate?" },
    { id: "l14", who: "emir", gap: 0.1, say: "Ni pola sata?" },
    { id: "l15", who: "kenan", gap: 0.1, say: "Ni minute." },
    { id: "l16", who: "nar", gap: 0.3, say: "Sad ti trebaju, a ne znaš ni ko su." },
    { id: "l17", who: "kenan", gap: 0.1, say: "Jedan je imao kapu…", speak: "Jedan je imao kapu." },
    { id: "l18", who: "nar", gap: 0.2, say: "Sa Chairom ih ne moraš pamtiti.", speak: "Sa Čeirom ih ne moraš pamtiti." },
    { id: "l19", who: "nar", tempo: 1.1, squeeze: { maxPause: 0.28, keep: 0.24 }, gap: 0.12, say: "Dan je pun, klijent klikne „Obavijesti me“.", speak: "Dan je pun, klijent klikne Obavijesti me." },
    { id: "l20", who: "emir", gap: 0.3, say: "Nema veze!" },
    { id: "l21", who: "nar", gap: 0.3, say: "Petak, pola šest, neko otkaže." },
    { id: "l22", who: "nar", gap: 0.5, say: "Svima koji čekaju stigne obavijest." },
    { id: "l23", who: "nar", gap: 0.4, say: "Ko prvi zakaže, njegov je termin." },
    { id: "l24", who: "emir", gap: 0.08, say: "Moj!" },
    { id: "l25", who: "dino", gap: 1.6, pan: -0.15, say: "Brate, izvini za šest!" },
    { id: "l26", who: "kenan", gap: 0.1, say: "Čijih šest?", speak: "Čijih šest?" },
    { id: "l27", who: "emir", gap: 0.42, say: "Mojih." },
    { id: "cta", who: "nar", tempo: 1.1, squeeze: { maxPause: 0.28, keep: 0.24 }, gap: 0.75, say: "Hoćeš ovo u svoj salon? Napiši FRIZER u komentar i dobiješ besplatno." },
  ],
  cues: (L) => {
    const c = {}, s = (i) => L.s(`l${i}`), e = (i) => L.e(`l${i}`), w = (i, x) => L.w(`l${i}`, x);
    c.zero = 0; c.petak = w(1, "petak"); c.pola = w(1, "pola"); c.slam = w(1, "otkaže") - 0.04; c.in1 = c.slam + 0.12;
    c.die = s(3) - 0.04; c.shut = e(3) - 0.16; c.tick = s(4) - 0.02; c.grab = w(4, "pola");
    c.send1 = s(5) + 0.2; c.pA = s(6) - 0.14; c.send2 = s(7) + 0.08; c.pM = s(7) + 0.46; c.buzzM = c.pM + 0.2; c.snore = c.pM + 0.34;
    c.pOff = s(8) - 0.22; c.pt = s(8) + 0.04;
    c.empty = s(9) - 0.08; c.shot = w(9, "stori") + 0.02; c.spin = w(9, "Javi") - 0.42; c.spinE = w(9, "devet") + 0.12; c.broom = c.shot + 0.3; c.sweeps = [c.broom + 0.42, c.broom + 0.9, c.broom + 1.38];
    c.ticks = Array.from({ length: 9 }, (_, i) => c.spin + (c.spinE - c.spin) * i / 9); c.pT = s(10) - 0.12; c.stop1 = e(10) + 0.06;
    c.rew = e(11) + 0.14; c.srij = w(12, "srijedu"); c.wed = w(12, "petorici") - 0.12; c.five = c.wed + 0.02; c.in5 = [0, 0.3, 0.62, 0.94, 1.2].map((q) => c.wed + q); c.steps5 = c.in5.map((q) => q + 0.16);
    c.leave = s(15) + 0.12; c.bell5 = e(15) + 0.02; c.steps6 = [c.leave + 0.1, c.leave + 0.24, c.leave + 0.36];
    c.fri = s(16) - 0.08; c.scr = [c.fri + 0.3, c.fri + 0.72, c.fri + 1.1, c.fri + 1.5]; c.mime = w(17, "imao") - 0.1;
    c.rew2 = s(18) - 0.16; c.wed2 = c.rew2 + 0.42; c.phUp = c.wed2 + 0.12; c.tapI = c.phUp + 0.5; c.launch = c.tapI + 0.1; c.open = c.launch + 0.42; c.zoom = s(19) - 0.1; c.full = w(19, "pun") - 0.1; c.tapW = w(19, "klikne") + 0.12; c.joined = c.tapW + 0.2; c.phDown = s(20) - 0.2;
    c.taps4 = [0, 0.15, 0.3, 0.45].map((q) => s(20) + 0.12 + q); c.out2 = e(20) - 0.12;
    c.back = s(21) - 0.1; c.cancel = w(21, "otkaže") - 0.06; c.toS = c.cancel - 0.42;
    c.g = [0, 1, 2, 3, 4, 5].map((i) => s(22) - 0.12 + i * 0.13); c.bz = [0, 1, 2, 3, 4].map((i) => w(22, "čekaju") + i * 0.12);
    c.big = w(22, "obavijest") - 0.12; c.push = c.big + 0.24; c.tapP = w(23, "zakaže") + 0.1; c.small = c.tapP + 0.12;
    c.race = Array.from({ length: 9 }, (_, i) => c.small + 0.14 + i * 0.085); c.crate = c.small + 0.42;
    c.moj = s(24) - 0.08; c.phone2 = e(24) + 0.1; c.novi = c.phone2 + 0.1; c.c18 = s(25) - 0.42; c.slam2 = s(25) - 0.2; c.ticks2 = [c.c18 + 0.05, c.c18 + 0.13];
    c.l26 = s(26) - 0.08; c.stop3 = e(26) + 0.1; c.turn = s(27) - 0.36; c.res3 = e(27) + 0.22;
    c.cta = L.s("cta") + 0.12; c.filmEnd = L.e("cta") + 0.7; c.brand = c.filmEnd; c.endCard = c.cta; c.clipE = c.filmEnd - 0.1;
    c.wedE = c.fri - 0.02; c.l14 = s(14); c.s27 = s(27);
    return c;
  },
  /* [cue, file, offset, volume, onset inside the file, maxDur] (onsets measured, tools: see REVIEW.md) */
  sfx: [
    ["petak", "flip-a.mp3", 0, 0.45, 0, 0.5], ["pola", "assets/sfx/dl/clock-tick.wav", 0, 1.6, 0, 0.4], ["slam", "assets/sfx/dl/slam.mp3", 0, 0.4, 0.591, 1.1], ["in1", "door-bell.mp3", 0, 0.3, 0, 1.0],
    ["die", "clipper-die.wav", 0, 0.32, 0, 0.8], ["shut", "assets/sfx/dl/slam.mp3", 0, 0.5, 0.591, 1.1], ["tick", "assets/sfx/dl/clock-tick.wav", 0, 1.8, 0, 0.4], ["grab", "assets/sfx/dl/rustle.wav", 0, 2.2, 0.061],
    ["send1", "assets/sfx/dl/msg-send.wav", 0, 0.6, 0.059], ["pA", "whoosh-short.mp3", 0, 0.3, 0.068], ["pA", "thud.wav", 0.12, 0.3, 0], ["send2", "assets/sfx/dl/msg-send.wav", 0, 0.6, 0.059], ["pM", "whoosh-short.mp3", 0, 0.3, 0.068],
    ["buzzM", "buzz-0.42.wav", 0, 0.28, 0], ["snore", "snore.wav", 0, 0.5, 0, 1.2], ["pOff", "assets/sfx/dl/whoosh.wav", 0, 0.22, 0.087, 0.5], ["pt", "pop.mp3", 0, 0.3, 0.116],
    ["shot", "click-soft.mp3", 0, 0.9, 0.047], ["pT", "whoosh-short.mp3", 0, 0.14, 0.068], ["pT", "buzz-0.25.wav", 0.02, 0.1, 0], ["stop1", "broom.wav", 0.1, 0.0, 0],
    ["rew", "assets/sfx/dl/rewind-b.mp3", 0, 0.5, 0, "wed"], ["srij", "flip-a.mp3", 0, 0.5, 0, 0.5], ["five", "door-bell.mp3", 0, 0.34, 0, 1.1], ["l14", "assets/sfx/dl/rustle.wav", 0, 2.0, 0.061],
    ["bell5", "door-bell.mp3", 0, 0.32, 0, 1.0], ["mime", "assets/sfx/dl/cloth.mp3", 0, 1.5, 0, 0.4], ["rew2", "assets/sfx/dl/rewind-b.mp3", 0, 0.42, 0, "wed2"],
    ["phUp", "whoosh-short.mp3", 0, 0.2, 0.068], ["tapI", "key-press.mp3", 0, 0.7, 0.073], ["open", "pop.mp3", 0, 0.25, 0.116], ["tapW", "key-press.mp3", 0, 0.8, 0.073], ["joined", "ting.wav", 0, 0.3, 0],
    ["out2", "door-bell.mp3", 0, 0.3, 0, 1.0], ["cancel", "buzz-wood-s.wav", 0, 0.32, 0], ["big", "assets/sfx/dl/whoosh.wav", 0, 0.2, 0.087, 0.5], ["push", "chime-tight.wav", 0, 0.5, 0], ["tapP", "key-press.mp3", 0, 0.8, 0.073],
    ["crate", "crate.wav", 0, 0.5, 0.06], ["moj", "impact-bass-1.mp3", 0, 0.1, 0.047, 0.7], ["novi", "chime-tight.wav", 0, 0.5, 0], ["slam2", "assets/sfx/dl/slam.mp3", 0, 0.36, 0.591, 0.9], ["slam2", "door-bell.mp3", 0.1, 0.28, 0, 1.0],
    ["turn", "chair-turn.wav", 0, 0.5, 0.05, 0.8],
  ],
  ambience: [["clipper.mp3", "zero", "die", 0.1], ["shop-ambience.mp3", "stop1", "rew", 0.06], ["clipper.mp3", "wed", "wedE", 0.06], ["clipper.mp3", "back", "stop3", 0.07], ["shop-ambience.mp3", "stop3", "res3", 0.06], ["clipper.mp3", "res3", "clipE", 0.05]],
  sfxLists: [["sweeps", "broom.wav", 0.18, 0.02], ["ticks", "tick.wav", 0.3, 0], ["steps5", "assets/sfx/dl/step.wav", 0.5, 0.062], ["steps6", "assets/sfx/dl/step.wav", 0.5, 0.062], ["scr", "tick.wav", 0.28, 0], ["taps4", "key-press.mp3", 0.7, 0.073],
    ["g", "whoosh-short.mp3", 0.16, 0.068], ["bz", "buzz-0.25.wav", 0.3, 0], ["race", "key-press.mp3", 0.5, 0.073], ["ticks2", "assets/sfx/dl/clock-tick.wav", 1.6, 0]],
});
window.Z.music.edit.stops = [["stop1", "wed"], ["rew2", "wed2"], ["stop3", "res3"]];

window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, e3, clamp, lerp, f1, setA, setT, setO, cam, mixC, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, clockG, poseClock, INK, GOLD, CHROME, CHROME2, byId } = W;
  const S = P2.SKIN, K0 = window.CAST.LOOK, FY = 640, SIT = 70, KX = 205, WZ = 1300, MZ = 1322, s = (i) => LS(`l${i}`), e = (i) => LE(`l${i}`), off = { belt: false };
  const RED = "#C8343B";
  const LOOK = {
    kenan: K0.kenanA,
    faruk: { shirt: "#8A6FB0", top: "tee", acc2: "#75599C", hair: "half", hairC: "#3A2716", skin: S.a, pants: "#2E3A5C", browC: "#2A1D15", browW: 6, beard: 1, beardC: "#3A2716", ...off },
    dino: { shirt: "#E8742E", top: "sweater", acc2: "#F2D6A2", hair: "side", hairC: "#6A4424", skin: S.b, pants: "#2E3A5C", browC: "#4A2A18", ...off },
    emir: { shirt: "#2E6F8E", top: "puffer", hair: "short", hairC: "#4A2A18", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", browW: 6, cap: RED, capB: "#8F1F27", ...off },
    emirN: { shirt: "#2E6F8E", top: "puffer", hair: "curly", hairC: "#4A2A18", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", browW: 6, ...off },
    amar: { shirt: "#3FA37A", top: "sweater", acc2: "#2F8462", hair: "curly", hairC: "#1E1A17", skin: S.c, pants: "#3B4870", browC: "#1E1A17", ...off },
    tarik: { shirt: "#E7C266", top: "hoodie", acc2: "#C79F3F", hair: "short", hairC: "#B5622E", skin: S.a, pants: "#3B4870", browC: "#9A4F22", stache: "#B5622E", ...off },
    haris: { shirt: "#C2607A", top: "sweater", acc2: "#A34A62", hair: "side", hairC: "#6A4424", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", glasses: 1, ...off },
    senad: { shirt: "#5B6770", top: "puffer", hair: "buzz", hairC: "#1E1A17", skin: S.b, pants: "#2B2B33", browC: "#1E1A17", beard: 1, beardC: "#1E1A17", ...off },
    mirza: { shirt: "#EADCBF", top: "tee", acc2: "#CFC0A0", hair: "wild", hairC: "#3A2716", skin: S.a, pants: "#2B2B33", browC: "#2A1D15", ...off },
    edin: { shirt: "#24324F", top: "tee", acc2: "#1A253C", hair: "quiff", hairC: "#6A4424", skin: S.b, pants: "#2B2B33", browC: "#4A2A18", ...off },
  };
  const at = (t, arr) => { let v = arr[0][1]; for (const [a, q] of arr) if (t >= a) v = q; return v; };
  const tw = (t, arr, d = 0.22) => { let v = arr[0][1]; for (let i = 1; i < arr.length; i++) { const [a, q, dd] = arr[i]; v = lerp(v, q, E(a, a + (dd || d), t)); } return v; };
  const win = (t, a, b) => t >= a && t < b;
  const G = (id, body) => `<g id="${id}">${body}</g>`;
  const br = (t, p, a = 1.4) => a * Math.sin(t * 2.1 + p);
  const talk = (t, id, a = 1.8) => (t >= LS(id) && t < LE(id) ? a * Math.sin((t - LS(id)) * 14) : 0);

  /* ================= props ================= */
  const LEATHER = "#B4533C", LEATH2 = "#96412E", CAPE = "#B7D3E6";
  const chairBack = rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairBase = rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  const chairFront = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + chairBase;
  const chairRear = rect(-194, 492, 46, 106, LEATH2, 18) + rect(148, 492, 46, 106, LEATH2, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-158, 440, 316, 170, LEATHER, 40) + rect(-158, 596, 316, 18, LEATH2, 8) + line("M-110 470 H110", "rgba(255,255,255,.14)", 6) + rect(-16, 452, 32, 130, CHROME2, 8) + chairBase;
  const capeG = (id, col) => { const y = FY - 432 + SIT; return G(id, `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/>`); };
  const shins = (col) => [-1, 1].map((q) => { const x0 = q < 0 ? -36 : 6; return rect(x0, 552, 30, 84, col, 12) + ell(x0 + 15 + q * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  const clipperG = rect(-13, -20, 26, 84, "#23262B", 10) + rect(-13, 10, 26, 8, GOLD) + rect(-15, -34, 30, 18, CHROME, 4) + [-11, -5, 1, 7].map((x) => rect(x, -42, 4, 10, CHROME2)).join("");
  const phoneBack = rect(-23, -44, 46, 88, "#23262B", 11) + rect(-18, -39, 18, 22, "#15171A", 6) + circ(-9, -33, 4, "#4A5058") + circ(-9, -23, 4, "#4A5058");
  const broomG = line("M0 -210 L0 96", "#B98A55", 11) + path("M-34 92 H34 L48 168 H-48Z", "#D9B45E") + rect(-36, 84, 72, 18, RED, 6) + [-26, -9, 9, 26].map((x) => line(`M${x} 112 L${x * 1.35} 160`, "rgba(90,60,20,.35)", 3)).join("");
  const capProp = path("M-58 14 Q-60 -40 0 -42 Q60 -40 58 14Z", RED) + path("M-58 14 Q0 2 58 14 L78 26 Q0 10 -70 22Z", "#8F1F27") + circ(0, -42, 6, "#8F1F27") + line("M-20 -38 Q-26 -14 -24 8 M20 -38 Q26 -14 24 8", "rgba(0,0,0,.14)", 3);
  /* the chair + Emir from the side (he faces left), for the middle of the turn */
  const sideG = rect(-74, 552, 28, 84, "#2B2B33", 12) + ell(-72, 638, 27, 10, "#1c1c1c") + rect(52, 372, 64, 226, LEATHER, 28) + rect(96, 396, 20, 176, LEATH2, 10) + rect(-112, 560, 220, 54, LEATHER, 22) + rect(-112, 596, 220, 18, LEATH2, 8) + chairBase
    + path("M-34 448 Q-74 470 -100 516 Q-142 548 -146 586 L-138 624 Q-96 610 -56 630 Q-8 614 40 628 Q66 560 58 500 Q52 462 36 448Z", CAPE) + rect(-92, 520, 96, 22, "rgba(60,90,120,.12)", 11) + rect(-26, 418, 54, 36, S.a, 10) + path("M-38 444 Q0 462 40 444 L42 462 Q0 480 -40 462Z", "#2B3036")
    + ell(-6, 372, 56, 60, S.a) + ell(-62, 384, 10, 8, S.a) + ell(-40, 362, 11, 14, "#FBF8F0") + circ(-44, 364, 6, INK) + line("M-56 340 Q-46 333 -34 338", "#4A2A18", 6) + line("M-52 408 Q-42 412 -34 406", "#5A2A1E", 5) + `<g fill="#4A2A18">${[[-40, 318, 22], [-12, 300, 27], [22, 302, 28], [48, 326, 27], [54, 360, 24], [46, 390, 18], [16, 330, 30], [-14, 322, 24]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join("")}</g>` + ell(12, 380, 12, 16, S.a) + ell(13, 381, 6, 9, "rgba(150,90,60,.45)") + path("M-52 361 Q-52 345 -40 345 Q-28 345 -28 361Z", S.a) + line("M-53 361 H-28", "#4A2A18", 4)
    + `<g transform="translate(-74 534) scale(.62 1)">${capProp}</g>` + rect(-62, 486, 124, 20, CHROME, 10) + rect(-6, 500, 22, 84, LEATH2, 8);
  const pointH = line("M6 -7 L37 -9", S.a, 11) + rect(-15, -14, 30, 29, S.a, 12) + line("M-5 -9 L8 -22", S.a, 10) + line("M6 1 H14 M5 8 H13", "rgba(0,0,0,.18)", 2.5);
  const crateG = rect(-92, -50, 184, 100, "#B98A55", 6) + rect(-92, -50, 184, 22, "#A57846", 4) + rect(-92, -8, 184, 22, "#A57846", 4) + rect(-92, 32, 184, 18, "#A57846", 4) + rect(-80, -50, 16, 100, "#8C6236", 3) + rect(64, -50, 16, 100, "#8C6236", 3);

  /* ================= the shop ================= */
  const D = { x0: -400, x1: -130, y0: 110, y1: 640 }, WALL = "#EADCBF", CLK = [-40, 52, 58], CAL = [97, 52], CALS = 0.73, GLS = [D.x0 + 26, D.y0 + 26, 218, 320];
  function wall() {
    let q = `<path fill-rule="evenodd" fill="${WALL}" d="M-2400 -2400 H2600 V1400 H-2400Z M${D.x0} ${D.y0} H${D.x1} V${D.y1} H${D.x0}Z"/>`;
    for (let x = -2400; x < 2600; x += 120) if (!(x + 40 > D.x0 - 10 && x < D.x1 + 10)) q += rect(x, -2400, 40, 3040, "rgba(255,255,255,.22)");
    q += line(`M${D.x0 - 14} 640 V${D.y0 - 14} H${D.x1 + 14} V640`, "#5E3E26", 28) + rect(-112, -190, 464, 92, INK, 20) + txt(120, -128, 46, GOLD, "BRKO BARBER", 'letter-spacing="3"');
    q += rect(285, 30, 360, 340, "#CFC6B4", 26) + rect(303, 48, 324, 304, "#DCE8EC", 18) + path("M345 74 L440 74 L345 240Z", "rgba(255,255,255,.55)");
    q += rect(60, 400, 600, 24, "#5E3E26", 8) + [[78, "#2E6F8E", 60], [110, "#E7C266", 44], [142, RED, 54], [560, "#3FA37A", 62], [594, "#F7F3E8", 46], [624, "#7C5EA6", 56]].map(([x, col, h]) => rect(x, 400 - h, 24, h, col, 6) + rect(x + 7, 400 - h - 12, 10, 14, INK, 3)).join("");
    q += clockG("shc", ...CLK);
    /* the tear-off calendar: the page (day name, number) changes in the rewinds */
    const [x, y] = CAL; q += `<g transform="translate(${x} ${y}) scale(${CALS}) translate(${-x} ${-y})">` + rect(x - 80, y - 92, 160, 184, "#FBF8F0", 10, 'stroke="#141414" stroke-width="5"') + path(`M${x - 80} ${y - 40} V${y - 82} Q${x - 80} ${y - 92} ${x - 70} ${y - 92} H${x + 70} Q${x + 80} ${y - 92} ${x + 80} ${y - 82} V${y - 40}Z`, RED) + circ(x - 40, y - 92, 7, INK) + circ(x + 40, y - 92, 7, INK)
      + `<text id="calD" x="${x}" y="${y - 55}" font-family="Plus Jakarta Sans" font-weight="800" font-size="27" fill="#FBF8F0" text-anchor="middle">PETAK</text><text id="calN" x="${x}" y="${y + 62}" font-family="Plus Jakarta Sans" font-weight="800" font-size="104" letter-spacing="-5" fill="${INK}" text-anchor="middle">18</text>` + G("calF", rect(x - 78, y - 38, 156, 128, "#EFE9DA", 8) + line(`M${x - 60} ${y - 8} H${x + 60} M${x - 60} ${y + 18} H${x + 30}`, "rgba(0,0,0,.12)", 6)) + "</g>";
    q += rect(690, 0, 300, 250, INK, 16) + txt(840, 60, 34, GOLD, "CJENOVNIK") + [["Šišanje", "15 KM"], ["Brada", "10 KM"]].map(([a, b], i) => `<text x="720" y="${130 + i * 62}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#FBF8F0">${a}</text><text x="960" y="${130 + i * 62}" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="${GOLD}" text-anchor="end">${b}</text>`).join("");
    for (const [px, col] of [[-700, "#B7D3E6"], [-560, "#F2D6A2"]]) q += rect(px - 46, 120, 92, 116, "#5E3E26", 6) + rect(px - 38, 128, 76, 100, col, 4) + circ(px, 178, 22, "#E4AE84") + path(`M${px - 23} 180 Q${px - 26} 148 ${px} 148 Q${px + 26} 148 ${px + 23} 180 Q${px} 162 ${px - 23} 180Z`, "#2A1D15") + path(`M${px - 30} 228 Q${px - 28} 202 ${px} 202 Q${px + 28} 202 ${px + 30} 228Z`, "#2E5E7E");
    return q;
  }
  const street = G("sky", rect(-1600, -1600, 3800, 2300, "#22304A")) + rect(-1600, 560, 3800, 1400, "#3A4258") + G("bld", rect(-900, -600, 360, 1180, "#31405E") + rect(-500, -480, 460, 1060, "#2B3854") + rect(0, -600, 420, 1180, "#31405E"))
    + Array.from({ length: 24 }, (_, i) => `<rect id="lw${i}" x="${-560 + (i % 6) * 92}" y="${110 + Math.floor(i / 6) * 100}" width="48" height="58" rx="5" fill="#F2C877"/>`).join("") + rect(-1600, 575, 3800, 22, "#8E979D");
  const leaf = G("leaf", `<path fill-rule="evenodd" fill="#5E3E26" d="M${D.x0} ${D.y0} H${D.x1} V${D.y1} H${D.x0}Z M${GLS[0]} ${GLS[1]} V${GLS[1] + GLS[3]} H${GLS[0] + GLS[2]} V${GLS[1]}Z"/>` + rect(...GLS, "rgba(190,215,235,.16)") + path(`M${GLS[0]} ${GLS[1]} h90 l-90 150Z`, "rgba(255,255,255,.14)") + rect(D.x0 + 26, D.y0 + 372, 218, 130, "#4E3420", 6) + rect(D.x1 - 22, D.y0 + 330, 14, 56, GOLD, 6));
  /* a man whose arms + phone the film draws: X is in his pose */
  const manSvg = (id, L, w = 28) => svgAt(-900, 0, 1800, 900, `<g id="${id}ph" opacity="0">${phoneBack}</g>` + zArm(`${id}L`, L.shirt, L.skin, w) + zArm(`${id}R`, L.shirt, L.skin, w));
  const man = (id, L) => P2.el(id, L, 0, FY) + manSvg(id, L);
  /* pose it: st = people2d pose (x = where he stands), hands in layer coordinates or null (hanging), ph = [x, y, rot] */
  function fig(id, st, L0, R0, ph, o = {}) {
    const b = byId(id); if (!b) return; P2.pose(b, st); const q = b.querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0);
    const on = st.on !== false, A0 = shoulder(0, FY, 1, st, 0), A1 = shoulder(0, FY, 1, st, 1), x = st.x || 0, y = (st.y || 0) + (st.sit || 0);
    const HL = L0 || [x - 62, 516 + y], HR = R0 || [x + 62, 516 + y];
    drawArm(`${id}L`, A0, HL, 0, { need: o.need || 122, sleeve: o.sl ?? 0.72, off: !on, down: true, reach: o.reach || 190 }); drawArm(`${id}R`, A1, HR, 1, { need: o.need || 122, sleeve: o.sl ?? 0.72, off: !on, down: true, reach: o.reach || 190 });
    setO(`${id}ph`, on && ph ? 1 : 0); if (ph) setT(`${id}ph`, `translate(${f1(ph[0])} ${f1(ph[1])}) rotate(${f1(ph[2] || 0)}) scale(${ph[3] || 1})`);
  }
  const clips = [[0, 34, 0, 1], [0.16, 44, 1, 0.9], [0.4, 22, 2, 1.1], [0.72, 40, 0, 0.9], [1.0, 30, 1, 1], [1.35, 46, 2, 1], [1.7, 26, 0, 1.1], [2.1, 40, 1, 1]];
  const tuft = ["M-9 0 Q0 -9 10 1", "M-7 3 Q2 -8 9 -3", "M-10 -2 Q-1 6 9 -1"];

  W.SET.shop = () => {
    const L = [], add = (z, html, on, near) => L.push({ Z: z, html, on, near });
    const wed = (t) => (t >= c.wed && t < c.fri) || (t >= c.wed2 && t < c.back);
    add(1800, svgAt(-1600, -1600, 3800, 3600, street));
    add(MZ, ["wH", "wS", "wA", "wT", "wE"].map((id) => man(id, LOOK[{ wH: "haris", wS: "senad", wA: "amar", wT: "tarik", wE: "emir" }[id]])).join(""), wed);
    add(MZ - 1, man("dino", LOOK.dino), (t) => win(t, c.slam - 0.1, c.tick + 0.4) || t >= c.slam2 - 0.2);
    add(WZ, svgAt(-2400, -2400, 5000, 3800, wall() + planks(640, 1400, 640) + G("dim", rect(-2400, -2400, 5000, 3800, "#101A3A"))));
    add(WZ - 2, svgAt(D.x0, D.y0, 270, 530, leaf));
    add(1010, `<div id="cbk">${svgAt(-300, 200, 600, 600, chairBack)}</div>`);
    add(1000, `<div id="frW" style="position:absolute;left:0;top:0;transform-origin:0 0">` + P2.el("faruk", LOOK.faruk, 0, FY) + P2.el("edin", LOOK.edin, 0, FY) + P2.el("emF", LOOK.emirN, 0, FY) + svgAt(-400, 0, 800, 900, G("shF", shins("#2E3A5C")) + G("shE", shins("#2B2B33")) + chairFront + zArm("fL", LOOK.faruk.shirt, S.a, 30) + capeG("capeW", CAPE) + G("lapCap", `<g transform="translate(0 548)">${capProp}</g>`) + G("fPt", pointH)) + `</div>`
      + `<div id="rrW" style="position:absolute;left:0;top:0;transform-origin:0 0">` + P2.el("emB", LOOK.emirN, 0, FY, true) + svgAt(-400, 0, 800, 900, path("M-38 452 Q-110 470 -122 520 L122 520 Q110 470 38 452 Q0 466 -38 452Z", CAPE) + rect(-42, 446, 84, 20, "#2B3036", 8) + chairRear) + `</div>` + `<div id="sdW" style="position:absolute;left:0;top:0;transform-origin:0 0">${svgAt(-400, 0, 800, 900, sideG)}</div>` + svgAt(-400, 0, 800, 900, G("clips", clips.map((_, i) => `<g id="cl${i}">${line(tuft[i % 3], "#3A2716", 6)}</g>`).join(""))));
    add(985, svgAt(100, 0, 600, 900, G("brL", broomG)) + P2.el("ken", LOOK.kenan, KX, FY) + svgAt(-500, 0, 1200, 900, `<g id="kTool">${clipperG}</g><g id="kPh">${phoneBack}</g><g id="kBr">${broomG}</g>` + zArm("kL", LOOK.kenan.shirt, S.b, 30) + zArm("kR", LOOK.kenan.shirt, S.b, 30)));
    /* the counter in front, with Kenan's phone on its stand: the lens is past it in every other shot */
    add(CTZ, svgAt(-700, 500, 1600, 500, rect(-700, CTY, 1600, 400, "#9A6B43") + rect(-700, CTY, 1600, 4, "#B98A55")), (t) => W.kphOn(t), 20);
    return L;
  };
  /* Kenan's phone: scale 0.118 = a real phone's width; seen only in the two counter shots (camera SC) */
  const SC = cam(75, 483, 2.6), KZ = SC.z + 1000 / (2.0 / 0.118), CTZ = KZ + 12, CTY = 483 + 560 / (1000 / (CTZ - SC.z)); W.KPH = { z: KZ, x: 75, y: 483 + (830 - 960 + 422 * 2.0) / (2.0 / 0.118), s: 0.118 };
  W.kphOn = (t) => win(t, c.toS - 0.02, c.g[0] + 0.5) || win(t, c.phone2, c.c18);

  /* ================= the six small sets (a person at x 0, feet y 640) ================= */
  const bg = (col, body) => svgAt(-1200, -1200, 2400, 2800, rect(-1200, -1200, 2400, 2800, col) + body);
  const box = (x, y, w, h, col) => rect(x, y, w, h, col, 4) + rect(x + w / 2 - 8, y, 16, h * 0.4, "rgba(255,255,255,.35)");
  W.SET.amar = () => [{ Z: 1200, html: bg("#8FA3AD", [-60, 160, 380].map((y) => rect(-700, y + 70, 1400, 16, "#E8742E", 3) + [-420, -300, -170, 90, 210, 340].map((x, i) => box(x, y + 70 - [84, 66, 96][(i + y / 20 + 30) % 3 | 0], 100, [84, 66, 96][(i + y / 20 + 30) % 3 | 0], i % 2 ? "#C79A62" : "#B5864F")).join("")).join("") + [-460, -20, 440].map((x) => rect(x, -800, 18, 1500, "#2E5E7E")).join("") + rect(-1200, 660, 2400, 900, "#6F7C84")) }, { Z: 1000, html: man("pa", LOOK.amar) + svgAt(-400, -200, 900, 1200, G("crate", crateG)) + svgAt(-300, 0, 600, 900, zArm("paC", LOOK.amar.shirt, LOOK.amar.skin, 28)) }];
  W.SET.mirza = () => [{ Z: 1060, html: bg("#34406A", rect(-260, -160, 520, 1500, "#5E3E26", 30) + rect(-236, -20, 472, 1400, "#DCE3F2", 26) + rect(-150, 190, 300, 210, "#FBF8F0", 60) + line("M-110 230 Q0 214 110 232", "rgba(60,70,110,.14)", 6) + rect(300, 60, 150, 190, "#5E3E26", 10) + circ(375, 130, 34, "#22304A")) }, { Z: 1000, html: P2.el("pm", LOOK.mirza, 0, FY) + svgAt(-400, 300, 800, 900, path("M-230 452 Q-120 426 0 440 Q120 426 230 452 V1200 H-230Z", "#7C5EA6") + path("M-230 452 Q-120 426 0 440 Q120 426 230 452 V496 Q120 470 0 484 Q-120 470 -230 496Z", "#9A80C2") + G("mPh", phoneBack.replace(/#23262B/, "#141414") + rect(-18, -39, 36, 78, "#CFE3F2", 6) + rect(-13, -28, 26, 14, "#FBF8F0", 4))) + svgAt(-300, 300, 600, 500, zArm("mA", LOOK.mirza.shirt, S.a, 30)) }];
  W.SET.tarik = () => [{ Z: 1200, html: bg("#1B2440", Array.from({ length: 30 }, (_, i) => rect(-560 + (i % 6) * 200, -300 + Math.floor(i / 6) * 140, 80, 90, i % 3 ? "#F2C877" : "#2B3854", 5)).join("") + rect(-1200, 480, 2400, 900, "#3A4258") + rect(-1200, 470, 2400, 18, "#8E979D")) }, { Z: 1120, html: svgAt(-600, -900, 1200, 1900, rect(236, -420, 18, 1100, "#23262B") + rect(130, -430, 124, 16, "#23262B", 6) + path("M110 -414 H190 L320 640 H-60Z", "rgba(255,220,140,.13)") + rect(112, -418, 76, 18, "#FFE3A0", 8)) }, { Z: 1000, html: man("pt", LOOK.tarik) }];
  W.SET.haris = () => [{ Z: 1200, html: bg("#BFD8C6", rect(-1200, 430, 2400, 900, "#8FB49B") + rect(-420, 60, 250, 900, "#F7F3E8", 16) + rect(-200, 180, 12, 130, CHROME2, 6) + rect(-420, 350, 250, 8, "#D5CEBC") + rect(150, 20, 330, 170, "#F7F3E8", 8) + rect(312, 20, 6, 170, "#D5CEBC") + rect(120, 400, 500, 24, "#5E3E26", 6) + rect(250, 330, 90, 70, "#C8343B", 12) + rect(340, 345, 30, 14, "#C8343B", 7)) }, { Z: 1000, html: man("ph", LOOK.haris) }];
  W.SET.senad = () => [{ Z: 1120, html: bg("#26303A", rect(-520, -60, 1040, 420, "#9CC3DA", 60) + rect(-520, 220, 1040, 140, "#6E9A5B") + path("M-60 360 L-20 230 H20 L60 360Z", "#5B6770") + rect(-60, -10, 120, 50, "#141414", 14)) }, { Z: 1050, html: svgAt(-400, 100, 800, 900, rect(-110, 210, 220, 130, "#3D424A", 40) + rect(-150, 330, 300, 500, "#3D424A", 50)) }, { Z: 1000, html: man("ps", LOOK.senad) + svgAt(-300, 300, 600, 600, `<path d="M-64 462 L70 640" stroke="#141414" stroke-width="20" opacity=".55"/>`) }];
  W.SET.emir = () => [{ Z: 1200, html: bg("#E6C9A8", rect(-460, -40, 250, 190, "#5E3E26", 8) + rect(-444, -24, 218, 158, "#8FB8C9", 4) + path("M-444 134 L-370 40 L-310 134Z", "#3FA37A") + rect(270, 60, 14, 500, "#5E3E26") + path("M210 70 L240 -40 H314 L344 70Z", "#F2D6A2") + ell(277, 120, 190, 130, "rgba(255,240,190,.25)")) }, { Z: 1050, html: svgAt(-600, 200, 1200, 1200, rect(-300, 360, 600, 320, "#3B6E5A", 60) + rect(-330, 440, 90, 260, "#2F5A49", 36) + rect(240, 440, 90, 260, "#2F5A49", 36) + rect(-260, 540, 520, 120, "#457F68", 30)) }, { Z: 1000, html: man("pe", LOOK.emir) }];

  /* ================= the camera ================= */
  const onD = (x, y, k, Zl = MZ) => ({ x, y, z: Zl - 1000 / k, r: 0 }), OPEN = cam(92, 404, 2.86), OPEN2 = cam(94, 400, 2.92), DOOR = onD(-123, 232, 3.45, WZ), DOOR2 = onD(-123, 232, 3.52, WZ), WALLC = cam(52, 112, 3.3), WALLD = cam(46, 108, 3.42);
  const SH = [
    [-1, OPEN, 0, OPEN2],                                                              // 1 Kenan mid-fade on Faruk
    [c.petak - 0.42, cam(94, 352, 2.94), 0.6, cam(95, 342, 2.98)],                     // 1b a small push: both heads whole, the clock + the calendar between them
    [c.slam, DOOR, 0, DOOR2],                                                          // 2 the door, Dino, the clock
    [s(3) - 0.05, cam(98, 392, 2.75), 0, cam(112, 388, 2.9)],                          // 3 Kenan; the door shuts behind
    [s(4) - 0.06, cam(104, 330, 2.9), 0.45, cam(108, 330, 2.95)],                       // 4 the clock, the phone, Faruk half cut
    [s(5) - 0.1, cam(205, 190, 2.9), 0.55, cam(205, 190, 2.96)],                       // 5–7 Kenan low, the panels over him
    [c.pOff, cam(14, 398, 3.0), 0.5, cam(8, 396, 3.1)],                                // 8 Faruk
    [c.empty, cam(78, 366, 2.34), 0, cam(78, 366, 2.34)],                              // 9 steady: the empty chair, the clock
    [c.pT - 0.2, cam(188, 228, 2.75), 0.45, cam(190, 228, 2.8)],                      // 10–11 Kenan low, Tarik's panel
    [c.rew, WALLC, 0.3, WALLD],                                                        // 12 the rewind
    [c.wed, onD(-266, 352, 2.65), 0, onD(-266, 354, 2.8)],                             // 12b–13 five in the doorway
    [s(14) - 0.08, onD(-268, 388, 3.5), 0.4, onD(-268, 386, 3.7)],                     // 14 Emir
    [s(15) - 0.06, cam(16, 350, 2.1), 0, cam(14, 348, 2.13)],                         // 15 Kenan, cutting; the five go
    [c.fri, cam(118, 372, 2.5), 0, cam(126, 368, 2.6)],                                // 16 Friday, the empty chair
    [s(17) - 0.08, cam(186, 366, 3.1), 0.45, cam(190, 364, 3.25)],                     // 17 the cap
    [c.rew2, WALLC, 0, WALLD],                                                         // 18 the rewind, shorter
    [c.wed2, onD(-250, 470, 2.9), 0, onD(-250, 474, 3.0)],                             // 18–19 Emir + his phone
    [c.phDown, onD(-266, 384, 2.4), 0.45, onD(-266, 384, 2.45)],                       // 20 nema veze
    [c.back, OPEN, 0, OPEN2],                                                          // 21 = shot 1
    [c.toS, SC, 0.5, SC],                                                              // 21b his phone on the counter
    [c.phone2, SC, 0, SC],                                                             // 24b
    [c.c18, DOOR, 0, DOOR2],                                                           // 25 = shot 2
    [c.l26, cam(62, 392, 2.4), 0, cam(64, 390, 2.45)],                               // 26 Kenan, not looking up
    [c.turn - 0.06, cam(62, 408, 2.55), 0.5, cam(58, 406, 2.62)],                      // 27 the chair turns
    [c.cta, cam(70, 400, 2.3), 0.6, cam(70, 400, 2.24)],
  ];
  const shotAt = (i, t) => { const [a, A, , B] = SH[i], b = i + 1 < SH.length ? SH[i + 1][0] : W.DUR; return mixC(A, B, clamp((t - Math.max(0, a)) / Math.max(0.1, b - Math.max(0, a)))); };
  /* panels: [x, y, w, h] on the screen + the camera that puts the person in them; the box and its content share one offset */
  const CW = 540, CH = 640, CELL = { emir: [0, 0], amar: [1, 0], tarik: [0, 1], haris: [1, 1], senad: [0, 2], mirza: [1, 2] }, GRID = ["amar", "tarik", "haris", "senad", "mirza", "emir"], ORD = { emir: 0, amar: 1, tarik: 2, haris: 3, senad: 4, mirza: 5 };
  const pane = (sn, x, y, w, h, hx, hy, k, sy) => ({ s: sn, x, y, w, h, C: Object.assign(cam(hx, hy, k), { ox: x + w / 2 - 540, oy: y + sy - 960 }) });   // the point (hx, hy) sits at the box's centre x, sy under its top
  const HY = { amar: 314, tarik: 314, haris: 314, senad: 314 + 30, mirza: 314 + 20, emir: 314 + 50 };
  const inOut = (t, a, b, dIn = 0.2, dOut = 0.22) => 1 - eo(clamp((t - a) / dIn)) + (b == null ? 0 : E(b, b + dOut, t, (x) => x * x));
  function panels(t) {
    const P = [];
    if (win(t, c.pA, c.pOff + 0.24)) { const q = inOut(t, c.pA, c.pOff); P.push(pane("amar", -560 * q, 0, 540, 1010, 0, HY.amar, 2.5, 640)); }
    if (win(t, c.pM, c.pOff + 0.24)) { const q = inOut(t, c.pM, c.pOff); P.push(pane("mirza", 540 + 560 * q, 0, 540, 1010, 0, HY.mirza, 2.5, 500)); }
    if (win(t, c.pT, c.rew + 0.16)) { const q = inOut(t, c.pT, c.rew, 0.2, 0.15); P.push(pane("tarik", 0, -900 * q, 1080, 880, 0, HY.tarik, 2.7, 590)); }
    if (win(t, c.g[0], c.phone2)) {
      for (const sn of GRID) { const i = ORD[sn], [cx, cy] = CELL[sn]; if (t < c.g[i]) continue;
        const q = 1 - eo(clamp((t - c.g[i]) / 0.18)), dx = (cx ? 1 : -1) * 560 * q; let x = cx * CW + dx, y = cy * CH, w = CW, h = CH, k = 2.15, sy = 300;
        if (sn === "emir") { const z = tw(t, [[0, 0], [c.big, 1, 0.3], [c.small + 0.04, 0, 0.26], [c.moj, 1, 0.2]]), z2 = t >= c.moj; w = lerp(CW, 1080, z); h = lerp(CH, 1920, z); k = lerp(2.15, z2 ? 3.2 : 2.8, z); sy = lerp(300, z2 ? 800 : 420, z); }
        P.push(pane(sn, x, y, w, h, 0, HY[sn], k, sy)); }
    }
    return P;
  }
  function shot(t) {
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    let C = shotAt(i, t); const [a, , d] = SH[i]; if (d && t < a + d) C = mixC(shotAt(i - 1, t), C, e3(clamp((t - a) / d)));
    if (win(t, c.slam, c.slam + 0.3)) C = W.jolt(C, t, c.slam, 1, 0.3);
    const P = panels(t), r = { s: "shop", C }; if (P.length) r.panels = P; return r;
  }

  /* ================= acting ================= */
  const H = (a, b) => a * 60 + b;
  /* the clock in minutes; the day */
  const clockAt = (t) => { if (t < c.slam) return H(17, 29) + E(c.pola, c.pola + 0.1, t, eb); if (t < c.empty) return H(17, 30) + E(c.tick, c.tick + 0.08, t);
    if (t < c.rew) return lerp(H(18, 0), H(21, 0), E(c.spin, c.spinE, t, (x) => x)); if (t < c.wed) return lerp(H(21, 0), H(11, 20), E(c.rew + 0.05, c.wed, t, (x) => x * (2 - x)));
    if (t < c.fri) return H(11, 20); if (t < c.rew2) return H(18, 5); if (t < c.wed2) return lerp(H(18, 5), H(11, 25), E(c.rew2, c.wed2, t)); if (t < c.back) return H(11, 25); if (t < c.c18) return H(17, 30); return lerp(H(17, 52), H(18, 0), E(c.c18, c.c18 + 0.2, t)); };
  const dayAt = (t) => { const r = (a, b) => (t < a ? 18 : t < a + (b - a) * 0.4 ? 18 : t < a + (b - a) * 0.7 ? 17 : 16); if (win(t, c.rew, c.fri)) return t >= c.srij ? 16 : Math.max(17, r(c.rew, c.srij + 0.2)); if (win(t, c.rew2, c.back)) return r(c.rew2, c.wed2); return 18; };
  const hexMix = (a, b, p) => { const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)), A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], p))).join(",")})`; };
  function room(t) {
    poseClock("shc", CLK[0], CLK[1], clockAt(t));
    const d = dayAt(t), nm = { 16: "SRIJEDA", 17: "ČETVRTAK", 18: "PETAK" }[d]; const eD = byId("calD"), eN = byId("calN"); if (eD.textContent !== nm) { eD.textContent = nm; eN.textContent = d; }
    /* a page flips on "petak" and at every change of day */
    const fl = win(t, c.petak, c.petak + 0.2) ? (t - c.petak) / 0.2 : win(t, c.srij - 0.1, c.srij + 0.08) ? (t - c.srij + 0.1) / 0.18 : 0; setO("calF", fl > 0 ? 1 - fl * 0.6 : 0); if (fl > 0) setT("calF", `translate(0 ${f1(-60 * fl)}) rotate(${f1(-26 * fl)} ${CAL[0] + 80} ${CAL[1] - 40})`);
    const day = win(t, c.rew, c.fri) ? E(c.rew, c.wed, t) : win(t, c.rew2, c.back) ? E(c.rew2, c.wed2, t) : 0, night = win(t, c.empty, c.wed) ? E(c.spin, c.spinE, t, (x) => x) : 0;
    setA("sky", "fill", ""); byId("sky").firstChild.setAttribute("fill", day > 0 ? hexMix("#22304A", "#A9D3EA", day) : hexMix("#33456B", "#0E1526", night)); [...byId("bld").children].forEach((q, i) => q.setAttribute("fill", day > 0 ? hexMix(i % 2 ? "#2B3854" : "#31405E", i % 2 ? "#D9C7A8" : "#E6D8BE", day) : hexMix(i % 2 ? "#2B3854" : "#31405E", i % 2 ? "#141B2E" : "#182034", night)));
    for (let i = 0; i < 24; i++) byId(`lw${i}`).setAttribute("fill", day > 0.5 ? "#7F9DB8" : "#F2C877"), setO(`lw${i}`, day > 0.5 ? 0.9 : i % 4 === 1 ? 0.1 : night > 0.1 + ((i * 7) % 24) / 27 ? 0.06 : 1);
    setO("dim", 0.34 * night);
    /* the door: 1 shut, 0.16 open */
    const dq = at(t, [[0, 0], [c.slam, 1], [c.die, 2], [c.empty, 0], [c.wed, 3], [c.fri, 0], [c.wed2, 4], [c.back, 0], [c.slam2 - 0.04, 5]]);
    const q = dq === 0 ? 1 : dq === 1 || dq === 5 ? lerp(1, 0.16, E(dq === 1 ? c.slam : c.slam2, (dq === 1 ? c.slam : c.slam2) + 0.12, t, eo)) : dq === 2 ? lerp(0.16, 1, E(c.shut - 0.16, c.shut, t, (x) => x * x)) : dq === 3 ? tw(t, [[0, 0.05], [c.bell5 - 0.06, 1, 0.22]]) : 0.05;
    setT("leaf", `translate(${D.x0} 0) scale(${q.toFixed(3)} 1) translate(${-D.x0} 0)`);
  }
  /* blinks by hand, away from every punchline */
  const BK = { ken: [0.9, s(4) + 0.5, s(7) + 0.3, s(9) + 1.5, s(16) + 1.0, c.cta + 0.6, c.cta + 2.2], em: [s(20) + 0.5, c.cta + 1.1], far: [1.3, s(21) + 0.5] }, bk = (w, t) => (BK[w].some((a) => t >= a && t < a + 0.1) ? 1 : 0);
  const hide = (id) => P2.pose(byId(id), { on: false });

  function people(t) {
    room(t);
    /* --- who is in the chair --- */
    const far = t < c.empty || win(t, c.back, c.c18), cw = win(t, c.wed, c.fri) || win(t, c.wed2, c.back), six = t >= c.c18, turnQ = clamp((t - c.turn) / 0.36), front = !six || turnQ >= 0.5;
    const capeOn = far || cw || six, none = !capeOn;
    byId("frW").style.visibility = front ? "visible" : "hidden"; byId("rrW").style.visibility = front ? "hidden" : "visible"; byId("cbk").style.visibility = front ? "visible" : "hidden";
    /* the turn: back view → side view → front view; no view is ever squeezed under 0.6 of its width */
    const cs = six && turnQ < 1 ? Math.cos(Math.PI * e3(turnQ)) : 1, side = Math.abs(cs) < 0.6, sx = Math.max(0.6, Math.abs(cs)); ["frW", "rrW", "cbk"].forEach((id) => (byId(id).style.transform = `scale(${sx.toFixed(3)},1)`));
    byId("sdW").style.visibility = side ? "visible" : "hidden"; byId("sdW").style.transform = `scale(${(1 + 0.12 * Math.abs(cs)).toFixed(3)},1)`; if (side) ["frW", "rrW", "cbk"].forEach((id) => (byId(id).style.visibility = "hidden"));
    setO("capeW", front && capeOn ? 1 : 0); setO("shF", far ? 1 : 0); setO("shE", cw || six ? 1 : 0); setO("lapCap", six ? 1 : 0);
    const fp = tw(t, [[0, 0], [c.pt, 1, 0.16]]) * (t < c.empty ? 1 : 0);
    const fLook = tw(t, [[0, 5], [c.die, -7], [s(4), 7], [c.pOff, 8], [c.back, 4], [c.toS, 5]], 0.14);
    if (far && front) P2.pose(byId("faruk"), { sit: SIT, noLegs: true, head: tw(t, [[0, 3], [c.die, -5], [s(4), 3], [s(8), 6, 0.14], [c.back, 3]]) + talk(t, "l8"), look: fLook, lookY: win(t, c.pOff, c.empty) ? -3 : 0, faceX: fLook * 0.7, mood: at(t, [[0, "smile"], [c.die, "stunned"], [s(4), "nervous"], [c.pOff, "stunnedO"], [c.back, "smile"]]), blink: bk("far", t), bob: br(t, 0, 1), wide: win(t, c.pOff, c.empty) ? 1.12 : 1 }); else hide("faruk");
    { const q = byId("faruk").querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0); }
    const FH = [lerp(-84, -122, fp), lerp(560, 372, fp)]; drawArm("fL", [-62, 540], FH, 0, { off: !(fp > 0.02 && far), need: 206, sleeve: 0.12, reach: 260, down: true }); setO("fPt", fp > 0.5 && far ? 1 : 0); setT("fPt", `translate(${f1(FH[0])} ${f1(FH[1] - 4)}) rotate(-14)`);
    if (cw) P2.pose(byId("edin"), { sit: SIT, noLegs: true, head: 4, look: -6, faceX: -4, mood: "flat", bob: br(t, 1, 1) }); else hide("edin");
    { const q = byId("edin").querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0); }
    if (six && front) P2.pose(byId("emF"), { sit: SIT, noLegs: true, head: tw(t, [[0, 0], [c.turn + 0.2, -4], [c.s27, -8, 0.14]]), look: -6, faceX: -5, mood: t < c.s27 ? "cool" : "cool", blink: bk("em", t), bob: br(t, 0, 1) }); else hide("emF");
    { const q = byId("emF").querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0); }
    P2.pose(byId("emB"), { on: six && !front, sit: SIT, noLegs: true, head: 2, armL: 0, armR: 0 }); { const q = byId("emB").querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0); }
    /* each clipping falls once */
    clips.forEach(([a, x, , v], i) => { const t0 = (t >= c.back && t < c.empty + 99 && t < c.phone2 ? c.back : 0) + a, u = t - t0, on = u >= 0 && u < 0.85 && (t < c.slam || win(t, c.back, c.g[0] + 0.5)); setO(`cl${i}`, on ? Math.min(1, (0.85 - u) / 0.15) : 0); if (on) setT(`cl${i}`, `translate(${f1(x + 26 + 46 * u * (i % 2 ? 1 : 0.4))} ${f1(362 + 60 * u + 230 * u * u * v)}) rotate(${f1(140 * u * (i % 2 ? 1 : -1))}) scale(1.25)`); });

    /* --- Kenan: one continuous set of hands per stretch --- */
    const cut = t < c.die || win(t, c.wed, c.fri) || win(t, c.wed2, c.turn - 0.05) || t >= c.res3, phone = win(t, c.grab + 0.16, c.broom) || win(t, c.fri, c.rew2), sweep = win(t, c.broom, c.wed);
    const kLook = tw(t, [[0, -8], [c.slam, -8], [s(4), -2], [c.grab + 0.2, -3], [c.pOff, -8], [c.empty, -8], [c.broom, -6], [c.pT, -5], [c.wed, -8], [c.fri, -3], [s(17), 2], [c.wed2, -8], [c.turn, -8], [c.s27 + 0.2, -7]], 0.14);
    const kLY = at(t, [[0, 5], [c.slam, 0], [s(4), -4], [c.grab + 0.2, 5], [c.pA, -4], [c.send2 - 0.1, 5], [c.pM, -4], [c.pOff, 0], [c.empty, 3], [c.broom, 5], [c.pT, -5], [s(11) + 0.1, 0], [c.wed, 5], [c.fri, 5], [s(17), -5], [c.wed2, 5], [c.turn, 0], [c.res3, 4]]);
    const mood = at(t, [[0, "dry"], [c.slam, "stunned"], [s(3), "furious"], [s(4), "scared"], [c.grab + 0.2, "weigh"], [c.pA + 0.1, "small"], [s(7), "weigh"], [c.pM + 0.3, "small"], [c.pOff, "stunned"], [c.empty, "weigh"], [c.broom, "small"], [c.pT, "hopeful"], [c.stop1, "dry"], [c.wed, "dry"], [c.fri, "nervous"], [s(17), "weigh"], [c.wed2, "dry"], [c.c18, "dry"], [c.turn, "dry"], [c.s27 + 0.3, "cool"]]);
    P2.pose(byId("ken"), { head: tw(t, [[0, -6], [c.die, -8, 0.14], [s(4), 3], [c.grab + 0.2, -5], [c.pA, -8], [c.send2 - 0.1, -4], [c.pM, 8], [c.pOff, -6], [c.empty, -6], [c.broom, -4], [c.pT, -3], [c.stop1, 0], [c.wed, -7], [c.fri, -5], [s(17), 5], [c.wed2, -7], [c.turn, -5], [c.res3, -6]]) + ["l3", "l11", "l15", "l17", "l26"].reduce((v, i) => v + talk(t, i, 1.4), 0), look: kLook, lookY: kLY, faceX: kLook * 0.8, mood, blink: bk("ken", t), bob: br(t, 1.4), lean: tw(t, [[0, -4], [c.die, -2], [s(4), 0], [c.empty, -3], [c.broom, 0], [c.wed, -4], [c.fri, 0], [c.wed2, -4], [c.turn, 0], [c.res3, -3]]) });
    { const q = byId("ken").querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0); }
    const K1 = [KX - 46, 412], K2 = [KX + 46, 412], j = cut ? 1.6 * Math.sin(t * 46) : 0, st = cut ? 24 * Math.abs(Math.sin(t * 3.1)) : 0;
    let A = [72 + j, 356 - st], Bq = [KX + 60, 520 + br(t, 1, 1)], a = -62, rot = 0;
    if (!cut) A = [KX - 62, 500];
    if (win(t, c.die, c.die + 0.25)) { const q = E(c.die, c.die + 0.25, t); A = [lerp(72, KX - 62, q), lerp(345, 500, q)]; a = lerp(-62, -18, q); } else if (!cut) a = -18;
    if (win(t, c.turn - 0.05, c.res3 + 0.2)) { const q = tw(t, [[0, 0], [c.turn - 0.05, 1, 0.2], [c.res3, 0, 0.2]]); A = [lerp(72 + j, KX - 62, q), lerp(345, 470, q)]; a = lerp(-62, -18, q); }
    let P = null;
    if (win(t, c.grab - 0.12, c.grab + 0.16)) { const q = E(c.grab - 0.12, c.grab + 0.16, t); A = [lerp(KX - 62, KX - 30, q), lerp(500, 556, q)]; }
    if (phone) {
      const up = E(c.grab + 0.16, c.grab + 0.46, t), type = win(t, s(5) - 0.05, c.pA) || win(t, s(7) - 0.05, c.pM) ? 3 * Math.sin(t * 22) : 0;
      A = [KX - 34, lerp(556, 436, t < c.empty ? up : 1)]; P = [KX - 14, A[1] - 26, 4]; Bq = [KX + 26, A[1] + 4 + type];
      if (t >= c.empty && t < c.broom) { const q = tw(t, [[0, 0], [c.empty + 0.02, 1, 0.28], [c.shot + 0.12, 0, 0.2]]); A = [lerp(KX - 34, KX - 92, q), lerp(436, 372, q)]; { const pk = E(c.shot + 0.1, c.broom, t); A = [lerp(A[0], KX - 62, pk), lerp(A[1], 500, pk)]; } P = [A[0] - 4, A[1] - 26, lerp(4, -6, q)]; Bq = [lerp(KX + 26, KX - 40, q), lerp(440, 380, q)]; }
      if (t >= c.fri) { const sc = tw(t, [[0, 0], [s(16) + 0.55, 1, 0.3]]), mm = tw(t, [[0, 0], [c.mime, 1, 0.26]]), rub = sc > 0.9 ? 7 * Math.sin((t - s(16)) * 13) : 0, sw = E(c.mime + 0.2, c.mime + 0.62, t);
        Bq = [lerp(KX + 24, KX + 62, sc), lerp(438 + 3 * Math.sin(t * 11), 262 + rub, sc)]; Bq = [lerp(Bq[0], lerp(KX + 78, KX + 40, sw), mm), lerp(Bq[1], 262 - 46 * sw, mm)]; A = [KX - 40, 440 + 30 * mm]; P = [KX - 22, A[1] - 26, 4]; }
    }
    /* the broom: it leans by the mirror all film long; he takes it on "Javi se" */
    const tk = E(c.broom, c.broom + 0.34, t), LEAN = [352, 400, 8], inH = sweep && t >= c.broom + 0.16; let BR = null;
    if (sweep) { const sw = c.sweeps.reduce((v, q) => v + (win(t, q - 0.16, q + 0.3) ? Math.sin(Math.PI * clamp((t - q + 0.16) / 0.46)) : 0), 0), q = E(c.broom + 0.16, c.broom + 0.42, t);
      BR = [lerp(LEAN[0], 96 - 62 * sw, q), lerp(LEAN[1], 462, q), lerp(LEAN[2], 12 + 13 * sw, q)]; const r = BR[2] * Math.PI / 180, on = (l) => [BR[0] - Math.sin(r) * l, BR[1] + Math.cos(r) * l];
      const g1 = on(-20), g2 = on(-96); Bq = inH ? g2 : [lerp(KX + 60, LEAN[0] - 4, tk * 1.8 > 1 ? 1 : tk * 1.8), lerp(520, 390, Math.min(1, tk * 1.8))]; A = [lerp(KX - 62, g1[0], q), lerp(500, g1[1], q)]; }
    const KD = drawArm("kL", K1, A, 0, { need: 128, down: Math.abs(A[0] - K1[0]) > 66, reach: 275, sleeve: -0.75 }), KE = drawArm("kR", K2, Bq, 1, { need: t < c.rew2 ? lerp(124, 232, E(c.mime, c.mime + 0.26, t)) : 124, reach: 230, sleeve: -0.75, down: Bq[0] < K2[0] - 4 && Bq[1] > 330 });
    const tool = !phone && !sweep && !win(t, c.grab - 0.12, c.empty); setO("kTool", tool ? 1 : 0); setT("kTool", `translate(${f1(KD[0] - 6)} ${f1(KD[1] - 10)}) rotate(${f1(a)})`);
    setO("kPh", P ? 1 : 0); if (P) setT("kPh", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(P[2])})`);
    setO("brL", inH ? 0 : 1); setT("brL", `translate(${LEAN[0]} ${LEAN[1]}) rotate(${LEAN[2]})`); setO("kBr", inH ? 1 : 0); if (inH) setT("kBr", `translate(${f1(BR[0])} ${f1(BR[1])}) rotate(${f1(BR[2])})`);

    /* --- Dino in the door --- */
    { const d1 = win(t, c.slam - 0.1, c.tick + 0.4), DX = t >= c.l26 ? -196 : -146, t0 = d1 ? c.slam + 0.02 : c.slam2 + 0.02, q = eo(clamp((t - t0) / 0.2)) * (d1 ? 1 - E(c.die, c.die + 0.3, t) : 1), st2 = { x: lerp(10, DX, q), lean: lerp(-4, -20, q), head: lerp(0, 12, q) + talk(t, "l2", 2.4) + talk(t, "l25", 2.4), look: 7, faceX: 6, bob: br(t, 2), mood: at(t, [[0, "nervous"], [c.slam2 - 0.2, "grin"], [c.l26, "hopeful"], [c.turn + 0.3, "stunnedO"]]) };
      fig("dino", st2, [st2.x - 108, 470], null, null); }
    /* --- the five on Wednesday --- */
    if (cw) wednesday(t);
  }
  /* [x, y, his place in the line]: Emir, Haris, Amar, Senad, Tarik squeeze in one after the other */
  const W5 = { wH: [-322, -96, 1], wS: [-206, -100, 3], wA: [-358, 0, 2], wT: [-176, 0, 4], wE: [-266, 22, 0] };
  function wednesday(t) {
    const two = t >= c.wed2;
    Object.keys(W5).forEach((id, i) => { const [X, Y, dl] = W5[id], me = id === "wE", inq = two ? 1 : eo(clamp((t - c.in5[dl]) / 0.34)), go = two ? (me ? E(c.out2, c.out2 + 0.5, t) : 0) : E(c.leave + (4 - i) * 0.05, c.leave + (4 - i) * 0.05 + 0.5, t);
      const side = X < -266 || me ? -1 : 1, jog = two ? 0 : c.in5.reduce((v, a, n) => { const u = (t - a - 0.14) / 0.3; return n <= dl || u <= 0 || u >= 1 ? v : v + (n === 1 || n === 2 ? 1 : -1) * 11 * Math.sin(Math.PI * u); }, 0), x = X + jog + (1 - inq) * (side * 260) + go * (side * (me ? -300 : 300)), step = (inq < 1 || go > 0) ? 4 * Math.abs(Math.sin(t * 13 + i)) : 0, y = Y + (1 - inq) * 14;
      const spk = { wA: "l13a", wT: "l13b", wS: "l13c", wE: "l14" }[id], mood = two ? (me ? at(t, [[0, "weigh"], [s(19), "hopeful"], [c.joined, "grin"]]) : "smile") : me ? at(t, [[0, "hopeful"], [s(14) - 0.1, "nervous"], [c.leave, "small"]]) : at(t, [[0, "hopeful"], [s(15) + 0.1, "small"]]);
      const down = two && t < c.taps4[3] + 0.35, lk = go > 0.05 ? side * 8 * (me ? -1 : 1) : down && !(me && t >= c.phDown) ? 0 : 7;
      const st = { x, y, bob: br(t, i) + step, head: (go > 0.05 ? side * 5 : me ? 0 : side * -3) + (spk && !two ? talk(t, spk, 2.2) : 0) + (me ? talk(t, "l20", 2) : 0) + (me && win(t, s(14), s(15)) ? 6 : 0), look: lk, lookY: down && !(me && t >= c.phDown) ? 6 : 0, faceY: me ? 6 : 0, faceX: lk * 0.8, mood };
      let L0 = null, R0 = null, ph = null;
      if (me && !two) { const p = tw(t, [[0, 0], [s(14) - 0.2, 1, 0.24], [c.leave, 0]]); L0 = [x - lerp(62, 12, p), lerp(516, 428, p) + y]; R0 = [x + lerp(62, 12, p), lerp(516, 428, p) + y]; }
      if (two) { const nth = Object.keys(W5).indexOf(id), tp = c.taps4[nth] ?? 0, dip = !me && win(t, tp - 0.08, tp + 0.08) ? 8 : 0, pk = me ? E(c.phDown + 0.2, c.phDown + 0.44, t) : 0; const py = 448 + y;
        L0 = [x - 22, py + 10]; R0 = [x + 18, py + 2 + dip]; ph = [x - 4, py - 16, -4]; if (me) { if (pk > 0.6) ph = null; L0 = [lerp(x - 22, x - 62, pk), lerp(py + 10, 516 + y, pk)]; const tip = tw(t, [[0, 0], [s(20) + 0.08, 1, 0.2], [c.out2 + 0.1, 0, 0.2]]); R0 = [lerp(lerp(x + 18, x + 62, pk), x + 62, tip), lerp(lerp(py + 2, 516 + y, pk), 290 + y, tip)]; } }
      fig(id, st, L0, R0, ph); });
  }

  /* --- the panel people --- */
  const pb = (t, i) => t >= c.bz[i], up = (t, i) => tw(t, [[0, 0], [c.bz[i], 1, 0.12], [c.bz[i] + 0.4, 0.35, 0.2]]);
  const racing = (t) => win(t, c.small, c.moj + 0.3);
  const thumb = (t, i) => (racing(t) ? 7 * Math.sin(t * 34 + i * 1.7) : 0);
  function cellMan(id, i, t, idle, o = {}) {       // idle → the phone comes up after the buzz
    const b = pb(t, i), q = E(c.bz[i] + 0.1, c.bz[i] + 0.36, t), y = o.sit || 0, rc = racing(t), lost = t >= c.moj ? 1 : 0;
    const st = { sit: y, noLegs: !!o.sit, head: lerp(o.head || 0, rc ? 2 : -3, q) + (rc ? 1.5 * Math.sin(t * 17 + i) : 0), look: lerp(o.look || 0, 0, q), lookY: b && !win(t, c.bz[i], c.bz[i] + 0.34) ? 6 : o.lookY && !b ? o.lookY : 0, mood: !b ? idle : lost ? "small" : rc ? "weigh" : "stunned", wide: win(t, c.bz[i], c.bz[i] + 0.34) ? 1.14 : 1, faceY: id === "pe" ? 6 : 0, headY: -6 * up(t, i), bob: br(t, i) };
    const py = 452 + y * 0.8; fig(id, st, [lerp(-58, -22, q), lerp(540, py + 8, q)], [lerp(58, 20, q), lerp(540, py + thumb(t, i), q)], q > 0.35 ? [-2, py - 18, -3] : null);
  }
  const amar = (t) => {
    const one = t < c.rew; if (one) { const st = { head: -7 + talk(t, "l6", 2.4), look: 5, faceX: 4, mood: "nervous", bob: br(t, 0), lean: 3 }; fig("pa", st, null, null, null); setO("paR", 0); drawArm("paC", shoulder(0, FY, 1, st, 1), [98, 262], 1, { need: 190, sleeve: 0.72 }); setO("crate", 1); setT("crate", `translate(118 ${f1(212 + br(t, 0))}) rotate(-6)`); return; }
    const dr = E(c.crate - 0.26, c.crate, t, (x) => x * x), hold = t < c.crate - 0.26; cellMan("pa", 1, t, "weigh", { head: -5, look: 5 });
    /* the crate stays on his shoulder while he grabs the phone with the other hand, then drops */
    setO("paR", hold ? 0 : 1); const st = { bob: br(t, 1) }; drawArm("paC", shoulder(0, FY, 1, st, 1), [98, 262], 1, { need: 190, sleeve: 0.72, off: !hold }); setO("crate", dr < 1 ? 1 : 0); setT("crate", `translate(${f1(118 + 60 * dr)} ${f1(212 + 640 * dr)}) rotate(${f1(-6 + 30 * dr)})`);
  };
  const mirza = (t) => { const bz = win(t, c.buzzM, c.buzzM + 0.42) ? 3 * Math.sin(t * 95) : 0, inn = br(t, 0, 2.2); P2.pose(byId("pm"), { noLegs: true, sit: 20, head: 13, headX: 2, mood: "closed", bob: 0, zz: 0, faceY: 0 }); byId("pm").querySelector(".armsDown").setAttribute("opacity", 0); { const m = byId("pm").querySelector(".mS"), o = byId("pm").querySelector(".mT"); if (m) m.setAttribute("opacity", 0); if (o) { o.setAttribute("opacity", 1); o.setAttribute("transform", `translate(80 140) scale(.7 ${f1(0.6 + 0.12 * Math.sin(t * 2.1))}) translate(-80 -140)`); } }
    setT("mPh", `translate(${f1(8 + bz)} ${f1(508 - inn)}) rotate(${f1(-12 + bz * 0.6)})`); drawArm("mA", [78, 452], [64, 536 - inn], 1, { need: 130, sleeve: -0.6 }); };
  const tarik = (t) => { if (t < c.wed) { const st = { head: 5 + talk(t, "l10", 2.4), look: 0, lookY: 3, mood: t < c.stop1 + 0.2 ? "grin" : "hopeful", bob: br(t, 1) }; fig("pt", st, [-24, 462], [18, 456], [-2, 434, -4]); return; } cellMan("pt", 2, t, "cheer", { head: 4, look: -5 }); };
  const haris = (t) => cellMan("ph", 3, t, "flat", { head: -4, look: 6, lookY: 3 });
  const senad = (t) => cellMan("ps", 4, t, "bored", { sit: 30, head: 0, look: -5 });
  const emir = (t) => { const j2 = t >= c.moj; if (!j2) { cellMan("pe", 0, t, "bored", { sit: 50, head: 3, look: 6 }); return; }
    const u = clamp((t - c.moj) / 0.34), cr = lerp(50, 0, eo(u)), up = -46 * Math.sin(Math.PI * u), y = cr + up, st = { sit: cr, y: up, head: -5 + talk(t, "l24", 2), mood: "grin", wide: 1.08, faceY: 6, bob: 0, legL: 8 * Math.sin(Math.PI * u), legR: -8 * Math.sin(Math.PI * u) }, q = E(c.moj + 0.02, c.moj + 0.2, t); fig("pe", st, [lerp(-22, -112, q), lerp(492, 250, q) + y * 0.5], [lerp(20, 112, q), lerp(492, 238, q) + y * 0.5], [lerp(-2, 112, q), lerp(474, 206, q) + y * 0.5, lerp(-3, 10, q)], { reach: 200, need: 150 }); };

  /* ================= bubbles: beside / over the speaker's head, never above y 254 ================= */
  const hp = (x, dy = 0, Zl = 1000) => () => ({ x, y: 226 + dy, Zl }), inP = (sn, x = 0) => (t) => { const p = panels(t).find((q) => q.s === sn); return { x, y: HY[sn] - 88, Zl: 1000, C: p ? p.C : cam(0, 300, 2.5) }; };
  const B = (id, who, cx, top, ...lines) => ({ a: LS(id) - 0.03, b: LE(id) + 0.08, who, cx, top, lines }), X = Object.assign;
  const bubbles = [
    X(B("l2", "dino", 320, 790, "Brate, ne mogu", "u šest!"), { a: s(2) - 0.02, b: s(3) - 0.05 }),
    B("l3", "kenan", 810, 262, "Sad mi", "javljaš?!"),
    X(B("l6", "amar", 290, 270, "Radim do", "osam."), { b: s(7) + 0.5 }),
    X(B("l8", "faruk", 165, 400, "A ja?!"), { a: s(8) + 0.12, b: c.empty }),
    X(B("l10", "tarik", 540, 262, "Je l' još slobodno?"), { b: s(11) - 0.15 }),
    X(B("l11", "kenan", 330, 930, "Bilo je."), { b: c.rew }),
    X(B("l13a", "wAc", 290, 1120, "Ima l' šta", "u petak?"), { b: s(14) - 0.08, slot: 0 }), X(B("l13b", "wTc", 770, 1200, "Može petak?"), { b: s(14) - 0.08, slot: 1 }), X(B("l13c", "wS", 640, 262, "Petak, brate?"), { b: s(14) - 0.08, slot: 2 }),
    X(B("l14", "wEc", 290, 1180, "Ni pola", "sata?"), { b: s(15) - 0.07 }), B("l15", "kenan", 800, 376, "Ni minute."), X(B("l17", "kenan", 470, 262, "Jedan je imao kapu…"), { b: c.rew2 }),
    X(B("l20", "wE", 540, 280, "Nema veze!"), { b: c.back }), X(B("l24", "emir", 540, 256, "Moj!"), { a: c.moj + 0.26, b: c.phone2 }),
    X(B("l25", "dino", 320, 790, "Brate, izvini", "za šest!"), { b: c.l26 }), X(B("l26", "kenan", 815, 285, "Čijih", "šest?"), { b: c.turn }), X(B("l27", "emF", 230, 570, "Mojih."), { b: c.cta }),
  ];
  return {
    sets: [["shop", {}, "shop"], ["amar"], ["mirza"], ["tarik"], ["haris"], ["senad"], ["emir"]], shot, pose: { shop: people, amar, mirza, tarik, haris, senad, emir }, bubbles, sharp: [[0, 99]], init: () => {},
    heads: { kenan: hp(KX - 10), faruk: hp(-6, SIT), emF: hp(0, SIT), dino: () => ({ x: -212, y: 262, Zl: MZ }), amar: inP("amar"), tarik: inP("tarik"), emir: inP("emir"), wA: hp(-358, 0, MZ), wT: hp(-176, 0, MZ), wS: hp(-206, -100, MZ), wAc: hp(-358, 150, MZ), wTc: hp(-176, 150, MZ), wE: hp(-266, 20, MZ), wEc: hp(-266, 178, MZ) },
  };
};
