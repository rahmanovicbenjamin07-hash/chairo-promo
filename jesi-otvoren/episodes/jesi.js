/* episodes/jesi.js: "Jesi otvoren?" (the owner-approved script, NARACIJA.md).
   Part 1 (node + browser): lines, music stop, cues, sfx.  Part 2 (browser): the picture (Z.picture). The DOM layer = lib/film.js. */
Object.assign(window.Z, {
  vo: [
    { id: "m1", who: "mirza", gap: 0.12, say: "Jesi otvoren danas?", speak: "Jesi otvoren danas?" },
    { id: "a1", who: "adnan", gap: -0.15, db: -2, say: "Samo šiške.", speak: "Samo šiške." },
    { id: "t1", who: "tarik", gap: -0.15, db: -2, say: "Na pet minuta.", speak: "Na pet minuta." },
    { id: "d1", who: "dino", gap: -0.15, db: -3, say: "A sutra rano?", speak: "A sutra rano?" },
    { id: "e1", who: "edin", gap: -0.15, db: -2, say: "Jesi kući, mogu doć kod tebe?", speak: "Jesi kući mogu doć kod tebe?" },
    { id: "c1", who: "cura", gap: 0.15, say: "Ugasi to.", speak: "Ugasi to." },
    { id: "s1", who: "senad", gap: 0.85, say: "E, Kenane! Imaš mašinicu u autu?", speak: "E Kenane! Imaš mašinicu u autu?" },
    { id: "k1", who: "kenan", gap: 0.12, say: "Nedjelja je, brate, odmaram.", speak: "Nedjelja je brate odmaram." },
    { id: "s2", who: "senad", gap: 0.1, say: "A samo malo ovdje, vidiš?", speak: "A samo malo ovdje vidiš?" },
    { id: "n1", who: "nar", gap: 0.95, say: "Kenan u Chairu nedjelju stavi da ne radi.", speak: "Kenan u Čeiru nedjelju stavi da ne radi." },
    { id: "n2", who: "nar", gap: 0.55, say: "Klijenti vide da je danas zatvoreno.", speak: "Klijenti vide da je danas zatvoreno." },
    { id: "m2", who: "mirza", gap: 0.12, say: "Onda ponedjeljak u devet.", speak: "Onda ponedjeljak u devet." },
    { id: "a2", who: "adnan", gap: 0.52, say: "Pola deset.", speak: "Pola deset." },
    { id: "t2", who: "tarik", gap: 0.06, say: "Deset.", speak: "Deset." },
    { id: "c2", who: "cura", gap: 0.9, say: "Kako je lijepo kad više ne zvoni.", speak: "Kako je lijepo kad više ne zvoni." },
    { id: "k2", who: "kenan", gap: 0.12, from: 0.74, say: "Ne radi nedjeljom.", speak: "Ne radi nedjeljom." },
    { id: "cta", who: "kenan", gap: 0.25, say: "Pošalji ovo frizeru koji ne spušta telefon.", speak: "Pošalji ovo frizeru koji ne spušta telefon" },
  ],
  /* music: DEAD STOP on Senad's "vidiš", back in on the cut to the sofa (the app turn) */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stop", "sofa"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {};
    /* 1. Vrelo Bosne, the bridge: a DM card + a buzz per voice; she stops walking on Edin's */
    c.dm = ["m1", "a1", "t1", "d1", "e1"].map((id, i) => (i ? L.s(id) + 0.04 : 0));
    c.halt = L.s("e1") + 0.12;
    c.lock = L.e("c1") + 0.02;            // he locks it, into the pocket (0.35 s)
    c.pocket = c.lock + 0.5;             // one more BZZ from the pocket
    c.go = c.pocket + 0.12;              // they walk on
    /* 2. the alley: Senad comes the other way, points; walks with them; "samo ovdje malo" (points at his neck) */
    c.senIn = L.s("s1") - 0.75; c.wide = c.senIn - 0.1;
    c.point = L.s("s1") + 0.2;
    c.turn = L.s("k1") + 0.4;           // he turns and walks with them
    c.neck = L.s("s2") - 0.05;
    c.faster = L.s("s2");
    c.okay = L.w("k1", "odmaram");    // she likes his answer
    c.kIn = L.s("k1") - 0.14;           // Round 2: the alley in three beats: A Senad comes + "E, Kenane!" · B Kenan answers (couple shot) · C the tight shot
    c.cIn = L.s("s2") - 0.16;           //   C: Senad hurries in after them, finger on his neck; held through the dead stop
    c.stop = L.w("s2", "vidiš");          // DEAD STOP (music cut): everybody stops, she looks at Kenan
    c.look = c.stop + 0.08;
    c.sofa = L.s("n1") - 0.25;          // same evening: Kenan on his sofa, phone in hand (facing us); music back in
    if (c.sofa - c.stop < 0.75) throw new Error(`dead stop hold ${(c.sofa - c.stop).toFixed(2)} < 0.75`);
    /* 3. the app: Profil → Moje radno vrijeme → Ned toggle off ("Ne radi") → Sačuvaj raspored → "Raspored je sačuvan" */
    c.tapProf = c.sofa + 0.55;
    c.tapNed = L.w("n1", "nedjelju") + 0.15;
    c.tapSave = L.w("n1", "radi") + 0.1;
    c.toast = c.tapSave + 0.04;
    c.mir = L.s("n2") - 0.12;            // Mirza on his sofa: Brko Barber, "Danas ne radi"
    if (c.toast + 0.6 > c.mir) throw new Error(`toast held ${(c.mir - c.toast).toFixed(2)} < 0.6`);
    if (c.tapNed - c.tapProf < 0.55 || c.tapSave - c.tapNed < 0.45) throw new Error("sofa taps too close");
    c.stripe = L.w("n2", "danas") - 0.1;
    /* 4. Mirza books: Kenan's tile → Fade → Nastavi → Ponedjeljak 28. 09:00 → Zakaži → Zakazano (each tap answered at once) */
    c.tapK = L.s("m2") - 0.05; c.svc = c.tapK + 0.2; c.tapS = c.svc + 0.38; c.roll = c.tapS + 0.12; c.tapZ = c.roll + 0.5; c.done = c.tapZ + 0.04;
    c.split = L.s("a2") - 0.32;           // the 3-panel split: Mirza slides up into the top panel, Adnan + Tarik slide in
    if (c.split - c.done < 0.45) throw new Error(`Zakazano held ${(c.split - c.done).toFixed(2)} < 0.8`);
    c.doneA = L.w("a2", "deset") + 0.2;   // r7: booked WHILE he says the time, the bing on the same frame
     c.tapZA = c.doneA - 0.04;
    c.doneT = L.s("t2") + 0.28; c.tapZT = c.doneT - 0.04;
    /* 5. next Sunday, the same bench: the phone face down, silent. "Ne radi nedjeljom.": he flips it up (Raspored Pon 28.), down again */
    c.bench = L.s("c2") - 0.3;
    if (c.bench - c.doneT < 0.8) throw new Error(`last Zakazano held ${(c.bench - c.doneT).toFixed(2)} < 0.8`);
    c.lift = L.s("k2") - 0.05; c.flipD = L.s("cta") - 0.1;   // down before the CTA, so nothing moves under the glass
    c.smirk = L.w("k2", "nedjeljom");   // r2: was inside the comment above (undefined in v1: no smirk)
    if (c.flipD - c.lift < 1.2) throw new Error("Raspored shown < 1.2 s");
    /* 6. the glass outro: his voice first, the glass ~0.1 s after; the film ends ~0.6 s after the last word */
    c.cta = L.s("cta") + 0.12;
    c.filmEnd = L.e("cta") + 0.6; c.brand = c.filmEnd; c.endCard = c.cta;
    c.tapsSofa = [c.tapProf, c.tapNed, c.tapSave];
    c.tapsM = [c.tapK, c.tapS, c.tapZ];
    c.buzz = c.dm.slice(1).concat([c.pocket]);
    c.zak = [c.done, c.doneA, c.doneT];
    return c;
  },
  /* sfx: [cue, file, offset (s), volume, peak, maxDur]  one real sound per event */
  sfx: [
    [0, "buzz-0.42.wav", 0.02, 0.5, 0, 0.5],                      // the hook buzz
    ["lock", "click-soft.mp3", 0.05, 0.35, 0, 0.4],               // the side button
    ["split", "whoosh-short.mp3", 0, 0.22, 0, 0.6],
    ["toast", "ping.wav", 0, 0.3, 0.08, 0.88],                        // "Raspored je sačuvan"
    ["lift", "flip-a.mp3", 0, 0.4, 0, 0.6],                       // the phone off the bench
    ["flipD", "thud.wav", 0, 0.3, 0, 0.5],                        // face down on the bench wood
  ],
  ambience: [["assets/sfx/dl/park.mp3", 0, "sofa", 0.22], ["assets/sfx/dl/park.mp3", "bench", "filmEnd", 0.2]],
  sfxLists: [["buzz", "buzz-0.42.wav", 0.5, 0.0], ["tapsSofa", "click-soft.mp3", 0.3, 0.0], ["tapsM", "click-soft.mp3", 0.3, 0.0], ["zak", "chime-tight.wav", 0.5, 0.0]],
});

/* ======================================================================================================================
   Part 2 (browser): the picture. Sets: vrelo (the bridge + alley walk), bench (next Sunday), sofa (Kenan, facing us),
   mirza (his sofa), adnan, tarik (the panels). World: feet on y 640 at Z 1000. Every pose is a pure function of t (seek-safe).
   ====================================================================================================================== */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, e3, clamp, lerp, f1, blink, setA, setT, setO, mixC, drift, svgAt, rect, circ, ell, path, line, txt, planks, zArm, drawArm, INK, GOLD } = W;
  const S = P2.SKIN, byId = W.byId;
  const FY = 640, SIT = 70, HEADY = (y, sit = 0) => y - 432 + 106 + sit;
  const CC = (k, wx, wy, sx = 540, sy = 960, oy = 0) => ({ x: wx - (sx - 540) / k, y: wy - (sy - 960 - oy) / k, z: 1000 - 1000 / k, r: 0, oy });
  const pose = (id, st) => { const e = byId(id); if (e) P2.pose(e, st); };
  const blinkS = (t, ph, t0) => (t - t0 < 0.35 ? 0 : blink(t, ph));
  const T0 = (t, a, b) => t >= a && t < b;

  /* ---------------- the cast (Kenan = dolazim-27 / evo-me-za-pet Kenan: quiff, skin b, brows; a winter coat over the yellow tee) ---------------- */
  const LK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    kenanW: { shirt: "#5B4636", top: "coat", acc2: "#D9A53A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false, scarf: "#2E3A5C" },
    cura: { shirt: "#A8434F", top: "coat", acc2: "#F4EEE2", hair: "lady", hairC: "#3A2216", skin: S.a, pants: "#2E3A5C", browC: "#3A2216", lashes: 1, lipC: "#B8434F", browW: 4.5, belt: false, scarf: "#F2EFE6" },
    senad: { shirt: "#C8343B", top: "puffer", hair: "fade", hairC: "#1E1A17", skin: S.c, pants: "#2B2B33", browC: "#1E1A17", belt: false, beard: 1, beardC: "#1E1A17" },
    mirza: { shirt: "#3E7CC0", top: "hoodie", acc2: "#2F64A0", hair: "short", hairC: "#3A2716", skin: S.a, pants: "#2E3A5C", browC: "#2A1D15", belt: false },
    adnan: { shirt: "#E8742E", top: "sweater", acc2: "#C85E20", hair: "curly", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", belt: false },
    tarik: { shirt: "#3FA37A", top: "tee", acc2: "#2E8A62", hair: "buzz", hairC: "#151210", skin: S.c, pants: "#2B2B33", browC: "#151210", belt: false, beard: 1, beardC: "#151210" },
  };
  window.CAST = { LOOK: LK };

  /* ---------------- the walk: the couple's position W(t) from a speed profile (integrated once; deterministic) ---------------- */
  const vAt = (t) => { let v = 150;
    v *= 1 - sm(c.halt, c.halt + 0.35, t) + sm(c.go, c.go + 0.3, t);
    if (t >= c.faster) v = lerp(150, 215, sm(c.faster, c.faster + 0.25, t));
    if (t >= c.stop) v *= 1 - sm(c.stop, c.stop + 0.18, t);
    return Math.max(0, v); };
  const DT = 1 / 240, NW = Math.ceil((c.sofa + 1) / DT), WX = new Float32Array(NW + 1);
  for (let i = 1; i <= NW; i++) WX[i] = WX[i - 1] + vAt((i - 0.5) * DT) * DT;
  const Wd = (t) => { const x = clamp(t, 0, NW * DT - DT) / DT, i = Math.floor(x); return lerp(WX[i], WX[i + 1], x - i); };
  /* Senad: comes the other way (170/s) until he is 300 right of the couple, then he walks with them */
  const SEN0 = 700, SENV = 260;
  /* Round 2: he keeps 230 from Kenan while he talks, then hurries in to 160 on "Samo ovdje malo" (he comes after them) */
  const senGap = (t) => lerp(300, 230, sm(c.cIn, c.cIn + 0.5, t));
  const relS = (t) => Math.max(senGap(t), SEN0 - SENV * (t - c.senIn) - (Wd(t) - Wd(c.senIn)));
  const senX = (t) => Wd(t) + relS(t);
  const walkSt = (ph, a = 1) => ({ legL: 17 * a * Math.sin(ph), legR: -17 * a * Math.sin(ph), bob: 6 * a * Math.abs(Math.sin(ph)), lean: 1.2 * a * Math.sin(ph) });
  const PH = (d) => d * (Math.PI / 75);   // one step per 75 units

  /* ================================================ VRELO BOSNE (sunny winter Sunday) ================================================ */
  const WATER = "#5FB7A6", WATER2 = "#4FA595", SNOW = "#F4F7F8", GRASS = "#9DB58A";
  const swan = (id, x, y, s = 1, f = 1) => `<g id="${id}" transform="translate(${x} ${y}) scale(${s * f} ${s})">${ell(0, 0, 58, 24, "#FFFFFF")}${path("M30 -6 Q46 -28 40 -60 Q38 -76 50 -80 Q62 -80 62 -70 L74 -66 L62 -62 Q52 -64 52 -52 Q54 -24 40 0Z", "#FFFFFF")}${path("M62 -70 L76 -66 L62 -62Z", "#E8742E")}${circ(55, -71, 3, INK)}${path("M-50 -4 Q-30 -30 0 -14Z", "#EEF1F2")}${ell(0, 18, 60, 6, "rgba(255,255,255,.35)")}</g>`;
  const duck = (id, x, y, s = 1) => `<g id="${id}" transform="translate(${x} ${y}) scale(${s})">${ell(0, 0, 30, 14, "#8A6A4A")}${circ(24, -14, 12, "#2E6B4E")}${path("M34 -16 L46 -12 L34 -9Z", "#E7C266")}${circ(27, -17, 2, INK)}${ell(0, 10, 32, 4, "rgba(255,255,255,.3)")}</g>`;
  const bareTree = (x, y, h, col = "#6E5A4A", w = 22) => { const b = (x0, y0, a, L, wd) => { const x1 = x0 + Math.sin(a) * L, y1 = y0 - Math.cos(a) * L; return line(`M${f1(x0)} ${f1(y0)} L${f1(x1)} ${f1(y1)}`, col, wd); };
    let s = line(`M${x} ${y} L${x} ${y - h}`, col, w); [[-0.5, 0.45], [0.45, 0.55], [-0.25, 0.75], [0.3, 0.85], [-0.6, 0.62], [0.65, 0.4]].forEach(([a, k], i) => { s += b(x, y - h * k, a, h * 0.42, w * 0.45); s += b(x + Math.sin(a) * h * 0.3, y - h * k - Math.cos(a) * h * 0.3, a * 1.6 + (i % 2 ? 0.3 : -0.3), h * 0.2, w * 0.25); }); return s; };
  /* the plane trees of the alley: a mottled trunk (cream / grey-green patches), bare crown */
  const plane = (x, y, h, w = 46) => { let s = rect(x - w / 2, y - h, w, h, "#C9C3A8", w / 2.4); [[-0.3, 0.2, 16], [0.25, 0.4, 13], [-0.15, 0.62, 15], [0.2, 0.8, 11]].forEach(([dx, k, r]) => (s += ell(x + dx * w, y - h * k, r, r * 1.6, "#8E9A7A"))); return s + bareTree(x, y - h + 20, h * 0.55, "#A09A82", w * 0.5); };
  function backdrop(x0, x1) {
    let s = rect(x0, -2200, x1 - x0, 2900, "#CFE6F2") + circ(x0 + 900, -760, 90, "#FFF4D6");
    /* far wooded hills with snow on top (Igman) */
    let d = `M${x0} 120`; for (let x = x0; x <= x1; x += 200) d += ` Q${x + 100} ${-80 - 60 * Math.sin(x * 0.004)} ${x + 200} ${40 + 30 * Math.cos(x * 0.006)}`; s += path(d + ` V700 H${x0}Z`, "#7F9C86");
    let d2 = `M${x0} 260`; for (let x = x0; x <= x1; x += 260) d2 += ` Q${x + 130} ${120 - 50 * Math.cos(x * 0.005)} ${x + 260} ${230}`; s += path(d2 + ` V700 H${x0}Z`, "#94AE8E");
    return s;
  }
  function farBank(x0, x1) {   // Z 1500: the opposite bank: bare trees, a snowy meadow line, the water
    let s = rect(x0, 360, x1 - x0, 140, GRASS) + rect(x0, 350, x1 - x0, 22, SNOW);
    for (let x = x0 + 40; x < x1; x += 170) s += bareTree(x + ((x * 7) % 60), 380, 300 + ((x * 13) % 120), "#7C6A58", 16);
    s += rect(x0, 480, x1 - x0, 400, WATER);
    for (let x = x0; x < x1; x += 140) s += rect(x + ((x * 3) % 50), 540 + ((x * 11) % 160), 70, 6, "rgba(255,255,255,.35)", 3);
    return s;
  }
  /* Z 1180: the near water + the swans / ducks (they drift) */
  const nearWater = (x0, x1) => rect(x0, 400, x1 - x0, 500, WATER2) + Array.from({ length: Math.ceil((x1 - x0) / 180) }, (_, i) => rect(x0 + i * 180 + ((i * 37) % 80), 470 + ((i * 53) % 220), 90, 7, "rgba(255,255,255,.3)", 3)).join("");
  /* the wooden bridge: deck = planks at the people's depth; a railing behind them (Z 1040) and the near rail in front (Z 900) */
  const BR = { x0: -1400, x1: 1150 };
  const railing = (x0, x1, y = 640, h = 170, col = "#8A5E3A") => { let s = rect(x0, y - h, x1 - x0, 20, col, 8) + rect(x0, y - h * 0.55, x1 - x0, 14, col, 6); for (let x = x0; x <= x1; x += 160) s += rect(x - 10, y - h - 8, 20, h + 8, "#7A5234", 6); return s; };
  /* the alley path (gravel + snow edges) from the bridge end on; plane trees each side; the bench (the same one as next Sunday) */
  const BX = 2350;
  const bench = (x, y = 640) => rect(x - 190, y - 150, 380, 22, "#9A6B43", 8) + rect(x - 190, y - 118, 380, 22, "#9A6B43", 8) + rect(x - 196, y - 76, 392, 26, "#B07A4C", 8) + rect(x - 170, y - 54, 20, 54, "#3A3F45", 5) + rect(x + 150, y - 54, 20, 54, "#3A3F45", 5) + rect(x - 176, y - 150, 16, 100, "#3A3F45", 5) + rect(x + 160, y - 150, 16, 100, "#3A3F45", 5);
  W.SET.vrelo = () => {
    const X0 = -1800, X1 = 5200, L = [];
    L.push({ Z: 3200, html: svgAt(X0 * 2, -2200, (X1 - X0) * 2.6, 2900, backdrop(X0 * 2, X1 * 2.2)) });
    L.push({ Z: 1500, html: svgAt(X0, 300, X1 - X0, 700, farBank(X0, X1)) });
    L.push({ Z: 1180, html: svgAt(X0, 380, BR.x1 - X0 + 200, 600, nearWater(X0, BR.x1 + 200) + swan("sw0", -300, 560, 1.1, 1) + swan("sw1", 200, 640, 0.95, -1) + duck("du0", 600, 600, 1.2) + duck("du1", 760, 650, 1.0)) });
    /* the alley side: a snowy bank, plane trees behind the path, the bench */
    L.push({ Z: 1080, html: svgAt(BR.x1 - 50, 0, X1 - BR.x1 + 100, 700, rect(BR.x1, 470, X1 - BR.x1, 200, "#B9C9A6") + rect(BR.x1, 460, X1 - BR.x1, 18, SNOW) + Array.from({ length: 16 }, (_, i) => plane(BR.x1 + 140 + i * 260, 520, 520 + (i % 3) * 60)).join("")) });
    L.push({ Z: 1040, html: svgAt(BR.x0 - 40, 380, BR.x1 - BR.x0 + 80, 300, railing(BR.x0, BR.x1)) + svgAt(BX - 220, 400, 440, 260, bench(BX)) });
    /* the ground at the people's depth: bridge planks, then the gravel path */
    L.push({ Z: 1001, html: svgAt(BR.x0, 600, X1 - BR.x0, 800, planks(640, 1400, 640, { vx: 0, tones: ["#B07A4C", "#A46F43", "#BC8556", "#9C6A40"], ln: "#7A5234" }).replace(/<rect x="-5000"/, `<rect x="${BR.x0}"`) + rect(BR.x1, 600, X1 - BR.x1, 800, "#D8CDB8") + rect(BR.x1, 600, X1 - BR.x1, 14, SNOW) + Array.from({ length: 60 }, (_, i) => circ(BR.x1 + 40 + i * 70 + ((i * 29) % 40), 680 + ((i * 47) % 600), 5, "#BFB39C")).join("")) });
    L.push({ Z: 1012, html: P2.el("cura", LK.cura, 0, FY) });
    L.push({ Z: 1004, html: P2.el("sen", LK.senad, 0, FY) + svgAt(-400, 0, 800, 900, zArm("sA", LK.senad.shirt, S.c, 30)) });
    L.push({ Z: 1000, html: P2.el("ken", LK.kenanW, 0, FY) + svgAt(-400, 0, 800, 900, `<path id="kUA" d="M0 0" stroke="${LK.kenanW.shirt}" stroke-width="30" stroke-linecap="round" fill="none" opacity="0"/>${zArm("kA", LK.kenanW.shirt, S.b, 30)}<g id="kPh" opacity="0">${rect(-24, -44, 48, 88, INK, 9)}<rect id="kPhS" x="-20" y="-40" width="40" height="80" rx="6" fill="#3B4C66"/></g><g id="kBz" opacity="0">${line("M-30 -18 L-44 -24 M-30 0 L-48 0 M-30 18 L-44 24 M30 -18 L44 -24 M30 0 L48 0 M30 18 L44 24", INK, 5)}</g>`) });
    /* the near railing (in front, only on the bridge) + passing foreground trunks in the alley */
    L.push({ Z: 860, html: svgAt(BR.x0 - 40, 500, BR.x1 - BR.x0 + 80, 500, rect(BR.x0, 840, BR.x1 - BR.x0, 26, "#7A5234", 8)) + svgAt(BR.x1, -400, 3000, 1600, [0, 1, 2].map((i) => plane(BR.x1 + 700 + i * 900, 1100, 1400, 90)).join("")) });
    return L;
  };

  /* ================================================ BENCH (next Sunday) ================================================ */
  const BXS = 70;   // Round 2: they sit closer (was ±95), so the tighter frame keeps both faces
  W.SET.bench = () => [
    { Z: 3200, html: svgAt(-3000, -2200, 6000, 2900, backdrop(-3000, 3000)) },
    { Z: 1500, html: svgAt(-1800, 300, 3600, 700, farBank(-1800, 1800)) },
    { Z: 1180, html: svgAt(-1400, 380, 2800, 600, nearWater(-1400, 1400) + swan("sw2", 250, 560, 1.15, -1) + swan("sw3", -200, 470, 0.8, 1) + duck("du2", 330, 470, 0.9)) },
    { Z: 1040, html: svgAt(-1400, 380, 2800, 300, railing(-1400, 1400, 640, 150, "#8A5E3A")) },
    { Z: 1010, html: svgAt(-400, 400, 800, 300, bench(0) ) },
    { Z: 1001, html: svgAt(-2000, 600, 4000, 800, rect(-2000, 600, 4000, 800, "#D8CDB8") + rect(-2000, 600, 4000, 14, SNOW) + Array.from({ length: 40 }, (_, i) => circ(-1500 + i * 80 + ((i * 29) % 40), 680 + ((i * 47) % 500), 5, "#BFB39C")).join("")) },
    { Z: 1000, html: P2.el("curaB", LK.cura, -BXS, FY) + P2.el("kenB", LK.kenanW, BXS, FY) + svgAt(-400, 400, 800, 300, `${[-BXS, BXS].map((x, i) => [-1, 1].map((sx) => rect(x + (sx < 0 ? -36 : 6), 552, 30, 84, i ? LK.kenanW.pants : LK.cura.pants, 12) + ell(x + (sx < 0 ? -21 : 21), 638, 21, 10, "#1c1c1c")).join("")).join("")}`) },
    /* the phone face down on the bench seat between them (the back: dark, the camera bump) */
    { Z: 996, html: svgAt(-120, 500, 240, 120, `<g id="bPh">${rect(-6, 552, 70, 16, "#1E2024", 5)}${rect(2, 548, 22, 6, "#2C2F35", 3)}</g>`) },
  ];

  /* ================================================ MIRZA (his sofa, the evening; the TV with a game) ================================================ */
  const HM = Z.held.mir, MX = 0;
  const mC = CC(HM.k, MX, HEADY(FY, SIT), HM.head[0], HM.head[1]);
  const worldY = (C, sy, k) => C.y + (sy - 960 - (C.oy || 0)) / k, worldX = (C, sx, k) => C.x + (sx - 540) / k;
  const room = (wall, extra) => rect(-1600, -1600, 3200, 2600, wall) + rect(-1600, 600, 3200, 600, "#6B5A4C") + extra;
  /* Round 2: Mirza's own lived-in room: the sofa back low behind his shoulders (cushions, seams), the wall above it: the TV with a
     football game on (top right, above his phone), a window at dusk (top left), a shelf with the console + a plant, a poster with no
     text; the headphones round his neck. Nothing reaches the top edge as a stray fragment. */
  W.SET.mirza = () => {
    const ay = worldY(mC, 1404, HM.k), ax0 = worldX(mC, 470, HM.k);
    const pitch = (x, y, w, h) => rect(x, y, w, h, "#3E9A55") + Array.from({ length: 6 }, (_, i) => rect(x + i * w / 6, y, w / 12, h, "rgba(255,255,255,.07)")).join("") +
      `<rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" fill="none" stroke="#E8F4EA" stroke-width="3"/>` + line(`M${x + w / 2} ${y + 8} V${y + h - 8}`, "#E8F4EA", 3) + `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * 0.16}" fill="none" stroke="#E8F4EA" stroke-width="3"/>` +
      [[0.3, 0.4, "#C8343B"], [0.42, 0.62, "#C8343B"], [0.58, 0.35, "#F2EFE6"], [0.7, 0.58, "#F2EFE6"], [0.36, 0.7, "#C8343B"], [0.64, 0.46, "#F2EFE6"]].map(([u, v, col]) => circ(x + u * w, y + v * h, 5, col)).join("") + circ(x + 0.52 * w, y + 0.5 * h, 3.5, "#FFFFFF") +
      rect(x + 10, y + 10, 64, 16, "rgba(0,0,0,.55)", 3) + rect(x + 14, y + 14, 12, 8, "#C8343B", 1) + rect(x + 48, y + 14, 12, 8, "#3E7CC0", 1);
    return [
      { Z: 1300, html: svgAt(-1600, -1600, 3200, 2600, room("#E4DCCD",
        rect(-1600, 470, 3200, 14, "#CDBFA8") +                                                                     // the skirting behind the sofa
        rect(-230, -92, 220, 196, "#F4EEE2", 8) + rect(-218, -80, 196, 172, "#2E3F70") + rect(-218, 10, 196, 82, "#C9785A") + path("M-218 50 Q-160 22 -100 44 Q-60 30 -22 40 V92 H-218Z", "#3B3550") + line("M-120 -80 V92 M-218 10 H-22", "#F4EEE2", 8) +   // the window at dusk
        rect(92, -80, 280, 172, "#0F1115", 12) + pitch(102, -70, 260, 152) + rect(204, 92, 56, 20, "#2A2A2E") +   // the TV with the game on
        rect(-226, 176, 216, 12, "#7A5234", 4) + rect(-212, 152, 70, 24, "#1E1F24", 6) + rect(-136, 144, 24, 32, "#C8343B", 3) + rect(-108, 150, 20, 26, "#E7C266", 3) + rect(-70, 140, 32, 36, "#B07A4C", 8) + circ(-54, 128, 19, "#4E8F6E") + circ(-66, 117, 12, "#5FA37E"))) },   // a shelf: the console, books, a plant
      { Z: 1030, html: svgAt(-800, 200, 1600, 900, rect(-640, 448, 1160, 420, "#6E58A0", 44) + rect(-610, 456, 520, 150, "#7C66B0", 40) + rect(-70, 456, 560, 150, "#7C66B0", 40) + line("M-80 470 V600", "rgba(0,0,0,.14)", 6) + rect(-640, 600, 1160, 260, "#6E58A0", 30)) },   // the sofa back: two back cushions
      { Z: 1000, html: P2.el("mir", LK.mirza, MX, FY) },
      { Z: 999, html: svgAt(-200, 300, 400, 300, `<g id="mirHP">${ell(-44, 462, 15, 19, "#2B2B30")}${ell(44, 462, 15, 19, "#2B2B30")}${ell(-44, 462, 8, 11, "#3FA37A")}${ell(44, 462, 8, 11, "#3FA37A")}</g>`) },   // the headphones round his neck
      { Z: 990, html: svgAt(-300, 200, 900, 800, rect(ax0, ay, 360, 500, "#7C66B0", 36) + rect(ax0, ay, 360, 60, "#8A74BE", 30) + rect(-420, 560, 840, 300, "#6E58A0", 30)) },   // the armrest under his elbow, the seat cushion
    ];
  };
  /* ================================================ SOFA (Kenan at home, Sunday evening) ================================================ */
  /* Round 6 (owner): no over-the-shoulder view. Kenan faces us on his sofa, the phone held out beside his head: Mirza's approved framing
     (same camera mC, same hand rig), his own room: dusk window with curtains, a framed print, the floor lamp on, a blue sofa. */
  W.SET.sofa = () => {
    const ay = worldY(mC, 1404, HM.k), ax0 = worldX(mC, 470, HM.k);
    return [
      { Z: 1300, html: svgAt(-1600, -1600, 3200, 2600, room("#66708F",
        ell(330, 40, 230, 220, "rgba(255,214,150,.14)") + ell(330, 40, 130, 130, "rgba(255,214,150,.16)") +
        rect(-206, -92, 196, 220, "#E9E1CF", 8) + rect(-194, -80, 172, 90, "#2E3F70") + rect(-194, 10, 172, 50, "#6A5F8E") + rect(-194, 60, 172, 56, "#E39A62") +
        path("M-194 84 Q-150 60 -110 76 Q-60 56 -22 74 V116 H-194Z", "#3B3550") + [[-180, 98], [-160, 90], [-136, 102], [-112, 92], [-90, 104], [-66, 90], [-44, 100]].map(([x, y]) => circ(x, y, 2.6, "#FFD98A")).join("") +
        circ(-60, -46, 12, "#F6E3A8") + line("M-108 -80 V116 M-194 10 H-22", "#E9E1CF", 7) +
        rect(-236, -104, 44, 270, "#9C4F40", 6) + rect(-24, -104, 40, 270, "#9C4F40", 6) + rect(-250, -112, 280, 9, "#3A3330", 4) +   // curtains + rod
        rect(84, -72, 130, 108, "#C9A97A", 5) + rect(94, -62, 110, 88, "#F2EFE6") + path("M94 26 L128 -22 L150 2 L172 -34 L204 26Z", "#4E8F6E") + circ(182, -44, 8, "#E8742E") +   // a framed print
        rect(326, 20, 10, 700, "#2B2B30", 5) + path("M292 -62 L370 -62 L386 24 L276 24Z", "#F2D6A2") + ell(331, 24, 55, 6, "#FFF1CE"))) },   // the floor lamp, on
      { Z: 1030, html: svgAt(-800, 200, 1600, 900, rect(-640, 448, 1160, 420, "#3C5A6E", 44) + rect(-610, 456, 520, 150, "#527690", 40) + rect(-70, 456, 560, 150, "#527690", 40) + line("M-80 470 V600", "rgba(0,0,0,.14)", 6) + rect(-640, 600, 1160, 260, "#3C5A6E", 30)) },
      { Z: 1000, html: P2.el("kenS", LK.kenan, MX, FY) },
      { Z: 990, html: svgAt(-300, 200, 900, 800, rect(ax0, ay, 360, 500, "#527690", 36) + rect(ax0, ay, 360, 60, "#5F86A2", 30) + rect(-420, 560, 840, 300, "#46677D", 30)) },   // the armrest under his elbow, the seat cushion
    ];
  };
  /* ================================================ ADNAN (his kitchen) · TARIK (his room) ================================================ */
  W.SET.adnan = () => [
    { Z: 1300, html: svgAt(-1600, -1600, 3200, 2600, room("#EFE6D2", Array.from({ length: 40 }, (_, i) => rect(-900 + (i % 10) * 90, 200 + Math.floor(i / 10) * 60, 84, 54, "#FFFFFF", 4)).join("") + rect(-1000, 440, 1300, 40, "#B07A4C") + rect(-700, 360, 70, 80, "#C8343B", 10) + rect(300, -300, 380, 380, "#A9CFE0", 8) + line("M300 -110 H680 M490 -300 V80", "#FFFFFF", 14))) },
    { Z: 1000, html: P2.el("adn", LK.adnan, 0, FY) },
  ];
  W.SET.tarik = () => [
    { Z: 1300, html: svgAt(-1600, -1600, 3200, 2600, room("#C9D6CF", rect(-760, -260, 260, 360, "#2E3A5C", 6) + txt(-630, -60, 60, "#E7C266", "23") + rect(-420, -200, 300, 220, "#F2EFE6", 6) + rect(-400, -180, 260, 180, "#3FA37A") + rect(260, 160, 420, 260, "#3A3F45", 10) + rect(300, 120, 340, 40, "#2B2F35", 8))) },
    { Z: 1000, html: P2.el("tar", LK.tarik, 0, FY) },
  ];

  /* ================================================ the camera ================================================ */
  const HY = HEADY(FY);
  const SH = {
    two: (t) => CC(2.85, Wd(t) + 20, HY, 540, 930),
    twoC: (t) => CC(3.1, Wd(t) + 15, HY, 540, 950),   // closer when she stops (★)
    alley: (t) => CC(2.2, Wd(t) + 150, HY, 540, 860),
    /* Round 2: the alley in three framings (people big, heads + torsos fill the frame, bubbles beside the heads) */
    alA: (t) => CC(lerp(2.7, 2.82, sm(c.wide + 0.7, c.kIn, t)), Wd(t) + 165, HY, 540, 860),   // Senad comes in + "E, Kenane!" (slow push)
    alB: (t) => CC(lerp(3.15, 3.24, sm(c.kIn + 0.45, c.cIn, t)), Wd(t) + 2, HY, 540, 860),      // Kenan's dry answer, the couple walks on
    alC: (t) => CC(2.7, Wd(t) + 80, HY, 540, 880),                                             // Senad crowds in after them; held through the dead stop
    /* Round 2: tighter (people ~46 % of the frame, little ground), Kenan left of centre so the phone he lifts sits right of his head */
    bench: CC(2.8, BXS, HEADY(FY, SIT), 560, 900), bench2: CC(2.86, BXS + 3, HEADY(FY, SIT), 560, 902),
  };
  /* the panels: Adnan / Tarik framed in a 640 px third (head left, the phone right); oy = the panel's centre offset */
  const PK = 2.4, PNL = (set, X, oy) => CC(PK, X, HEADY(FY), 250, 960 + oy - 10, oy);
  const glide = (A, B, t, a, b) => mixC(A, B, sm(a, b, t));
  const push = (A, B, t, t0, d = 0.32) => mixC(A, B, E(t0, t0 + d, t, eo));
  /* Mirza's framing moves as a whole into the top panel (lib/film.js moves his phone rig with the same screen transform) */
  const SPL = 0.36, splitQ = (t) => E(c.split, c.split + SPL, t, e3);
  const MT = (q) => ({ f: lerp(1, Z.held.panel.f, q), dx: lerp(0, Z.held.panel.dx, q), dy: lerp(0, Z.held.panel.dy, q) });
  W.MT = MT; W.splitQ = splitQ;
  const camT = (C, k, T) => { const f = T.f, k2 = k * f; return { x: C.x - (f * 540 + T.dx - 540) / k2, y: C.y - (f * (960 + (C.oy || 0)) + T.dy - 960 - (C.oy || 0)) / k2, z: 1000 - 1000 / k2, r: 0, oy: C.oy || 0 }; };
  /* Round 3: the three panels are ONE stack pushed up from below: Mirza's frame shrinks to the top third while the panels' top edges
     (b1 = Adnan's, b2 = Tarik's) ride up with it. Nothing is ever covered before its edge arrives. lib/film.js clips the phones on the same edges. */
  const edges = (t) => { const q = splitQ(t); return [1920 - 1280 * q, 1920 - 640 * q]; };
  W.edges = edges;
  function shot(t) {
    if (t < c.halt) return { s: "vrelo", C: SH.two(t) };
    if (t < c.wide) return { s: "vrelo", C: push(SH.two(t), SH.twoC(t), t, c.halt, 0.45) };
    if (t < c.kIn) return { s: "vrelo", C: mixC(SH.twoC(t), SH.alA(t), E(c.wide, c.wide + 0.7, t, e3)) };
    if (t < c.cIn) return { s: "vrelo", C: mixC(SH.alA(t), SH.alB(t), E(c.kIn, c.kIn + 0.45, t, e3)) };
    if (t < c.sofa) return { s: "vrelo", C: mixC(SH.alB(t), SH.alC(t), E(c.cIn, c.cIn + 0.45, t, e3)) };
    if (t < c.mir) return { s: "sofa", C: mC };
    if (t < c.split) return { s: "mirza", C: mC };
    if (t < c.bench) {
      const q = splitQ(t), Cm = camT(mC, HM.k, MT(q)), [b1, b2] = edges(t);
      const Ca = PNL("adnan", 0, 0), Ct = PNL("tarik", 0, 640);
      return { s: "mirza", C: Cm, views: [["mirza", Cm, `inset(0px 0px ${f1(1920 - b1)}px 0px)`], ["adnan", Object.assign({}, Ca, { oy: b1 - 640 }), `inset(${f1(b1)}px 0px ${f1(1920 - b2)}px 0px)`], ["tarik", Object.assign({}, Ct, { oy: b2 - 640 }), `inset(${f1(b2)}px 0px 0px 0px)`]] };
    }
    if (t < c.cta) return { s: "bench", C: glide(SH.bench, SH.bench2, t, c.bench, c.cta) };
    return { s: "bench", C: drift(SH.bench2, t, 1.2) };
  }
  /* note: PNL's oy shifts the projection; the panel's own oy offsets (slide-in) are added on top */
  const panelC = (base, extra) => Object.assign({}, base, { oy: (base.oy || 0) + extra });

  /* ================================================ poses ================================================ */
  const DMH = 140, DMH2 = 190;
  function poseVrelo(t, C0) {
    const wd = Wd(t), ph = PH(wd), v = vAt(t), a = clamp(v / 150, 0, 1.2);
    /* swans / ducks drift */
    setT("sw0", `translate(${f1(-300 + 20 * t)} 560) scale(1.1 1.1)`); setT("sw1", `translate(${f1(200 - 14 * t)} 640) scale(-0.95 0.95)`);
    setT("du0", `translate(${f1(600 + 26 * t)} ${f1(600 + 3 * Math.sin(t * 3))}) scale(1.2)`); setT("du1", `translate(${f1(760 + 18 * t)} 650) scale(1)`);
    /* the couple: Kenan right (his phone in his LEFT hand = screen right), she left, arm in arm (her right arm hooked in his right arm) */
    const kx = wd + 70, cx = wd - 75, w = walkSt(ph, a), w2 = walkSt(ph + Math.PI, a);
    /* her face, beat by beat: smile → the smile drops (a1) → looks at the phone, then at him (t1) → annoyed, slows (d1) → stops, flat stare (e1) */
    let cm = "smile", clook = 0, clookY = 0, chead = 0;
    if (t >= LS("a1")) cm = "flat";
    if (T0(t, LS("t1"), LS("t1") + 0.45)) { clook = 5; clookY = 4; chead = 4; }
    else if (T0(t, LS("t1") + 0.45, LS("d1"))) { clook = 5; chead = 6; }
    if (t >= LS("d1")) { cm = "bored"; clook = 5; chead = 5; }
    if (t >= c.halt) { cm = "stern"; clook = 5; chead = 7; }
    if (t >= c.go) { cm = "bored"; clook = 3; chead = 2; }
    if (t >= LS("s1")) { cm = "flat"; clook = 6; chead = 3; }
    if (t >= LS("s1") + 1.1) { cm = "bored"; clook = 6; chead = 5; }
    if (t >= c.okay) { cm = "smile"; clook = 5; chead = 6; }   // Round 2: she likes his answer
    if (t >= LS("s2")) { cm = "stern"; clook = 5; }
    if (t >= c.look) { cm = "stern"; clook = 6; clookY = 0; chead = 9; }
    pose("cura", Object.assign({ x: cx, mood: cm, look: clook, lookY: clookY, head: chead, blink: blinkS(t, 0.4, 0), armR: -26 }, w2));
    /* Kenan: phone up at his chest (left hand, screen right); glances down at each DM; locks + pockets it after "Ugasi to." */
    const pocketed = E(c.lock, c.lock + 0.35, t, e3);
    let km = "flat", klookY = 0, kheadY = 0, klook = 0;
    const lastDm = c.dm.filter((d) => t >= d).pop() ?? 0;
    if (t < c.lock) { const g = E(lastDm, lastDm + 0.15, t) * (1 - E(lastDm + 0.55, lastDm + 0.8, t)); klookY = 5 * g + 1; kheadY = 6 * g; klook = 3 * g; }
    if (t >= LS("e1") && t < c.lock) km = "disappointed";
    if (t >= LS("c1")) { klook = -4; klookY = 0; kheadY = 0; km = "flat"; }
    if (t >= c.pocket && t < c.pocket + 0.5) { klookY = 3; }
    if (t >= LS("s1")) { klook = 5; km = "flat"; }
    if (t >= LS("k1")) { klook = 6; km = "dead"; }
    if (t >= c.look) { klook = 0; km = "dead"; }
    const jolt = T0(t, c.pocket, c.pocket + 0.25) ? 2 * Math.sin((t - c.pocket) * 60) : 0;
    pose("ken", Object.assign({ x: kx + jolt, mood: km, look: klook, lookY: klookY, headY: kheadY, blink: blinkS(t, 1.3, 0), noR: 1, armL: 14 + 5 * Math.sin(ph) * clamp(a) }, w));
    /* Round 2: his left arm (screen right) holds the REAL phone (lib/film.js rig V: the proven hand + the lit lock screen with the DM
       banners) up at his chest; the upper arm (kUA) runs from his shoulder to the hand's round elbow. After "Ugasi to." the phone goes
       dark, down into the coat pocket; then the drawn arm (kA) with the hand at the pocket takes over. */
    const sh0 = W.shoulder(kx, FY, 1, w, 1), pk = [kx + 56, FY - 128 - w.bob];
    const SW = 0.105, P0 = [kx + 18, FY - 432 + 228 - w.bob], P1 = [pk[0] - 22, pk[1] - 52];
    const P = [lerp(P0[0], P1[0], pocketed), lerp(P0[1], P1[1], pocketed)], rot = lerp(-6, 4, pocketed);
    const ra = rot * Math.PI / 180, ox = SW * (110 + 0.62 * 150), oy = SW * (510 + 0.785 * 150);
    const elb = [P[0] + ox * Math.cos(ra) - oy * Math.sin(ra), P[1] + ox * Math.sin(ra) + oy * Math.cos(ra)];
    const rop = 1 - E(c.lock + 0.2, c.lock + 0.32, t);
    const kk = 1000 / (1000 - C0.z), [psx, psy] = W.proj(1000, P[0], P[1], C0);
    W.rigV = { t, on: rop > 0.001, x: psx, y: psy, s: SW * kk, rot, op: rop, lit: t < c.lock + 0.04, dm: c.dm, lock: c.lock };
    setA("kUA", "d", `M${f1(sh0[0])} ${f1(sh0[1])} L${f1(elb[0])} ${f1(elb[1])}`); setO("kUA", rop > 0.001 ? 1 : 0);
    if (t >= c.lock + 0.22) drawArm("kA", sh0, pk, 1, { need: 150, down: 1 }); else drawArm("kA", sh0, pk, 1, { off: 1 });
    setO("kPh", 0);
    const bz = T0(t, c.pocket, c.pocket + 0.45); setO("kBz", bz ? 1 : 0); if (bz) setT("kBz", `translate(${f1(pk[0])} ${f1(pk[1] + 10)}) scale(${(0.9 + 0.15 * Math.sin((t - c.pocket) * 50)).toFixed(3)})`);
    /* Senad: comes the other way, points at Kenan (s1), walks with them, points at his own neck (s2) */
    const on = t >= c.senIn, sx = senX(t), towards = relS(t) > senGap(t) + 0.5 && t < c.turn;
    /* Round 2: on "Samo ovdje malo" he hurries after them: longer, faster steps (phase integrated, no pop), leaning in */
    const hurry = Math.max(0, wd - Wd(c.cIn)), hq = sm(c.cIn, c.cIn + 0.3, t) * (1 - sm(c.stop, c.stop + 0.2, t));
    const sw = walkSt(towards ? PH(-sx + 40) : PH(wd + 0.35 * hurry + 40), (t >= c.stop ? 1 - E(c.stop, c.stop + 0.2, t) : 1) * (1 + 0.25 * hq));
    sw.lean = (sw.lean || 0) - 3 * hq; sw.armR = 6 * Math.sin(towards ? PH(-sx + 40) : PH(wd + 0.35 * hurry + 40)) * (t >= c.stop ? 1 - E(c.stop, c.stop + 0.2, t) : 1);
    let sm2 = "grin", sl = -6, sArmL = 0, sNeck = 0, sHead = 0;
    if (t >= c.point && t < LS("k1") + 0.3) sArmL = E(c.point, c.point + 0.18, t, eo);
    if (t >= LS("k1")) { sm2 = "hopeful"; }
    if (t >= c.neck) { sNeck = E(c.neck, c.neck + 0.2, t, eo); sHead = 8 * sNeck; sm2 = "hopeful"; }
    pose("sen", Object.assign({ on, x: sx, mood: sm2, look: sl, blink: blinkS(t, 2.1, c.senIn), noL: sArmL > 0 || sNeck > 0 ? 1 : 0, head: sHead }, sw));
    const ss = W.shoulder(sx, FY, 1, sw, 0);
    if (on && sArmL > 0) drawArm("sA", ss, [lerp(ss[0] + 10, ss[0] - 112, sArmL), lerp(ss[1] + 120, ss[1] - 30, sArmL)], 0, { need: 150 });
    else if (on && sNeck > 0) drawArm("sA", ss, [lerp(ss[0] + 10, sx + 22, sNeck), lerp(ss[1] + 120, FY - 432 + 172 - sw.bob, sNeck)], 0, { need: 150, down: 1 });
    else drawArm("sA", ss, ss, 0, { off: 1 });
  }
  function poseBench(t) {
    setT("sw2", `translate(${f1(262 - 14 * (t - c.bench))} 560) scale(-1.15 1.15)`); setT("sw3", `translate(${f1(-230 + 10 * (t - c.bench))} 470) scale(0.8 0.8)`); setT("du2", `translate(${f1(318 - 18 * (t - c.bench))} ${f1(478 + 3 * Math.sin(t * 3))}) scale(-0.9 0.9)`);
    const br = Math.sin(t * 2.2) * 2;
    const up = t >= c.lift && t < c.flipD + 0.05;
    pose("curaB", { sit: SIT, noLegs: 1, x: 0, bob: br, mood: "smile", look: t < LS("c2") + 0.4 ? 6 : 8, lookY: t < LS("c2") + 0.4 ? 3 : 0, head: 5, blink: blinkS(t, 0.6, c.bench), armR: 20 });
    const lk = up && t < c.smirk;   // he reads it, then turns to her with the smirk
    pose("kenB", { sit: SIT, noLegs: 1, x: 0, bob: br * 0.8, mood: t >= c.smirk ? "smirk" : "flat", look: lk ? 7 : -4, lookY: lk ? 1 : 0, head: lk ? 4 : 0, blink: blinkS(t, 1.7, c.bench), noR: up ? 1 : 0, armL: 12 });
    setO("bPh", up ? 0 : 1);
  }
  function poseSofa(t) {
    pose("kenS", { sit: SIT, noLegs: 1, noL: 1, mood: t >= c.toast ? "smirk" : "flat", look: 5, lookY: -1, head: 3, bob: Math.sin(t * 2) * 1.5, blink: blinkS(t, 0.8, c.sofa) });
  }
  function poseMirza(t) {
    const smile = t >= c.done;
    const mb = Math.sin(t * 2) * 1.5;
    pose("mir", { sit: SIT, noLegs: 1, noL: 1, mood: smile ? "smile" : t >= LS("n2") + 0.4 ? "flat" : "flat", look: 5, lookY: -1, head: 3, bob: mb, blink: blinkS(t, 0.9, c.mir) });
    setT("mirHP", `translate(0 ${f1(-mb)})`);
  }
  function poseAdnan(t) { pose("adn", { noL: 1, mood: t >= c.doneA ? "smile" : "flat", look: 5, lookY: -1, head: 3, bob: Math.sin(t * 2.3) * 1.5, blink: blinkS(t, 1.1, c.split) }); }
  function poseTarik(t) { pose("tar", { noL: 1, mood: t >= c.doneT ? "smile" : "flat", look: 5, lookY: -1, head: 3, bob: Math.sin(t * 2.1) * 1.5, blink: blinkS(t, 2.3, c.split) }); }

  /* ================================================ the DM cards (screen space, next to Kenan's head; max 3, newest lowest) ================================================ */
  const DMS = Z.dms, esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const dmL = DMS.map(([, m]) => { if (m.length <= 20) return [m]; const k = m.indexOf(", ") > 0 ? m.indexOf(", ") + 1 : m.lastIndexOf(" ", Math.ceil(m.length / 2)); return [m.slice(0, k).trim(), m.slice(k).trim()]; });
  const dmHt = dmL.map((l) => (l.length > 1 ? DMH2 : DMH));
  const dmW = DMS.map(([n], i) => Math.round(172 + Math.max(n.length * 25, ...dmL[i].map((x) => x.length * 27.5))));
  function dmBuild() {
    byId("dmL").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible"><defs><filter id="dmsh" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity=".25"/></filter></defs>` +
      DMS.map(([n, m, col], i) => { const w = dmW[i], h = dmHt[i], y0 = -h / 2; return `<g id="dmc${i}" opacity="0"><g id="dmi${i}">${rect(-w / 2, y0, w, h, "#FFFFFF", 40, 'filter="url(#dmsh)"')}${circ(-w / 2 + 74, y0 + 75, 48, col)}<text x="${-w / 2 + 74}" y="${y0 + 93}" font-family="Inter" font-weight="700" font-size="48" fill="#fff" text-anchor="middle">${esc(n[0])}</text><text x="${-w / 2 + 146}" y="${y0 + 58}" font-family="Inter" font-weight="700" font-size="36" fill="#141414">${esc(n)}</text>${dmL[i].map((ln, k) => `<text x="${-w / 2 + 146}" y="${y0 + 112 + k * 56}" font-family="Inter" font-weight="600" font-size="46" fill="#30343A">${esc(ln)}</text>`).join("")}</g></g>`; }).join("") + `</svg>`;
  }
  function dmAt(t) {
    const show = t < c.lock + 0.1;
    const h = W.proj(1000, Wd(t) + 70, HY - 84, shot(t).C);
    for (let i = 0; i < DMS.length; i++) {
      const a = c.dm[i], n = c.dm.filter((d) => t >= d).length, pos = n - 1 - i;   // 0 = newest
      const on = show && t >= a && pos < 3;
      setO(`dmc${i}`, on ? +(pos === 2 && n > 3 && false ? 0.9 : 1) : 0);
      if (!on) continue;
      /* the stack: newest at the bottom (just above his head), older ones pushed up; each move eased over 0.16 s */
      const lift = c.dm.slice(i + 1).filter((d) => t >= d).map((d) => E(d, d + 0.16, t, eo)).reduce((s, x) => s + x, 0);
      /* the stack above his head: each newer card pushes this one up by the newer card's height */
      const up = c.dm.slice(i + 1).map((d, k) => E(d, d + 0.16, t, eo) * (dmHt[i + 1 + k] / 2 + dmHt[i + 1 + k] / 2 + 20)).reduce((s2, x2) => s2 + x2, 0);
      const w = dmW[i], x = clamp(h[0] - 60, 100 + w / 2, 980 - w / 2), y = h[1] - 96 - dmHt[i] / 2 - up;
      const sc = i === 0 && a === 0 ? 1 : 0.85 + 0.15 * E(a, a + 0.12, t, eo), op = i === 0 && a === 0 ? 1 : clamp((t - a) / 0.05 + 0.3);
      setT(`dmc${i}`, `translate(${f1(x)} ${f1(y)})`); setT(`dmi${i}`, `scale(${sc.toFixed(3)})`); setO(`dmc${i}`, +(op * (1 - E(c.lock, c.lock + 0.1, t))).toFixed(2));
    }
  }

  /* ================================================ bubbles + heads ================================================ */
  const bubbles = [
    { a: LS("c1") - 0.05, b: c.pocket + 0.3, who: "curaV", lines: ["Ugasi to."] },
    { a: LS("s1") - 0.05, b: LS("k1") - 0.02, who: "senV", lines: ["E, Kenane! Imaš", "mašinicu u autu?"], fx: 1 },
    { a: LS("k1") - 0.02, b: LS("s2") - 0.02, who: "kenV", lines: ["Nedjelja je, brate,", "odmaram."], fx: 1 },
    { a: LS("s2") - 0.02, b: c.sofa, who: "senV", lines: ["A samo malo ovdje,", "vidiš?"], fx: 1 },
    { a: LS("m2") - 0.05, b: c.split, who: "mirH", lines: ["Onda ponedjeljak u 9."], top: 320 },
    { a: LS("a2") - 0.05, b: LS("t2") - 0.05, who: "adnH", lines: ["Pola 10."], top: 700 },
    { a: LS("t2") - 0.05, b: c.bench, who: "tarH", lines: ["10."], top: 1340 },
    { a: LS("c2") - 0.05, b: LS("k2") - 0.02, who: "curaB", lines: ["Kako je lijepo kad", "više ne zvoni."] },
    { a: LS("k2") - 0.02, b: c.cta, who: "kenB", lines: ["Ne radi nedjeljom."] },
  ];
  const heads = {
    curaV: (t) => ({ Zl: 1012, x: Wd(t) - 75, y: HY - 40 }),
    kenV: (t) => ({ Zl: 1000, x: Wd(t) + 70, y: HY - 40 }),
    senV: (t) => ({ Zl: 1004, x: senX(t), y: HY - 40 }),
    mirH: () => ({ Zl: 1000, x: MX, y: HEADY(FY, SIT) - 60, C: mC }),
    adnH: () => ({ Zl: 1000, x: 0, y: HY - 60, C: PNL("adnan", 0, 0) }),
    tarH: () => ({ Zl: 1000, x: 0, y: HY - 60, C: PNL("tarik", 0, 640) }),
    curaB: () => ({ Zl: 1000, x: -BXS, y: HEADY(FY, SIT) - 50 }),
    kenB: () => ({ Zl: 1000, x: BXS, y: HEADY(FY, SIT) - 50 }),
  };
  const init = () => { dmBuild(); (window.__frameHooks = window.__frameHooks || []).push(dmAt); };
  return { sets: [["vrelo"], ["bench"], ["sofa"], ["mirza"], ["adnan"], ["tarik"]], shot, pose: { vrelo: poseVrelo, bench: poseBench, sofa: poseSofa, mirza: poseMirza, adnan: poseAdnan, tarik: poseTarik }, bubbles, heads, sharp: [[0, 999]], init };
};
