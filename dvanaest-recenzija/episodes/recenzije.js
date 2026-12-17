/* episodes/recenzije.js: "Dvanaest recenzija" (owner-approved script, NARACIJA.md).
   Part 1 (node + browser): lines, cues, music stops, sfx.  Part 2 (browser): Z.picture: three sets, one camera track, every pose a pure function of t.
   World: feet on y 640 at Z 1000. Chair + client x 0, Kenan right of it, the door behind on the left (Z 1300), the bench left of the door. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "nar", gap: 0.1, say: "Zamisli da si frizer deset godina, a na Googleu imaš dvanaest recenzija." },
    { id: "l2", who: "mirza", gap: 0.06, say: "Samo dvanaest?!" },
    { id: "l3", who: "nar", gap: 0.1, say: "A iz stolice svi kažu isto." },
    { id: "l4", who: "mirza", gap: 0.1, say: "Top si, brate! Nikom ne govorim za tebe." },
    { id: "l5", who: "tarik", gap: 0.06, say: "Majstore, vrh!" },
    { id: "l6", who: "dino", gap: 0.1, say: "Ludilo, brate!" },
    { id: "l7", who: "kenan", gap: 0.16, say: "Ostavi mi to na Googleu." },
    { id: "l8", who: "mirza", gap: 0.08, say: "Hoću, večeras!" },
    { id: "l9", who: "tarik", gap: 0.06, say: "Večeras, sigurno!" },
    { id: "l10", who: "nar", gap: 0.16, say: "Večeras se niko ne sjeti." },
    { id: "l11", who: "nar", gap: 0.22, say: "A ko je nov u gradu, to ne čuje. On gleda Google." },
    { id: "l12", who: "edin", gap: 0.1, say: "Dvanaest? Idem dalje." },
    { id: "l13", who: "nar", gap: 0.54, say: "U Chairu jednom dodaš link na Google Maps." },
    { id: "l14", who: "nar", gap: 0.18, say: "Par sati nakon šišanja klijentu stigne pitanje." },
    { id: "l15", who: "dino", gap: 0.22, say: "I tebi stiglo?" },
    { id: "l16", who: "mirza", gap: 0.08, say: "Ista dva dugmeta." },
    { id: "l17", who: "nar", gap: 0.1, say: "Svako bira sam." },
    { id: "l18", who: "dino", gap: 0.14, say: "Ja ću privatno. Vrh je, samo duže gore." },
    { id: "l19", who: "mirza", gap: 0.42, say: "Ja ću na Google. Top si, brate!" },
    { id: "l20", who: "nar", gap: 0.14, say: "Isto što ti kaže u stolici. Samo sad čuju i drugi." },
    { id: "l21", who: "edin", gap: 0.3, say: "Kažu da si top." },
    { id: "l22", who: "mirza", gap: 0.12, say: "Ko ti je rekao?!" },
    { id: "l23", who: "kenan", gap: 0.26, say: "Ti." },
    { id: "cta", who: "nar", gap: 0.66, say: "Hoćeš to za svoj salon? Napiši FRIZER u komentar." },
  ],
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stopA", "backA"], ["stopB", "backB"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {}, s = (i) => L.s(`l${i}`), e = (i) => L.e(`l${i}`), w = (i, x) => L.w(`l${i}`, x);
    c.zero = 0; c.turn = w(1, "dvanaest") - 0.16; c.off = s(2) + 0.02; c.capeOff = s(3) + 0.12; c.mir = s(3) + 0.66;
    c.four = s(4) - 0.08; c.slap = s(4) + 0.24; c.lean = w(4, "Nikom") - 0.12;
    c.tarik = s(5) - 0.04; c.bump = s(5) + 0.42; c.dino = s(6) - 0.04; c.comb = s(6) + 0.3;
    c.door = s(7) - 0.12; c.thumb = s(8) + 0.04; c.open = e(8) - 0.34; c.out = [e(8) - 0.28, e(8) - 0.04, e(9) - 0.1]; c.tk = s(9) + 0.1; c.shut = e(9) + 0.3;
    c.mat = e(9) + 0.2; c.hits = [c.mat + 0.42, c.mat + 0.62, c.mat + 0.82]; c.swp = [c.mat + 1.04, c.mat + 1.4]; c.swA = c.swp[0]; c.swB = c.swp[1];
    c.win = s(11) - 0.06; c.look = w(11, "gleda") - 0.1; c.mute = w(11, "gradu,") + 0.1; c.stopA = s(12) - 0.04; c.backA = s(13) - 0.06; c.walk = w(12, "Idem") + 0.06;
    c.app = s(13) - 0.06; c.tapC = w(13, "Chairu") + 0.12; c.prof = c.tapC + 0.36; c.paste = w(13, "link") + 0.06; c.call = c.paste - 0.26;
    c.tram = s(14) - 0.1; c.buzz = w(14, "klijentu") - 0.2; c.tapN = s(15) - 0.42; c.both = s(15) - 0.3; c.sweep = s(17) + 0.04;
    c.dcam = s(18) - 0.3; c.tap2 = w(18, "privatno.") + 0.12; c.type2 = w(18, "Vrh"); c.type2E = e(18) - 0.22; c.send = e(18) - 0.06;
    c.mcam = s(19) - 0.28; c.tap1 = w(19, "Google.") + 0.06; c.type1 = w(19, "Top") - 0.04; c.same = s(20) - 0.08; c.win2 = w(20, "Samo") - 0.2; c.say20 = w(20, "kaže") - 0.04; c.say19 = c.tap1 + 0.1;
    c.up2 = w(20, "drugi.") - 0.14; c.go2 = e(20) - 0.3; c.in = s(21) - 0.42; c.stopB = s(22) - 0.02; c.backB = e(23) + 0.04; 
    c.push = c.walk + 0.12; c.ear = s(11) + 0.62; c.earE = w(11, "čuje") + 0.2; c.scr = w(11, "Google.") - 0.16; c.scr2 = c.scr + 0.44; c.zip = s(7) + 0.16; c.hair = s(7) + 0.62; c.rails = [c.tram + 0.85, c.both + 0.5, c.sweep + 0.4, c.dcam + 1.5, c.mcam + 0.5]; c.cta = L.s("cta") + 0.1; c.filmEnd = L.e("cta") + 0.5; c.brand = c.filmEnd; c.endCard = c.cta;
    c.stepsD = [c.out[0] + 0.36, c.out[1] + 0.3, c.out[1] + 0.54, c.out[2] + 0.1]; c.stepsE = [c.win + 0.16, c.win + 0.42, c.win + 0.68]; c.stepsX = [c.walk + 0.12, c.walk + 0.38, c.walk + 0.64]; c.stepsI = [c.in + 0.5];
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur]: one sound per event; every file starts within 0.03 s (measured) */
  sfx: [
    ["zero", "dl/clipper-run-long.wav", 0, 0.16, 0, "off"], ["zip", "scrape.wav", 0, 0.34, 0], ["push", "whoosh-short.mp3", 0, 0.07, 0], ["scr", "tick.wav", 0, 0.12, 0], ["scr2", "tick.wav", 0, 0.12, 0], ["tram", "dl/tram-bell.wav", 0.02, 0.1, 0], ["turn", "flip-a.mp3", 0, 0.3, 0, 0.5], ["off", "clipper-die.wav", 0, 0.14, 0, 0.5], ["capeOff", "dl/cloth.mp3", 0, 1.5, 0, 0.8], ["slap", "thud.wav", 0, 0.16, 0],
    ["bump", "thud.wav", 0, 0.12, 0], ["bump", "thud.wav", 0.36, 0.08, 0], ["comb", "scrape.wav", 0, 0.5, 0], ["open", "door-bell.mp3", 0, 0.17, 0, 1.0], ["shut", "dl/door-shut.wav", -0.08, 0.32, 0], ["swA", "dl/sweep-a.wav", 0, 0.32, 0], ["swB", "dl/sweep-b.wav", 0, 0.32, 0],
    ["tapC", "dl/tap.wav", 0, 0.6, 0], ["paste", "dl/tap.wav", 0, 0.6, 0], ["buzz", "dl/buzz.wav", 0, 0.36, 0], ["tapN", "dl/tap.wav", 0, 0.6, 0], ["sweep", "whoosh-short.mp3", -0.1, 0.06, 0], ["tap2", "dl/tap.wav", 0, 0.6, 0],
    ["type2", "dl/typing.wav", 0, 0.16, 0, "type2E"], ["send", "dl/send.wav", 0, 0.4, 0], ["tap1", "dl/tap.wav", 0, 0.6, 0], ["type1", "dl/typing.wav", 0, 0.16, 0, 0.75], ["say19", "flip-a.mp3", 0, 0.2, 0, 0.5], ["same", "whoosh-short.mp3", -0.12, 0.1, 0], ["say20", "flip-a.mp3", 0, 0.2, 0, 0.5],
    ["in", "door-bell.mp3", 0.06, 0.26, 0, 1.0], ["backB", "clipper-on.wav", 0, 0.2, 0, 1.2],
  ].map(([a, f, ...r]) => [a, f.startsWith("dl/") ? "assets/sfx/" + f : f, ...r]),
  ambience: [["shop-ambience.mp3", "stopA", "backA", 0.05], ["shop-ambience.mp3", "stopB", "backB", 0.05], ["assets/sfx/dl/tram.wav", "tram", "same", 0.14]],
  sfxLists: [["hits", "assets/sfx/dl/knock.wav", 0.31, 0.0], ["stepsD", "assets/sfx/dl/step.wav", 0.12, 0.0], ["stepsE", "assets/sfx/dl/step.wav", 0.14, 0.0], ["stepsX", "assets/sfx/dl/step.wav", 0.34, 0.0], ["stepsI", "assets/sfx/dl/step.wav", 0.14, 0.0], ["rails", "assets/sfx/dl/rail.wav", 0.2, 0.0]],
});

window.Z.picture = function (W) {
  const { c, LS, LE, E, eo, eb, clamp, lerp, f1, setA, setT, setO, cam, mixC, zArm, drawArm, zLimb, limb, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, clockG, poseClock, INK, GOLD, CHROME, CHROME2, byId } = W;
  const S = P2.SKIN, LOOK = window.CAST.LOOK, FY = 640, SIT = 70, KX = 184, s = (i) => LS(`l${i}`), e = (i) => LE(`l${i}`);
  const at = (t, arr) => { let v = arr[0][1]; for (const [a, q] of arr) if (t >= a) v = q; return v; };
  const tw = (t, arr, d = 0.22) => { let v = arr[0][1]; for (let i = 1; i < arr.length; i++) { const [a, q, dd] = arr[i]; v = lerp(v, q, E(a, a + (dd || d), t)); } return v; };
  const pose = (id, st) => { const el = byId(id); if (el) P2.pose(el, st); };
  const bare = (id) => ["armL", "armR", "armsDown"].forEach((a) => { const q = byId(id).querySelector("." + a); if (q) q.setAttribute("opacity", 0); });
  const G = (id, body) => `<g id="${id}">${body}</g>`;
  const LEATHER = "#B4533C", LEATH2 = "#96412E";
  const chairBack = rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairFront = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  const capeG = (id, col) => { const y = FY - 432 + SIT; return `<g id="${id}"><path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M-96 ${y + 232} Q-84 ${y + 290} -92 ${y + 330} M0 ${y + 214} V${y + 338} M96 ${y + 232} Q84 ${y + 290} 92 ${y + 330}" stroke="rgba(0,0,0,.08)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/></g>`; };
  const shins = (col) => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  const clipperG = rect(-13, -20, 26, 84, "#23262B", 10) + rect(-13, 10, 26, 8, GOLD) + rect(-15, -34, 30, 18, CHROME, 4) + [-11, -5, 1, 7].map((x) => rect(x, -42, 4, 10, CHROME2)).join("");
  const CAPE = { mirza: "#B7D3E6", tarik: "#EDBBA6", dino: "#BFE0C4" }, WHO = ["mirza", "tarik", "dino"];
  const WZ = 1300, D = { x0: -400, x1: -130, y0: 110 }, WALL = "#EADCBF", CLK = [486, -20, 62];
  /* ================= the shop (vjeran-frizeru's room) ================= */
  function wall() {
    let q = `<path fill-rule="evenodd" fill="${WALL}" d="M-2400 -2400 H2600 V1400 H-2400Z M${D.x0} ${D.y0} H${D.x1} V640 H${D.x0}Z"/>`;
    for (let x = -2400; x < 2600; x += 120) if (!(x + 40 > D.x0 - 10 && x < D.x1 + 10)) q += rect(x, -2400, 40, 3040, "rgba(255,255,255,.22)");
    q += line(`M${D.x0 - 14} 640 V${D.y0 - 14} H${D.x1 + 14} V640`, "#5E3E26", 28) + rect(-92, -200, 464, 92, INK, 20) + txt(140, -138, 46, GOLD, "BRKO BARBER", 'letter-spacing="3"');
    q += rect(-60, 40, 400, 330, "#CFC6B4", 26) + rect(-42, 58, 364, 294, "#DCE8EC", 18) + path("M0 84 L90 84 L0 250Z", "rgba(255,255,255,.55)");
    q += rect(-90, 400, 460, 24, "#5E3E26", 8) + [[-60, "#2E6F8E", 60], [-28, "#E7C266", 44], [4, "#C8343B", 54], [270, "#3FA37A", 62], [304, "#F7F3E8", 46], [334, "#7C5EA6", 56]].map(([x, col, h]) => rect(x, 400 - h, 24, h, col, 6) + rect(x + 7, 400 - h - 12, 10, 14, INK, 3)).join("");
    q += clockG("shc", ...CLK) + rect(580, 0, 300, 250, INK, 16) + txt(730, 60, 34, GOLD, "CJENOVNIK") + [["Šišanje", "15 KM"], ["Brada", "10 KM"]].map(([a, b], i) => `<text x="610" y="${130 + i * 62}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#FBF8F0">${a}</text><text x="850" y="${130 + i * 62}" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="${GOLD}" text-anchor="end">${b}</text>`).join("");
    q += rect(-520, 60, 92, 130, "#5E3E26", 6) + rect(-511, 69, 74, 112, "#B7D3E6", 4) + circ(-474, 112, 22, "#E4AE84") + path("M-498 114 Q-500 82 -474 82 Q-448 82 -450 114 Q-474 96 -498 114Z", "#2A1D15") + path("M-506 178 Q-504 140 -474 140 Q-444 140 -442 178Z", "#2E5E7E");
    return q;
  }
  const street = rect(-1500, -1600, 3600, 2400, "#8FB4CC") + rect(-1500, 300, 3600, 500, "#7C8794") + rect(-700, -600, 380, 880, "#C9A27E") + rect(-280, -500, 420, 780, "#B88F70") + Array.from({ length: 18 }, (_, i) => rect(-660 + (i % 6) * 125, -120 + Math.floor(i / 6) * 120, 62, 76, i % 4 === 1 ? "#F2E3BE" : "#6D8798", 5)).join("");
  const leaf = G("leaf", rect(D.x0, D.y0, 270, 530, "#5E3E26", 6) + rect(D.x0 + 26, D.y0 + 26, 218, 290, "#A9C6D6", 6) + path(`M${D.x0 + 40} ${D.y0 + 40} h70 l-70 150Z`, "rgba(255,255,255,.4)") + rect(D.x0 + 26, D.y0 + 340, 218, 150, "#4E3420", 6) + rect(D.x1 - 44, D.y0 + 310, 14, 50, GOLD, 6));
  /* the fallen promises: small speech bubbles, drawn around 0 0 and posed by shop() */
  const fallen = (id, w, str) => `<g id="${id}"><path d="M${-w / 2 + 12} -22 H${w / 2 - 12} Q${w / 2} -22 ${w / 2} -10 V10 Q${w / 2} 22 ${w / 2 - 12} 22 H${-w / 2 + 44} L${-w / 2 + 24} 38 L${-w / 2 + 24} 22 H${-w / 2 + 12} Q${-w / 2} 22 ${-w / 2} 10 V-10 Q${-w / 2} -22 ${-w / 2 + 12} -22Z" fill="#FBF8F0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${txt(0, 8, 23, INK, str, 'letter-spacing="-0.4"')}</g>`;
  const tuft = (x, y, col, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${line("M-12 3 Q-2 -8 11 -2 M-9 6 Q2 -2 13 5 M-4 8 Q4 2 10 9", col, 3.4)}</g>`;
  const broomG = rect(-5, -285, 10, 285, "#B07A4C", 5) + rect(-38, -8, 76, 24, "#5E3E26", 7) + path("M-38 14 H38 L50 66 Q0 74 -50 66Z", "#E7C266") + line("M-26 20 L-32 62 M-9 20 L-11 65 M9 20 L11 65 M26 20 L32 62", "#B8923E", 3);
  const mirrorG = rect(-8, 40, 16, 58, "#B07A4C", 8) + rect(-8, 40, 16, 12, "#8E979D", 3) + circ(0, 0, 47, "#8E979D") + circ(0, 0, 45, "#C9CED3") + circ(0, 0, 40, "#E6F1F5") + `<clipPath id="mirC"><circle cx="0" cy="0" r="40"/></clipPath><g clip-path="url(#mirC)"><g transform="translate(3 6) rotate(6)">${rect(-11, 18, 22, 30, "#D9A27C", 6) + path("M-44 60 Q-40 36 0 36 Q40 36 44 60Z", "#3E7CC0") + circ(-26, 4, 6, "#E4AE84") + ell(0, 2, 25, 27, "#F0C39C") + path("M-26 2 Q-30 -28 0 -29 Q30 -28 26 2 L22 4 Q22 -12 12 -15 H-12 Q-22 -12 -22 4Z", "#2A1D15") + line("M-14 2 Q-9 -3 -4 2 M5 2 Q10 -3 15 2", "#141414", 2.6) + line("M-9 13 Q1 22 11 12", "#8C3B2E", 3)}</g>${path("M-44 4 L4 -44 H22 L-44 22Z", "rgba(255,255,255,.6)") + path("M-40 34 L34 -40 H40 L-34 40Z", "rgba(255,255,255,.3)")}</g>`;
  const thumbG = (sk) => rect(-9, -34, 13, 34, sk, 6.5) + rect(-14, -13, 30, 28, sk, 11) + line("M3 -5 H14 M3 2 H15 M3 9 H14", "rgba(120,60,30,.3)", 1.6);
  const lap = (id, col) => `<g id="${id}">${[-1, 1].map((x) => rect(x < 0 ? -56 : 8, 556, 48, 62, col, 22)).join("")}${line("M0 566 V604", "rgba(0,0,0,.18)", 4)}</g>`;
  /* Edin's phone in figure scale: its back, the hand over it (fingers along +x), and, when it is turned to us, the palm under it + thumb and fingers over its edges */
  const eBack = rect(-206, -433, 412, 866, "#23262B", 66) + rect(-176, -398, 150, 190, "#15171A", 44) + circ(-101, -344, 36, "#4A5058") + circ(-101, -262, 36, "#4A5058") + rect(184, -433 + 70, 22, 726, "rgba(255,255,255,.08)", 11);
  const eHand = `<path d="M-3 -7 Q4 -18 15 -17" stroke="${S.a}" stroke-width="8" stroke-linecap="round" fill="none"/>` + [[-7.8, 18], [-1.6, 21], [4.4, 20], [10, 16]].map(([y, l]) => rect(3, y - 3.4, l, 6.8, S.a, 3.4)).join("") + ell(0, 0, 13.5, 13, S.a) + line("M10 -4.6 H19 M11 1.4 H21 M10 7.2 H19", "rgba(120,60,30,.28)", 1.3);
  const ePalm = ell(-2, 112, 40, 20, "#E0AE86") + ell(-4, 110, 39, 18, S.a), eGrip = line("M-57 106 Q-59 96 -50 82", "#D9A27C", 18) + line("M-24 121 Q-46 121 -54 108 Q-59 97 -50 82", S.a, 15.5) + [58, 73, 88, 102].map((y, i) => line(`M58 ${y} H${[45, 43, 44, 47][i]}`, "#D9A27C", 14) + line(`M58 ${y - 0.7} H${[45, 43, 44, 47][i]}`, S.a, 12)).join("");
  const MV = (id, html) => `<div id="${id}" style="position:absolute;left:0;top:0;width:0;height:0">${html}</div>`;
  const BLUE = LOOK.mirza.shirt, MAT = "#4A5560";
  const jacket = (k) => MV("mv_" + k, P2.el("j_" + k, LOOK[k + "J"], 0, FY) + (k === "mirza" ? svgAt(-200, 0, 400, 800, zLimb("jTh", LOOK.mirza.shirt, "#2F64A0", S.a, 32) + G("jThG", thumbG(S.a))) : svgAt(-200, 0, 400, 800, k === "dino" ? zLimb("jDh", LOOK.dino.shirt, "#C05A1E", S.b, 32) : G("jTzT", rect(-3, 0, 6, 15, "#E6E2D6", 3)) + zLimb("jTz", LOOK.tarik.shirt, "#2F8462", S.c, 32))));

  W.SET.shop = () => {
    const L = [], add = (z, html, on) => L.push({ Z: z, html, on }), on0 = (f) => (t) => f(rt(t));
    add(1800, svgAt(-1500, -1600, 3600, 2600, street));
    add(WZ, svgAt(-2400, -2400, 5000, 3800, wall() + planks(640, 1400, 640)));
    add(WZ - 2, svgAt(D.x0, D.y0, 270, 530, leaf));
    add(1230, svgAt(-620, 400, 400, 300, rect(-560, 560, 200, 22, "#9A6B43", 8) + rect(-560, 576, 200, 10, "#7A5234", 4) + [-548, -388].map((x) => rect(x, 584, 14, 56, "#5E3E26", 3)).join("")));
    for (const k of WHO) add(1100, jacket(k), (t) => t >= c.door && t < c.win);
    add(1400, MV("edMv", P2.el("edD", LOOK.edin, 0, FY) + svgAt(-300, 0, 600, 800, G("edSh", shins(LOOK.edin.pants)) + zLimb("edDL", LOOK.edin.shirt, "#172238", S.a, 32) + zLimb("edDR", LOOK.edin.shirt, "#172238", S.a, 32))), (t) => t >= c.in);
    add(1010, svgAt(-300, 200, 600, 600, chairBack));
    add(1000, WHO.map((k) => P2.el(`${k}S`, LOOK[k], 0, FY)).join("") + svgAt(-400, 0, 800, 900, G("seat", WHO.map((k) => G("shins_" + k, shins(LOOK[k].pants))).join("") + chairFront + WHO.map((k) => lap("lap_" + k, LOOK[k].pants)).join("") + zLimb("mSL", BLUE, "#2F64A0", S.a, 32) + zLimb("mSR", BLUE, "#2F64A0", S.a, 32)
      + WHO.map((k) => G(`cape_${k}`, capeG(`cp_${k}`, CAPE[k]) + (k === "mirza" ? zLimb("mAL", "#A3C4DA", "#8FB2C9", S.a, 32) : ""))).join("")) + zLimb("dP", CAPE.dino, "#93BB99", S.b, 30).replace('class="sh"', 'class="sh" opacity="0"')) + `<div id="lapPh"></div>`);
    add(990, MV("mUmv", P2.el("mirzaU", LOOK.mirza, 0, FY)), on0((t) => t >= c.four && t < c.tarik));
    add(985, P2.el("ken", LOOK.kenanA, 0, FY) + svgAt(-700, 0, 1400, 900, G("broom", broomG) + [0, 1, 2, 3, 4, 5].map((i) => G("cl" + i, tuft(0, 0, "#2A1D15", 0))).join("") + G("kTool", clipperG) + zArm("kL", LOOK.kenan.shirt, S.b, 30) + G("kMir", mirrorG) + zArm("kR", LOOK.kenan.shirt, S.b, 30)));
    add(980, svgAt(-700, 0, 1400, 900, zLimb("mUL", BLUE, "#2F64A0", S.a, 32) + zLimb("mUR", BLUE, "#2F64A0", S.a, 32)), on0((t) => t >= c.four && t < c.tarik));
    add(975, svgAt(-900, 500, 1400, 400, rect(-372, 648, 262, 96, MAT, 10) + rect(-360, 658, 238, 76, "#5C6873", 6) + [[-104, 690, "#2A1D15", 10], [-212, 722, "#6A4424", -20], [-352, 725, "#3A2716", 30], [-84, 726, "#3A2716", -8]].map((q, i) => G("tf" + i, tuft(...q))).join("") + fallen("fb1", 224, "Večeras, sigurno!") + fallen("fb2", 126, "Večeras!") + fallen("fb0", 196, "Hoću, večeras!")), (t) => t >= c.door && t < c.win);
    add(900, `<div id="kenPh"></div>`, (t) => t >= c.app && t < c.tram);
    return L;
  };
  /* ================= outside the window: Edin in front of the glass, the shop behind it ================= */
  W.SET.win = () => {
    const x0 = -330, x1 = 330, y0 = 60, y1 = 560;
    const face = `<path fill-rule="evenodd" fill="#2F4A43" d="M-1600 -1600 H1600 V1400 H-1600Z M${x0} ${y0} H${x1} V${y1} H${x0}Z"/>` + rect(-1600, 640, 3200, 800, "#8C8A86") + line("M-1600 700 H1600 M-180 640 L-260 1000 M180 640 L260 1000", "#75736F", 5) + `<rect x="${x0}" y="${y0}" width="660" height="500" fill="none" stroke="#1F332E" stroke-width="24"/>` + rect(x0 - 30, y1, 720, 26, "#1F332E", 6) + txt(6, 37, 40, GOLD, "BRKO BARBER", 'letter-spacing="4"');
    const glass = path(`M${x0} ${y0} H${x1} V${y1} H${x0}Z`, "rgba(170,205,220,.13)") + path(`M${x0 + 60} ${y0} h120 l-220 500 h-20 v-250Z`, "rgba(255,255,255,.16)") + path(`M${x0 + 480} ${y0} h46 l-230 500 h-46Z`, "rgba(255,255,255,.13)");
    return [
      { Z: 1620, html: svgAt(-1200, -900, 2400, 2200, rect(-1200, -900, 2400, 1640, "#F0DDB4") + rect(-1200, 700, 2400, 600, "#C48B54") + rect(-420, 70, 330, 300, "#CFC6B4", 20) + rect(-405, 85, 300, 270, "#DCE8EC", 14) + rect(120, 70, 330, 300, "#CFC6B4", 20) + rect(135, 85, 300, 270, "#DCE8EC", 14) + [-380, 140].map((x) => rect(x, 396, 300, 16, "#5E3E26", 6) + ["#2E6F8E", "#C8343B", "#3FA37A", "#E7C266"].map((q, i) => rect(x + 30 + i * 40, 350, 20, 46, q, 5)).join("")).join("")) },
      { Z: 1430, html: MV("inG", svgAt(-520, 200, 600, 700, `<g transform="translate(-205 0)">${chairBack}</g>`) + P2.el("cliW", LOOK.tarik, -205, FY) + P2.el("cliM", LOOK.mirza, -205, FY) + svgAt(-520, 0, 800, 900, `<g transform="translate(-205 0)">${chairFront + G("cwT", capeG("capeW", CAPE.tarik)) + G("cwM", capeG("capeWM", CAPE.mirza))}</g>` + zLimb("cWa", "#E0AA94", "#C98F78", S.c, 32) + G("mute", `<path d="M-128 -34 H128 Q150 -34 150 -14 V18 Q150 38 128 38 H30 L4 168 L-2 38 H-128 Q-150 38 -150 18 V-14 Q-150 -34 -128 -34Z" fill="#FBF8F0" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${txt(0, 14, 35, INK, "Majstore, vrh!", 'letter-spacing="-0.5"')}`))) },
      { Z: 1420, html: MV("inK", P2.el("kenW", LOOK.kenanA, -345, FY) + svgAt(-600, 0, 900, 900, G("kWt", clipperG) + zArm("kWL", LOOK.kenan.shirt, S.b, 30) + zArm("kWR", LOOK.kenan.shirt, S.b, 30))) },
      { Z: 1100, html: svgAt(-1600, -1600, 3200, 3000, glass + face) },
      { Z: 1000, html: MV("edWmv", P2.el("edW", LOOK.edin, 0, FY) + svgAt(-400, 0, 900, 900, zLimb("eWL", LOOK.edin.shirt, "#172238", S.a, 32) + zLimb("eWR", LOOK.edin.shirt, "#172238", S.a, 32) + G("ePalm", ePalm) + G("eBk", eBack) + G("eHd", eHand)) + `<div id="edPh"></div>` + svgAt(-400, 0, 900, 900, G("eGrip", eGrip))) },
    ];
  };
  /* ================= the evening tram ================= */
  W.SET.tram = () => {
    const wx = [-560, -165, 230], win = wx.map((x) => `M${x} 40 H${x + 350} V430 H${x}Z`).join(" ");
    const city = rect(-2600, -1000, 5200, 2400, "#1E2A46") + Array.from({ length: 22 }, (_, i) => { const x = -1300 + i * 190, h = 260 + ((i * 97) % 5) * 60; return rect(x, 420 - h, 168, h + 200, i % 2 ? "#2B3A5C" : "#263352") + Array.from({ length: 9 }, (_, j) => ((i * 5 + j * 3) % 4 ? rect(x + 22 + (j % 3) * 46, 450 - h + Math.floor(j / 3) * 62, 28, 36, "#F2C877", 3) : "")).join(""); }).join("");
    const lamps = Array.from({ length: 8 }, (_, i) => -900 + i * 520).map((x) => circ(x, 210, 15, "#FFE3A6") + rect(x - 4, 224, 8, 340, "#141B2D")).join("");
    const bodyW = `<path fill-rule="evenodd" fill="#D9D3C4" d="M-2000 -1000 H2000 V1400 H-2000Z ${win}"/>` + wx.map((x) => `<rect x="${x}" y="40" width="350" height="390" rx="26" fill="none" stroke="#6E7A80" stroke-width="18"/>` + path(`M${x + 40} 48 h70 l-90 200 v-150Z`, "rgba(255,255,255,.10)")).join("") + rect(-2000, -60, 4000, 18, "#C8343B") + rect(-2000, -40, 4000, 8, "#A8282F");
    const seat = (x) => rect(x - 92, 330, 184, 330, "#2E5E7E", 36) + rect(x - 74, 350, 148, 280, "#3A7196", 26) + line(`M${x - 50} 322 H${x + 50}`, GOLD, 12);
    return [
      { Z: 1500, html: svgAt(-2000, -1000, 4000, 2400, G("city", city) + G("lamps", lamps)) },
      { Z: 1120, html: svgAt(-2000, -1000, 4000, 2400, bodyW + rect(-2000, 60, 4000, 12, GOLD, 6) + [-330, 0, 330].map((x, i) => G("grip" + i, line(`M${x} 70 V126`, "#3A3F45", 9) + `<path d="M${x - 24} 170 L${x} 124 L${x + 24} 170Z" fill="none" stroke="#F7F3E8" stroke-width="9" stroke-linejoin="round"/>`)).join("")) },
      { Z: 1015, html: svgAt(-500, 200, 1000, 700, seat(-97) + seat(97)) },
      { Z: 1000, html: P2.el("mirT", LOOK.mirzaJ, -97, FY) + P2.el("dinT", LOOK.dinoJ, 97, FY) + svgAt(-500, 200, 1000, 700, zArm("tM", LOOK.mirzaJ.shirt, S.a, 36) + zArm("tD", LOOK.dinoJ.shirt, S.b, 36) + zArm("tM2", LOOK.mirzaJ.shirt, S.a, 34) + zArm("tD2", LOOK.dinoJ.shirt, S.b, 34)) },
      { Z: 997, html: svgAt(-900, -200, 1800, 1400, G("glow", path("M-120 -200 H40 L-120 1200 H-280Z", "rgba(255,226,160,.2)") + path("M90 -200 H130 L-30 1200 H-70Z", "rgba(255,226,160,.12)"))) },
      { Z: 995, html: svgAt(-500, 200, 1000, 700, zLimb("mBL", LOOK.mirzaJ.shirt, "#2F64A0", S.a, 34) + zLimb("mBR", LOOK.mirzaJ.shirt, "#2F64A0", S.a, 34) + G("mBk", [-1, 1].map((q) => G("mBh" + (q < 0 ? "L" : "R"), circ(q * 25, 22, 14, S.a))).join("") + rect(-25, -48, 50, 96, "#23262B", 11) + rect(-20, -42, 19, 24, "#15171A", 6) + circ(-10.5, -35, 4.4, "#4A5058") + circ(-10.5, -25, 4.4, "#4A5058") + [-1, 1].map((q) => G("mBf" + (q < 0 ? "L" : "R"), [6, 15, 24, 32].map((y, i) => line(`M${q * 29} ${y} H${q * (13 + (i === 3 ? 3 : i === 0 ? 2 : 0))}`, "#D9A27C", 9.4) + line(`M${q * 29} ${y - 0.6} H${q * (13 + (i === 3 ? 3 : i === 0 ? 2 : 0))}`, S.a, 8)).join(""))).join(""))) },
      { Z: 990, html: `<div id="trPh"></div>` },
    ];
  };

  /* ================= the camera: [time, set, C, move duration (0 = cut), slow push to C2 until the next shot] ================= */
  const KZ = 1.17, P = (x, y, k) => cam(x, y, k * KZ), TB = (x, y, k) => cam(x, y, k);
  const PM = [-100, 618], PD = [100, 618], PS = 0.385;   // the two phones in the tram
  const SH = [
    [-1, "shop", P(47, 396, 2.34), 0, P(48, 394, 2.4)],                     // 1 Kenan mid-fade, Mirza in the chair
    [c.turn, "shop", P(50, 394, 2.42), 0.5, P(50, 392, 2.47)],                // 1b the phone turns to us
    [c.capeOff - 0.1, "shop", P(86, 402, 2.7), 0.5, P(88, 400, 2.78)],      // 3 the cape, the mirror
    [c.four, "shop", P(278, 341, 2.5), 0, P(280, 335, 2.66)],                // 4 both standing, right of the chair
    [c.lean, "shop", P(276, 303, 2.86), 0.5, P(276, 301, 2.94)],             // 4b finger to the lips
    [c.tarik, "shop", P(62, 398, 2.5), 0, P(66, 394, 2.64)], [c.dino, "shop", P(56, 388, 2.66), 0, P(54, 384, 2.78)],   // 5, 6
    [c.door, "shop", P(-134, 347, 1.98), 0, P(-134, 345, 2.02)],              // 7-9 at the door
    [c.tk, "shop", P(-132, 382, 2.08), 0.6, P(-136, 384, 2.14)],
    [c.mat, "shop", P(-176, 450, 2.36), 0.5, P(-176, 452, 2.42)],             // 10 the mat
    [c.win, "win", P(6, 384, 2.36), 0, P(14, 382, 2.44)],                      // 11
    [c.stopA, "win", P(84, 345, 2.6), 0.5, P(84, 343, 2.64)],                 // 12 dead stop
    [c.push, "win", cam(-318, 336, 3.15, 0, 1420), 0.6, cam(-320, 334, 3.3, 0, 1420)],   // 12b through the window, onto Kenan
    [c.app, "shop", P(178, 486, 2.1), 0, P(180, 490, 2.3)],                  // 13 Kenan's phone
    [c.prof - 0.2, "shop", P(178, 500, 2.42), 0.5, P(178, 504, 2.48)],
    [c.tram, "tram", TB(-4, 476, 3.1), 0, TB(-4, 480, 3.22)],               // 14
    [c.buzz, "tram", TB(-100, 560, 4.2), 0.5, TB(-100, 562, 4.3)],
    [c.both, "tram", TB(0, 484, 2.14), 0.45, TB(0, 484, 2.16)],              // 15, 16
    [c.sweep - 0.16, "tram", TB(2, 566, 2.75), 0.4, TB(2, 567, 2.77)],       // 17
    [c.dcam, "tram", TB(96, 484, 2.13), 0.5, TB(96, 484, 2.15)],
    [c.type2 - 0.1, "tram", TB(96, 427, 3.3), 0.4, TB(96, 427, 3.34)],           // 18
    [c.type2E - 0.12, "tram", TB(96, 604, 3.6), 0.4, TB(96, 606, 3.65)],   // 18b sent
    [c.mcam, "tram", TB(-98, 479, 2.22), 0.5, TB(-98, 479, 2.24)],            // 19
    [c.say19, "tram", TB(-97, 433, 3.1), 0.4, TB(-97, 431, 3.16)],          // 19b he types, the phone turned from us
    [c.same, "win", P(27, 382, 2.2), 0, P(30, 380, 2.23)],                    // 20 the window: the same words behind the glass and on his phone
    [c.win2, "win", P(35, 370, 2.24), 0.6, P(37, 369, 2.26)],                 // 20b
    [c.in, "shop", P(-34, 350, 2.42), 0, P(-32, 348, 2.48)],                 // 21 all three, tight
    [c.stopB - 0.02, "shop", P(58, 258, 3.14), 0.34, P(62, 256, 3.5)],       // 22, 23 and under the outro: one slow push, never back
  ];
  const shotAt = (i, t) => { const [a, , A, , B] = SH[i], b = i + 1 < SH.length ? SH[i + 1][0] : W.DUR; return mixC(A, B, clamp((t - Math.max(0, a)) / Math.max(0.1, b - Math.max(0, a)))); };
  function shotC(i, t) { const [a, , , d] = SH[i], C = shotAt(i, t); return d && t < a + d ? mixC(shotC(i - 1, t), C, W.e3(clamp((t - a) / d))) : C; }
  function shot(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; let C = W.drift(shotC(i, t), t, 0.12); const wh = t > c.same - 0.2 && t < c.same + 0.2;
    if (t >= c.same - 0.17 && t < c.same) C = W.whipOut(C, t, c.same, 1, 300); else if (t >= c.same && t < c.same + 0.17) C = W.whipIn(C, t, c.same, 1, 300);
    if (SH[i][1] === "tram") C = Object.assign({}, C, { x: C.x + 1.6 * Math.sin(t * 2.3), y: C.y + 1.1 * Math.sin(t * 4.1), r: C.r + 0.6 * Math.sin(t * 2.3 + 0.6) });
    return { s: SH[i][1], C, noBlur: !wh }; }

  /* ================= the phones (the proven hand rig + the real screens) ================= */
  let rC, rE, rK, rM, rD; const $ = (q) => document.querySelector(q), R = window.ReviewApp;
  const st = (id, k, v) => { const e = byId(id); if (e && e.style[k] !== v) e.style[k] = v; }, vis = (id, on) => st(id, "visibility", on ? "inherit" : "hidden");
  function mountPhones() {
    const css = document.createElement("style"); css.textContent = R.css; document.head.appendChild(css);
    const mk = (host, pid, time, html, o, bareArm) => { const H = HandPhone.create(o), ph = IPhone.create(H.screenHost, { id: pid, time, battery: 64 }); ph.content.innerHTML = html + `<div class="touch" id="${pid}T"></div>`; H.el.style.zIndex = 1; if (bareArm) H.el.querySelector('path[stroke-width="22"]').remove(); byId(host).appendChild(H.el); return H.el; };
    const a = [S.a, "#E0AE86"], b = [S.b, "#CF9468"], no = ["none", "none"];
    rC = mk("lapPh", "pC", "16:12", R.card(), { skin: a, sleeve: no, mirror: true }, 1);
    rE = mk("edPh", "pE", "11:24", R.L("pECard", R.card(), "background:#F2EFE6") + R.L("pEQ", R.quote(), "background:#F2EFE6"), { skin: a, sleeve: no }, 1);
    rE.style.zIndex = "auto"; rE.querySelectorAll(":scope > svg").forEach((q) => q.remove());   // Edin's own hand, in his scale (win())
    rK = mk("kenPh", "pK", "11:31", R.L("pKProf", R.profil()) + R.home("pK") + R.splash("pK"), { skin: b, sleeve: b, mirror: true });
    rM = mk("trPh", "pM", "20:15", R.lock("pM") + R.L("pMAsk", R.ask("16:00"), "transform-origin:195px 270px"), { skin: a, sleeve: [LOOK.mirzaJ.shirt, "#2F64A0"] });
    rD = mk("trPh", "pD", "20:15", R.lock("pD") + R.L("pDAsk", R.ask("15:00")) + R.sheet("pD"), { skin: b, sleeve: [LOOK.dinoJ.shirt, "#C05A1E"], mirror: true });
  }
  const wrist = (x, y, sc, deg, mirror) => { const a = deg * Math.PI / 180, wx = (mirror ? 1 : -1) * 152 * sc, wy = 564 * sc; return [x + wx * Math.cos(a) - wy * Math.sin(a), y + wx * Math.sin(a) + wy * Math.cos(a)]; };
  const rig = (el, on, x, y, sc, r) => { const v = on ? "visible" : "hidden"; if (el.style.visibility !== v) el.style.visibility = v; if (on) el.style.transform = `translate(${f1(x)}px,${f1(y)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`; };
  const br = (t, p, a = 1.6) => a * Math.sin(t * 2.1 + p);
  /* a finger tap: lands 0.16 s before t0, lifts 0.05 s after */
  const touch = (pid, t, list) => { const q = list.find(([a]) => t >= a - 0.2 && t < a + 0.1), e = byId(pid + "T"); if (!q) { if (e.style.opacity !== "0") e.style.opacity = "0"; return; } const [a, x, y] = q, k = E(a - 0.2, a - 0.04, t), o = t > a + 0.02 ? 1 - (t - a - 0.02) / 0.08 : k; e.style.opacity = o.toFixed(2); e.style.transform = `translate(${x}px,${y}px) scale(${(1.5 - 0.5 * k).toFixed(2)})`; };
  /* blinks by hand: away from reactions and payoffs */
  const BL = { ken: [1.5, c.mir + 0.3, c.door + 0.6, c.mat + 0.3, c.app + 0.75], mirza: [0.9, c.capeOff + 0.4, c.in + 0.55], mirzaU: [c.lean + 0.8], tarik: [c.tarik + 0.75], jm: [c.door + 0.4], jt: [c.door + 0.9], jd: [c.door + 0.2], edW: [c.win + 0.5, c.win2 + 0.75], mirT: [c.tram + 0.6, c.both + 0.7, c.tap1 + 0.4], dinT: [c.tram + 1.0, c.both + 1.0, c.tap2 + 0.6], edD: [c.in + 0.7] };
  const bk = (k, t) => ((BL[k] || []).some((a) => t >= a && t < a + 0.1) ? 1 : 0);
  const rt = (t) => t;
  const mv = (id, x, y = 0) => st(id, "transform", `translate(${f1(x)}px,${f1(y)}px)`);
  const layZ = {}; const lay = (id) => layZ[id] || (layZ[id] = W.SETS.shop.L.find((l) => l.el.contains(byId(id))));
  const STEP = (t, a, b, f = 10.5) => (t < a || t > b ? 0 : Math.sin((t - a) * f) * Math.min(1, 4 * Math.min(t - a, b - t) / 0.4));

  /* ================= acting ================= */
  function shop(tr) {
    const t = rt(tr), who = t < c.tarik ? "mirza" : t < c.dino ? "tarik" : t < c.door ? "dino" : "mirza", back = t >= c.in, up = t >= c.four && t < c.tarik, gone = t >= c.door && t < c.in, seated = !up && !gone;
    const alarm = tw(t, [[0, 0], [c.stopB, 1, 0.16], [s(23) + 0.16, 0, 0.3]]), jump = -13 * alarm, drop = tw(t, [[0, 0], [s(23) + 0.16, 1, 0.3]]);
    for (const l of W.SETS.shop.L) { const z = String(2000 - Math.round(l.Z)); if (l.el.style.zIndex !== z) l.el.style.zIndex = z; }
    /* --- in the chair --- */
    const cq = E(c.capeOff, c.capeOff + 0.42, t), mq = tw(t, [[0, 0], [c.mir, 1, 0.26]]);
    WHO.forEach((k) => { const on = seated && k === who; let lk, hd, mood, ly = -1;
      if (k === "mirza" && !back) { lk = tw(t, [[0, 4], [c.turn, 3], [c.off, 7, 0.16], [c.capeOff, 5], [c.mir + 0.1, 7]]); hd = tw(t, [[0, 2], [c.off, 6, 0.18], [c.capeOff, 0], [c.mir + 0.1, -9, 0.26], [c.mir + 0.5, 7, 0.3]]); mood = at(t, [[0, "smile"], [c.turn, "flat"], [c.off - 0.04, "stunnedO"], [c.capeOff + 0.1, "smile"], [c.mir + 0.2, "grin"]]); }
      else if (k === "mirza") { lk = tw(t, [[0, -7], [s(23) + 0.05, 8, 0.14], [s(23) + 0.6, 0, 0.3]]); hd = tw(t, [[0, -5], [c.stopB, -9, 0.14], [s(23) + 0.05, 5, 0.16], [s(23) + 0.6, 10, 0.4]]); mood = at(t, [[0, "smile"], [c.stopB, "stunnedO"], [s(23) + 0.12, "stunned"], [s(23) + 0.42, "small"]]); ly = lerp(0, 4, drop); }
      else if (k === "tarik") { lk = tw(t, [[0, 2], [c.bump - 0.3, 8]]); hd = tw(t, [[0, -8], [c.bump - 0.4, 7, 0.3], [c.bump + 0.3, 2, 0.3]]) ; ly = -7 * Math.max(0, Math.sin((t - c.tarik - 0.1) * 11)) * (t < c.bump ? 1 : 0.3); mood = t < c.bump - 0.1 ? "happy" : "grin"; }
      else { lk = tw(t, [[0, 0], [c.comb, 6]]); hd = tw(t, [[0, 6], [c.comb - 0.1, -7, 0.3]]); mood = "grin"; ly = -3; }
      pose(`${k}S`, { on, sit: SIT + (back ? jump + 6 * drop : 0), noLegs: true, look: lk, faceX: lk * 0.7, lookY: ly, head: hd + br(t, 2, 1), bob: br(t, 0, 1.2), mood, blink: bk(k, t), wide: back ? 1 + 0.16 * alarm : 1 });
      if (on) bare(`${k}S`); setO("shins_" + k, on ? 1 : 0); setO("lap_" + k, on ? 1 : 0);
      /* the cape: on, or whisked off: Kenan's hand takes it at the collar and pulls it across and up in one move, the cloth trails behind the hand */
      const off = k === "mirza" && t >= c.capeOff && t < c.four; setO(`cape_${k}`, on && (!off || cq < 0.999 || t < c.four) ? 1 : 0);
      if (k === "mirza") { if (off) { const H = kHand(t), sw = Math.sin(Math.PI * cq); setT("cape_mirza", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(58 * sw - 4 * cq)}) scale(${lerp(1, 0.34, cq).toFixed(3)} ${lerp(1, 0.9, cq).toFixed(3)}) translate(-38 -452)`); } else setT("cape_mirza", "translate(0 0)"); } });
    /* his phone: in front of him, then turned to us, then down on his lap */
    const ph = t < c.four, q = tw(t, [[0, 0], [c.turn, 1, 0.34]]), dn = tw(t, [[0, 0], [c.capeOff - 0.2, 1, 0.42]]), px = lerp(lerp(-90, -86, q), -118, dn), py = lerp(lerp(470, 402, q), 716, dn), sc = lerp(0.196, 0.205, q), pr = lerp(lerp(-11, -4, q), -16, dn), gp = t >= c.capeOff + 0.24, hq = tw(t, [[0, 0], [c.capeOff + 0.24, 1, 0.3]]), LW = gp ? [lerp(-96, -38, hq), lerp(640, 566, hq)] : wrist(px, py, sc, pr, true), EL = gp ? [-108, lerp(570, 548, hq)] : [lerp(lerp(-122, -118, q), -116, dn), lerp(580, 620, dn)];
    rig(rC, ph && !gp, px, py, sc, pr); limb("mAL", [-84, 498], EL, LW, { off: !ph || cq > 0.02, sleeve: 0.86, noHand: true });
    limb("mSL", [-50, 484], EL, LW, { off: !ph || t < c.capeOff, sleeve: 0.76, noHand: !gp, ang: gp ? 40 : undefined });
    const fq = tw(t, [[0, 0], [c.mir + 0.1, 1, 0.26]]), fs = tw(t, [[0, 0], [c.mir + 0.42, 1, 0.3]]); limb("mSR", [50, 484], [lerp(92, 112, fq), lerp(546, 436, fq)], [lerp(44, 55, fq) - 5 * fs, lerp(574, 372, fq) - 22 * fs], { off: !ph || t < c.capeOff, sleeve: 0.76, ang: lerp(170, 205, fq), flip: fq > 0.5 });
    const cqd = tw(t, [[0, 0], [c.comb - 0.24, 1, 0.26]]), cx2 = tw(t, [[0, -18], [c.comb, 12, 0.34]]); limb("dP", [-84, 506], [lerp(-128, -130, cqd), lerp(540, 404, cqd)], [lerp(-150, cx2 - 22, cqd), lerp(560, 332 - 8 * Math.sin(Math.PI * clamp((cx2 + 18) / 30)), cqd)], { off: who !== "dino" || !seated || cqd < 0.04, sleeve: 0.6, ang: lerp(-100, -20, cqd) });
    /* --- Mirza on his feet, on the floor right of the chair: the slap, then the finger to the lips --- */
    const ln = tw(t, [[0, 0], [c.lean, 1, 0.3]]), MX = 220, mst = { x: lerp(-4, 0, ln), lean: lerp(2, 1, ln), bob: br(tr, 1), look: 8, faceX: 6, head: lerp(2, 6, ln), mood: ln > 0.5 ? "smile" : "grin", blink: bk("mirzaU", t) };
    if (up) { mv("mUmv", MX); pose("mirzaU", Object.assign({ on: true }, mst)); bare("mirzaU"); const z = { x: mst.x, lean: mst.lean, bob: mst.bob }, A0 = shoulder(MX, FY, 1, z, 0), A1 = shoulder(MX, FY, 1, z, 1), mo = [MX + mst.x + 22, 356];
      limb("mUL", A0, [lerp(A0[0] - 30, A0[0] - 22, ln), 490], [lerp(A0[0] - 18, mo[0] - 4, ln), lerp(556, mo[1] + 25, ln)], { sleeve: 0.72, point: ln > 0.5, ang: ln > 0.5 ? -84 : undefined, flip: true });
      const sl = tw(t, [[0, 0], [c.slap - 0.2, 0.6, 0.12], [c.slap - 0.07, 1, 0.08]]), hy = sl < 0.6 ? lerp(512, 384, sl / 0.6) : lerp(384, 408, (sl - 0.6) / 0.4); limb("mUR", A1, [A1[0] + 22, lerp(462, 446, sl)], [sl < 0.6 ? lerp(A1[0] - 4, KU - 62, (sl / 0.6) ** 1.6) : lerp(KU - 62, KU - 36, (sl - 0.6) / 0.4), hy], { sleeve: 0.7, ang: 8 }); }
    /* --- Kenan --- */
    const broom = t >= c.door && t < c.win, app = t >= c.app && t < c.tram, wk = broom ? E(c.mat - 0.05, c.mat + 0.5, t) : 0;
    const jolt = up && t > c.slap ? 5 * Math.exp(-(t - c.slap) * 9) : 0, kx = (broom ? lerp(lerp(42, 14, E(c.tk, c.tk + 0.6, t)), -62, wk) : app ? 130 : back ? 102 : up ? KU : seated && who !== "mirza" ? 176 : KX) + jolt, cut = t < c.off || (back && (t < c.stopB || t >= c.backB));
    const kl = app ? 3 : broom ? tw(t, [[0, -7], [c.mat, -5]]) : up ? -8 : tw(t, [[0, -7], [c.off, -5], [c.mir, -8], [c.tarik, -7], [c.stopB, -7], [c.walkS, -8]]), kMood = at(t, [[0, "dry"], [c.off, "weigh"], [c.capeOff, "dry"], [c.mir, "cool"], [c.four, "dry"], [c.lean, "weigh"], [c.tarik, "cool"], [c.door, "smile"], [c.out[0], "smile"], [c.tk + 0.5, "cool"], [c.mat, "dry"], [c.app, "weigh"], [c.paste, "cool"], [c.in, "smile"], [c.stopB, "dry"], [c.backB, "cool"]]);
    const ks = broom ? STEP(t, c.mat - 0.05, c.mat + 0.5, 12) + 0.6 * STEP(t, c.tk, c.tk + 0.6, 12) : 0, kst = { x: kx, head: (app ? 5 : up ? -3 : back && t >= c.stopB ? -2 : -6) + br(tr, 2, 1), look: kl, lookY: app || cut || (broom && t >= c.mat + 0.3) || (back && t >= c.stopB) ? 5 : 0, faceX: kl * 0.8, mood: kMood, blink: bk("ken", t), bob: br(tr, 1.4) + 4 * Math.abs(ks), lean: cut ? -4 : broom ? -3 : 0, legL: 12 * ks, legR: -12 * ks };
    pose("ken", kst); bare("ken");
    const K0 = [kx - 46, 412], K1 = [kx + 46, 412];
    if (broom) { const sw = tw(t, [[0, 0], [c.mat, 24, 0.5], [c.swA - 0.02, -70, 0.26], [c.swA + 0.26, 14, 0.14], [c.swB - 0.02, -86, 0.28]]), bx = kx - 34 + sw, H0 = [kx - 34 + sw * 0.25, 486], H1 = [kx - 10, 420]; drawArm("kL", K0, H0, 0, { need: 124, down: true, sleeve: -0.75 }); drawArm("kR", K1, H1, 1, { need: 150, down: true, sleeve: -0.75 }); const a = Math.atan2(H1[0] - bx, 676 - H1[1]) * 180 / Math.PI; setT("broom", `translate(${f1(bx)} 676) rotate(${f1(a)})`); }
    else { const KH = kHand(t); drawArm("kL", K0, KH, 0, { off: app, need: up ? 136 : 128, down: true, reach: 275, sleeve: -0.75 });
      const mH = [lerp(kx + 62, kx - 26, mq), lerp(520, 500, mq)], showM = seated && who === "mirza" && !back && mq > 0; drawArm("kR", K1, showM ? mH : [kx + 62, 520], 1, { need: 124, down: showM, sleeve: -0.75 }); setO("kMir", showM ? 1 : 0); if (showM) setT("kMir", `translate(${f1(mH[0] - 20)} ${f1(mH[1] - 78)}) rotate(-12)`);
      const held = seated && who === "mirza" && !back && t >= c.capeOff; setO("kTool", held || app || (t >= c.tarik && t < c.dino) ? 0 : 1); setT("kTool", `translate(${f1(KH[0] - 6)} ${f1(KH[1] - 10)}) rotate(${f1(cut ? (back ? -36 : lerp(-44, -62, kStroke(t))) : lerp(-18, -135, t < c.four ? tw(t, [[0, 0], [c.capeOff - 0.22, 1, 0.14]]) : 0))})`); }
    setO("broom", broom ? 1 : 0); if (broom) { setO("kTool", 0); setO("kMir", 0); }
    /* each clipping falls once: from the clipper, past the ear, onto the cape and down it */
    [0.34, 0.62, 1.44, 1.72, 2.5, 2.76].forEach((a, i) => { const u = (t - a * OPN) / 0.95, on = u >= 0 && u < 1; setO("cl" + i, on ? clamp((1 - u) * 6) * 0.95 : 0); if (!on) return; const v = clamp(u / 0.42), w = clamp((u - 0.42) / 0.58), x = 60 + 9 * (i % 2) + 16 * v + (26 + 8 * (i % 3)) * w, y = 340 + (150 + 8 * (i % 3)) * v * v + 128 * w * w; setT("cl" + i, `translate(${f1(x)} ${f1(y)}) rotate(${f1(i * 50 + 110 * v + 30 * w)}) scale(.82)`); });
    /* --- 13: the owner's phone: Chairo on the home screen, its launch, Profil, the link pasted --- */
    rig(rK, app, 178, 634, 0.5, -2);
    if (app) { const sp = E(c.tapC + 0.04, c.tapC + 0.22, t), so = 1 - E(c.prof - 0.1, c.prof, t); vis("pKHome", t < c.tapC + 0.24); st("pKIc", "transform", `scale(${t > c.tapC - 0.04 && t < c.tapC + 0.08 ? 0.9 : 1})`); vis("pKSpl", sp > 0 && so > 0); st("pKSpl", "transform", `scale(${(0.25 + 0.75 * sp).toFixed(3)})`); st("pKSpl", "borderRadius", `${f1(90 * (1 - sp))}px`); st("pKSpl", "opacity", so.toFixed(2));
      const done = t >= c.paste; $("#pK .gv").style.display = done ? "inline" : "none"; $("#pK .gp").style.display = done ? "none" : "inline"; $("#pK .gc").style.opacity = t >= c.prof + 0.06 && !done ? 1 : 0; $("#pK .gm").style.opacity = t >= c.call && t < c.paste + 0.04 ? 1 : 0; const fl = done ? 1 - E(c.paste, c.paste + 0.5, t) : 0; $("#pK .gf").style.background = `rgba(255,255,255,${(0.09 + 0.22 * fl).toFixed(3)})`; touch("pK", t, [[c.tapC, 150, 241], [c.paste, 262, 396]]); }
    /* --- 7-9 the three at the door: out one by one, in their jackets --- */
    if (broom) {
      WHO.forEach((k) => { const i = { mirza: 0, dino: 1, tarik: 2 }[k], a = c.out[i], l = lay("j_" + k), J = jp(k, t), x = J.x, zz = J.Z, sp = J.sp;
        l.Z = zz; mv("mv_" + k, x);
        const on = t < (k === "tarik" ? a + 0.44 : a + 0.82), tk9 = k === "tarik" && t >= c.tk + 0.5, lk = tk9 ? 7 : t < a - 0.1 ? 7 : -6, nod = k === "mirza" ? -8 * Math.sin(Math.PI * clamp((t - s(7) - 0.7) / 0.3)) : k === "tarik" ? -7 * Math.sin(Math.PI * clamp((t - s(8) - 0.1) / 0.3)) : 0;
        pose("j_" + k, { on, look: lk, faceX: lk * 0.8, lookY: 0, head: (k === "mirza" ? 4 : -2) + br(t, i * 2, 1.4) + (t > s(7) + 0.3 + i * 0.12 && t < s(8) ? 4 : 0), headY: nod, mood: at(t, [[0, k === "dino" ? "smile" : "flat"], [s(7) + 0.4 + i * 0.1, "grin"]]), blink: bk("j" + k[0], t), bob: br(t, i) + 5 * Math.abs(sp), legL: 14 * sp, legR: -14 * sp, armL: 10 * sp, armR: -10 * sp });
        if (k === "mirza") { const th = tw(t, [[0, 0], [c.thumb, 1, 0.2], [a + 0.15, 0, 0.25]]), A = [-50, 414], H = [lerp(-62, -70, th), lerp(530, 424, th)]; const r = byId("j_mirza").querySelector(".armL"); if (r) r.setAttribute("opacity", 0); limb("jTh", A, [lerp(-70, -84, th), 482], H, { off: !on, sleeve: 0.78, noHand: th > 0.4 }); setO("jThG", on && th > 0.4 ? 1 : 0); setT("jThG", `translate(${f1(H[0])} ${f1(H[1])}) rotate(-6) scale(-1.15 1.15)`); }
        else { const r = byId("j_" + k).querySelector(".armR"); if (r) r.setAttribute("opacity", 0); const A = [50, 414]; const hang = [62 + 9 * sp, 530], hE = [74, 474];
          if (k === "dino") { const h = tw(t, [[0, 0], [c.hair - 0.1, 1, 0.26], [c.hair + 0.72, 0, 0.26]]), m = tw(t, [[0, 0], [c.hair + 0.2, 1, 0.4]]); limb("jDh", A, [lerp(hE[0], 86, h), lerp(hE[1], 346, h)], [lerp(hang[0], lerp(50, 22, m), h), lerp(hang[1], lerp(272, 240, m), h)], { off: !on, sleeve: 0.76, ang: lerp(84, -150, h) }); }
          else { const z = tw(t, [[0, 1], [c.zip + 0.7, 0, 0.26]]), m = tw(t, [[0, 0], [c.zip, 1, 0.4]]), y = lerp(520, 424, m); limb("jTz", A, [lerp(hE[0], 88, z), lerp(hE[1], 492, z)], [lerp(hang[0], 10, z), lerp(hang[1], y + 8, z)], { off: !on, sleeve: 0.74, ang: lerp(84, -165, z) }); setO("jTzT", on ? 1 : 0); setT("jTzT", `translate(0 ${f1(y)})`); } } });
      /* 10: the promises fly at the closed door, knock on it and drop on the mat; the broom takes them */
      const rest = [[-246, 658, -6], [-232, 722, 3], [-150, 688, 9]], from = [[-206, 292], [-196, 306], [-206, 304]], hit = [[-258, 356], [-252, 412], [-262, 310]], order = [0, 1, 2], sA = E(c.swA, c.swA + 0.26, t), sB = E(c.swB, c.swB + 0.28, t);
      order.forEach((i) => { const h = c.hits[i], id = "fb" + i, a = h - 0.2; if (t < a) return setO(id, 0); setO(id, 1); let x, y, r, k = 1;
        if (t < h) { const u = (t - a) / 0.2; x = lerp(from[i][0], hit[i][0], u); y = lerp(from[i][1], hit[i][1], u); r = 8; k = lerp(0.86, 0.64, u); }
        else { const u = clamp((t - h) / 0.3), v = u < 0.72 ? (u / 0.72) ** 2 : 1 - 0.1 * Math.sin(Math.PI * (u - 0.72) / 0.28); x = lerp(hit[i][0], rest[i][0], u); y = lerp(hit[i][1], rest[i][1], v); r = lerp(8, rest[i][2], u) + 14 * Math.sin(Math.PI * u); k = lerp(0.64, 1, u); }
        const p = [1, 0.7, 1][i]; x -= 46 * sA * p + 230 * sB * (i === 2 ? 1.2 : 1); r -= 9 * sA * p + 20 * sB; y -= 14 * Math.sin(Math.PI * sB) + 6 * Math.sin(Math.PI * sA); setT(id, `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${k.toFixed(3)})`); });
      [0, 1, 2, 3].forEach((i) => setT("tf" + i, `translate(${f1(-(40 * sA + 200 * sB) * [1, 0.5, 0.3, 0.9][i])} ${f1(-8 * Math.sin(Math.PI * sB))})`));
    }
    /* --- Edin: in through the door, later to the bench --- */
    if (back) { const l = lay("edD"), u = E(c.in + 0.04, c.in + 0.6, t, eo), z = 0, sp = STEP(t, c.in + 0.04, c.in + 0.62);
      l.Z = lerp(1440, 1070, u); mv("edMv", lerp(-262, -182, u));
      const A = { x: 0, lean: 2 - 2 * z, bob: br(t, 3, 1.2) + 5 * Math.abs(sp), sit: 66 * z }, smug = t >= c.backB, lk = tw(t, [[0, 7]]); pose("edD", Object.assign({ on: true, look: lk, faceX: lk * 0.75, head: 3, mood: at(t, [[0, "smile"], [s(21), "grin"], [c.stopB + 0.1, "surprised"], [c.backB, "cool"]]), blink: bk("edD", t), noLegs: z > 0.5, legL: 13 * sp, legR: -13 * sp }, A)); bare("edD"); setO("edSh", z > 0.5 ? 1 : 0);
      const A0 = shoulder(0, FY, 1, A, 0), A1 = shoulder(0, FY, 1, A, 1), pt = tw(t, [[0, 0], [s(21) - 0.06, 1, 0.5], [c.stopB + 0.1, 0.35, 0.5]]); limb("edDL", A0, [A0[0] - 22, A0[1] + 74], [lerp(A0[0] + 6, -24, z), A0[1] + lerp(120, 96, z)], { sleeve: 0.8, ang: 80 }); limb("edDR", A1, [A1[0] + 24, A1[1] + lerp(74, 62, pt)], [lerp(lerp(A1[0] + 4, A1[0] + 62, pt), 26, z), A1[1] + lerp(lerp(124, 10, pt), 96, z)], { sleeve: 0.8, ang: lerp(80, -18, pt), flip: pt > 0.4 }); }
    /* the leaf opens and shuts over ~0.3 s */
    const op = t >= c.in ? E(c.in - 0.04, c.in + 0.24, t) : t >= c.door && t < c.win ? E(c.open, c.open + 0.26, t) * (1 - E(c.shut - 0.22, c.shut, t, (x) => x * x)) : 0; setT("leaf", `translate(${D.x0} 0) scale(${lerp(1, 0.14, op).toFixed(3)} 1) translate(${-D.x0} 0)`);
    poseClock("shc", CLK[0], CLK[1], t < c.win ? 16 * 60 + 12 : 11 * 60 + 31);
  }
  /* the three at the door: first left past the chair, then through the door */
  function jp(k, t) { const i = { mirza: 0, dino: 1, tarik: 2 }[k], a = c.out[i], [x0, z0] = { mirza: [-310, 1080], dino: [-176, 970], tarik: [-62, 984] }[k], U = (p, q) => clamp((t - p) / (q - p)), es = (u) => u * u * (3 - 2 * u);
    if (k === "tarik") { const x = lerp(x0, -264, es(U(c.tk, c.tk + 0.42))), z = lerp(z0, 1225, es(U(c.tk + 0.26, c.tk + 0.74))), v = U(a, a + 0.36); return { x: x - (v > 0.6 ? 260 * (v - 0.6) : 0), Z: lerp(z, 1440, v), sp: STEP(t, c.tk, c.tk + 0.76) + STEP(t, a, a + 0.5) }; }
    const n = i ? 0.3 : 0, u = U(a + n * 0.6, a + 0.74); return { x: lerp(x0, -266, es(U(a, a + 0.34))) - (u > 0.76 ? 640 * (u - 0.76) : 0), Z: lerp(z0, 1460, u), sp: STEP(t, a, a + 0.78) }; }
  /* Kenan's left hand: the clipper on the hair (two slow strokes, no jitter), the cape pull, the rest */
  const KU = 362;
  /* three slow strokes up the side of the head: 0 = by the ear, 1 = at the temple */
  const kStroke = (t0) => ((t) => tw(t, [[0, 0.1], [0.06, 1, 0.8], [0.92, 0, 0.26], [1.2, 1, 0.8], [2.06, 0, 0.26], [2.34, 1, 0.8]]))(t0 / OPN);   // v11: the opening is as long as the real voice
  const OPN = c.off / 3.4;
  function kHand(t) {
    const back = t >= c.in, kx = back ? 102 : t >= c.four && t < c.tarik ? KU : t >= c.tarik ? 176 : KX, up = t >= c.four && t < c.tarik;
    if (up) return [kx - 14, 530];
const ks = kStroke(t), hair = [lerp(90, 82, ks * ks), lerp(404, 350, ks)], lo = [kx - 62, 500];
    if (t < c.four) { const a = tw(t, [[0, 0], [c.off + 0.08, 1, 0.3]]), g = tw(t, [[0, 0], [c.capeOff - 0.2, 1, 0.2]]), p = E(c.capeOff, c.capeOff + 0.42, t), H = [lerp(hair[0], lo[0], a), lerp(hair[1], lo[1], a)], G1 = [lerp(H[0], 40, g), lerp(H[1], 452, g)]; return [lerp(G1[0], KX - 70, p) + 26 * Math.sin(Math.PI * p), lerp(G1[1], 474, p) - 120 * Math.sin(Math.PI * p)]; }
    if (t < c.dino) { const pat = (a) => E(a - 0.16, a, t) * (1 - E(a + 0.03, a + 0.18, t)); return [96, 462 + 22 * Math.max(pat(c.bump), pat(c.bump + 0.36))]; }
    if (t < c.in) return [kx - 54, 486];
    const off = tw(t, [[0, 0], [c.stopB, 1, 0.16], [c.backB - 0.1, 0, 0.2]]); return [lerp(98, 92, off), lerp(408, 452, off) + 8 * Math.sin(t * 2.2) * (1 - off)];
  }
  function win(t) {
    const two = t >= c.same, sad = t >= c.walk && !two, b2 = br(t, 1), I = two ? 1 : E(c.win, c.win + 0.8, t, (x) => 1 - (1 - x) ** 2), O = two ? E(c.go2, c.go2 + 0.8, t, (x) => x * x) : E(c.walk, c.walk + 0.9, t, (x) => x * (0.5 + 0.5 * x)), x0 = lerp(-330, 0, I) + 440 * O + (two ? 30 : 24);
    const sp = (two ? 0 : STEP(t, c.win - 0.2, c.win + 0.84)) + STEP(t, two ? c.go2 : c.walk, (two ? c.go2 : c.walk) + 1.2), bb = b2 + 5 * Math.abs(sp);
    /* he listens at the glass (hand to the ear), gives up, then reads and scrolls */
    const er = two ? 0 : tw(t, [[0, 0], [c.ear - 0.16, 1, 0.5], [c.earE - 0.1, 0, 0.5]]), sc1 = two ? 0 : tw(t, [[0, 0], [c.scr, 1, 0.3], [c.scr + 0.34, 0, 0.24]]) + 0.7 * tw(t, [[0, 0], [c.scr2, 1, 0.26], [c.scr2 + 0.3, 0, 0.24]]);
    mv("edWmv", x0);
    const lk = two ? tw(t, [[0, 1], [c.say20 - 0.2, 7], [c.up2, -7, 0.2], [c.go2, 8]]) : tw(t, [[0, 4], [c.ear - 0.16, -8], [c.earE - 0.02, 1], [c.stopA - 0.1, 7], [c.walk, 8]]), hd = two ? tw(t, [[0, 4], [c.up2, -5, 0.24], [c.go2, 3]]) : tw(t, [[0, 2], [c.ear - 0.1, -10, 0.26], [c.earE, 4], [c.stopA + 0.1, 8, 0.2], [c.walk, 2]]);
    const est = { x: -8 * er, lean: -4 * er, look: lk, faceX: lk * 0.6, lookY: two ? tw(t, [[0, 6], [c.say20 - 0.2, 3], [c.up2, -1]]) : tw(t, [[0, 0], [c.earE + 0.04, 6], [c.stopA - 0.1, 2], [c.walk, 0]]), head: hd, bob: bb, legL: 14 * sp, legR: -14 * sp, mood: two ? at(t, [[0, "smile"], [c.say20 + 0.1, "surprised"], [c.win2 + 0.1, "grin"]]) : at(t, [[0, "flat"], [c.ear, "weigh"], [c.earE, "flat"], [c.scr + 0.3, "weigh"], [c.walk, "flat"]]), blink: bk("edW", t) }; pose("edW", est); bare("edW");
    /* the phone arm: at his side (the phone low, half from its edge), up to the chest to read (we see its back), and held out to us, turned round, only while its text matters */
    const ss = (x) => x * x * (3 - 2 * x), ch = two ? 1 : E(c.earE + 0.08, c.earE + 0.62, t, ss), hoA = two ? c.say20 - 0.32 : c.stopA - 0.2, hoB = two ? c.up2 - 0.36 : c.walk - 0.1, out = t >= (hoA + hoB) / 2, ho = out ? 1 - E(hoB, hoB + 0.58, t, ss) : E(hoA, hoA + 0.56, t, ss), cw = out ? 0 : ch;
    const v3 = (A, B, q) => A.map((v, i) => lerp(v, B[i], q)), sw = -sp, sH = [72 + 20 * sw, 536 - 7 * Math.abs(sw)], sE = [82 + 8 * sw, 478], dx = (sH[0] - sE[0]) / 58, pX = two ? 138 : 150;
    const sE3 = [sE, sH, [sH[0] + 28 * dx, sH[1] + 28, -Math.atan(dx) * 57.3 + 4]], cE3 = [[92, 476], [32, 482 - 1.5 * sc1], [18, 457 - 2.5 * sc1, -7 + 2 * sc1]], oE3 = [[pX - 64, 528], [pX - 14, 476], [pX, 358, 4]];
    const [EA, HA, PA] = [0, 1, 2].map((i) => v3(v3(sE3[i], cE3[i], cw), oE3[i], ho)), turn = Math.cos(Math.PI * ho), back = turn > -0.1, sc = lerp(lerp(0.114, 0.124, cw), 0.262, ho), fx = Math.max(0.1, Math.abs(turn) * (back ? lerp(0.5, 1, cw) : 1)), px = PA[0], py = PA[1] - bb, pr0 = PA[2];
    limb("eWR", [50 - 4 * er, 416 - bb], [EA[0], EA[1] - bb], [HA[0], HA[1] - bb], { sleeve: lerp(0.72, 0.3, ho), noHand: true }); byId("eWR").querySelector(".cf").setAttribute("opacity", 1);
    setO("eBk", back ? 1 : 0); setT("eBk", `translate(${f1(px)} ${f1(py)}) rotate(${f1(pr0)}) scale(${(sc * fx).toFixed(4)} ${sc.toFixed(4)})`);
    const hk = back ? Math.abs(turn) : 0; setO("eHd", back ? 1 : 0); setT("eHd", `translate(${f1(HA[0])} ${f1(HA[1] - bb)}) scale(${lerp(0.45, 1, hk).toFixed(3)} 1) rotate(${f1(lerp(lerp(80, 172, cw), 180, ho))}) scale(1 ${cw > 0.5 ? 1 : -1})`);
    for (const g of ["ePalm", "eGrip"]) { setO(g, back ? 0 : 1); setT(g, `translate(${f1(px)} ${f1(py)}) rotate(${f1(pr0)}) scale(${Math.max(g === "ePalm" ? 0.4 : 0.05, fx).toFixed(3)} ${(sc / 0.262).toFixed(3)})`); }
    rig(rE, !back, px, py, sc, pr0); if (!back) rE.style.transform += ` scaleX(${fx.toFixed(3)})`; vis("pECard", !two); vis("pEQ", two);
    const hA = [lerp(-72 + 20 * sp, -113, er) - 60 * Math.sin(Math.PI * er), lerp(536 - 7 * Math.abs(sp), 318, er) - bb]; limb("eWL", [-48 - 4 * er, 414 - bb], [lerp(-82 + 8 * sp, -134, er), lerp(478, 408, er) - bb], hA, { sleeve: 0.8, ang: lerp(84, -62, er), flip: er > 0.5 });
    /* behind the glass. Line 11: somebody praises Kenan, without a sound. Line 20 (three weeks later): Mirza in the chair, close to the glass */
    const [LC, LK] = [W.SETS.win.L[1], W.SETS.win.L[2]]; LC.Z = two ? 1124 : 1430; LK.Z = two ? 1120 : 1420; mv("inG", two ? 96 : 0); mv("inK", two ? 96 : 0);
    const pr = Math.sin((t - c.win) * 4.4), m20 = two ? Math.sin((t - c.say20) * 7) * (t > c.say20 && t < c.win2 ? 1 : 0.25) : 0; setO("cwT", two ? 0 : 1); setO("cwM", two ? 1 : 0); setO("cWa", 0);
    pose("cliW", { on: !two, sit: SIT, noLegs: true, look: -7, faceX: -5, head: -4 + 4 * pr, headY: 3 * pr, mood: "happy" }); bare("cliW"); pose("cliM", { on: two, sit: SIT, noLegs: true, look: -6, faceX: -4, head: -5 + 3 * m20, headY: 2 * m20, mood: t < c.say20 ? "smile" : "grin" }); bare("cliM");
    /* the words stay behind the glass: a bubble inside, no sound */
    const mt = two ? tw(t, [[0, 0], [c.say20, 1, 0.16], [c.up2, 0, 0.16]]) : tw(t, [[0, 0], [c.mute, 1, 0.16], [c.look + 0.3, 0, 0.2]]), ms = two ? 0.86 : 1; setO("mute", mt > 0.02 ? 1 : 0); const mx = byId("mute").querySelector("text"), want = two ? "Top si, brate!" : "Majstore, vrh!"; if (mx.textContent !== want) mx.textContent = want; setT("mute", `translate(${two ? -174 : -196} ${f1((two ? 146 : 44) + 3 * pr)}) scale(${(ms * Math.max(0.01, eb(clamp(mt)))).toFixed(3)})`);
    const sd = two ? 0 : tw(t, [[0, 0], [c.walk + 0.06, 1, 0.2]]), kX = two ? 40 : 0, H = two ? [-296, 474 + 4 * Math.sin(t * 2.6)] : [lerp(-276, -262, sd), lerp(372 + 5 * Math.sin(t * 2.4), 340, sd)]; pose("kenW", { x: kX, look: sad ? 8 : 6, lookY: two ? 4 : 0, faceX: 5, head: lerp(3, -4, sd), mood: sad ? "stunned" : two ? "cool" : "dry", blink: bk("kenW", t) }); bare("kenW"); drawArm("kWR", [-299 + kX, 412], H, 1, { need: 128, down: true, sleeve: -0.75 }); drawArm("kWL", [-391 + kX, 412], [-406 + kX, 520], 0, { need: 124, sleeve: -0.75 }); setT("kWt", `translate(${f1(H[0] - 4)} ${f1(H[1] - 12)}) rotate(${sad ? -10 : -30})`);
  }
  function tram(t) {
    const b = br(t, 0, 1.2), sway = 1.4 * Math.sin(t * 3.1), jolt = (a) => (t > a && t < a + 0.4 ? 3 * Math.sin((t - a) * 24) * (1 - (t - a) / 0.4) : 0), j = jolt(c.tram + 0.5);
    const lean = tw(t, [[0, 0], [s(15) - 0.1, 1, 0.28], [s(16) + 0.1, 0.3, 0.3], [c.dcam, 0]]), typ = t >= c.type1 - 0.1;
    const ml = tw(t, [[0, -6], [c.buzz + 0.04, 5, 0.16], [s(16), 8], [c.sweep, 4], [c.mcam + 0.2, 3]]), dl = tw(t, [[0, 6], [c.buzz + 0.2, -8], [s(15) + 0.5, -7], [c.dcam, -2]]);
    pose("mirT", { sit: SIT, noLegs: true, look: ml, lookY: tw(t, [[0, 0], [c.buzz + 0.04, 5, 0.16], [s(16), 1], [c.sweep, 5]]), faceX: ml * 0.7, head: tw(t, [[0, -5], [c.buzz, 5], [s(16), 2], [c.mcam, 4]]) + sway * 0.6, headY: j, bob: b + j, lean: 2, mood: at(t, [[0, "smile"], [c.buzz, "surprised"], [c.both, "smile"], [s(19), "grin"], [c.type1 + 0.05, "happy"]]), blink: bk("mirT", t) });
    pose("dinT", { sit: SIT, noLegs: true, look: dl, lookY: tw(t, [[0, 0], [c.buzz + 0.2, 3], [c.dcam, 5]]), faceX: dl * 0.8, head: tw(t, [[0, 4], [c.both, -8], [c.sweep, -3], [c.dcam, -3]]) + sway * 0.6 + (t < c.buzz ? 4 * Math.sin(t * 9) : 0), headY: j, x: -24 * lean, bob: br(t, 2, 1.2) + j, lean: -2 - 8 * lean, mood: at(t, [[0, "grin"], [c.both, "surprised"], [s(16) + 0.2, "grin"], [c.dcam, "scheme"], [c.send, "grin"]]), blink: bk("dinT", t) }); bare("mirT"); bare("dinT");
    const fl = E(c.say19, c.say19 + 0.15, t, W.lin), fb = E(c.say19 + 0.15, c.say19 + 0.32, t, eo), mine = fl >= 1; drawArm("tM", [-145, 490], [-222, 900], 0, { need: 120, sleeve: 1, off: mine }); drawArm("tD", [145, 490], [222, 900], 1, { need: 120, sleeve: 1 }); 
    /* the phones: low, then up; Mirza's shakes once on the push; after his tap it goes down out of the frame (no Google page) */
    const z = tw(t, [[0, 0], [c.buzz - 0.02, 1, 0.4]]), shk = t > c.buzz && t < c.buzz + 0.36 ? 2.2 * Math.sin((t - c.buzz) * 70) * (1 - (t - c.buzz) / 0.36) : 0, fp = E(c.say19 - 0.02, c.say19 + 0.16, t, (x) => x * x);
    rig(rM, !mine, PM[0] + shk + 9 * fp, PM[1] + lerp(36, 0, z) - 20 * fp + b, lerp(PS, 0.3, fp), -1); if (!mine) rM.style.transform += ` scaleX(${(1 - fp).toFixed(3)})`; rig(rD, true, PD[0], PD[1] + lerp(36, 0, z) - b, PS, 1);
    /* after his tap he turns the phone to himself: we see its back, he types with both thumbs */
    { const ty = t >= c.type1 && t < c.same ? Math.sin(t * 26) : 0, X = -97, Y = lerp(590, 574, fb) + b, k = lerp(1.9, 1.22, fb); setO("mBk", mine ? 1 : 0); setT("mBk", `translate(${X} ${f1(Y)}) scale(${(k * Math.max(0.05, fb)).toFixed(3)} ${k.toFixed(3)})`); ["L", "R"].forEach((n, i) => { const v = `translate(0 ${f1(1.3 * Math.max(0, i ? ty : -ty))})`; setT("mBh" + n, v); setT("mBf" + n, v); }); const w = Math.max(0.25, fb) * k; limb("mBL", [-143, 492], [-176, 598], [X - 30 * w, Y + 27 * k], { off: !mine, sleeve: 0.74, noHand: true }); limb("mBR", [-51, 492], [-18, 598], [X + 30 * w, Y + 27 * k], { off: !mine, sleeve: 0.74, noHand: true }); }
    /* Mirza: lock screen → the push → a tap → the ask opens at once */
    const pIn = E(c.buzz, c.buzz + 0.2, t, eo), op = E(c.tapN + 0.03, c.tapN + 0.2, t); vis("pMLock", op < 1); st("pMPush", "opacity", pIn.toFixed(2)); st("pMPush", "transform", `translateY(${f1(-26 * (1 - pIn))}px) scale(${t > c.tapN - 0.05 && t < c.tapN + 0.06 ? 0.96 : 1})`); vis("pMAsk", op > 0); st("pMAsk", "transform", `scale(${(0.35 + 0.65 * op).toFixed(3)})`); st("pMAsk", "borderRadius", `${f1(50 * (1 - op))}px`);
    vis("pDLock", t < c.buzz + 0.3); vis("pDAsk", t >= c.buzz + 0.3); st("pDPush", "opacity", "0");
    /* the same light sweep over BOTH answer buttons on both phones, at the same time and strength */
    const sw = (t - c.sweep) / 0.75; document.querySelectorAll("#trPh .sw").forEach((e) => { const on = sw > 0 && sw < 1; e.style.opacity = on ? 1 : 0; if (on) e.style.transform = `translateX(${f1(-110 + 490 * sw)}px) skewX(-18deg)`; });
    const prs = (pid, n, a) => { const e = byId(pid).querySelectorAll(".rv .bt")[n]; e.style.transform = t > a - 0.05 && t < a + 0.08 ? "scale(.96)" : "none"; }; byId("pM").querySelector(".bt.p").style.background = t >= c.tap1 ? "#8A8A8A" : "#515151"; prs("pM", 0, c.tap1); prs("pD", 1, c.tap2);
    touch("pM", t, [[c.tapN, 250, 290], [c.tap1, 195, 667]]); touch("pD", t, [[c.tap2, 195, 726], [c.send, 285, 777]]);
    /* Dino: the message sheet, his words as he says them, sent */
    const sh = E(c.tap2 + 0.05, c.tap2 + 0.28, t) * (1 - E(c.send + 0.06, c.send + 0.26, t)), str = "Vrh je, samo duže gore.", n = Math.round(str.length * clamp((t - c.type2) / (c.type2E - c.type2))), tx = t < c.type2 ? "" : str.slice(0, n);
    vis("pDSh", sh > 0); st("pDSh", "transform", `translateY(${f1(640 * (1 - sh))}px)`); st("pDDim", "opacity", (0.5 * sh).toFixed(2)); const te = byId("pDTx"); if (te.textContent !== tx) te.textContent = tx; st("pDPh", "display", tx ? "none" : "inline"); const ct = byId("pDCt"); if (ct.textContent !== `${n > 0 && t >= c.type2 ? n : 0}/500`) ct.textContent = `${t >= c.type2 ? n : 0}/500`; st("pDSnd", "opacity", tx ? "1" : "0.5"); st("pDToast", "opacity", E(c.send + 0.16, c.send + 0.28, t).toFixed(2));
    const off = t - c.tram; setT("city", `translate(${f1(-((off * 240) % 2000))} 0)`); setT("lamps", `translate(${f1(-((off * 900) % 520))} 0)`); [-330, 0, 330].forEach((x, i) => setT("grip" + i, `rotate(${f1(11 * Math.sin(t * 2.3 + i * 0.5) + 3 * j)} ${x} 70)`)); setT("glow", `translate(${f1(760 - ((off * 900 + 500) % 1700))} 0)`);
  }
  const B = (id, who, cx, top, ...lines) => ({ a: LS(id) - 0.03, b: LE(id) + 0.06, who, cx, top, lines }), M = Object.assign;
  const bubbles = [
    M(B("l2", "mirza", 420, null, "Samo dvanaest?!"), { b: c.capeOff - 0.06 }),
    M(B("l4", "mirzaU", 400, null, "Top si, brate!"), { b: c.lean }), M(B("l4", "mirzaU", 396, null, "Nikom ne govorim", "za tebe."), { a: c.lean + 0.04, b: c.tarik }),
    M(B("l5", "seat", 440, null, "Majstore, vrh!"), { b: c.dino }), M(B("l6", "seat", 440, null, "Ludilo, brate!"), { b: c.door }),
    M(B("l7", "kenD", 560, null, "Ostavi mi to na Googleu."), { b: s(8) - 0.04 }), M(B("l8", "jm", 380, null, "Hoću, večeras!"), { b: s(9) - 0.04, follow: true }), M(B("l9", "jt", 480, null, "Večeras, sigurno!"), { b: e(9) + 0.06, follow: true }),
    M(B("l12", "edW", 400, null, "Dvanaest? Idem dalje."), { b: c.push + 0.16 }),
    B("l15", "dinT", 690, null, "I tebi stiglo?"), B("l16", "mirT", 420, null, "Ista dva dugmeta."),
    M(B("l18", "dinT", 540, null, "Ja ću privatno."), { b: c.type2 - 0.04 }), M(B("l18", "dinT", 540, null, "Vrh je, samo duže gore."), { a: c.type2, b: c.type2E }),
    M(B("l19", "mirT", 540, null, "Ja ću na Google."), { a: s(19) + 0.12, b: c.type1 - 0.04 }), M(B("l19", "mirT", 540, null, "Top si, brate!"), { a: c.type1, b: c.same - 0.16 }),
    M(B("l21", "edD", 360, null, "Kažu da si top."), { b: s(22) - 0.04 }), M(B("l22", "mirza", 366, 676, "Ko ti je rekao?!"), { a: s(22) + 0.12, b: s(23) - 0.06, tail: 250 }), M(B("l23", "ken", 640, null, "Ti."), { b: c.cta - 0.1, big: 1.7 }),
  ];
  const hp = (x, y, Zl = 1000) => () => ({ x, y, Zl }), kx0 = (t) => (t >= c.in ? 102 : KX);
  const jh = (k) => (t) => { const J = jp(k, t); return { x: J.x, y: 222, Zl: J.Z }; };
  return { sets: [["shop"], ["win"], ["tram"]], shot, pose: { shop, win, tram }, bubbles, sharp: [[0, c.same - 0.19], [c.same + 0.2, 99]], init: mountPhones,
    heads: { mirza: hp(0, 298), seat: hp(0, 296), mirzaU: hp(228, 222, 990), ken: (t) => ({ x: kx0(t), y: 200, Zl: 985 }), kenD: hp(42, 200, 985), jm: jh("mirza"), jt: jh("tarik"), edW: (t) => ({ x: t < c.walk ? 24 : 24 + 420 * W.E(c.walk, c.walk + 1.05, t, (x) => x * (0.45 + 0.55 * x)), y: 232, Zl: 1000 }), edD: hp(-182, 222, 1070), mirT: hp(-97, 318), dinT: hp(90, 318) } };
};
