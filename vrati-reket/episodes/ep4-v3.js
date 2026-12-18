/* episodes/ep4.js: "Vrati reket" · PART 4, the SEASON 1 FINALE, V3 (episodes/ep4-SCRIPT.md "# V3: NEW STORY", owner 2026-12-18).
   Two normal days → the live (4 viewers, tips of 1 KM) → the clippers die mid-cut, the client walks out with half a haircut →
   FALI 3.600 → he runs (the basement window at night) → DAN 14: the bad guys at the front door, Mama: "Nema ga.", they carry
   everything out past her → behind the garages: mama's message gives him away → "Nije ti to trebalo." → black, thuds →
   DAN 15 the trg: white briefs, bruises, everyone filming → NIJE VRAĆENO → his eyes: "Ovo im nije trebalo." → SEZONA 1 GOTOVA.
   V2 is kept in episodes/ep4-v2.js (not loaded). Voices: free edge-tts stand-ins only (assets/vo-takes/edge/e4*.mp3). */
Object.assign(window.Z, {
  voice: Object.assign({}, window.Z.voice, {
    map: Object.fromEntries(["e4n1", "e4n10", "e4t1", "e4n6", "e4n7", "e4k1", "e4n11", "e4t10", "e4b9", "e4m2", "e4b10", "e4b11", "e4t11", "e4n12"].map((id) => [id, `edge/${id}`])),
    tempo: Object.assign({}, window.Z.voice.tempo, { klijent: 1.12, tarikC: 1.0 }),
  }),
  vo: [
    { id: "e4n1", who: "tarikN", gap: 0.22, say: "Sedamdeset tri posto za lajv. I sto četrdeset tri marke bakšiša.", squeeze: { maxPause: 0.3, keep: 0.24 } },
    { id: "e4n10", who: "tarikN", gap: 0.12, say: "Još dva dana po četiristo. Pa lajv.", squeeze: { maxPause: 0.3, keep: 0.26 } },
    /* DAN 11, 00:00: through the phone, he presses LIVE */
    { id: "e4t1", who: "tarik", gap: 1.05, say: "Dvadeset četiri sata. Ne spavam.", squeeze: { maxPause: 0.22, keep: 0.18 } },
    { id: "e4n6", who: "tarikN", gap: 0.4, say: "Lajv gleda četvero ljudi. Jedno ti je mama.", squeeze: { maxPause: 0.3, keep: 0.26 } },
    { id: "e4n7", who: "tarikN", gap: 0.45, say: "Bakšiš: jedna marka. Dvije. Pedeset feninga.", squeeze: { maxPause: 0.42, keep: 0.38 } },
    /* 15:00, 38 viewers: mid-cut the clippers spark and die, half a head */
    { id: "e4k1", who: "klijent", gap: 2.1, say: "Ja idem." },
    /* he throws the cape off and walks out · the viewers drop · the live ends */
    { id: "e4n11", who: "tarikN", gap: 1.25, say: "Tri dana do roka. Fali tri i po hiljade.", squeeze: { maxPause: 0.3, keep: 0.26 } },
    /* night: the bag */
    { id: "e4t10", who: "tarik", gap: 0.6, say: "Ja bježim." },
    /* the basement window · DAN 14: the knock, Mama opens */
    { id: "e4b9", who: "bad1", gap: 3.9, say: "Dobar dan. Gdje je Tarik?", squeeze: { maxPause: 0.3, keep: 0.26 } },
    { id: "e4m2", who: "mama", gap: 0.3, say: "Nema ga." },
    { id: "e4b10", who: "bad1", gap: 0.35, say: "Onda uzimamo ovo." },
    /* the carry-out past her · behind the garages: the steps pass, the ping, they turn */
    { id: "e4b11", who: "bad1", gap: 7.15, say: "Nije ti to trebalo." },
    /* black, thuds · DAN 15 the trg · fade to black · his eyes */
    { id: "e4t11", who: "tarikC", gap: 6.6, say: "Ovo im nije trebalo." },
    { id: "e4n12", who: "tarikN", gap: 1.0, say: "Sezona jedan je gotova. Šta da Tarik radi u sezoni dva? Pišite u komentar.", squeeze: { maxPause: 0.24, keep: 0.2 } },
  ],
  /* dead stop at the die; the track only comes back (quiet) under the end card */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["die", "card"]], endFade: "card", endFadeLen: 0.05, endGain: 0.3 } }),

  recap: { kicker: "VI STE IZABRALI", a: { tag: "B", main: "Šišaj 24 sata na lajvu" }, pct: "73 %" },
  /* 5.034 − 143 = 4.891 · 2 × 400 → 4.091 (DAN 10) · the live day 491 (cuts + tips, as the counter) → 3.600 · never paid */
  money: { d0: 5034, tips: 4891, d10: 4091, fali: 3600 },

  cues: (L) => {
    const c = {};
    /* 1 the recap */ c.rec = 0; c.hud = 0.1; c.stamp = L.s("e4n1") + 0.46; c.recOut = L.s("e4n1") + 1.48;   /* edge times numbers badly: offsets measured with Whisper (v1) */
    c.coin0 = L.s("e4n1") + 1.78; c.coin1 = L.e("e4n1") - 0.1;
    c.coins = Array.from({ length: 30 }, (_, i) => c.coin0 + (c.coin1 - c.coin0) * Math.pow(i / 29, 0.9)); c.dings = c.coins.filter((_, i) => i % 3 === 0).map((x) => x + 0.28);
    /* 2 two days (DAN 9, DAN 10), two clients each, one steady camera */
    c.mont = L.s("e4n10") - 0.12; c.mEnd = L.e("e4n10") - 0.05; const md = (c.mEnd - c.mont - 0.25) / 4;
    c.capes = [0, 1, 2, 3].map((k) => c.mont + 0.25 + k * md); c.days = [c.capes[0] + 0.05, c.capes[2] + 0.05];
    /* 3 the live (POV) */ c.night = L.e("e4n10") + 0.1; c.tap = L.s("e4t1") - 0.5; c.live = c.tap + 0.08; c.mama0 = L.e("e4t1") - 0.2;
    /* 4 */ c.look4 = L.s("e4n6") + 0.15; c.defl = L.w("e4n6", "Jedno") - 0.1;
    /* 5 */ c.cuts0 = L.s("e4n7") - 0.3; c.tip1 = L.w("e4n7", "marka") - 0.05; c.cl2 = L.w("e4n7", "Dvije") - 0.28; c.tip2 = L.w("e4n7", "Dvije") + 0.1; c.cl3 = L.w("e4n7", "Pedeset") - 0.28; c.tip3 = L.w("e4n7", "feninga") + 0.1;
    /* 6 15:00 · the die */ c.h15 = L.e("e4n7") + 0.12; c.spark = c.h15 + 0.85; c.die = c.spark + 0.35;
    /* 6b "Ja idem." · he stands, flings the cape, walks out */ c.kLook = c.die + 0.2; c.stand0 = L.e("e4k1") - 0.05; c.walk0 = c.stand0 + 0.32; c.walkE = c.walk0 + 0.85; c.liveEnd = c.walkE + 0.12;
    /* 7 FALI */ c.stare = c.liveEnd; c.d36 = L.w("e4n11", "Fali") - 0.05;
    /* 8 night: the bag */ c.runN = L.e("e4n11") + 0.2; c.stuff = L.s("e4t10") - 0.3;
    /* 8b the basement window (exterior, night) */ c.ext = L.e("e4t10") + 0.3; c.paneUp = c.ext + 0.15; c.bagOut = c.ext + 0.35; c.rise0 = c.ext + 0.75; c.rise1 = c.rise0 + 0.45; c.outT = c.rise1 + 0.15; c.outE = c.outT + 0.3; c.grab = c.outE + 0.12; c.run0 = c.grab + 0.18; c.runE = c.run0 + 0.5;
    /* 9 DAN 14 the front door */ c.door = c.runE + 0.05; c.knocks = [0.25, 0.42, 0.59].map((x) => c.door + x); c.open = L.s("e4b9") - 0.45; c.openE = c.open + 0.3;
    c.mStep = L.s("e4m2") - 0.1; c.closeM = L.s("e4m2") - 0.15; c.closeB = L.s("e4b10") - 0.1;
    /* 9c the carry-out */ c.go = L.e("e4b10") + 0.1; c.carry = c.go + 0.32; c.tr2 = c.carry + 0.12; c.tr1 = c.carry + 1.0; c.carryE = c.tr1 + 1.45;
    /* 10 behind the garages */ c.gar = c.carryE; c.pass = c.gar + 0.3; c.ping = c.gar + 2.15; c.back0 = c.ping + 0.45; c.wide = c.ping + 1.35; c.lift0 = L.s("e4b11") - 0.3; c.lift1 = c.lift0 + 0.3;
    /* 11 black · thuds */ c.black = L.e("e4b11") + 0.25; c.thuds = [0.25, 0.5, 0.78, 1.0, 1.3].map((x) => c.black + x);
    /* 12 DAN 15 the trg */ c.trg = c.black + 1.55; c.flashes = [0.35, 0.7, 0.95, 1.3, 1.55, 1.95, 2.2, 2.6, 2.9].map((x) => c.trg + x); c.nije = c.trg + 1.4; c.trgE = L.s("e4t11") - 1.0;
    /* 13 the eyes */ c.eyes = c.trgE + 0.4;
    /* 14 the end card */ c.card = L.s("e4n12") - 0.1; c.filmEnd = L.e("e4n12") + 1.1; c.cta = c.card; c.brand = c.filmEnd; c.endCard = c.card;
    c.whooshes = [c.mont, c.night, c.runN, c.ext, c.door, c.carry, c.gar, c.wide];
    return c;
  },
  sfx: [
    ["stamp", "assets/sfx/dl/stamp.wav", 0.05, 0.6, 0, 0.6], ["stamp", "assets/sfx/dl/punch-k2.wav", 0.06, 0.28, 0, 0.35], ["rec", "assets/sfx/dl/stamp.wav", 0.03, 0.55, 0, 0.6], ["rec", "assets/sfx/dl/boom.wav", 0.08, 0.15, 0, 1.2],
    ["night", "assets/sfx/dl/bell-ding.wav", 0, 0.26, 0, 1.0], ["tap", "click-soft.mp3", 0, 0.34, 0], ["live", "sparkle.mp3", 0.05, 0.14, 0, 0.8],
    ["cuts0", "clipper-on.wav", 0.05, 0.2, 0, 0.5], ["cuts0", "clipper.mp3", 0.3, 0.12, 0, "spark"],
    ["tip1", "ting.wav", 0, 0.22, 0, 0.6], ["tip2", "ting.wav", 0, 0.22, 0, 0.6], ["tip3", "ting.wav", 0, 0.16, 0, 0.6],
    ["spark", "crackle-soft.wav", 0, 0.16, 0], ["spark", "clipper-choke.wav", 0, 0.24, 0, "die"], ["die", "clipper-die.wav", 0, 0.32, 0, 0.8], ["die", "assets/sfx/dl/rec-scratch.mp3", -0.05, 0.2, 0, 0.6],
    ["stand0", "scrape.wav", 0, 0.3, 0, 0.5], ["stand0", "whoosh-short.mp3", 0.1, 0.22, 0], ["walk0", "assets/sfx/dl/step-a.wav", 0.1, 0.6, 0, 0.24], ["walk0", "assets/sfx/dl/step-b.wav", 0.4, 0.6, 0, 0.24], ["walk0", "assets/sfx/dl/step-c.wav", 0.7, 0.5, 0, 0.24],
    ["liveEnd", "assets/sfx/dl/switch.mp3", 0, 0.34, 0, 0.5], ["stare", "room-night.wav", 0, 0.14, 0, "ext"], ["d36", "wrong.wav", 0.05, 0.16, 0, 0.6],
    ["stuff", "flap-short.wav", 0, 0.3, 0], ["stuff", "flap-light.wav", 0.35, 0.26, 0],
    ["ext", "assets/sfx/dl/drone.wav", 0, 0.08, 0, "door"], ["paneUp", "assets/sfx/dl/car-door.mp3", 0, 0.12, 0, 0.5], ["bagOut", "thud.wav", 0.3, 0.3, 0], ["rise0", "scrape.wav", 0, 0.3, 0, 0.6], ["outT", "whoosh-short.mp3", 0, 0.2, 0], ["grab", "flap-short.wav", 0, 0.22, 0],
    ["run0", "assets/sfx/dl/step-a.wav", 0.05, 0.5, 0, 0.24], ["run0", "assets/sfx/dl/step-c.wav", 0.22, 0.5, 0, 0.24], ["run0", "assets/sfx/dl/step-b.wav", 0.39, 0.4, 0, 0.24],
    ["open", "assets/sfx/dl/car-door.mp3", 0, 0.16, 0, 0.6],
    ["mStep", "assets/sfx/dl/step-d.wav", 0.05, 0.4, 0, 0.24],
    ["go", "assets/sfx/dl/step-d.wav", 0.05, 0.7, 0, 0.24], ["go", "assets/sfx/dl/step-c.wav", 0.22, 0.7, 0, 0.24],
    ["tr2", "scrape.wav", 0.1, 0.28, 0, 0.5], ["tr2", "assets/sfx/dl/step-a.wav", 0.4, 0.7, 0, 0.24], ["tr2", "assets/sfx/dl/step-b.wav", 0.7, 0.7, 0, 0.24],
    ["tr1", "ting.wav", 0.15, 0.18, 0, 0.6], ["tr1", "assets/sfx/dl/step-c.wav", 0.4, 0.75, 0, 0.24], ["tr1", "assets/sfx/dl/step-d.wav", 0.7, 0.75, 0, 0.24],
    ["gar", "assets/sfx/dl/drone.wav", 0, 0.1, 0, "lift0"], ["gar", "assets/sfx/dl/heartbeat-fast.wav", 0.1, 0.22, 0, "ping"],
    ["ping", "notification.mp3", 0, 0.42, 0], ["back0", "assets/sfx/dl/step-d.wav", 0.15, 0.9, 0, 0.24], ["back0", "assets/sfx/dl/step-c.wav", 0.45, 0.9, 0, 0.24],
    ["wide", "assets/sfx/dl/boom.wav", 0, 0.2, 0, 1.2], ["lift0", "tear-short.mp3", 0.02, 0.4, 0], ["lift0", "whoosh-short.mp3", 0.05, 0.2, 0],
    ["black", "assets/sfx/dl/drone.wav", 0, 0.1, 0, "trg"],
    ["trg", "assets/sfx/dl/birds.mp3", 0, 0.16, 0, "trgE"],
    ["nije", "assets/sfx/dl/stamp.wav", 0.05, 0.7, 0, 0.6], ["nije", "wrong.wav", 0.1, 0.16, 0, 0.6],
    ["eyes", "room-night.wav", 0, 0.1, 0, "card"],
    ["card", "whoosh-short.mp3", 0, 0.22, 0.16], ["card", "thud.wav", 0.16, 0.2, 0],
  ],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.16, 0.0], ["capes", "whoosh-short.mp3", 0.14, 0.0], ["dings", "ting.wav", 0.07, 0.0], ["days", "assets/sfx/dl/till.wav", 0.12, 0.0],
    ["knocks", "thud.wav", 0.55, 0.0], ["passSteps", "assets/sfx/dl/step-d.wav", 0.8, 0.0], ["thuds", "assets/sfx/dl/punch-u3.wav", 0.5, 0.0], ["flashes", "shutter.wav", 0.3, 0.0], ["chatPings", "pop.mp3", 0.06, 0.0]],
});

/* the chat: small and real (4 viewers, then 38 at 15:00, then everyone leaves) */
window.Z.chat = (c) => {
  const P = ["#3F7F78", "#C9803E", "#5B7BC0", "#7C5EA6", "#C8343B", "#2F8A4E", "#D9785F", "#46649F"];
  const m = (t, u, ms, k, o) => Object.assign({ t, u, m: ms, c: P[k % P.length] }, o);
  return [
    m(c.live + 0.5, "emir_07", "uživo?? 😂", 0), m(c.mama0, "mama", "jesi jeo?", 3, { mama: true }),
    m(c.defl + 0.6, "dino_bl", "sretno brate", 2),
    m(c.tip1, "selma__", "sretno", 5, { tip: "+1 KM" }), m(c.tip2, "dino_bl", "evo", 2, { tip: "+2 KM" }), m(c.tip3, "kenan.99", "😅", 4, { tip: "+0,50 KM" }),
    m(c.h15 + 0.3, "ajla.m", "ajmo brate", 6),
    m(c.die + 0.15, "emir_07", "NE NE NE", 0, { big: true }), m(c.die + 0.55, "lejla.k", "pola glave 💀", 3),
    m(L4k(c) + 0.35, "nermin_k", "😂😂", 7), m(c.walk0 + 0.1, "kenan.99", "😂😂😂", 4),
    m(c.walk0 + 0.4, "", "ajla.m je napustila lajv", 6, { sys: true }), m(c.walk0 + 0.7, "", "emir_07 je napustio lajv", 0, { sys: true }),
  ];
};
function L4k(c) { return c._s_e4k1 ?? c.die + 0.6; }
(() => { const f = window.Z.cues; window.Z.cues = (L) => { const c = f(L); c._s_e4k1 = L.s("e4k1");
  c.chatPings = window.Z.chat(c).filter((q) => !q.sys).map((q) => Math.round(q.t * 1000) / 1000);
  c.passSteps = [0, 0.22, 0.44, 0.66, 0.88, 1.1].map((x) => c.pass + x); return c; }; })();

/* ================================================================ PART 2: THE PICTURE (browser only) ================================================================
   Sets: the basement (ep3's state), the house from the street (exterior, no fence: night for the window, day for the door), the
   garages at night, the trg in the morning. The live is seen THROUGH THE PHONE (a phone frame + the chat). Screen-fixed DOM: the
   phone frame, the night tint, the black, the notification, his eyes. No idle camera drift. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, lin, inW, clamp, lerp, f1, blink, setT, setO, cam, mixC, jolt, whipIn, whipOut, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, PROP, S, byId } = W;
  const { LOOK, BG } = window.CAST, X = W.SETX.basement;
  const SMO = (x) => x * x * (3 - 2 * x), once = (t, t0, d) => (t >= t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
  const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const shins = (x, col, y = 552, foot = "#1c1c1c") => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y + 86, 21, 10, foot); }).join("");
  const css1 = (id, k, v) => { const e = typeof id === "string" ? byId(id) : id, q = "__" + k; if (e && e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const mixP = (P, Q1, q) => [lerp(P[0], Q1[0], q), lerp(P[1], Q1[1], q)];
  const PROPS = W.PROP;

  /* ---------- looks ---------- */
  const TL = Object.assign({}, LOOK.tarikZ);   // bags group exists (for the phone glow) but is posed at 0: NO tired dark circles before the beating
  /* after the beating: black eyes (purple rings behind the eye whites), plasters, a split lip, bruises on the body; white briefs only */
  const blackEyes = `<ellipse cx="60" cy="108" rx="21" ry="19" fill="#5E3470" opacity=".82"/><ellipse cx="60" cy="112" rx="17" ry="15" fill="#7A4A8C" opacity=".6"/><ellipse cx="101" cy="110" rx="17" ry="15" fill="#6B3F7A" opacity=".55"/>`;
  const faceHurt = `<g transform="rotate(-28 118 70)">${rect(98, 62, 44, 16, "#E8C9A0", 5)}${line("M108 64 v12 M118 64 v12 M128 64 v12", "rgba(150,110,80,.6)", 2)}</g>` +
    `<g transform="rotate(12 40 140)">${rect(26, 134, 32, 13, "#E8C9A0", 4)}</g>${ell(92, 146, 5, 4, "#B3364A")}${ell(108, 132, 9, 6, "rgba(120,60,130,.35)")}`;
  const bodyHurt = `${ell(58, 232, 15, 11, "rgba(110,60,130,.5)")}${ell(104, 262, 13, 10, "rgba(110,60,130,.45)")}${ell(70, 276, 9, 7, "rgba(160,90,60,.35)")}<g transform="rotate(20 100 222)">${rect(88, 216, 28, 12, "#E8C9A0", 4)}</g>`;
  const TB = Object.assign({}, TL, { shirt: S.b, top: "briefs", pants: S.b, boot: S.b, belt: false, faceUnder: blackEyes, faceOver: faceHurt, bodyX: bodyHurt });
  const MC = ["wild", "curly", "long", "short", "side", "half"].map((h, i) => [`mc${i}`, LOOK[`mc${i}`] = { shirt: ["#5B7BC0", "#C9803E", "#6E9E55", "#7C5EA6", "#3FA37A", "#2F8A9E"][i], top: "tee", acc2: ["#46649F", "#A9682E", "#5B8546", "#634A88", "#2F8A63", "#22707F"][i], hair: h, hairC: ["#6A4424", "#1E1A17", "#A9743C", "#2A1D15", "#3A2716", "#2A1D15"][i], skin: [S.a, S.c, S.a, S.b, S.c, S.a][i], pants: "#2B2B33", browC: ["#4A2A18", "#1E1A17", "#7A5226", "#2A1D15", "#2A1D15", "#2A1D15"][i], belt: false }]);
  /* bystanders on the trg (young, each their own colours) */
  const BY = [
    ["by0", { shirt: "#C8503E", top: "hoodie", acc2: "#A63E2F", hair: "lady", hairC: "#3A2216", skin: S.a, pants: "#2E3A5C", browC: "#3A2216", lashes: 1, lipC: "#B8434F", browW: 4.5, belt: false }, -330, 640, 1, "grin"],
    ["by1", { shirt: "#3F7F78", top: "tee", acc2: "#2F6560", hair: "fade", hairC: "#1E1A17", skin: S.c, pants: "#2B2B33", browC: "#1E1A17", belt: false }, -190, 640, 1, "shock"],
    ["by2", { shirt: "#F2C230", top: "puffer", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#3B4870", browC: "#2A1D15", belt: false }, 210, 640, 0, "grin"],
    ["by3", { shirt: "#7C5EA6", top: "tee", acc2: "#634A88", hair: "shoulder", hairC: "#6A4424", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", lashes: 1, lipC: "#A8434F", browW: 4.5, belt: false }, 345, 640, 0, "shock"],
  ];
  const BYB = [["bb0", { shirt: "#46649F", top: "tee", acc2: "#344E80", hair: "short", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", belt: false }, -470, 1, "grin"],
    ["bb1", { shirt: "#D9785F", top: "hoodie", acc2: "#B8604A", hair: "curly", hairC: "#1E1A17", skin: S.c, pants: "#3B4870", belt: false }, 480, 0, "smile"],
    ["bb2", { shirt: "#6E9E55", top: "tee", acc2: "#5B8546", hair: "side", hairC: "#3A2716", skin: S.a, pants: "#2B2B33", belt: false }, -20, 1, "shock"]];

  /* ---------- props ---------- */
  const bagSvg = (id) => `<g id="${id}">${rect(-62, -74, 124, 148, "#2F5E4E", 26)}${rect(-62, -74, 124, 52, "#264D40", 22)}${rect(-40, 10, 80, 46, "#264D40", 12)}${line("M-50 -20 H50", "rgba(0,0,0,.2)", 4)}${line("M-30 -74 Q0 -110 30 -74", "#1E3D33", 10)}</g>`;
  const phoneSvg = (id) => `<g id="${id}">${rect(-20, -36, 40, 72, "#141414", 8)}<g id="${id}S" opacity="0">${rect(-16, -31, 32, 62, "#DCEBF5", 5)}${rect(-14, -24, 28, 12, "#FBF8F0", 3)}${rect(-14, -24, 7, 12, "#2F8A4E", 3)}</g></g>`;
  const camPhone = (id) => `<g id="${id}">${rect(-22, -38, 44, 76, "#1B1B1F", 9)}${circ(-9, -26, 5, "#3A3A44")}${circ(-9, -26, 2.5, "#7FA9C4")}<g id="${id}F" opacity="0">${circ(-9, -26, 30, "#FFFFFF", 'opacity=".9"')}${circ(-9, -26, 58, "#FFF6D8", 'opacity=".45"')}</g></g>`;

  /* ================= SET 1: the basement ================= */
  const HC = { x: X.CHAIR.x, y: 640, sit: 70 }, TH = { x: X.STAND.x, y: 640 }, JAR = { x: X.TOOLS.x + 86, y: X.TOOLS.top }, CLK = { x: -30, y: 60, r: 78 };
  const n0 = X.WIN, night = `<g id="winNight" opacity="0">${rect(n0.x0, n0.y0, n0.x1 - n0.x0, n0.y1 - n0.y0, "#1B2140")}${circ(n0.x0 + 260, n0.y0 + 40, 18, "#EFE9CF")}${circ(n0.x0 + 268, n0.y0 + 34, 16, "#1B2140")}${[[60, 30], [110, 62], [150, 22]].map(([a, b]) => circ(n0.x0 + a, n0.y0 + b, 3, "#E9E6D8")).join("")}${path(`M${n0.x0} ${n0.y1 - 34} Q${n0.x0 + 80} ${n0.y1 - 56} ${n0.x0 + 170} ${n0.y1 - 44} Q${n0.x0 + 260} ${n0.y1 - 60} ${n0.x1} ${n0.y1 - 40} V${n0.y1} H${n0.x0}Z`, "#1F3A2A")}</g>`;
  const kid = (() => { let s = P2.svg("kid", LOOK.tarikKid);
    return s.replace('class="mS"', 'class="mS" style="display:none"').replace('<g class="browN"', '<g class="browN" style="display:none"').replace('<g class="browU" opacity="0"', '<g class="browU" transform="translate(0 -5)"')
      .replace('<g class="eyesO">', '<g class="eyesO" transform="translate(-19.2 -25.4) scale(1.24)">').replace('<g class="mT" opacity="0">', '<g class="mT" transform="translate(-36 -82) scale(1.45 1.57)">'); })();
  const fxG = `${[0, 1, 2, 3, 4, 5].map((i) => `<g id="qs${i}" opacity="0">${line("M0 0 H19", "#D9822B", 5)}${line("M3 0 H15", "#FFF3C4", 1.8)}</g>`).join("")}${[0, 1, 2].map((i) => `<g id="qm${i}" opacity="0">${circ(0, 0, 15, "#77777C")}${circ(9, -8, 10, "#8E8E92")}</g>`).join("")}`;
  const basement = ["basement", {
    shop: ["chair", "tools"], shopOn: () => true, tableOn: () => false, jarCap: 72,
    toolsFront: c.coins.map((_, i) => `<g id="fc${i}" opacity="0">${PROPS.coin(i)}</g>`).join(""),
    wallExtra: `<g id="wck">${W.clockG("wck", CLK.x, CLK.y, CLK.r, "#2F5E73")}</g>`, window: night,
    photo: `<g transform="translate(${X.PHOTO.x - 150} ${X.PHOTO.y - 150}) scale(1.85)">${kid}</g>`,
    sofa: "broken",
    chairWho: MC.map(([i]) => P2.el(i, LOOK[i], HC.x, HC.y)).join(""),
    chairShins: `<g id="shK">${shins(HC.x, "#2B2B33")}</g>`,
    sheet: W.SETX.sheetSvg(HC.x, 458).replace(/flw/g, "flwB"),
    standWho: P2.el("tarH", TL, TH.x, TH.y) + svgAt(-700, -400, 1800, 1300, `${zArm("thA", LOOK.tarik.shirt, S.b, 30)}<g id="clipH">${PROPS.clippers()}</g>${bagSvg("bagH")}<g id="teeH" opacity="0">${rect(-40, -22, 80, 44, "#4C7FC9", 12)}${line("M-30 -8 H30", "rgba(0,0,0,.15)", 4)}</g>${zArm("thB", LOOK.tarik.shirt, S.b, 30)}${fxG}`),
  }];

  /* ================= SET 2: the house from the street (no fence, no lawn strip, no street: the house layer's own green) ================= */
  W.SET.ext4 = (o) => W.SET.exterior(o).filter((l) => ![1150, 1180, 1100].includes(l.Z));
  const DR = { x0: 220, x1: 400, y0: 140, y1: 540 }, BW = W.SETX.exterior.BWIN;
  const MAMA = { x: 312, y: 556 }, MAMA2 = { x: 205, y: 578 };
  const B1D = { x: 560, y: 760, s: 0.74 }, B2D = { x: -80, y: 760, s: 0.74 };
  const clipBox = (id, inner, box) => `<div id="${id}" style="position:absolute;left:${box[0]}px;top:${box[1]}px;width:${box[2]}px;height:${box[3]}px;overflow:hidden"><div id="${id}I" style="position:absolute;left:${-box[0]}px;top:${-box[1]}px">${inner}</div></div>`;
  /* the carried things, drawn in the bad guy's local box coords (340 × 820, feet at 170, 810) */
  const chairL = (() => { const q = W.SETX.squareChair(0); return `<g transform="translate(170 -100) rotate(180) scale(0.82) translate(0 -470)">${svgAtInner(q.back + q.front)}</g>`; })();
  function svgAtInner(s) { return s; }
  const tvStack = `<g>${rect(60, 392, 220, 52, "#2B2E36", 10)}${circ(250, 418, 6, "#4C9BE8")}${rect(40, 236, 260, 160, "#1F2125", 12)}${rect(52, 248, 236, 120, "#3E9E52", 4)}${rect(52, 248, 236, 26, "#2F7FA8", 2)}${line("M170 274 V368", "rgba(255,255,255,.6)", 3)}` +
    `<g transform="translate(170 236) rotate(-90) translate(-56 -96)">${rect(0, 0, 18, 190, "#D9D3C5", 6)}${rect(4, 10, 10, 170, "#BFE0EA", 3)}</g>${circ(56, 420, 30, "#B98058")}${circ(284, 420, 30, "#B98058")}</g>`;
  const jarL = `<g transform="translate(262 560) scale(0.78)">${PROPS.jar("jarB", 40)}<g transform="translate(-6 -170) rotate(18)">${PROPS.clippers()}</g></g>${circ(262, 560, 30, "#D9A27C")}`;
  const carry1 = `<g id="cp1">${chairL}${jarL}</g>`, carry2 = `<g id="cp2">${tvStack}</g>`;
  const bgBox = (id, look, carry) => BG.el(id, look, 0, 0) + `<svg id="${id}P" style="position:absolute;left:-170px;top:-810px;overflow:visible;transform-origin:170px 810px" width="340" height="820" viewBox="0 0 340 820">${carry}</svg>`;
  const ext = ["ext4", {
    bwin: `<div style="position:absolute;left:0;top:0">` + svgAt(-3000, 780, 6000, 3000, rect(-3000, 790, 6000, 3000, "#7DB96A")) +
      svgAt(-400, 0, 1000, 800, `<g id="dIn" opacity="0">${rect(DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0, "#2A2119")}${rect(DR.x0, DR.y0, 30, DR.y1 - DR.y0, "#1E1812")}${rect(DR.x0 + 40, DR.y0 + 30, 100, 160, "#3A2E24", 6)}</g>` +
        `<g id="bwPane">${rect(BW.x0, BW.y0, BW.x1 - BW.x0, BW.y1 - BW.y0, "#56697A")}${path(`M${BW.x0 + 20} ${BW.y0} L${BW.x0 + 70} ${BW.y0} L${BW.x0 + 20} ${BW.y1}Z`, "rgba(255,255,255,.18)")}${rect(BW.x0 + (BW.x1 - BW.x0) / 2 - 4, BW.y0, 8, BW.y1 - BW.y0, "#E2D7C0")}</g>` +
        `<g id="bagX" opacity="0">${bagSvg("bagXi")}</g>`) +
      clipBox("cw2", bgBox("b2c", "bad2", carry2), [DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0 + 30]) + clipBox("cw1", bgBox("b1c", "bad1", carry1), [DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0 + 30]) +
      svgAt(-400, 0, 1000, 800, `<g id="dLeaf">${rect(DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0, "#A06A45", 6)}${rect(DR.x0 + 24, DR.y0 + 30, DR.x1 - DR.x0 - 48, 150, "rgba(0,0,0,.08)", 6)}${rect(DR.x0 + 24, DR.y0 + 220, DR.x1 - DR.x0 - 48, 150, "rgba(0,0,0,.08)", 6)}${circ(DR.x1 - 22, 350, 10, W.GOLD)}</g>`) +
      P2.el("mamaD", Object.assign({}, LOOK.mama), MAMA.x, MAMA.y) + svgAt(-400, 0, 1000, 800, `${zArm("maA", LOOK.mama.shirt, LOOK.mama.skin, 28)}${zArm("maB", LOOK.mama.shirt, LOOK.mama.skin, 28)}`) +
      BG.el("b2o", "bad2", B2D.x, B2D.y) + BG.el("b1o", "bad1", B1D.x, B1D.y) +
      clipBox("tcw", P2.el("tarX", TL, 20, 1000) + svgAt(-800, 0, 1600, 1400, `${zArm("txA", LOOK.tarik.shirt, S.b, 30)}${zArm("txB", LOOK.tarik.shirt, S.b, 30)}`), [-3000, -3000, 6000, 3000 + BW.y1]) +
      `</div>`,
  }];

  /* ================= SET 3: behind the garages (night) ================= */
  W.SET.gar4 = (o) => [...W.SET.garage(o), { Z: 880, html: o.near || "" }];
  const GX = -60;
  const garage = ["gar4", {
    back: "",
    who: BG.el("b1g", "bad1", 0, 640) + BG.el("b2g", "bad2", 0, 640) + P2.el("tarG", TL, GX, 640) +
      svgAt(-900, -200, 1800, 1100, `<g id="gShins">${shins(GX, LOOK.tarik.pants, 560)}</g>${zArm("tgA", LOOK.tarik.shirt, S.b, 30)}<g id="bagG">${bagSvg("bagGi")}</g><g id="phG">${phoneSvg("phGi")}</g>${zArm("tgB", LOOK.tarik.shirt, S.b, 30)}`),
    near: BG.el("b1n", "bad1", 0, 620) + BG.el("b2n", "bad2", 0, 620),
  }];

  /* ================= SET 4: the trg in the morning ================= */
  const QT = { x: 0 };
  const trgWho = BY.map(([id, L, x, y]) => P2.el(id, L, x, y)).join("") + svgAt(-900, -200, 1800, 1100, BY.map(([id, L]) => zArm(id + "A", L.shirt, L.skin, 28) + camPhone(id + "P")).join(""));
  const trgBack = BYB.map(([id, L, x]) => P2.el(id, L, x, 640)).join("") + svgAt(-900, -200, 1800, 1100, BYB.map(([id, L]) => zArm(id + "A", L.shirt, L.skin, 28) + camPhone(id + "P")).join(""));
  const square = ["square", {
    chairOn: () => false, back: trgBack, who: trgWho, shins: "", sheet: "", front: "",
    stand: P2.el("tarQ", TB, QT.x, 640) + svgAt(-900, -200, 1800, 1100, `${zArm("qA", S.b, S.b, 30)}${zArm("qB", S.b, S.b, 30)}`),
  }];

  /* ================= the camera ================= */
  const push = (C0, dz) => Object.assign({}, C0, { z: C0.z + dz });
  const SH = {
    jar: cam(JAR.x, JAR.y - 105, 3.2), wk: cam(75, 345, 1.4),
    pov: cam(TH.x - 10, 360, 2.8), povCut: cam(150, 380, 2.15), stare: cam(TH.x, 330, 3.0), run: cam(TH.x - 30, 330, 2.6),
    win: cam(40, 560, 3.4), doorM: cam(280, 390, 2.3), doorB: cam(470, 330, 3.0), doorMa: cam(220, 330, 3.2), carry: cam(400, 300, 2.6),
    garC: cam(GX + 20, 470, 2.4), garW: cam(150, 120, 1.45),
    trg: cam(QT.x, 330, 1.55), trgIn: cam(QT.x, 270, 2.35),
  };
  const POV = [[c.night, c.liveEnd]];
  const isPov = (t) => POV.some(([a, b]) => t >= a && t < b);
  const CUTS = [c.stare, c.runN, c.ext, c.door, c.closeM, c.closeB, c.carry, c.gar, c.wide, c.trg];
  function shot(t) {
    if (t < c.mont) return { s: "basement", C: whipOut(mixC(SH.jar, push(SH.jar, 22), sm(0, c.mont, t)), t, c.mont, 1, 420) };
    if (t < c.night) return { s: "basement", C: whipOut(whipIn(SH.wk, t, c.mont, 1, 420), t, c.night, 1, 520) };
    if (t < c.cuts0) return { s: "basement", C: whipIn(push(SH.pov, 26 * sm(c.night, c.cuts0, t)), t, c.night, 1, 420) };
    if (t < c.spark - 0.2) return { s: "basement", C: whipIn(SH.povCut, t, c.cuts0, 1, 420) };
    if (t < c.liveEnd) return { s: "basement", C: jolt(mixC(SH.povCut, push(SH.povCut, 60), E(c.spark - 0.2, c.spark + 0.1, t, eo) * (1 - E(c.kLook + 0.1, c.kLook + 0.45, t, SMO))), t, c.die, 0.8) };
    if (t < c.runN) return { s: "basement", C: push(SH.stare, 30 * sm(c.stare, c.runN, t)) };
    if (t < c.ext) return { s: "basement", C: whipOut(push(SH.run, 20 * sm(c.runN, c.ext, t)), t, c.ext, 1, 420) };
    if (t < c.door) return { s: "ext4", C: whipIn(SH.win, t, c.ext, 1, 420) };
    if (t < c.closeM) return { s: "ext4", C: whipIn(push(SH.doorM, 18 * sm(c.door, c.closeM, t)), t, c.door, 1, 420) };
    if (t < c.closeB) return { s: "ext4", C: SH.doorMa };
    if (t < c.carry) return { s: "ext4", C: whipOut(SH.doorB, t, c.carry, 1, 480) };
    if (t < c.gar) return { s: "ext4", C: whipOut(whipIn(push(SH.carry, 16 * sm(c.carry, c.gar, t)), t, c.carry, 1, 480), t, c.gar, 1, 420) };
    if (t < c.wide) return { s: "gar4", C: whipIn(push(SH.garC, 30 * sm(c.ping, c.wide, t)), t, c.gar, 1, 420) };
    if (t < c.trg) return { s: "gar4", C: jolt(push(SH.garW, 10 * sm(c.lift0, c.black, t)), t, c.lift0 + 0.05, 1.0) };
    return { s: "square", C: mixC(SH.trg, SH.trgIn, E(c.trg + 0.6, c.nije - 0.05, t, SMO)) };
  }

  /* ================= the basement ================= */
  const clockVis = (v) => { const e = byId("wck"); if (e && e.__v !== v) { e.setAttribute("opacity", v ? 1 : 0); e.__v = v; } };
  let tarX = TH.x, tarY = 0, klX = HC.x, klY = 0;
  function poseBasement(t, C0) {
    W.SETX.poseTV(t); W.SETX.poseBulb(t, { state: "broken" }); W.SETX.posePhoto(t, { tilt: -10, crack: -10 });
    const mont = inW(t, c.mont, c.night), liveA = inW(t, c.night, c.cuts0), cutS = inW(t, c.cuts0, c.liveEnd), runS = t >= c.runN;
    /* the clock + the window */
    const md = mont ? clamp((t - c.mont - 0.25) / (c.mEnd - c.mont - 0.25)) * 2 : 0;
    const hr = t < c.mont ? 23.8 : mont ? 9 + (md % 1) * 15 : liveA ? 24 : cutS ? (t < c.cl2 ? 7 : t < c.cl3 ? 11 : t < c.h15 ? 13 : 15) + 0.3 + (t >= c.h15 ? (t - c.h15) / 30 : 0) : t < c.runN ? 23.9 : 2.1;
    W.setA("wckh", "transform", `rotate(${f1(hr * 30)} ${CLK.x} ${CLK.y})`); W.setA("wckm", "transform", `rotate(${f1((hr % 1) * 360)} ${CLK.x} ${CLK.y})`);
    clockVis(t >= c.mont);
    setO("winNight", mont ? (md % 1 < 0.72 ? 0 : 1) : (cutS && t < c.liveEnd) ? 0 : 1);
    for (let i = 0; i < 72; i++) setO(`jarc${i}`, 1);
    c.coins.forEach((t0, i) => { const q = E(t0, t0 + 0.28, t, (x) => x * x), on = t >= t0 && t < t0 + 0.28; setO(`fc${i}`, on ? 1 : 0); if (on) setT(`fc${i}`, `translate(${f1(JAR.x - 30 + (i * 37) % 60)} ${f1(lerp(JAR.y - 420, JAR.y - 110, q))}) rotate(${f1((i % 2 ? 1 : -1) * 30 * q)})`); });
    setO("tlClip", 0); setO("tlBin", 0); setO("tlMir", 1);
    /* who sits: two days × two clients (the montage), then the live-day clients, the 15:00 client with half a head (mc5) */
    const mi = mont ? Math.min(3, c.capes.filter((x) => t >= x + 0.09).length - 1) : cutS ? (t < c.cl2 ? 0 : t < c.cl3 ? 1 : t < c.h15 ? 2 : 5) : -1;
    let fl = 0; c.capes.concat([c.cl2, c.cl3, c.h15]).forEach((x) => { fl = Math.max(fl, once(t, x - 0.02, 0.22)); });
    const sitter = (mont && mi >= 0) || cutS ? `mc${Math.max(0, mi)}` : null;
    /* the stand-up: the cape is flung up-left and gone, he rises, turns to Tarik, walks out left */
    const up = E(c.stand0, c.stand0 + 0.3, t, SMO), standing = sitter === "mc5" && t >= c.stand0, wq = E(c.walk0, c.walkE, t, lin);
    const fling = E(c.stand0, c.stand0 + 0.35, t, eo);
    setO("shK", sitter && !(standing && up > 0.4) ? 1 : 0);
    setO("sheet", sitter && fling < 1 ? 1 : 0);
    if (sitter) setT("sheet", standing ? `translate(${f1(-260 * fling)} ${f1(-330 * fling)}) rotate(${f1(-30 * fling)} ${HC.x} 560)` : `translate(0 ${f1(-235 * fl)})`);
    klX = HC.x - 470 * wq; klY = 0;
    MC.map(([i]) => i).forEach((id, k) => {
      const st = { on: sitter === id && !(id === "mc5" && t >= c.walkE), x: 0, sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2 + k), blink: blink(t, 0.5 + k), look: 2, head: 2, mood: k % 2 ? "flat" : "smile" };
      if (id === "mc5") { Object.assign(st, { mood: "flat", look: 3, lookY: -4 });
        if (t >= c.spark) Object.assign(st, { mood: "shock", look: 5, lookY: -8, blink: 0 });
        if (t >= c.kLook) Object.assign(st, { mood: "annoyed", look: 7, lookY: -3, head: -3 });
        if (standing) { Object.assign(st, { sit: HC.sit * (1 - up), noLegs: up < 0.5 ? 1 : 0, noL: 0, noR: 0, x: klX - HC.x, mood: "annoyed", look: wq > 0 ? -8 : 7, head: 0 });
          if (wq > 0 && wq < 1) { st.legL = 16 * Math.sin(wq * Math.PI * 4); st.legR = -st.legL; st.bob = 6 * Math.abs(Math.sin(wq * Math.PI * 4)); } } }
      P2.pose(byId(id), st); });

    /* ---- Tarik ---- (no tired eye circles: bags 0 everywhere) */
    const th = { on: t >= c.mont, x: 0, y: 0, noL: 1, noR: 1, bob: 1.1 * Math.sin(t * 1.9 + 1), head: 0, blink: blink(t, 2.1), look: -8, lookY: 1, mood: "hopeful", bags: 0, lean: 0 };
    if (mont) Object.assign(th, { mood: "hopeful", look: -8, lookY: 1 });
    if (liveA) { Object.assign(th, { mood: t < c.tap + 0.15 ? "hopeful" : "cool", look: 9, lookY: 0 });
      if (t >= c.look4) Object.assign(th, { mood: "confused", look: 7, lookY: -8 });
      if (t >= c.defl) Object.assign(th, { mood: "disappointed", look: 6, lookY: 3, head: 4, lean: -3, y: 6 }); }
    if (cutS) { Object.assign(th, { mood: "flat", look: -8, lookY: 2 });
      [c.tip1, c.tip2, c.tip3].forEach((x) => { if (inW(t, x + 0.1, x + 0.6)) Object.assign(th, { mood: "hopeful", look: 8, lookY: -2 }); });
      if (t >= c.h15) Object.assign(th, { mood: "hopeful", look: -8, lookY: 3 });
      if (t >= c.spark) Object.assign(th, { mood: "terrified", look: -8, lookY: 2, wide: 1.1, blink: 0 });
      if (t >= c.kLook) Object.assign(th, { mood: "scared", look: -8, lookY: 0, wide: 1 });
      if (t >= c.walk0) Object.assign(th, { mood: "disappointed", look: -9, lookY: 1 }); }
    if (t >= c.stare && t < c.runN) Object.assign(th, { mood: "dead", look: -2, lookY: -9, head: 0, blink: blink(t, 0.3) });
    if (t >= c.stare + 0.9 && t < c.runN) Object.assign(th, { mood: "disappointed", look: -1, lookY: -9 });
    if (runS) Object.assign(th, { mood: "nervous", look: 9, lookY: 2, head: 0 });
    if (runS && t >= LS("e4t10") - 0.1) Object.assign(th, { mood: "fear", look: 3, lookY: -2 });
    P2.pose(byId("tarH"), th); tarX = TH.x; tarY = 0;

    /* ---- his hands: left = the clippers (they die; then hang dead) / the bag at night; right = the tap / the tee into the bag ---- */
    const sL = shoulder(TH.x, TH.y, 1, th, 0), sR = shoulder(TH.x, TH.y, 1, th, 1);
    const clientHead = [HC.x + 76, 640 - 432 + 70 + 106 - 56], topCut = [HC.x + 18, 640 - 432 + 70 + 106 - 40];
    let A = [sL[0] - 14, sL[1] + 114], holdA = t >= c.mont && !runS;
    if (mont) A = [HC.x + 136, 372];
    if (cutS && fl < 0.05 && t < c.h15) A = [clientHead[0] + 10 * Math.sin(t * 26), clientHead[1] + 34 * Math.sin(t * 13)];
    if (cutS && t >= c.h15 && t < c.die + 0.1) A = [topCut[0] + 18 * Math.sin(t * 9) + (t >= c.spark ? 4 * Math.sin(t * 70) : 0), topCut[1] + 6 * Math.sin(t * 17)];
    if (t >= c.die + 0.1 && t < c.runN) { const pull = E(c.die + 0.1, c.die + 0.45, t, SMO); A = mixP([topCut[0], topCut[1]], [sL[0] - 24, sL[1] + 104], pull); }
    if (runS) A = [sL[0] - 6, sL[1] + 70];
    A = drawArm("thA", sL, A, 0, { off: t < c.mont, need: 130, reach: 236 });
    const buzz = (cutS && fl < 0.05 && t < c.spark) || (mont);
    setO("clipH", holdA ? 1 : 0); setT("clipH", `translate(${f1(A[0] + (buzz ? 1.6 * Math.sin(t * 160) : 0))} ${f1(A[1] - 26)}) rotate(${f1(t >= c.die ? 8 : -14)})`);
    setO("bagH", runS ? 1 : 0); setT("bagH", `translate(${f1(A[0] + 70)} ${f1(A[1] + 30)}) rotate(-6)`);
    /* sparks + smoke at the blade */
    const bx = A[0] - 2, bY = A[1] - 80;
    for (let i = 0; i < 6; i++) { const u = (t - c.spark - 0.02 - i * 0.05) / 0.2, v = u >= 0 && u < 1; setO(`qs${i}`, v ? (u < 0.6 ? 1 : (1 - u) / 0.4) : 0); if (v) setT(`qs${i}`, `translate(${f1(bx + Math.cos(-1.25 + 1.5 * hsh(i, 3)) * (14 + 40 * u))} ${f1(bY + Math.sin(-1.25 + 1.5 * hsh(i, 3)) * (14 + 40 * u) + 16 * u * u)})`); }
    for (let i = 0; i < 3; i++) { const u = (t - c.die + 0.05 - i * 0.16) / 0.8, v = u >= 0 && u < 1; setO(`qm${i}`, v ? 0.7 * Math.min(1, 5 * u) * (1 - u) : 0); if (v) setT(`qm${i}`, `translate(${f1(bx + 14 + 12 * Math.sin(u * 5 + i))} ${f1(bY - 12 - 80 * u)}) scale(${f1(0.5 + 0.8 * u)})`); }
    let B = [sR[0] + 14, sR[1] + 114];
    if (liveA) { const r = E(c.tap - 0.32, c.tap - 0.06, t, SMO) * (1 - E(c.tap + 0.22, c.tap + 0.48, t, SMO)); B = mixP(B, [sR[0] + 150, sR[1] - 40], r); }
    let tee = 0;
    if (runS) { const s1 = E(c.stuff, c.stuff + 0.25, t, SMO), s2 = E(c.stuff + 0.35, c.stuff + 0.6, t, SMO);
      const bagTop = [A[0] + 70, A[1] - 30]; B = s1 < 1 ? mixP([sR[0] + 30, sR[1] + 80], [bagTop[0] + 20, bagTop[1] - 40], s1) : mixP([bagTop[0] + 20, bagTop[1] - 40], [bagTop[0] + 10, bagTop[1] + 10], s2);
      tee = t < c.stuff + 0.6 ? 1 : 0; setT("teeH", `translate(${f1(B[0])} ${f1(B[1] + 6)}) rotate(-12)`); }
    setO("teeH", tee);
    drawArm("thB", sR, B, 1, { off: t < c.mont || mont, need: 130, reach: 236 });
  }

  /* ================= the house: the window at night, the door by day ================= */
  let mamaX = MAMA.x, mamaY = MAMA.y, b1h = [B1D.x, B1D.y - 760 * B1D.s];
  const carryPos = (t, t0, s0, exitX) => {   /* inside the doorway (dark, clipped) → one step out (bigger, lit, unclipped) → walks right, out of frame */
    const st = E(t0 + 0.05, t0 + 0.35, t, SMO), wk = E(t0 + 0.35, t0 + 1.05, t, lin);
    const x = lerp(lerp(310, 340, st), exitX, wk), y = lerp(552, 620, st), s = lerp(s0 * 0.86, s0, st);
    return { x, y, s, st, wk, mv: wk > 0 && wk < 1 };
  };
  function poseExt(t, C0) {
    const day = t >= c.door;
    /* the door: closed → opens (the leaf folds to the hinge side) at c.open; stays open */
    const op = E(c.open, c.openE, t, eo);
    setO("dIn", op > 0.02 ? 1 : 0);
    setT("dLeaf", `translate(${DR.x0} 0) scale(${(1 - 0.84 * op).toFixed(3)} 1) translate(${-DR.x0} 0)`);
    /* the basement window at night: the pane swings up, the bag comes out, then Tarik */
    const pu = E(c.paneUp, c.paneUp + 0.25, t, SMO); setT("bwPane", `translate(0 ${BW.y0}) scale(1 ${(1 - pu * (day ? 0 : 1)).toFixed(3)}) translate(0 ${-BW.y0})`);
    const bq = E(c.bagOut, c.bagOut + 0.35, t, eo), gq = E(c.grab, c.grab + 0.15, t, SMO);
    setO("bagX", !day && t >= c.bagOut && t < c.grab + 0.15 ? 1 : 0);
    setT("bagX", `translate(${f1(lerp(40, 260, bq))} ${f1(lerp(640, 742, bq) - 60 * Math.sin(Math.PI * bq))}) rotate(${f1(-30 + 30 * bq)}) scale(0.9)`);
    /* Tarik climbs out: the figure rises from below the sill (clipped there), pops out onto the grass, grabs the bag, runs left */
    const rq = E(c.rise0, c.rise1, t, eo), oq = E(c.outT, c.outE, t, SMO), aq = E(c.outT, c.outT + 0.15, t, SMO), runQ = E(c.run0, c.runE, t, lin);
    const tOn = !day && t >= c.rise0;
    const feetY = t < c.outT ? lerp(1010, 872, rq) : lerp(872, 760, oq), tx = lerp(20, 50, oq) - 760 * runQ;
    css1("tcw", "height", t >= c.outT ? "6000px" : `${3000 + BW.y1}px`);
    const ts = { on: tOn, x: tx - 20, y: feetY - 1000, noL: 1, noR: 1, mood: t < c.outE ? "nervous" : "fear", look: t < c.grab ? -4 : -9, lookY: t < c.outT ? -6 : 0, blink: 0, bags: 0, lean: t < c.outT ? 0 : (runQ > 0 ? -8 : 0), bob: 0 };
    if (runQ > 0 && runQ < 1) { ts.legL = 22 * Math.sin(runQ * Math.PI * 5); ts.legR = -ts.legL; ts.bob = 8 * Math.abs(Math.sin(runQ * Math.PI * 5)); }
    P2.pose(byId("tarX"), ts);
    const sL = shoulder(20, 1000, 1, ts, 0), sR = shoulder(20, 1000, 1, ts, 1);
    let A = [BW.x0 + 20, BW.y1 - 4], B = [BW.x1 - 20, BW.y1 - 4];   // hands on the sill (pulling up)
    if (t >= c.outT) { A = mixP(A, [sL[0] - 20, sL[1] + 110], aq); B = mixP(B, [sR[0] + 20, sR[1] + 110], aq); }
    if (t >= c.grab) { B = mixP(B, [lerp(sR[0] + 50, sR[0] + 40, gq), sR[1] + 120], gq); }
    drawArm("txA", sL, A, 0, { off: !tOn, need: 130, reach: 236 }); const Bh = drawArm("txB", sR, B, 1, { off: !tOn, need: 130, reach: 236 });
    if (t >= c.grab && !day) { setO("bagX", 1); setT("bagX", `translate(${f1(Bh[0] + 10)} ${f1(Bh[1] + 50)}) rotate(8) scale(0.8)`); }
    /* Mama: hidden behind the closed door; in the doorway once it opens; steps out-left on "Nema ga."; arms crossed; watches them pass */
    const ms = E(c.mStep, c.mStep + 0.35, t, SMO), mOn = day && op > 0.3;
    mamaX = lerp(MAMA.x, MAMA2.x, ms); mamaY = lerp(MAMA.y, MAMA2.y, ms);
    const passing = inW(t, c.tr2 + 0.2, c.tr2 + 1.2) || inW(t, c.tr1 + 0.2, c.tr1 + 1.2);
    const mst = { on: mOn, x: mamaX - MAMA.x, y: mamaY - MAMA.y, noL: 1, noR: 1, blink: blink(t, 0.8), mood: "stern", look: 8, lookY: -6, head: 0, bob: 0.8 * Math.sin(t * 1.6) };
    if (t < c.mStep) Object.assign(mst, { mood: "surprised", look: 9, lookY: -6 });
    if (t >= c.mStep) Object.assign(mst, { mood: "stern", look: 9, lookY: -7, head: -3 });
    if (t >= c.carry) Object.assign(mst, { mood: "stern", look: passing ? 9 : 6, lookY: -4, head: passing ? 3 : 0 });
    if (t >= c.tr1 + 0.25) Object.assign(mst, { mood: "sad", look: 9, lookY: -3 });
    P2.pose(byId("mamaD"), mst);
    const mL = shoulder(MAMA.x, MAMA.y, 1, mst, 0), mR = shoulder(MAMA.x, MAMA.y, 1, mst, 1), cross = E(c.mStep, c.mStep + 0.3, t, SMO);
    drawArm("maA", mL, mixP([mL[0] - 10, mL[1] + 110], [mR[0] - 6, mR[1] + 40], cross), 0, { off: !mOn, need: 120, reach: 210 });
    drawArm("maB", mR, mixP([mR[0] + 10, mR[1] + 110], [mL[0] + 6, mL[1] + 50], cross), 1, { off: !mOn, need: 120, reach: 210 });
    /* the bad guys at the door (polite), then into the house (the whip) */
    const outside = day && t < c.carry, gq2 = E(c.go, c.go + 0.3, t, SMO);
    const b1 = { on: outside, x: lerp(0, -150, gq2), y: lerp(0, -40, gq2), s: B1D.s * lerp(1, 0.94, gq2), tt: t, bob: 1.2 * Math.sin(t * 1.8), head: -4, headX: -6, sh2: [0, 0, 0] };
    const b2 = { on: outside, x: lerp(0, 150, gq2), y: lerp(0, -40, gq2), s: B2D.s * lerp(1, 0.94, gq2), tt: t + 1.3, bob: 1.2 * Math.sin(t * 1.7 + 1), head: 4, headX: 6 };
    if (inW(t, c.door + 0.05, c.open)) { const kq = E(c.door + 0.05, c.door + 0.2, t, SMO) * (1 - E(c.open - 0.15, c.open, t, SMO)), kn = c.knocks.reduce((a, x) => a + 14 * once(t, x - 0.06, 0.12), 0);
      b1.handL = mixP([44, 520], [170 + (410 - B1D.x) / B1D.s - kn, 810 + (330 - B1D.y) / B1D.s], kq); }
    if (outside && inW(t, LS("e4b9") - 0.1, LS("e4b9") + 0.7)) b1.head = -4 + 3 * once(t, LS("e4b9"), 0.5);   // the polite nod on "Dobar dan."
    BG.pose(byId("b1o"), b1); BG.pose(byId("b2o"), b2);
    b1h = [B1D.x + b1.x, B1D.y + b1.y - 700 * b1.s];
    /* the carry-out: bad2 (the TV on the console, the mirror on top), then bad1 (the chair over his head, the jar with the clippers in it) */
    [["2", c.tr2, B2D.s, "cw2", "b2c"], ["1", c.tr1, B1D.s, "cw1", "b1c"]].forEach(([k, t0, s0, cw, id]) => {
      const p = carryPos(t, t0, s0, 1000), on = day && t >= t0 && p.wk < 1;
      const box = p.st > 0.5 ? [-3000, -3000, 6000, 6000] : [DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0 + 40];
      const e = byId(cw); css1(e, "left", box[0] + "px"); css1(e, "top", box[1] + "px"); css1(e, "width", box[2] + "px"); css1(e, "height", box[3] + "px");
      css1(cw + "I", "left", -box[0] + "px"); css1(cw + "I", "top", -box[1] + "px");
      const st = { on, x: p.x, y: p.y, s: p.s, tt: t, bob: p.mv ? 0 : 1.2 * Math.sin(t * 2), legL: p.mv ? 15 * Math.sin(p.wk * Math.PI * 4) : 0, legR: p.mv ? -15 * Math.sin(p.wk * Math.PI * 4) : 0, head: -6, headX: -8 };
      if (k === "2") { st.handL = [56, 420]; st.handR = [284, 420]; }
      else { st.handL = [130, -60]; st.handR = [262, 560]; st.head = -4; }
      BG.pose(byId(id), st);
      const pe = byId(id + "P"); css1(pe, "visibility", on ? "visible" : "hidden");
      css1(pe, "transform", `translate(${f1(p.x)}px,${f1(p.y + (p.mv ? -10 * Math.abs(Math.sin(p.wk * Math.PI * 4)) : 0))}px) scale(${p.s.toFixed(4)})`);
      css1(byId(id), "filter", p.st < 1 ? `brightness(${(0.35 + 0.65 * p.st).toFixed(2)})` : "none"); css1(pe, "filter", p.st < 1 ? `brightness(${(0.35 + 0.65 * p.st).toFixed(2)})` : "none");
    });
  }

  /* ================= behind the garages ================= */
  let gHead = [GX, 400], g1h = [200, 0];
  function poseGar(t, C0) {
    /* the two pass in the foreground (legs only, close to the lens), stop past him; the ping; they walk back and turn */
    const passQ = (k) => E(c.pass + k * 0.3, c.pass + k * 0.3 + 1.0, t, lin), backQ = E(c.back0, c.back0 + 0.6, t, SMO);
    [["b1n", 0, 1], ["b2n", 1, 2]].forEach(([id, k, ph]) => { const q = passQ(k), x = t < c.back0 ? lerp(-900, 900, q) : lerp(1000, k ? 520 : 250, backQ), mv = (q > 0 && q < 1 && t < c.back0) || (backQ > 0 && backQ < 1);
      const w = t < c.back0 ? q : backQ;
      BG.pose(byId(id), { on: t < c.wide, x, y: 0, tt: t, bob: mv ? 0 : 1, legL: mv ? 18 * Math.sin(w * Math.PI * 6 + ph) : 0, legR: mv ? -18 * Math.sin(w * Math.PI * 6 + ph) : 0, head: 0 }); });
    /* Tarik: crouched hugging the bag, the phone in his right hand; the ping lights it and his face */
    const lifted = t >= c.lift0, lq = E(c.lift0, c.lift1, t, eo), glow = t >= c.ping ? Math.min(1, (t - c.ping) / 0.1) : 0;
    const st = { on: true, x: 0, y: -210 * lq, sit: lerp(118, 0, lq), noLegs: lq < 0.5 ? 1 : 0, noL: 1, noR: 1, bob: lifted ? 0 : 0.6 * Math.sin(t * 6), blink: 0, bags: 0, glow: lifted ? 0 : 0.8 * glow, mood: "fear", look: -8, lookY: -2, head: 3, lean: 0 };
    if (t >= c.pass && t < c.ping) Object.assign(st, { mood: "terrified", look: 8 * Math.sin((t - c.pass) * 2.6), lookY: -3, wide: 1.06 });
    if (t >= c.pass + 1.4 && t < c.ping) Object.assign(st, { mood: "nervous", look: 6, lookY: 0, wide: 1 });
    if (t >= c.ping) Object.assign(st, { mood: "terrified", look: 2, lookY: 8, wide: 1.12, head: 6 });
    if (t >= c.back0 + 0.2) Object.assign(st, { mood: "terrified", look: 9, lookY: -4, head: 0 });
    if (t >= c.wide) Object.assign(st, { mood: "terrified", look: 9, lookY: -9, head: -4, wide: 1.1 });
    if (lifted) { st.legL = 14 * Math.sin(t * 9); st.legR = -14 * Math.sin(t * 9 + 0.6); }
    P2.pose(byId("tarG"), st);
    setO("gShins", lq < 0.5 ? 1 : 0);
    gHead = [GX, 640 - 432 + 106 + st.sit + st.y];
    const sL = shoulder(GX, 640, 1, st, 0), sR = shoulder(GX, 640, 1, st, 1);
    const bagP = lifted ? [lerp(GX, GX - 90, lq), lerp(560, 600, lq)] : [GX, 560];
    setT("bagG", `translate(${f1(bagP[0])} ${f1(bagP[1])}) rotate(${f1(lifted ? -30 * lq : 0)}) scale(0.85)`);
    const phP = lifted ? [GX + 60 + 40 * lq, lerp(sR[1] + 120, 625, lq)] : [GX + 34, sR[1] + 92 + (t >= c.ping ? -10 * E(c.ping, c.ping + 0.2, t, eo) : 0)];
    setT("phG", `translate(${f1(phP[0])} ${f1(phP[1])}) rotate(${f1(lifted ? 80 * lq : -8)})`); setO("phGiS", t >= c.ping && t < c.wide + 0.5 ? 1 : 0);
    drawArm("tgA", sL, lifted ? [sL[0] - 40, sL[1] + 100] : [GX - 46, 560], 0, { need: 120, reach: 220 });
    drawArm("tgB", sR, lifted ? [sR[0] + 40, sR[1] + 100] : [phP[0] + 4, phP[1] + 24], 1, { need: 120, reach: 220 });
    /* the wide: both stand over him; bad1 lifts him by the hoodie */
    const w = t >= c.wide;
    const r1 = E(c.lift0 - 0.3, c.lift0, t, SMO);
    const b1 = { on: w, x: 230, y: 0, tt: t, bob: 1.3 * Math.sin(t * 1.8), head: -6, headX: -10 + 6 * once(t, c.wide + 0.2, 0.5) };
    const lc = (P) => [P[0] - (230 - 170), P[1] - (640 - 810)];
    if (t >= c.lift0 - 0.3) { b1.handL = mixP([44, 520], lc([GX + 6, 640 - 432 + 200 + st.sit + st.y]), r1); b1.lean = -4 * r1; }
    BG.pose(byId("b1g"), b1); BG.pose(byId("b2g"), { on: w, x: 470, y: 0, tt: t + 1.3, bob: 1.3 * Math.sin(t * 1.7 + 1), head: -4, headX: -8 });
    g1h = [230, 640 - 810 + 30];
  }

  /* ================= the trg ================= */
  function poseSq(t, C0) {
    W.SETX.poseSquare(t);
    /* Tarik: briefs only, hunched, both arms covering himself; flinches at each flash */
    const fl = c.flashes.reduce((a, x) => Math.max(a, once(t, x, 0.3)), 0);
    const st = { on: true, x: 0, noL: 1, noR: 1, bob: 0.8 * Math.sin(t * 1.4), blink: blink(t, 1.3), look: 6 * Math.sin(t * 1.3), lookY: 6, head: 4, mood: "scared", bags: 0, lean: 0, headX: -6 * fl };
    if (t >= c.nije) Object.assign(st, { mood: "disappointed", look: 0, lookY: 7, head: 6 });
    P2.pose(byId("tarQ"), st);
    const sL = shoulder(QT.x, 640, 1, st, 0), sR = shoulder(QT.x, 640, 1, st, 1);
    drawArm("qA", sL, [QT.x - 6, 640 - 432 + 314 - 4 * fl], 0, { need: 140, reach: 220, sleeve: -0.01 });
    drawArm("qB", sR, [QT.x + 30, 640 - 432 + 236 - 4 * fl], 1, { need: 140, reach: 220, sleeve: -0.01 });
    /* the bystanders film him: phones up beside their heads, pointed at him; flashes (each phone in turn) */
    const all = BY.map(([id, L, x, y, side, mood]) => [id, x, side, mood, 0]).concat(BYB.map(([id, L, x, side, mood]) => [id, x, side, mood, 1]));
    all.forEach(([id, x, side, mood], k) => {
      const ps = { on: true, noL: side === 0 ? 1 : 0, noR: side === 1 ? 1 : 0, bob: 0.8 * Math.sin(t * 1.5 + k), blink: blink(t, 0.4 + k * 0.7), look: x < 0 ? 7 : -7, lookY: 2, mood, head: x < 0 ? 3 : -3 };
      P2.pose(byId(id), ps);
      const sh = shoulder(x, 640, 1, ps, side), dir = x < 0 ? 1 : -1, hand = [sh[0] + dir * 40, sh[1] - 66 + 3 * Math.sin(t * 2 + k)];
      drawArm(id + "A", sh, hand, side, { need: 120, reach: 200, sleeve: -0.5 });
      setT(id + "P", `translate(${f1(hand[0] + dir * 6)} ${f1(hand[1] - 34)}) rotate(${f1(dir * 8)})`);
      const fi = c.flashes.findIndex((f, j) => j % all.length === k && t >= f && t < f + 0.1);
      setO(id + "PF", fi >= 0 ? 1 : 0);
    });
  }

  /* ================= bubbles (dialogue only) ================= */
  const Bb = (id, who, lines, end, o) => Object.assign({ who, a: LS(id) - 0.05, b: Math.min(LE(id) + 0.2, end - 0.02), lines, at: LS(id) + 0.3 }, o);
  const bubbles = [
    Bb("e4t1", "tar", ["Dvadeset četiri sata.", "Ne spavam."], LS("e4n6")),
    Bb("e4k1", "kl", ["Ja idem."], c.walk0 + 0.6),
    Bb("e4t10", "tar", ["Ja bježim."], c.ext),
    Bb("e4b9", "b1d", ["Dobar dan.", "Gdje je Tarik?"], LS("e4m2") - 0.02), Bb("e4m2", "ma", ["Nema ga."], c.closeB), Bb("e4b10", "b1d", ["Onda uzimamo ovo."], c.carry),
    Bb("e4b11", "b1g", ["Nije ti to trebalo."], c.black, { top: 330 }),
    Bb("e4t11", "eye", ["Ovo im nije trebalo."], c.card, { top: 1530 }),
  ];
  const heads = {
    tar: () => ({ Zl: 985, x: tarX, y: TH.y - 432 + 40 + tarY }),
    kl: () => ({ Zl: 990, x: klX, y: 640 - 432 + 106 - 40 }),
    b1d: () => ({ Zl: 1300, x: b1h[0], y: b1h[1] }),
    ma: () => ({ Zl: 1300, x: mamaX, y: mamaY - 432 + 40 }),
    b1g: () => ({ Zl: 1000, x: g1h[0], y: g1h[1] }),
    eye: (t) => { const C0 = shot(t).C, k = 1000 / (1000 - C0.z); return { Zl: 1000, x: C0.x, y: C0.y + (1180 - 960) / k }; },
  };

  /* ================= screen-fixed DOM: the phone frame, the night tint, the black, the notification, the eyes ================= */
  let D = {};
  function init() {
    const bub = byId("bub");
    const eyeL = Object.assign({}, TB);
    bub.insertAdjacentHTML("beforebegin", `
      <div id="ntint" data-layout-ignore style="position:absolute;inset:0;z-index:49;pointer-events:none;opacity:0;background:#1B2450;mix-blend-mode:multiply"></div>
      <div id="mtint" data-layout-ignore style="position:absolute;inset:0;z-index:49;pointer-events:none;opacity:0;background:linear-gradient(180deg,rgba(255,190,140,.22),rgba(255,220,170,.08) 50%,rgba(60,70,120,.12))"></div>
      <div id="povf" data-layout-ignore style="position:absolute;inset:0;z-index:52;pointer-events:none;opacity:0;border:22px solid #0b0b0b;border-radius:78px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.10),inset 0 0 80px rgba(0,0,0,.25)"></div>
      <div id="ntf" data-layout-ignore style="position:absolute;left:70px;right:70px;top:640px;z-index:56;visibility:hidden;border-radius:38px;background:rgba(250,248,242,.97);box-shadow:0 24px 60px rgba(0,0,0,.45);padding:30px 34px;display:flex;gap:26px;align-items:center;font-family:'Plus Jakarta Sans',sans-serif;color:#141414">
        <div style="flex:none;width:96px;height:96px;border-radius:24px;background:#2F8A4E;display:flex;align-items:center;justify-content:center"><svg width="58" height="52" viewBox="0 0 58 52"><path d="M29 2C14 2 2 11 2 23c0 7 4 13 10 17l-3 10 12-7c3 1 5 1 8 1 15 0 27-9 27-21S44 2 29 2Z" fill="#fff"/></svg></div>
        <div style="flex:1;min-width:0"><div style="font:800 46px/1.1 'Plus Jakarta Sans';letter-spacing:-.5px">mama</div><div style="font:600 46px/1.2 'Plus Jakarta Sans';letter-spacing:-.4px;color:#333;margin-top:6px">gdje si ti???</div></div>
        <div style="flex:none;align-self:flex-start;font:600 30px/1 'Plus Jakarta Sans';color:#888">sad</div></div>
      <div id="blk" data-layout-ignore style="position:absolute;inset:0;z-index:57;pointer-events:none;opacity:0;background:#050506"></div>
      <div id="eyeW" data-layout-ignore style="position:absolute;inset:0;z-index:53;overflow:hidden;display:none;background:#1a1714">
        <div id="eyeS" style="position:absolute;left:0;top:0;width:160px;height:440px;transform-origin:0 0">${P2.el("tEye", eyeL, 80, 432).replace('class="pp"', 'class="pp" style="position:absolute;left:0;top:0"').replace(/style="left:0px;top:0px"/, 'style="position:absolute;left:0;top:0"')}</div>
        <div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 55% at 50% 42%,rgba(0,0,0,0) 30%,rgba(0,0,0,.55) 70%,rgba(0,0,0,.92) 100%)"></div>
        <div style="position:absolute;inset:0;background:#2A3560;mix-blend-mode:multiply;opacity:.55"></div>
        <div id="eyeF" style="position:absolute;inset:0;background:#050506;opacity:1"></div></div>`);
    ["ntint", "mtint", "povf", "ntf", "blk", "eyeW", "eyeS", "eyeF"].forEach((k) => { D[k] = byId(k); });
    window.__frameHooks = (window.__frameHooks || []).concat([poseDom]);
  }
  function poseDom(t) {
    css1(D.povf, "opacity", isPov(t) ? "1" : "0");
    css1(D.ntint, "opacity", (inW(t, c.ext, c.door) ? 0.6 : inW(t, c.gar, c.trg) ? 0.35 : 0).toFixed(2));
    css1(D.mtint, "opacity", t >= c.trg && t < c.eyes ? "1" : "0");
    css1(D.ntf, "visibility", inW(t, c.ping + 0.08, c.back0 + 0.55) ? "visible" : "hidden");
    if (inW(t, c.ping + 0.08, c.back0 + 0.55)) { const q = E(c.ping + 0.08, c.ping + 0.3, t, (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2)); css1(D.ntf, "transform", `translateY(${f1(-40 * (1 - q))}px) scale(${(0.9 + 0.1 * q).toFixed(3)})`); }
    /* the black: hard cut after the lift (thuds), a quick fade in to the trg; then a fade to black into the eyes */
    const bk = inW(t, c.black, c.trg) ? 1 : t >= c.trg && t < c.trg + 0.35 ? 1 - (t - c.trg) / 0.35 : t >= c.trgE && t < c.eyes ? (t - c.trgE) / (c.eyes - c.trgE) : 0;
    css1(D.blk, "opacity", clamp(bk).toFixed(2));
    /* the eyes: a close shot from slightly above, low light; fades up from black; a slow push */
    const on = t >= c.eyes && t < c.filmEnd + 1; css1(D.eyeW, "display", on ? "block" : "none"); if (!on) return;
    css1(D.eyeF, "opacity", (1 - E(c.eyes, c.eyes + 0.6, t, SMO)).toFixed(2));
    const k = 7.2 + 0.9 * E(c.eyes, c.card, t, lin);
    css1(D.eyeS, "transform", `translate(${f1(540 - 80 * k)}px,${f1(880 - 108 * k)}px) scale(${k.toFixed(3)},${(k * 0.93).toFixed(3)})`);
    P2.pose(byId("tEye"), { on: true, mood: "menaceX", look: 0, lookY: -5, blink: inW(t, LE("e4t11") + 0.25, LE("e4t11") + 0.35) ? 1 : 0, bags: 0, head: 0 });
  }

  return { sets: [basement, ext, garage, square], shot, sharp: CUTS.map((x) => [x - 0.02, x + 0.2]), bubbles, heads, init, pose: { basement: poseBasement, ext4: poseExt, gar4: poseGar, square: poseSq } };
};

/* ================================================================ PART 3: THE DOM LAYER (the counter, the live chat, the stamp, the end card) ================================================================ */
window.Z.film = function (tl) {
  const Z = window.Z, c = Z.T.cues, S = Z.series, M = Z.money, L = S.labels, IR = { immediateRender: false };
  const day = (n) => ["day", L.day, `${n}/${S.days}`], debt = (n, lab = L.debt) => ["debt", lab, `${HUD.fmt(n)} KM`], view = (n) => ["view", "UŽIVO", HUD.fmt(n)];
  const daySet = (t, a, b) => HUD.count(tl, t - 0.012, "day", a, b, 0.01, L.day, `/${S.days}`);
  const dcount = (t, a, b, d = 0.45, lab = L.debt) => HUD.count(tl, t, "debt", a, b, d, lab);
  const vcount = (t, a, b, d = 0.4) => HUD.count(tl, t, "view", a, b, d, "UŽIVO", "");
  const pop = (t) => { tl.fromTo("#hudbar", { scale: 1 }, { scale: 1.14, duration: 0.07, ease: "power2.out", ...IR }, t); tl.fromTo("#hudbar", { scale: 1.14 }, { scale: 1, duration: 0.2, ease: "back.out(2.4)", ...IR }, t + 0.07); };
  HUD.whole = true;
  HUD.mount();
  document.head.appendChild(Object.assign(document.createElement("style"), { textContent: `#lvV,#lvT{display:none!important} #lvK{top:404px!important}` }));
  HUD.recap2(tl, c.rec, c.recOut, Object.assign({ stampAt: c.stamp }, Z.recap));
  HUD.bar(tl, c.hud, [day(8), debt(M.d0)]); HUD.count(tl, c.hud, "debt", M.d0 - 0.001, M.d0, 0.01, L.debt); HUD.count(tl, c.hud, "day", 7.999, 8, 0.01, L.day, `/${S.days}`);
  dcount(c.coin0 + 0.28, M.d0, M.tips, c.coin1 - c.coin0);
  c.days.forEach((t, k) => { daySet(t, 8 + k, 9 + k); dcount(t + 0.04, M.tips - 400 * k, M.tips - 400 * (k + 1), 0.5); });
  daySet(c.night, 10, 11);
  /* the live: + the viewers cell (one clean bar) */
  HUD.barSwap(tl, c.live - 0.02, [day(11), debt(M.d10), view(4)]); vcount(c.live + 0.06, 0, 4, 0.3);
  tl.fromTo("#hc-view", { scale: 1 }, { keyframes: [{ scale: 1.35 }, { scale: 1 }], duration: 0.4, ease: "none", ...IR }, c.look4 + 0.15);
  /* the day: cuts + small tips → 3.600 by 15:00 */
  dcount(c.cuts0 + 0.2, M.d10, 3930, 1.2); dcount(c.tip2, 3930, 3790, 1.0); dcount(c.h15 - 0.3, 3790, M.fali, 0.6);
  vcount(c.h15, 4, 38, 0.35); vcount(c.walk0, 38, 2, 0.7);
  /* the live ends: the bar loses the viewers; FALI */
  HUD.barSwap(tl, c.liveEnd, [day(11), debt(M.fali)]); dcount(c.liveEnd + 0.08, M.fali, M.fali, 0.01);
  pop(c.d36); dcount(c.d36 + 0.07, M.fali, M.fali, 0.01, "FALI");
  dcount(c.runN, M.fali, M.fali, 0.01);
  /* DAN 14 at the door; the garages the same night */
  HUD.barSwap(tl, c.door, [day(14), debt(M.fali)]); daySet(c.door + 0.08, 14, 14); dcount(c.door + 0.08, M.fali, M.fali, 0.01);
  tl.fromTo("#hudbar", { opacity: 1 }, { opacity: 0, duration: 0.05, ...IR }, c.black);
  /* the trg: DAN 15/14 · DUG 3.600 KM · NIJE VRAĆENO */
  HUD.bar(tl, c.trg + 0.3, [day(15), debt(M.fali)]); daySet(c.trg + 0.32, 15, 15); dcount(c.trg + 0.32, M.fali, M.fali, 0.01);
  tl.fromTo("#hudbar", { opacity: 1 }, { opacity: 0, duration: 0.25, ...IR }, c.trgE);
  const root = document.getElementById("root");
  root.insertAdjacentHTML("beforeend", `<div id="nije" data-layout-ignore style="position:absolute;left:0;right:0;top:330px;z-index:61;text-align:center;pointer-events:none"><span id="nijeS" style="display:inline-block;padding:16px 34px;border:10px solid #C8343B;border-radius:28px;color:#C8343B;background:rgba(251,248,240,.92);font:800 92px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-3px;opacity:0;box-shadow:0 20px 50px rgba(0,0,0,.35)">NIJE VRAĆENO</span></div>`);
  tl.set("#nijeS", { opacity: 0, scale: 2.8, rotation: -16 }, 0); tl.set("#nijeS", { opacity: 1 }, c.nije);
  tl.fromTo("#nijeS", { scale: 2.8, rotation: -16 }, { scale: 1, rotation: -6, duration: 0.14, ease: "power3.in", ...IR }, c.nije);
  tl.fromTo("#cam", { x: 0, y: 0 }, { keyframes: [{ x: -18, y: 11 }, { x: 14, y: -12 }, { x: -9, y: 7 }, { x: 4, y: -3 }, { x: 0, y: 0 }], duration: 0.3, ease: "none", ...IR }, c.nije + 0.14);
  tl.fromTo("#nijeS", { opacity: 1 }, { opacity: 0, duration: 0.25, ...IR }, c.trgE);
  /* the live overlay (chat + LIVE + the clock): through the phone only */
  LiveHUD.mount({ on: [c.live, c.liveEnd], viewers: [[0, 0]], tips: [[0, 0]], hearts: [[c.live, 0], [c.h15, 0.8], [c.die, 0]],
    clock: [[c.live, "00:00"], [c.cuts0, "07:00"], [c.cl2, "11:00"], [c.cl3, "13:00"], [c.h15, "15:00"]],
    msgs: Z.chat(c), hide: [[c.liveEnd, 999]] });
  /* the end card: SEZONA 1 GOTOVA */
  root.insertAdjacentHTML("beforeend", `<div id="endg" data-layout-ignore style="position:absolute;inset:0;z-index:70;opacity:0;pointer-events:none;background:rgba(11,11,11,.55);-webkit-backdrop-filter:blur(22px) saturate(.85);backdrop-filter:blur(22px) saturate(.85)"></div>
    <div id="endc" data-layout-ignore style="position:absolute;left:0;right:0;top:0;height:1920px;z-index:71;opacity:0;pointer-events:none;text-align:center;color:#F2EFE6;font-family:'Plus Jakarta Sans',sans-serif">
      <div style="position:absolute;left:0;right:0;top:500px;font:800 66px/1 'Plus Jakarta Sans';letter-spacing:4px;color:#E7C266;text-shadow:0 4px 20px rgba(0,0,0,.5)">SEZONA 1 GOTOVA</div>
      <div style="position:absolute;left:100px;width:880px;top:620px;border-radius:34px;background:#FBF8F0;color:#141414;border:6px solid #141414;box-shadow:10px 10px 0 #141414;padding:40px 44px;box-sizing:border-box;font:800 72px/1.08 'Plus Jakarta Sans';letter-spacing:-2px">Šta da Tarik radi u sezoni 2?</div>
      <div style="position:absolute;left:108px;right:108px;top:980px;font:800 54px/1.2 'Plus Jakarta Sans';letter-spacing:-.6px;color:#F2EFE6;text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)">Piši u komentarima.</div></div>`);
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.card);
  tl.fromTo("#endc", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.card + 0.2);
};
