/* episodes/obracun.js: "Obračun" (owner-approved script, NARACIJA.md).
   Part 1 (node + browser): lines, cues, music stops, sfx.  Part 2 (browser): Z.picture: sets "eve" (the counter, evening; used twice) + "day", one camera track.
   World: feet on y 640 at Z 1000. Kenan sits at x 0 behind the counter (top y 512–590), Adnan x −128 and Amar x 128 stand behind him, the wall is at Z 1300. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "nar", gap: 0.1, say: "Zamisli da imaš dva frizera na procenat i večeras je obračun." },
    { id: "l2", who: "adnan", gap: 0.08, say: "Ima li šta, brate?" },
    { id: "l3", who: "kenan", gap: 0.08, say: "Evo, samo da saberem." },
    { id: "l4", who: "nar", gap: 0.1, say: "Prvi put ti izađe jedno, drugi put drugo." },
    { id: "l5", who: "kenan", gap: 0.12, say: "Adnane, je l' ovo tri ili osam?", speak: "Adnane, je li ovo tri ili osam?" },
    { id: "l6", who: "adnan", gap: 0.28, say: "Osam. Uvijek osam." },
    { id: "l7", who: "nar", gap: 0.45, say: "Treći put više ne smiješ." },
    { id: "l8", who: "amar", gap: 0.22, say: "Kod mene piše drugo." },
    { id: "l9", who: "kenan", gap: 0.3, say: "Dobro. Ispočetka." },
    { id: "l10", who: "adnan", gap: 0.3, say: "Hoćemo završit do devet?" },
    { id: "l11", who: "nar", gap: 0.62, say: "U Chairu svakom frizeru jednom postaviš udio salona.", speak: "U Čeiru svakom frizeru jednom postaviš udio salona." },
    { id: "l12", who: "nar", gap: 0.6, tempo: 1, say: "Termini idu kroz aplikaciju, a ona računa sama." },
    { id: "l13", who: "nar", gap: 0.82, say: "Kraj mjeseca." },
    { id: "l14", who: "adnan", gap: 0.06, say: "Ima li šta, brate?" },
    { id: "l15", who: "kenan", gap: 0.1, say: "Adnane, tebi hiljadu četiristo četrdeset." },
    { id: "l17", who: "kenan", gap: 0.08, say: "Mirza, hiljadu i dvjesto." },
    { id: "l16", who: "adnan", gap: 0.4, say: "Toliko i kod mene." },
    { id: "l19", who: "adnan", gap: 0.45, say: "Evo, krećem!" },
    { id: "l20", who: "kenan", gap: 0.16, say: "Obračun je gotov. Sveska može u penziju." },
    { id: "cta", who: "nar", gap: 0.5, say: "Nemoj više trošiti vrijeme na obračun. Napiši FRIZER u komentar." },
  ],
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stopA", "backA"], ["stopB", "backB"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {}, s = (i) => L.s(`l${i}`), e = (i) => L.e(`l${i}`), w = (i, x) => L.w(`l${i}`, x), seq = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d);
    c.lean = s(2) - 0.12; c.dva = w(1, "dva") - 0.05; c.vec = w(1, "večeras") - 0.1; c.vecB = c.vec + 0.6; c.srch = s(3) + 0.05; c.find = e(3) - 0.25;
    c.k1 = s(4) - 0.05; c.r1 = c.k1 + 0.44; c.k2 = w(4, "drugi") + 0.02; c.r2 = w(4, "drugo") + 0.05;
    c.keys = [0.06, 0.3, 0.52, 0.78, 1.0, 1.26, 1.5, 1.76].concat(seq(c.k1 + 0.04, 4, 0.1), [c.r1], seq(c.k2 + 0.02, 3, 0.16), [c.r2]);
    c.book = s(5) - 0.14; c.turn = c.book + 0.32; c.unturn = w(6, "Uvijek") - 0.1; c.tapB = [w(5, "ovo"), w(5, "osam")]; c.stopA = e(5) + 0.06; c.look = w(6, "Uvijek") - 0.1; c.backA = s(7) - 0.12;
    c.eq = w(7, "više") - 0.1; c.eqK = [c.eq]; c.up7 = c.eq + 0.35;
    c.ph8 = s(8) - 0.2; c.snap = e(8) + 0.06; c.flip = w(9, "Ispočetka") - 0.1; c.flips = [c.flip, c.flip + 0.14]; c.jk = s(9) + 0.05; c.jk2 = c.jk + 0.35;
    c.buzz = s(10) - 0.22; c.buzz2 = c.buzz + 0.5; c.down = e(10) - 0.42;
    c.shove = e(10) - 0.12; c.pov1 = c.shove + 0.8; c.tAdn = c.pov1 + 0.95; c.tRow = c.tAdn + 0.52; c.t40 = c.tRow + 0.72; c.shut = c.t40 + 0.55;
    c.day = s(12) + 0.5; c.cash = c.day + 1.4; c.cal = e(12) + 0.34;
    c.eve2 = s(13) - 0.05; c.lean2 = s(14) - 0.12; c.pov2 = s(15) - 0.06; c.hA = s(15) + 0.36 * (e(15) - s(15)); c.st1 = s(15) + 0.3; c.am = s(17) - 0.04; c.hM = s(17) + 0.36 * (e(17) - s(17)); c.st2 = c.am + 0.1; c.stopB = e(17) + 0.08; c.chk = c.stopB + 0.1; c.backB = e(16) + 0.1;
    c.nod = s(16) + 0.4; c.zip = e(16) + 0.02;
    c.door = s(19) - 0.03; c.drw = s(20) - 0.06; c.dOpen = s(20) + 0.2; c.dIn = w(20, "Sveska") - 0.05; c.dShut = w(20, "penziju") + 0.1; c.out = e(20) + 0.08; c.sw = c.out + 0.22; c.lock = c.out + 1.5;
    c.steps = [c.out + 0.15, c.out + 0.5, c.out + 0.85, c.out + 1.2]; c.cta = L.s("cta") + 0.02; c.filmEnd = L.e("cta") + 0.8; c.brand = c.filmEnd; c.endCard = c.cta;
    c.taps = [c.tAdn, c.tRow, c.t40];
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur] */
  sfx: [
    ["lean", "cloth.wav", 0, 0.28, 0, 0.5], ["srch", "page2.wav", 0, 0.45, 0], ["srch", "scribble.wav", 0.4, 0.3, 0], ["book", "cloth.wav", 0, 0.3, 0, 0.4], ["turn", "page.wav", 0.05, 0.8, 0], ["unturn", "page.wav", 0.05, 0.4, 0], ["ph8", "cloth.wav", 0, 0.22, 0, 0.4], ["snap", "snap.wav", 0, 0.75, 0],
    ["buzz", "buzz-0.25.wav", 0, 0.35, 0], ["buzz2", "buzz-0.25.wav", 0, 0.24, 0], ["down", "thud.wav", 0.16, 0.3, 0, 0.3],
    ["shove", "cloth.wav", 0.1, 0.35, 0, 0.4], ["day", "clipper-on.wav", 0.05, 0.22, 0, 1.5], ["cash", "flip-a.mp3", 0, 0.5, 0, 0.4], ["cal", "page.wav", 0, 0.9, 0],
    ["lean2", "cloth.wav", 0, 0.28, 0, 0.5], ["st1", "whoosh-short.mp3", -0.05, 0.14, 0], ["st2", "whoosh-short.mp3", -0.05, 0.14, 0], ["zip", "zip.wav", 0, 0.5, 0], ["door", "door-bell.mp3", 0.04, 0.17, 0, 1.0],
    ["dOpen", "drawer-open.wav", 0, 0.55, 0], ["dIn", "thud.wav", 0.28, 0.14, 0, 0.3], ["dShut", "drawer-shut.wav", 0.12, 0.8, 0], ["sw", "switch.wav", 0, 0.6, 0], ["lock", "keys.wav", 0, 1.2, 0],
  ],
  ambience: [["shop-ambience.mp3", "stopA", "backA", 0.05], ["shop-ambience.mp3", "stopB", "backB", 0.05]],
  sfxLists: [["keys", "key.wav", 3.2, 0.0], ["eqK", "key.wav", 1.3, 0.0], ["taps", "click-soft.mp3", 0.4, 0.04], ["flips", "page.wav", 0.6, 0.0], ["tapB", "tick.wav", 0.25, 0.0], ["steps", "thud.wav", 0.14, 0.0]],
});

window.Z.picture = function (W) {
  const { c, LS, LE, E, eo, eb, e3, clamp, lerp, f1, setA, setT, setO, cam, mixC, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, clockG, poseClock, INK, GOLD, CHROME, CHROME2, byId } = W;
  const S = P2.SKIN, LOOK = CAST.LOOK, JK = CAST.JK, FY = 640, SIT = 54, AX = -138, AY = -46, MX = 138, MY = -38, NX = -112, CX = 96, s = (i) => LS(`l${i}`), e = (i) => LE(`l${i}`);
  const at = (t, arr) => { let v = arr[0][1]; for (const [a, q] of arr) if (t >= a) v = q; return v; };
  const tw = (t, arr, d = 0.22) => { let v = arr[0][1]; for (let i = 1; i < arr.length; i++) { const [a, q, dd] = arr[i]; v = lerp(v, q, E(a, a + (dd || d), t)); } return v; };
  const G = (id, body, ex = "") => `<g id="${id}" ${ex}>${body}</g>`, inn = (t, a, b) => t >= a && t < b;

  /* ================= props ================= */
  const key = (i, j) => rect(-46 + i * 24, -14 + j * 19, 20, 15, i === 3 ? (j === 3 ? "#E7C266" : "#8E979D") : "#E9E4D6", 4) + rect(-46 + i * 24, -3 + j * 19, 20, 4, "rgba(0,0,0,.18)", 2);
  const calcG = rect(-58, -66, 116, 138, "rgba(0,0,0,.2)", 14) + rect(-58, -70, 116, 136, "#2E3440", 14) + rect(-50, -62, 100, 40, "#15181E", 8) + rect(-46, -58, 92, 32, "#CFE3C4", 5) + `<text id="calcT" x="42" y="-33" font-family="Plus Jakarta Sans" font-weight="800" font-size="27" fill="#16240F" text-anchor="end"></text>` + [0, 1, 2, 3].map((j) => [0, 1, 2, 3].map((i) => key(i, j)).join("")).join("");
  const scr = (x, y, w, seed) => { let d = `M${x} ${y}`; for (let i = 1; i <= 6; i++) d += ` Q${f1(x + w * (i - 0.5) / 6)} ${f1(y + ((i * 7 + seed * 5) % 9) - 6)} ${f1(x + w * i / 6)} ${f1(y + ((i * 5 + seed * 3) % 5) - 2)}`; return line(d, "#2B4C8C", 2.6); };
  const nums = ["15", "20", "15", "25", "20", "10", "15"], num = (x, y, n, r) => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="700" font-size="12" fill="#2B4C8C" transform="rotate(${r} ${x} ${y})">${n}</text>`;
  /* the open notebook lying on the counter (a slanted spread) */
  const lnL = [0, 1, 2, 3, 4, 5].map((i) => scr(-72, -42 + i * 17, 40, i) + num(-24, -38 + i * 17, nums[i], (i % 3) * 6 - 6)).join("") + line("M-70 14 L-30 10", "#C8343B", 2.5), lnR = [0, 1, 2, 3, 4, 5].map((i) => scr(8, -42 + i * 17, 38, i + 3) + num(52, -38 + i * 17, nums[(i + 2) % 7], 4 - (i % 3) * 5)).join("") + line("M10 -22 L46 -27", "#C8343B", 2.5);
  const big38 = `<g transform="translate(38 -15) scale(.84)">` + line("M-14 -8 Q4 -26 15 -8 Q18 8 0 12 Q24 14 20 34 Q8 54 -16 38", "#2B4C8C", 7) + line("M-14 -8 Q-17 5 -7 10 M-16 38 Q-21 24 -11 17", "#2B4C8C", 3, 'opacity=".75"') + `<ellipse cx="2" cy="15" rx="37" ry="41" fill="none" stroke="#C8343B" stroke-width="4"/>` + "</g>";
  const pg = (x, sd, w) => [0, 1, 2, 3, 4, 5].map((i) => scr(x, -42 + i * 17, w, i + sd) + num(x + 46, -38 + i * 17, nums[(i + sd) % 7], (i % 3) * 5 - 5)).join("");
  const pgL = (body) => rect(-79, -57, 78, 108, "#FBF8F0", 3) + body, pgR = (body) => `<g transform="scale(-1 1)">` + rect(1, -57, 78, 108, "#F4EFE1", 3) + body + "</g>";
  const pg1 = `<text x="-40" y="-32" font-family="Plus Jakarta Sans" font-weight="800" font-size="13" fill="#C8343B" text-anchor="middle" transform="rotate(-3 -40 -32)">OKTOBAR</text>` + line("M-68 -25 L-12 -28", "#C8343B", 2.5) + [0, 1, 2, 3].map((i) => scr(-70, -9 + i * 16, 40, i + 6) + num(-22, -5 + i * 16, nums[(i + 3) % 7], 3 - i * 2)).join("");
  const pgLeaf = (id, f, b) => G(id, G(id + "f", pgL(f)) + G(id + "b", pgR(b)));
  const pgsG = G("pg1", pgL(pg1)) + pgLeaf("lfB1", pg(-72, 4, 38), pg(8, 2, 34)) + pgLeaf("lfA", lnL, pg(8, 5, 38)) + pgLeaf("lfB2", pg(-72, 4, 38), pg(8, 2, 34));
  const bookG = `<g id="bkT">` + rect(-82, -56, 168, 118, "rgba(0,0,0,.18)", 6) + rect(-84, -60, 168, 116, "#C8343B", 6) + rect(-79, -57, 78, 108, "#FBF8F0", 3) + lnL + rect(1, -57, 78, 108, "#F4EFE1", 3) + big38 + G("turnP", rect(0, -57, 79, 108, "#FBF8F0", 3) + [0, 1, 2, 3, 4, 5].map((i) => scr(10, -42 + i * 17, 34 + (i * 11) % 22, i + 2)).join("") + G("turnF", rect(1, -57, 78, 108, "#F4EFE1", 3) + lnR)) + pgsG + [0, 1, 2, 3, 4, 5, 6].map((i) => rect(-4, -52 + i * 15, 8, 5, "#8E979D", 2)).join("") + "</g>";
  /* the same page held up: one number big enough to argue about (a 3 that nearly closes into an 8) */
  const pencil = rect(-4, -34, 8, 54, "#1F8A6A", 1) + rect(-4, -42, 8, 9, "#D97B7B", 3) + path("M-4 20 H4 L0 34Z", "#E9D3AE") + path("M-1.5 29 H1.5 L0 34Z", INK), pA = rect(-4, -34, 8, 28, "#1F8A6A", 1) + rect(-4, -42, 8, 9, "#D97B7B", 3) + path("M-4 -6 L-1 -1 L1 -5 L4 0 V-8 H-4Z", "#E9D3AE"), pB = path("M-4 -4 L-1 2 L2 -3 L4 2 V20 H-4Z", "#1F8A6A") + path("M-4 20 H4 L0 34Z", "#E9D3AE");
  const phoneF = (body, col = "#15171A") => rect(-25, -48, 50, 96, "#23262B", 10) + rect(-21, -44, 42, 88, col, 7) + body, phoneB = rect(-25, -48, 50, 96, "#2A2E35", 10) + rect(-19, -42, 20, 24, "#15171A", 6) + circ(-12, -35, 4, "#4A5058") + circ(-12, -25, 4, "#4A5058");
  const notes = rect(-21, -44, 42, 88, "#FBF8F0", 7) + rect(-15, -36, 22, 5, INK, 2) + [0, 1, 2, 3, 4, 5].map((i) => circ(-13, -22 + i * 11, 2.6, "#3FA37A") + rect(-7, -24 + i * 11, 14 + (i * 5) % 9, 4, "#8E979D", 2)).join("");
  const callS = `<text x="0" y="-22" font-family="Plus Jakarta Sans" font-weight="800" font-size="11" fill="#F2EFE6" text-anchor="middle">Lejla</text>` + circ(0, -2, 10, "#D9826A") + circ(-10, 28, 7, "#E0483E") + circ(10, 28, 7, "#34C759");
  const finger = (col, r = 0) => `<g transform="rotate(${r})">${line("M4 0 L27 1", col, 10)}${line("M-3 -8 L9 -15", col, 9)}</g>`;
  const note50 = rect(-30, -15, 60, 30, "#B9D1A4", 4) + rect(-25, -11, 50, 22, "#A3C08B", 3) + circ(10, 0, 8, "#EDF3E4") + rect(-21, -6, 16, 4, "#5E7D48", 2) + rect(-21, 2, 11, 3, "#5E7D48", 2);

  /* ================= the room ================= */
  const WZ = 1300, D = { x0: 430, x1: 690, y0: 60, y1: 640 }, CLK = [-58, 40, 50], CAL = [64, 40];
  const bottles = (x, y) => [["#2E6F8E", 60], ["#E7C266", 44], ["#C8343B", 54], ["#3FA37A", 62], ["#F7F3E8", 46]].map(([col, h], i) => rect(x + i * 27, y - h, 22, h, col, 6) + rect(x + 6 + i * 27, y - h - 10, 10, 12, INK, 3)).join("");
  function wall(id, day) {
    let q = `<path fill-rule="evenodd" fill="#EADCBF" d="M-2600 -2400 H2600 V1400 H-2600Z M${D.x0} ${D.y0} H${D.x1} V${D.y1} H${D.x0}Z"/>`;
    for (let x = -2600; x < 2600; x += 120) if (!(x + 40 > D.x0 - 20 && x < D.x1 + 20)) q += rect(x, -2400, 40, 3040, "rgba(255,255,255,.22)");
    q += line(`M${D.x0 - 14} 640 V${D.y0 - 14} H${D.x1 + 14} V640`, "#5E3E26", 28);
    for (const x of [-1240, -900, -560]) q += rect(x - 120, -60, 240, 360, "#CFC6B4", 26) + rect(x - 104, -44, 208, 328, "#DCE8EC", 18) + path(`M${x - 104} 0 L${x - 20} 0 L${x - 104} 140Z`, "rgba(255,255,255,.55)") + rect(x - 130, 322, 260, 20, "#5E3E26", 8) + bottles(x - 66, 322);
    q += rect(-372, 150, 170, 18, "#5E3E26", 6) + bottles(-360, 150) + rect(205, 150, 170, 18, "#5E3E26", 6) + bottles(220, 150) + rect(-372, 330, 170, 18, "#5E3E26", 6) + bottles(-356, 330) + rect(205, 330, 170, 18, "#5E3E26", 6) + bottles(214, 330);
    q += clockG(`ck${id}`, ...CLK);
    const pg = (m, f, n) => rect(-50, -36, 100, 92, "#FBF8F0", 4) + rect(-50, -36, 100, 26, "#C8343B", 4) + `<text x="0" y="-17" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#FBF8F0" text-anchor="middle">${m}</text>` + Array.from({ length: n }, (_, i) => { const k = i + f; return `<text x="${-39 + (k % 7) * 13}" y="${3 + Math.floor(k / 7) * 10}" font-family="Plus Jakarta Sans" font-weight="700" font-size="7.5" fill="${k % 7 === 6 ? "#C8343B" : INK}" text-anchor="middle">${i + 1}</text>`; }).join("");
    q += `<g transform="translate(${CAL[0]} ${CAL[1]}) scale(1.06)">` + rect(-52, -50, 104, 110, "#5E3E26", 6) + pg("NOVEMBAR", 6, 30) + G(`cal${id}`, pg("OKTOBAR", 3, 31)) + [-30, 0, 30].map((x) => rect(x - 3, -48, 6, 16, CHROME2, 3)).join("") + "</g>" + rect(388, 300, 24, 38, "#F7F3E8", 5) + G(`sw${id}`, rect(394, 306, 12, 14, "#C9CED3", 3));
    return q + (day ? "" : "");
  }
  const street = (day) => rect(-1500, -1600, 4600, 2400, day ? "#BFDDF0" : "#22304A") + rect(-1500, 300, 4600, 500, day ? "#B9B4A6" : "#3A4258") + rect(300, -600, 380, 880, day ? "#D9B48C" : "#31405E") + rect(720, -500, 420, 780, day ? "#E3C9A0" : "#2B3854") + Array.from({ length: 18 }, (_, i) => rect(340 + (i % 6) * 125, -120 + Math.floor(i / 6) * 130, 44, 62, day ? "#F7F3E8" : i % 3 ? "#E7C266" : "#3E4E70", 4)).join("");
  const leaf = (id) => G(`leaf${id}`, rect(D.x0, D.y0, 260, 580, "#5E3E26", 6) + rect(D.x0 + 26, D.y0 + 26, 208, 330, "#7F9DB8", 6) + rect(D.x0 + 26, D.y0 + 380, 208, 160, "#4E3420", 6) + rect(D.x0 + 18, D.y0 + 340, 14, 50, GOLD, 6));
  const counter = rect(-330, 590, 532, 600, "#7A5234") + [-260, -120, 20, 130].map((x) => rect(x, 612, 8, 500, "rgba(0,0,0,.12)")).join("") + path("M-318 512 H190 L206 590 H-334Z", "#C48B54") + path("M-318 512 H190 L191 518 H-319Z", "#D7A36E") + rect(-336, 588, 544, 16, "#9A6B43", 4) + rect(-128, 634, 256, 60, INK, 12) + txt(0, 675, 30, GOLD, "BRKO BARBER", 'letter-spacing="1.5"');
  const cab = rect(214, 470, 190, 600, "#9A6B43", 8) + rect(206, 462, 206, 18, "#C48B54", 6) + rect(228, 630, 162, 120, "#7A5234", 8) + rect(294, 684, 30, 9, GOLD, 4) + rect(228, 496, 162, 118, "#3A2616", 8) + `<clipPath id="dCl"><rect x="200" y="300" width="220" height="250"/></clipPath><g clip-path="url(#dCl)">${G("bookD", `<g transform="rotate(90)">${rect(-58, -44, 116, 88, "#C8343B", 6) + rect(-50, -38, 104, 76, "#A8282F", 4) + rect(-30, -22, 60, 30, "#FBF8F0", 4) + `<text x="0" y="-2" font-family="Plus Jakarta Sans" font-weight="800" font-size="13" fill="#141414" text-anchor="middle">SVESKA</text>`}</g>`)}</g>` + G("drwF", rect(228, 496, 162, 118, "#7A5234", 8) + rect(236, 504, 146, 102, "#8A5F3D", 6) + rect(294, 548, 30, 10, GOLD, 4));
  const shins = (x, col, y0 = 552) => [-1, 1].map((q) => { const x0 = x + (q < 0 ? -36 : 6); return rect(x0, y0, 30, 84, col, 12) + ell(x0 + 15 + q * 4, y0 + 86, 21, 10, "#1c1c1c"); }).join("");
  const chair = (x) => `<g transform="translate(${x} 0)">${rect(-160, 564, 320, 50, "#B4533C", 22) + rect(-160, 596, 320, 18, "#96412E", 8) + rect(-194, 492, 46, 106, "#B4533C", 18) + rect(148, 492, 46, 106, "#B4533C", 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-16, 614, 32, 22, CHROME2, 4) + rect(-70, 634, 140, 12, CHROME, 6)}</g>`, chairB = (x) => rect(x - 156, 376, 312, 218, "#B4533C", 44) + rect(x - 128, 398, 256, 174, "#96412E", 32);
  const cape = (x, col) => `<path transform="translate(${x} 0)" d="M-38 446 Q-96 458 -118 496 Q-166 520 -172 566 L-162 606 Q-80 622 0 612 Q80 622 162 606 L172 566 Q166 520 118 496 Q96 458 38 446 Q0 468 -38 446Z" fill="${col}"/>` + `<path transform="translate(${x} 0)" d="M-38 446 Q0 468 38 446 L34 462 Q0 482 -34 462Z" fill="rgba(0,0,0,.12)"/>`;
  const clipperG = rect(-13, -20, 26, 84, "#23262B", 10) + rect(-13, 10, 26, 8, GOLD) + rect(-15, -34, 30, 18, CHROME, 4) + [-11, -5, 1, 7].map((x) => rect(x, -42, 4, 10, CHROME2)).join("");
  const jArm = (id, k) => zArm(id, LOOK[k].shirt, LOOK[k].skin, 30).replace('<g class="hd">', `<path class="jk" fill="none" stroke="${JK[k].c}" stroke-width="33" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/><g class="hd">`);

  W.SET.eve = () => [
    { Z: 1800, html: svgAt(-1500, -1600, 4600, 2600, street(0)) }, { Z: WZ, html: svgAt(-2600, -2400, 5200, 3800, wall("E") + planks(640, 1400, 640)) }, { Z: WZ - 2, html: svgAt(D.x0, D.y0, 260, 580, leaf("E")) },
    { Z: 1220, html: P2.el("amaW", LOOK.amar, 0, FY) + P2.el("adnW", LOOK.adnan, 0, FY) + P2.el("kenW", LOOK.kenan, 0, FY) + svgAt(-400, 0, 1600, 900, jArm("wL", "adnan") + `<g id="wPh">${phoneB}</g>` + jArm("wR", "adnan") + jArm("wmL", "amar") + jArm("wmR", "amar") + zArm("wkL", LOOK.kenan.shirt, S.b) + zArm("wkR", LOOK.kenan.shirt, S.b)), on: (t) => inn(t, c.door, c.drw) || t >= c.out },
    { Z: 1000, html: P2.el("ama", LOOK.amar, MX, FY) + P2.el("adn", LOOK.adnan, AX, FY) + svgAt(-600, 0, 1200, 900, jArm("aL", "adnan") + jArm("aR", "adnan") + `<g id="aPh">${phoneF(notes)}</g>` + jArm("aR2", "adnan") + jArm("mL", "amar") + jArm("mR", "amar")) + P2.el("ken", LOOK.kenan, 0, FY) + svgAt(-600, 0, 1200, 1300, cab + counter + G("book", bookG) + `<g id="kPhL">${phoneB}</g><g id="aCall">${phoneF(callS, "#22303C")}<g id="aDark">${rect(-21, -44, 42, 88, "#0E0F11", 7)}</g></g><g id="aCallB">${phoneB}</g>` + jArm("aT", "adnan") + zArm("kR", LOOK.kenan.shirt, S.b) + G("calc", calcG) + `<g id="mPh">${phoneF(notes)}</g>` + jArm("mR2", "amar") + `<g id="kPh">${phoneB}</g><g id="pnc">${pencil}</g><g id="pnA">${pA}</g><g id="pnB">${pB}</g>` + zArm("kL", LOOK.kenan.shirt, S.b) + `<g id="kF">${finger(S.b)}</g>` + zArm("kR2", LOOK.kenan.shirt, S.b)), on: (t) => !inn(t, c.door, c.drw) && t < c.out },
    { Z: 1000, html: svgAt(-600, 0, 1200, 1300, rect(214, 470, 190, 600, "#9A6B43", 8) + rect(206, 462, 206, 18, "#C48B54", 6)), on: (t) => inn(t, c.door, c.drw) || t >= c.out },
  ];
  W.SET.day = () => [
    { Z: 1800, html: svgAt(-1500, -1600, 4600, 2600, street(1)) }, { Z: WZ, html: svgAt(-2600, -2400, 5200, 3800, wall("D", 1) + planks(640, 1400, 640)) }, { Z: WZ - 2, html: svgAt(D.x0, D.y0, 260, 580, leaf("D")) },
    { Z: 1000, html: svgAt(-1200, 0, 1200, 900, chairB(-960) + chairB(-560)) + P2.el("cl1", LOOK.c1, -960, FY) + P2.el("cl2", LOOK.c2, -560, FY) + svgAt(-1200, 0, 1200, 900, shins(-960, LOOK.c1.pants) + shins(-560, LOOK.c2.pants) + chair(-960) + chair(-560) + cape(-960, "#B7D3E6") + cape(-560, "#F2D6A2")) + P2.el("adD", LOOK.adnan, -775, FY) + P2.el("amD", LOOK.amar, -375, FY) + svgAt(-1200, 0, 1200, 900, ["adnan", "amar"].map((k, i) => `<g id="dT${i}">${clipperG}</g>` + zArm(`dL${i}`, LOOK[k].shirt, LOOK[k].skin) + zArm(`dR${i}`, LOOK[k].shirt, LOOK[k].skin)).join("")) + P2.el("keD", LOOK.kenan, 0, FY) + P2.el("cl3", LOOK.c3, 195, FY) + svgAt(-600, 0, 1200, 1300, counter + `<g transform="translate(-30 560)">${rect(-34, -16, 68, 30, "#2A2E35", 8)}</g><g id="cash">${note50}</g>` + zArm("dkL", LOOK.kenan.shirt, S.b) + zArm("dkR", LOOK.kenan.shirt, S.b) + zArm("dcL", LOOK.c3.shirt, LOOK.c3.skin)) },
  ];

  /* ================= the camera: [time, set, C, move duration (0 = cut), slow push to C2] ================= */
  const P = (x, y, k) => cam(x, y, k), WC = (x, y, k) => cam(x, y, k, 0, 1220), CW = (x, y, k) => cam(x, y, k, 0, WZ);
  const SH = [
    [-1, "eve", P(0, 412, 2.62), 0, P(0, 402, 2.95)], [c.lean, "eve", P(-66, 350, 3.0), 0.45, P(-66, 346, 3.1)], [c.srch - 0.12, "eve", P(10, 398, 3.1), 0.45, P(10, 398, 3.3)],
    [c.k1 - 0.02, "eve", P(88, 500, 6.6), 0.4, P(90, 498, 7.0)], [c.r2 + 0.22, "eve", P(34, 430, 3.6), 0.4, P(20, 420, 3.7)],
    [c.book, "eve", P(-84, 356, 3.1), 0.4, P(-90, 350, 3.3)], [c.stopA + 0.04, "eve", P(-104, 296, 3.9), 0, P(-108, 290, 4.2)], [c.look, "eve", P(0, 328, 2.85), 0.5, P(4, 330, 2.95)],
    [s(7) - 0.12, "eve", P(88, 500, 6.4), 0, P(88, 500, 6.8)], [c.up7, "eve", P(0, 392, 3.05), 0.5, P(0, 384, 3.2)], [c.ph8, "eve", P(124, 340, 3.1), 0.5, P(128, 342, 3.2)],
    [c.snap - 0.05, "eve", P(20, 398, 3.3), 0.3, P(0, 393, 3.1)], [c.flip - 0.3, "eve", P(-52, 396, 2.75), 0.5, P(-56, 396, 2.85)], [c.buzz, "eve", P(-142, 362, 3.2), 0.45, P(-148, 362, 3.45)],
    [c.shove - 0.1, "eve", P(0, 430, 2.9), 0.5, P(6, 425, 3.0)], [c.pov1 + 0.05, "eve", P(0, 372, 2.6), 0.5, P(0, 372, 2.9)],
    [c.day, "day", P(-872, 376, 3.0), 0, P(-862, 376, 3.0)], [c.day + 0.3, "day", P(-470, 376, 3.0), 0.7, P(-455, 376, 3.0)], [c.day + 1.05, "day", P(84, 392, 2.9), 0.55, P(90, 388, 3.0)], [c.cal - 0.36, "day", CW(CAL[0] - 2, CAL[1] + 6, 6.6), 0.42, CW(CAL[0], CAL[1] + 5, 7.0)],
    [c.eve2, "eve", P(0, 412, 2.62), 0, P(0, 402, 2.95)], [c.lean2, "eve", P(-66, 350, 3.0), 0.45, P(-66, 346, 3.1)], [c.pov2 + 0.05, "eve", P(0, 372, 2.5), 0.5, P(0, 372, 2.9)],
    [c.stopB, "eve", P(-52, 345, 2.3), 0, P(-52, 342, 2.36)],
    [c.door, "eve", WC(330, 345, 2.75), 0, WC(345, 340, 2.9)], [c.drw, "eve", P(216, 412, 2.75), 0, P(236, 418, 2.95)], [c.out, "eve", WC(375, 350, 2.55), 0, WC(400, 350, 2.65)],
  ];
  const DUR = W.DUR, shotAt = (i, t) => { const [a, , A, , B] = SH[i], b = i + 1 < SH.length ? SH[i + 1][0] : DUR, a0 = Math.max(0, a); return mixC(A, B, clamp((t - a0) / Math.max(0.1, b - a0))); };
  function shot(t) {
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    let C = shotAt(i, t); const [a, set, , d] = SH[i]; if (d && t < a + d) { let A = shotAt(i - 1, t); const p = SH[i - 1]; if (p[3] && t < p[0] + p[3]) A = mixC(shotAt(i - 2, t), A, e3(clamp((t - p[0]) / p[3]))); C = mixC(A, C, e3(clamp((t - a) / d))); }
    return { s: set, C: W.drift(C, t, 0.35 * Math.min(1, 3 * (1000 - C.z) / 1000)), noBlur: true };
  }

  /* ================= the POV phone (Kenan's own hand: the camera is his eyes; only he sees the screen) ================= */
  let R;
  const tapW = (t, a) => t >= a - 0.1 && t < a + 0.1;
  function phonePose(t) {
    const p1 = inn(t, c.pov1 + 0.15, c.day + 0.36), p2 = inn(t, c.pov2 + 0.15, c.stopB), on = p1 || p2; const v = on ? "visible" : "hidden"; if (R.style.visibility !== v) R.style.visibility = v; if (!on) return;
    let x = 540, y, k, r = 0; const a0 = p1 ? c.pov1 : c.pov2, g = E(a0 + 0.12, a0 + 0.55, t), sx = Math.max(0.03, Math.sin(Math.PI / 2 * clamp((t - a0 - 0.15) / 0.2)));
    if (p1) { const z = E(c.shut, c.shut + 0.6, t), o = clamp((t - c.day + 0.1) / 0.46); x = lerp(715, 540, g); k = lerp(0.36, 2.06, g) + 0.22 * z; y = lerp(900, 1000, g) - 90 * z + 2100 * o * o; r = lerp(6, 0, g); }
    else { x = lerp(840, 540, g); k = lerp(0.34, 2.16, g); y = lerp(1400, 790, g); r = lerp(6, 0, g); const z = E(c.hA - 0.35, c.hA + 0.25, t), z2 = E(c.am - 0.05, c.am + 0.5, t); k += 0.12 * z; y -= 30 * z + 130 * z2; }
    { const ho = E(0.75, 1.35, k).toFixed(3); [...R.children].forEach((q) => { if (q.tagName.toLowerCase() === "svg" && q.style.opacity !== ho) q.style.opacity = ho; }); } /* small = still in his own hand */
    R.style.transform = `translate(${f1(x + 2 * Math.sin(t * 1.7))}px,${f1(y + 4 * Math.sin(t * 1.9))}px) rotate(${r.toFixed(2)}deg) scale(${(k * sx).toFixed(4)}, ${k.toFixed(4)})`;
    { const tm = R.__tm || (R.__tm = [...R.querySelectorAll("*")].find((q) => !q.children.length && q.textContent === "20:45")), w = p1 ? "20:45" : "20:15"; if (tm && tm.textContent !== w) tm.textContent = w; }
    if (p1) { const dr = E(c.tRow + 0.03, c.tRow + 0.3, t, eo) * (1 - E(c.shut, c.shut + 0.28, t));
      UdioApp.pose("pk", { scr: "prof", splash: 1 - E(c.pov1 + 0.6, c.pov1 + 0.75, t), slide: E(c.tAdn + 0.03, c.tAdn + 0.3, t, eo), who: "Adnan", pct: t >= c.t40 ? 40 : null, drawer: dr, pcf: t >= c.shut + 0.2 ? 1 - E(c.shut + 0.2, c.shut + 0.8, t) : 0, touch: tapW(t, c.tAdn) ? [200, 310] : tapW(t, c.tRow) ? [230, 483] : tapW(t, c.t40) ? [210, 408] : null }); }
    else UdioApp.pose("pk", { scr: "an", stripe: t < c.am ? [0, clamp((t - c.st1) / 0.6)] : [1, clamp((t - c.st2) / 0.55)], hi: [E(c.hA - 0.05, c.hA + 0.12, t) * (1 - E(c.am, c.am + 0.2, t)), E(c.hM - 0.05, c.hM + 0.12, t)], fl: [t >= c.hA ? 1 - E(c.hA, c.hA + 0.5, t) : 0, t >= c.hM ? 1 - E(c.hM, c.hM + 0.5, t) : 0] });
  }

  /* ================= acting ================= */
  const hideArms = (id) => ["armL", "armR"].forEach((a) => { const q = byId(id).querySelector("." + a); if (q && q.getAttribute("opacity") !== "0") q.setAttribute("opacity", 0); });
  /* an arm with a jacket sleeve: off 0 (on) … 1 (pulled off over the hand) */
  function jA(id, A, H, side, o, off) { const r = drawArm(id, A, H, side, o); if (o.off) return r; const g = byId(id), j = g.querySelector(".jk"), d = g.querySelector(".sk").getAttribute("d"); j.setAttribute("d", d); j.setAttribute("stroke-dasharray", `${f1(0) * 1 + 0.8} 3`); j.setAttribute("stroke-dashoffset", (-off * 1.02).toFixed(3)); j.setAttribute("opacity", off >= 0.86 ? 0 : 1); return r; }
  const jacketAt = (id, off) => { const g = byId(id).querySelector(".jkB"); if (g) g.setAttribute("transform", `translate(0 ${f1(190 * off * off)}) rotate(${f1(6 * Math.sin(off * Math.PI))} 80 200)`); if (g) g.setAttribute("opacity", off >= 1 ? 0 : 1); };
  const talk = (t, ids, a = 2.2) => ids.reduce((v, i) => v + (t >= s(i) && t < e(i) ? a * Math.sin((t - s(i)) * 14) : 0), 0), br = (t, p, a = 1.5) => a * Math.sin(t * 2.1 + p);
  const bkT = { a: [0.9, c.k1 + 1, c.jk - 0.3, c.eve2 + 0.5, c.nod + 0.4], m: [1.6, c.book + 0.6, c.buzz + 0.6, c.eve2 + 0.9, c.drw - 0.4], k: [1.3, c.srch + 0.35, c.shove + 0.3, c.eve2 + 1.1, c.dOpen + 0.5] }, bk = (t, w) => (bkT[w].some((a) => t >= a && t < a + 0.1) ? 1 : 0);

  function eve(t) {
    const two = t >= c.eve2, pov = inn(t, c.pov1 + 0.42, c.day) || inn(t, c.pov2 + 0.42, c.stopB);
    poseClock("ckE", CLK[0], CLK[1], two ? (t >= c.door ? 20 * 60 + 19 : 20 * 60 + 15) : (t >= c.flip ? lerp(20 * 60 + 21, 20 * 60 + 45, E(c.flip, c.buzz + 0.3, t)) : 20 * 60 + 15 + lerp(0, 6, clamp(t / c.flip)))); setO("calE", two ? 0 : 1);
    const ofA = 0, ofM = 0;
    /* --- Adnan --- */
    const lnA = Math.max(0.6 * E(c.dva, c.dva + 0.35, t) * (1 - E(c.vec, c.vec + 0.3, t)), E(c.lean, c.lean + 0.4, t) * (1 - E(c.k1 + 0.2, c.k1 + 0.7, t)), 0.9 * E(c.tapB[0], c.tapB[0] + 0.45, t) * (1 - E(c.stopA, c.stopA + 0.25, t)), E(c.up7, c.up7 + 0.4, t) * (1 - E(c.jk - 0.1, c.jk + 0.25, t)), E(c.lean2, c.lean2 + 0.4, t) * (1 - E(c.pov2, c.pov2 + 0.1, t)));
    const aSt = { x: 4 * lnA, y: AY + 6 * lnA, lean: 6 * lnA + br(t, 1, 0.5) - 3 * E(c.jk, c.jk + 0.3, t) * (1 - E(c.jk + 0.4, c.jk + 0.7, t)), bob: br(t, 0.4), head: tw(t, [[0, 6], [c.vec, -5, 0.2], [c.vecB, 6], [c.k1, 3], [c.book, 9], [c.stopA, 0, 0.12], [c.up7, 7], [c.jk, -4], [c.buzz, -8], [c.down, 4], [c.eve2, 6], [c.stopB, -8, 0.01], [s(16), 3]]) + talk(t, [2, 6, 10, 14, 16]), look: tw(t, [[0, 5], [c.vec, 6, 0.14], [c.book, 4], [c.stopA, 7, 0.1], [c.backA, 6], [c.buzz, -3], [c.down + 0.2, 6], [c.eve2, 6], [c.stopB, -8, 0.01], [s(16) + 0.05, 8]]), lookY: tw(t, [[0, 4], [c.vec, -6, 0.14], [c.vecB, 4, 0.14], [c.lean, 5], [c.book, 7], [c.stopA, 1, 0.1], [c.backA, 5], [c.buzz, 7], [c.down + 0.2, 2], [c.eve2, 4], [c.stopB, 7, 0.01], [s(16) + 0.1, 2]]),
      mood: at(t, [[0, "weigh"], [c.lean, "hopeful"], [c.k1, "flat"], [c.book, "weigh"], [c.stopA, "dry"], [c.up7, "weigh"], [c.ph8, "stunned"], [c.jk, "small"], [c.buzz, "nervous"], [c.down, "small"], [c.pov1, "small"], [c.eve2, "hopeful"], [c.stopB, "weigh"], [s(16) - 0.05, "stunned"], [c.nod, "grin"]]), blink: bk(t, "a") };
    P2.pose(byId("adn"), aSt); hideArms("adn"); jacketAt("adn", ofA);
    const A0 = shoulder(AX, FY, 1, aSt, 0), A1 = shoulder(AX, FY, 1, aSt, 1), sh = 0;
    const chk = t >= c.stopB && t < c.door ? 1 : 0, aO = { need: 128, sleeve: -0.62 };
    jA("aL", A0, [AX - 62 - 12 * sh, 470 + 30 * sh], 0, Object.assign({ off: chk > 0.02 }, aO), ofA);
    jA("aR", A1, [lerp(AX + 62, AX + 46, sh), 480 + 24 * sh], 1, aO, ofA);
    const pH = [lerp(AX - 62, AX - 98, chk), lerp(500, 424, chk)]; setO("aPh", chk > 0.02 ? 1 : 0); setT("aPh", `translate(${f1(pH[0] - 2)} ${f1(pH[1] - 46)}) rotate(-6)`); jA("aR2", A0, pH, 0, Object.assign({ off: chk <= 0.02, down: true }, aO), 0);
    /* his phone on the counter: it buzzes, he turns it face down */
    setO("aDark", t < c.buzz ? 1 : 0); const cl = inn(t, c.ph8, c.day), fl = E(c.down, c.down + 0.3, t), bz = inn(t, c.buzz, c.buzz + 0.25) || inn(t, c.buzz2, c.buzz2 + 0.25) ? 2.5 * Math.sin(t * 190) : 0, hop = 34 * Math.sin(Math.PI * fl), cP = `translate(${f1(-212 + bz)} ${f1(548 - hop)}) rotate(${f1(-24 + bz)}) scale(${f1(1) * Math.max(0.06, Math.abs(Math.cos(Math.PI * fl)))} .86)`;
    setO("aCall", cl && fl < 0.5 ? 1 : 0); setT("aCall", cP); setO("aCallB", cl && fl >= 0.5 ? 1 : 0); setT("aCallB", cP);
    const rT = E(c.down - 0.3, c.down, t) * (1 - E(c.down + 0.4, c.down + 0.75, t)); jA("aT", A0, [lerp(AX - 62, -206, rT), lerp(470, 548 - hop * 0.8, rT)], 0, Object.assign({ off: !(cl && rT > 0.02) }, aO), ofA); if (cl && rT > 0.02) setO("aL", 0);
    /* --- Amar --- */
    const lnM = Math.max(0.8 * E(c.dva + 0.14, c.dva + 0.5, t) * (1 - E(c.vec + 0.08, c.vec + 0.4, t)), E(c.up7 + 0.08, c.up7 + 0.45, t) * (1 - E(c.ph8, c.ph8 + 0.35, t)), 0), nd = inn(t, c.nod, c.nod + 0.5) ? 8 * Math.sin((t - c.nod) * 12) : 0;
    const mSt = { on: t < c.drw, x: -6 * lnM, y: MY + 6 * lnM, lean: -6 * lnM + br(t, 2, 0.5), bob: br(t, 2.2), headY: nd, head: tw(t, [[0, -5], [c.vec + 0.08, 4, 0.2], [c.vecB + 0.1, -5], [c.book, -8], [c.look, -3, 0.4], [c.ph8, 6], [c.jk2, 4], [c.buzz, -6], [c.eve2, -5], [c.nod, 0]]) + talk(t, [8, 17]), look: tw(t, [[0, -5], [c.look, -9, 0.5], [c.backA, -5], [c.ph8, -4], [c.snap, -8], [c.buzz, -8], [c.eve2, -5], [c.nod, -7]]), lookY: tw(t, [[0, 4], [c.vec + 0.08, -6, 0.14], [c.vecB + 0.1, 4, 0.14], [c.look, 0, 0.4], [c.backA, 5], [c.ph8 + 0.2, 1], [c.snap, 5], [c.buzz, 1], [c.eve2, 4], [c.nod, 1]]),
      mood: at(t, [[0, "dry"], [c.look + 0.2, "weigh"], [c.up7, "dry"], [c.ph8, "small"], [c.snap, "stunned"], [c.jk2, "small"], [c.eve2, "dry"], [c.nod, "smile"]]), blink: bk(t, "m") };
    { const zq = t >= c.zip ? E(c.zip, c.zip + 0.4, t, W.lin) * 0.86 : 0; for (const id of ["ama", "amaW"]) { const z = byId(id).querySelector(".zp"); z.setAttribute("opacity", zq > 0 ? 1 : 0); z.setAttribute("transform", `translate(0 310) scale(1 ${Math.max(0.01, zq).toFixed(3)}) translate(0 -310)`); } }
    P2.pose(byId("ama"), mSt); hideArms("ama"); jacketAt("ama", ofM);
    const M0 = shoulder(MX, FY, 1, mSt, 0), M1 = shoulder(MX, FY, 1, mSt, 1), up = E(c.ph8, c.ph8 + 0.35, t) * (1 - E(c.jk2 - 0.2, c.jk2 + 0.1, t)), zp = inn(t, c.zip, c.zip + 0.6) ? 1 : 0, mO = { need: 128, sleeve: 0.8 };
    if (t >= c.drw) { ["mL", "mR", "mR2"].forEach((q) => setO(q, 0)); } else jA("mL", M0, zp ? [MX + 4, lerp(502, 400, E(c.zip, c.zip + 0.4, t, W.lin))] : [MX - 60, 500], 0, mO, ofM); if (t < c.drw) jA("mR", M1, [MX + 62, 480], 1, Object.assign({ off: up > 0.02 }, mO), ofM);
    const mH = [lerp(MX + 62, MX + 104, up), lerp(500, 432, up)]; setO("mPh", up > 0.02 ? 1 : 0); setT("mPh", `translate(${f1(mH[0] + 2)} ${f1(mH[1] - 46)}) rotate(6)`); jA("mR2", M1, mH, 1, Object.assign({ off: up <= 0.02, down: true }, mO), ofM);
    /* --- Kenan --- */
    const drw = t >= c.drw, KX = drw ? 150 : 0, sit = drw ? 0 : SIT, nt = c.keys.some((a) => t >= a - 0.02 && t < a + 0.07) || (t >= c.eq - 0.02 && t < c.eq + 0.14);
    const sBook = E(c.book, c.book + 0.6, t) * (1 - E(c.look + 0.1, c.look + 0.75, t));
    const kSt = { x: KX, sit, on: !pov, lean: tw(t, [[0, 0], [c.srch, -4], [c.k1, 2], [c.book, -6], [c.backA, 0], [c.dIn, 5]]), bob: br(t, 0), head: tw(t, [[0, 6], [c.lean, -7], [c.srch, 8], [c.srch + 0.45, -8], [c.k1, 6], [c.r2 + 0.2, -7], [c.r2 + 0.6, 7], [c.book, -8], [c.backA, 5], [c.up7, 0], [c.ph8, 8], [c.snap, 0], [c.flip, -6], [c.shove, -2], [c.eve2, 0], [c.lean2, -6], [c.nod, 6], [c.drw, 5]]) + talk(t, [3, 5, 9, 15, 20], 1.6),
      look: tw(t, [[0, 5], [c.lean, -7], [c.srch, 7], [c.srch + 0.45, -6], [c.k1, 6], [c.r2 + 0.2, -7], [c.r2 + 0.6, 7], [c.book, -8], [c.backA, 6], [c.up7, -5], [c.up7 + 0.45, 6], [c.ph8, 8], [c.snap, 0], [c.flip, -6], [c.shove, 6], [c.eve2, 1], [c.lean2, -8], [s(15) + 0.35, 3], [c.drw, 6], [c.dShut + 0.1, 0]]), lookY: tw(t, [[0, 7], [c.lean, -3], [c.srch, 7], [c.r2 + 0.2, 6], [c.book, 0], [c.backA, 7], [c.up7, -5], [c.snap, 2], [c.snap + 0.3, 6], [s(9), 1], [c.flip, 7], [c.eve2, 1], [c.lean2, -2], [c.drw, 1], [c.dIn - 0.2, 7], [c.dShut + 0.1, 0]]),
      mood: at(t, [[0, "weigh"], [c.lean, "small"], [c.srch, "nervous"], [c.k1, "weigh"], [c.r2, "stunned"], [c.book, "weigh"], [c.stopA, "dry"], [c.backA, "nervous"], [c.up7, "scared"], [c.ph8, "stunned"], [s(9) - 0.1, "fed"], [c.flip, "small"], [c.shove, "dry"], [c.eve2, "smile"], [s(15), "smile"], [c.stopB, "dry"], [c.nod, "smile"], [c.drw, "smile"], [c.dShut, "cool"]]), blink: bk(t, "k") };
    P2.pose(byId("ken"), kSt); hideArms("ken");
    const K0 = shoulder(0, FY, 1, kSt, 0), K1 = shoulder(0, FY, 1, kSt, 1), calcOn = !two && t < c.pov1;
    /* the calculator + his pressing hand; the third try is one slow press */
    setO("calc", two ? 0 : 1); setT("calc", `translate(${f1(CX)} 528)`);
    const typ = (a, full) => { const n = c.keys.filter((k) => k >= a - 0.001 && k <= t).length; return full.slice(0, Math.max(1, Math.min(4, n))); };
    const dsp = t < c.lean ? ["640", "655", "675", "690", "715", "735", "750", "765", "780"][c.keys.filter((k) => k <= t && k < 1.9).length] : t < c.k1 ? "780" : t < c.r1 ? ["0", "690", "1.150", "1.840", "2.300"][Math.min(4, c.keys.filter((k) => k >= c.k1 && k <= t).length)] : t < c.k2 ? "1.380" : t < c.r2 ? ["0", "760", "1.520", "2.280"][Math.min(3, c.keys.filter((k) => k >= c.k2 && k <= t).length)] : t < c.backA ? "1.368" : t < c.eq ? "2.315" : "1.389";
    { const q = byId("calcT"); if (q.textContent !== dsp) q.innerHTML = dsp.replace(/(\d)\.(?=\d)/g, '<tspan letter-spacing="-2.4">$1.</tspan>'); }
    const kn = c.keys.filter((k) => k <= t).length, kp = [CX - 22 + (kn * 7 % 3) * 20, 536 + (kn * 5 % 3) * 14], eqP = [CX + 12, 572], prs = nt ? 4 : -3;
    const work = !two && (t < c.lean + 0.1 || inn(t, c.k1 - 0.15, c.r2 + 0.2)), isEq = inn(t, c.backA - 0.1, c.up7 + 0.3);
    const bk2 = [NX - 4, 372], hasP = inn(t, c.find, c.shove), kph = two && !drw ? 1 : 0;
    let L = work ? [kp[0] - 24, kp[1] + prs] : isEq ? [eqP[0] - 24, eqP[1] + (t < c.eq - 0.02 ? -14 : prs)] : null;
    const lTr = tw(t, [[0, 0], [c.srch, 1, 0.2], [c.srch + 0.35, 2, 0.25]]);
    if (!L) L = inn(t, c.lean, c.k1) ? [lerp(-20, lTr > 1 ? -78 : -110, clamp(lTr)), lerp(540, 556, clamp(lTr))] : [-58, 556];
    if (sBook > 0.01 && !drw) L = [lerp(L[0], NX - 20, sBook), lerp(L[1], 494 - 16 * E(c.tapB[0] + 0.1, c.tapB[0] + 0.45, t), sBook)];
    if (inn(t, c.flip - 0.3, c.flip + 0.95)) { const q = E(c.flip, c.flip + 0.5, t), tip = [NX - 60 * Math.cos(Math.PI * q), 552 - 56 * Math.sin(Math.PI * q)], m = E(c.flip - 0.3, c.flip - 0.02, t) * (1 - E(c.flip + 0.6, c.flip + 0.95, t)); L = [lerp(-58, tip[0], m), lerp(556, tip[1], m)]; }
    if (two && !drw) L = [-52, 552];
    if (drw) L = [KX - 70, 520];
    const kOff = { need: 118, down: true, sleeve: -0.72, off: pov }, LD = drawArm("kL", K0, L, 0, kOff);
    setO("kF", !pov && (work || isEq) ? 1 : 0); setT("kF", `translate(${f1(LD[0])} ${f1(LD[1])}) rotate(8)`);
    /* the other hand: beside the calculator, the pencil, the phone, the drawer */
    const pt = inn(t, c.book - 0.02, c.backA - 0.1), bxp = [KX + 62, 552];
    let Rr = [CX + 62, 556]; if (hasP) Rr = [20, 534]; const pIn = E(c.book, c.book + 0.3, t) * (1 - E(c.look, c.look + 0.35, t)); Rr = [lerp(Rr[0], NX + 32, pIn), lerp(Rr[1], 452 + (c.tapB.some((a) => t >= a && t < a + 0.12) ? -5 : 0), pIn)]; if (inn(t, c.srch, c.find)) Rr = [lerp(CX + 62, 40, E(c.srch, c.srch + 0.3, t)), 560];
    if (hasP && pIn < 0.05) Rr = [20, 534 - 34 * E(c.ph8, c.ph8 + 0.4, t) * (1 - E(c.flip, c.flip + 0.3, t))];
    const pkq = E(c.shove + 0.2, c.shove + 0.72, t), grab = inn(t, c.shove, c.eve2); if (grab) { const g = E(c.shove, c.shove + 0.2, t); Rr = [lerp(lerp(20, 18, g), 62, pkq), lerp(lerp(534, 562, g), 440, pkq)]; }
    if (kph) { const q = E(s(15) - 0.15, s(15) + 0.15, t), tl = 0; Rr = [lerp(lerp(40, 62, q), -34, tl), lerp(lerp(540, 496, q), 506, tl)]; }
    const bD = drw ? [309, lerp(lerp(402, 430, E(c.dOpen, c.dIn, t)), 620, E(c.dIn, c.dIn + 0.32, t))] : null, dO = drw ? E(c.dOpen, c.dOpen + 0.35, t) * (1 - E(c.dShut, c.dShut + 0.14, t)) : 0;
    if (drw) { Rr = t < c.dIn + 0.1 ? [309 - 46, Math.min(bD[1], 470)] : [lerp(262, 300, E(c.dIn + 0.2, c.dShut, t)), lerp(470, 560 + 26 * dO, E(c.dIn + 0.2, c.dShut, t))]; }
    const onTop = pIn > 0.02 || kph || drw || grab, rO = { need: 118, down: true, sleeve: -0.72 };
    drawArm("kR", K1, Rr, 1, Object.assign({}, rO, { off: pov || onTop })); const RD = drawArm("kR2", K1, Rr, 1, Object.assign({}, rO, { off: pov || !onTop }));
    /* pencil: behind the ear → found → points → snaps */
    const he = [62, 640 - 432 + 92 + SIT], sn = t >= c.snap, sk = clamp((t - c.snap) / 0.5); setO("pnc", !two && !pov && !sn ? 1 : 0);
    setT("pnc", t < c.find ? `translate(${f1(he[0] + 4 + (kSt.head + kSt.lean) * 1.5)} ${f1(he[1] - 14 + kSt.head)}) rotate(${f1(-168 + kSt.head)})` : `translate(${f1(RD[0] - 4)} ${f1(RD[1] - 2)}) rotate(${f1(lerp(28, 78, pIn))})`);
    const br2 = !two && sn; const pl = E(c.shove - 0.02, c.shove + 0.16, t); setO("pnA", br2 ? 1 : 0); setO("pnB", br2 ? 1 : 0); setT("pnA", `translate(${f1(lerp(18, 34, pl))} ${f1(lerp((t < c.shove ? RD[1] : 532) - 2, 580, pl))}) rotate(${f1(lerp(28, 80, pl))})`); setT("pnB", `translate(${f1(6 - 44 * eo(sk))} ${f1(510 + 66 * sk * sk - 50 * Math.sin(Math.PI * Math.min(1, sk)))}) rotate(${f1(28 + 260 * eo(sk))})`);
    const trn = (a) => clamp((t - a) / 0.15), tX = two ? (t < c.stopB ? Math.cos(Math.PI / 2 * trn(c.pov2)) : 1) : Math.cos(Math.PI / 2 * trn(c.pov1)), held = two ? 1 : pkq;
    setO("kPhL", !two && t < c.shove + 0.2 ? 1 : 0); setT("kPhL", "translate(16 550) rotate(-14) scale(.8 .5)");
    setO("kPh", (kph && !pov) || inn(t, c.shove + 0.2, c.eve2) ? (tX < 0.03 ? 0 : 1) : 0); setT("kPh", `translate(${f1(RD[0] - 2)} ${f1(RD[1] - lerp(12, 34, held))}) rotate(${f1(lerp(-14, 6, held))}) scale(${(lerp(0.8, 1, held) * tX).toFixed(3)} ${lerp(0.5, 1, held).toFixed(3)})`);
    /* the notebook: on the counter, held up, flipped back to page one, shoved aside, gone into the drawer */
    const sv = 0; setO("book", drw ? 0 : 1); const nr = E(c.tapB[0] + 0.1, c.tapB[0] + 0.5, t), tz = tw(t, [[0, 0], [c.tapB[1] - 0.25, 5, 0.35], [c.stopA, 0, 0.35]]);
    setT("book", two ? "translate(-250 552) scale(.9)" : `translate(${f1(NX - 120 * sv - 44 * sBook)} ${f1(lerp(550, 440 - 12 * nr, sBook))}) rotate(${f1(-8 * sv - 4 * sBook + tz)}) scale(${(1 + 0.12 * sBook).toFixed(3)})`); setT("bkT", `skewX(${f1(-12 * (1 - sBook))}) scale(1 ${(0.62 + 0.38 * sBook).toFixed(3)})`);
    { const tq = two ? 0 : E(c.turn, c.turn + 0.5, t) * (1 - E(c.unturn, c.unturn + 0.5, t)), cs = Math.cos(Math.PI * tq), sn2 = Math.sin(Math.PI * tq); setT("turnP", `skewY(${f1(-16 * sn2 * (cs < 0 ? -1 : 1))}) scale(${(Math.abs(cs) < 0.02 ? 0.02 : cs).toFixed(3)} ${(1 + 0.06 * sn2).toFixed(3)})`); setO("turnF", cs > 0 ? 1 : 0); }
    { const on = t >= c.flip, qA = E(c.flip, c.flip + 0.5, t), qB = E(c.flip + 0.14, c.flip + 0.64, t), lf = (id, q, o) => { const cs = Math.cos(Math.PI * q), x = Math.abs(cs) < 0.03 ? 0.03 : cs; setO(id, o ? 1 : 0); setT(id, `matrix(${x.toFixed(3)} ${(1.15 * Math.sin(Math.PI * q)).toFixed(3)} 0 1 0 0)`); setO(id + "f", cs > 0 ? 1 : 0); setO(id + "b", cs > 0 ? 0 : 1); };
      setO("pg1", on ? 1 : 0); lf("lfA", qA, on); lf("lfB1", qB, on && qA < 0.5); lf("lfB2", qB, on && qA >= 0.5); }
    setO("bookD", drw && t < c.dIn + 0.4 ? 1 : 0); if (drw) setT("bookD", `translate(${f1(bD[0])} ${f1(bD[1])})`); setT("drwF", `translate(309 ${f1(555 + 62 * dO)}) scale(${(1 + 0.07 * dO).toFixed(3)}) translate(-309 -555)`);
    setO("cab", 1);
    /* --- the door: Adnan on the phone; then all three leave --- */
    if (t >= c.door) { const go = t >= c.out, u = clamp((t - c.door) / 1.2), st = Math.sin(t * 10);
      const ax = go ? lerp(560, 700, clamp((t - c.out) / 0.8)) : lerp(400, 440, u), aw = { x: ax, lean: go ? 3 : 2, head: go ? 0 : -8 + talk(t, [19]), look: go ? 6 : tw(t, [[0, -7], [s(19) + 0.5, 5]]), mood: "grin", bob: 3 * Math.abs(st), legL: 11 * st, legR: -11 * st, on: !go || t < c.out + 0.8 };
      P2.pose(byId("adnW"), aw); hideArms("adnW"); const w0 = shoulder(0, FY, 1, aw, 0), w1 = shoulder(0, FY, 1, aw, 1), nv = !aw.on, ear = [ax + 74, 350];
      jA("wR", w1, go ? [ax + 60 + 8 * st, 516] : ear, 1, { need: go ? 128 : 150, sleeve: -0.62, off: nv, down: !go }, 0); jA("wL", w0, go ? [ax - 60 - 8 * st, 516] : [ax - 66, 500 + 5 * st], 0, { need: 128, sleeve: -0.62, off: nv }, 0); setO("wPh", go ? 0 : 1); setT("wPh", `translate(${f1(ear[0] - 2)} ${f1(ear[1] - 22)}) rotate(10) scale(.6 .9)`);
      const mx = lerp(425, 680, clamp((t - c.out) / 1.4)), mw = { x: mx, on: go && t < c.out + 1.4, head: 3 * st, look: 6, mood: "smile", bob: 3 * Math.abs(st), legL: -11 * st, legR: 11 * st, lean: 2 }; P2.pose(byId("amaW"), mw); hideArms("amaW"); const n = !mw.on; jA("wmL", shoulder(0, FY, 1, mw, 0), [mx - 60 + 8 * st, 516], 0, { need: 128, sleeve: 0.8, off: n }, 0); jA("wmR", shoulder(0, FY, 1, mw, 1), [mx + 60 + 8 * st, 516], 1, { need: 128, sleeve: 0.8, off: n }, 0);
      const kx = lerp(250, 660, E(c.sw + 0.35, c.sw + 1.9, t, W.lin)), kg = t > c.sw + 0.35 ? 1 : 0, kw = { x: kx, on: go && t < c.sw + 1.9, head: kg ? 3 * st : 4, look: 6, lookY: kg ? 0 : -1, mood: "cool", bob: kg * 3 * Math.abs(st), legL: 11 * st * kg, legR: -11 * st * kg, lean: 2 }; P2.pose(byId("kenW"), kw); hideArms("kenW"); const q = !kw.on; drawArm("wkL", shoulder(0, FY, 1, kw, 0), [kx - 60 - 8 * st * kg, 516], 0, { need: 118, sleeve: -0.72, off: q }); drawArm("wkR", shoulder(0, FY, 1, kw, 1), kg ? [kx + 60 + 8 * st, 516] : [368, 352], 1, { need: 118, sleeve: -0.72, off: q, down: true });
      setT("leafE", `translate(${D.x0} 0) scale(${(t >= c.sw + 2 ? lerp(0.16, 1, E(c.sw + 2, c.sw + 2.4, t)) : 0.16).toFixed(3)} 1) translate(${-D.x0} 0)`); } else setT("leafE", "");
  }
  function day(t) {
    poseClock("ckD", CLK[0], CLK[1], 14 * 60 + 20); const st = Math.abs(Math.sin(t * 5)), u = t - c.day, f = E(c.cal, c.cal + 0.4, t);
    setT("calD", `translate(${f1(30 * f)} ${f1(-36 * (1 - Math.cos(Math.PI / 2 * f)) + 260 * f * f)}) rotate(${f1(26 * f)})`); setO("calD", f >= 1 ? 0 : 1);
    [["cl1", "adD", -960, -775, 0], ["cl2", "amD", -560, -375, 1]].forEach(([cl, b, x, bx, i]) => {
      P2.pose(byId(cl), { sit: 70, noLegs: true, head: -2 + br(t, i), mood: "smile", look: 2, bob: br(t, i, 1) }); { const q = byId(cl).querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0); }
      const bs = { head: -7 + br(t, i), look: -8, lookY: 2, mood: i ? "dry" : "smile", lean: -5, bob: br(t, i + 1) }; P2.pose(byId(b), bs); hideArms(b);
      const H = [x + 78, 352 - 30 * st], a0 = shoulder(bx, FY, 1, bs, 0), a1 = shoulder(bx, FY, 1, bs, 1), o = { need: 128, sleeve: i ? 0.8 : -0.62 }; const h = drawArm(`dL${i}`, a0, H, 0, Object.assign({ down: true }, o)); setT(`dT${i}`, `translate(${f1(h[0] - 8)} ${f1(h[1] - 8)}) rotate(-58)`); drawArm(`dR${i}`, a1, [bx + 62, 510], 1, o); });
    const g = E(c.cash - 0.1, c.cash + 0.25, t), kS = { sit: 20, head: 6 + br(t, 3), look: 8, lookY: 2, mood: "smile", bob: br(t, 0) }, q = { y: -10, head: -5, look: -8, lookY: 3, mood: "smile", bob: br(t, 4), lean: -3 };
    P2.pose(byId("keD"), kS); hideArms("keD"); P2.pose(byId("cl3"), q); hideArms("cl3"); const hc = [lerp(128, 96, g), lerp(520, 474, g)], hk = [lerp(52, 66, g), lerp(546, 484, g)];
    drawArm("dcL", shoulder(195, FY, 1, q, 0), hc, 0, { need: 128, sleeve: 0.8, down: true }); drawArm("dkR", shoulder(0, FY, 1, kS, 1), hk, 1, { need: 118, sleeve: -0.72, down: true }); drawArm("dkL", shoulder(0, FY, 1, kS, 0), [-60, 552], 0, { need: 118, sleeve: -0.72, down: true }); setT("cash", `translate(${f1(hc[0] - 22)} ${f1(hc[1] - 8)}) rotate(-12)`);
  }

  const hd = (bx, dy, id) => (t) => { const b = byId(id); return { Zl: 1000, x: bx, y: 640 - 432 + dy }; };
  const DH = (t) => (inn(t, c.door, c.drw) ? { Zl: 1220, x: 430, y: 236 } : { Zl: 1000, x: AX + 8, y: 198 });
  return {
    sets: [["eve"], ["day"]], shot,
    pose: { eve: (t) => { eve(t); phonePose(t); }, day: (t) => { day(t); phonePose(t); } },
    heads: { adnan: DH, amar: () => ({ Zl: 1000, x: MX - 6, y: 188 }), kenan: (t) => (t >= c.drw ? { Zl: 1000, x: 152, y: 222 } : { Zl: 1000, x: 4, y: 267 }) },
    sharp: [[0, DUR]],
    bubbles: [
      { who: "adnan", a: s(2), b: c.srch - 0.1, lines: ["Ima li šta,", "brate?"], cx: 620 }, { who: "kenan", a: s(3), b: c.k1 + 0.02, lines: ["Evo, samo", "da saberem."], cx: 600 },
      { who: "kenan", a: s(5), b: c.stopA + 0.02, lines: ["Adnane, je l' ovo", "tri ili osam?"], cx: 780 }, { who: "adnan", a: s(6), b: s(7) - 0.12, lines: ["Osam.", "Uvijek osam."], cx: 660, follow: true },
      { who: "amar", a: s(8), b: c.snap + 0.02, lines: ["Kod mene", "piše drugo."], cx: 520 }, { who: "kenan", a: s(9), b: e(9) + 0.06, lines: ["Dobro.", "Ispočetka."], cx: 560, follow: true },
      { who: "adnan", a: s(10), b: e(10) + 0.04, lines: ["Hoćemo završit", "do devet?"], cx: 620 }, { who: "adnan", a: s(14), b: c.pov2, lines: ["Ima li šta,", "brate?"], cx: 620 },
      { who: "adnan", a: s(16), b: e(16) + 0.12, lines: ["Toliko i", "kod mene."], cx: 660, follow: true },
      { who: "adnan", a: s(19), b: e(19) + 0.06, lines: ["Evo, krećem!"], cx: 600 }, { who: "kenan", a: s(20), b: W.LINES.l20.start + (c.dIn - W.LINES.l20.start) - 0.02, lines: ["Obračun", "je gotov."], cx: 520 }, { who: "kenan", a: c.dIn, b: c.out, lines: ["Sveska može", "u penziju."], cx: 520 },
    ],
    init() {
      for (const [id, k] of [["adn", "adnan"], ["ama", "amar"], ["adnW", "adnan"], ["amaW", "amar"]]) { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "jkB"); g.innerHTML = CAST.jacket(k); const u = byId(id).querySelector(".upper"); u.insertBefore(g, u.querySelector(".head")); }
      const st = document.createElement("style"); st.textContent = UdioApp.css; document.head.appendChild(st);
      const h = HandPhone.create({ skin: [S.b, "#CF9468"], sleeve: [S.b, "#CF9468"], mirror: true }), ph = IPhone.create(h.screenHost, { id: "pk", time: "20:45", battery: 64 }); (ph.content || h.screenHost).innerHTML = UdioApp.html("pk"); h.el.style.zIndex = 1; R = h.el;
      const host = document.createElement("div"); host.style.cssText = "position:absolute;inset:0;pointer-events:none"; host.appendChild(R); byId("stage").appendChild(host);
    },
  };
};
