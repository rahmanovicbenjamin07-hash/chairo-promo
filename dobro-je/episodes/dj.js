/* episodes/dj.js: lines (NARACIJA.md, approved 2026-12-22; ids = the script's row numbers), cues, sounds. speak = the script, say = what the voice is given. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "kenan", gap: 0.1, speak: "Je l' dobro?", say: "Jel dobro?" },
    { id: "l2", who: "edin", gap: 0.08, speak: "Dobro je." },
    { id: "l4", who: "treci", gap: 1.65, hollow: 0.35, speak: "Nije." },
    { id: "l5", who: "drugi", gap: 0.55, speak: "Šuti." },
    { id: "l6", who: "treci", gap: 0.12, hollow: 0.35, speak: "Krivo je iza uha." },
    { id: "l7", who: "drugi", gap: 0.2, hollow: 0, room: 0.04, speak: "Neću da ga uvrijedim." },
    { id: "l8", who: "treci", gap: 0.1, hollow: 0.18, speak: "Pa ja ću.", say: "Pa, ja ću!" },
    { id: "l9", who: "kenan", gap: 0.74, speak: "Sigurno?" },
    { id: "l10", who: "edin", gap: 1.0, speak: "Sigurno. Top je.", keep: 0.16 },
    { id: "l11", who: "kenan", gap: 0.5, speak: "Ako ti kažeš." },
    { id: "l12", who: "edin", gap: 0.8, room: 0.1, speak: "Šta ćeš ti ovdje?" },
    { id: "l13", who: "treci", gap: 0.12, room: 0.1, speak: "Živim ovdje." },
    { id: "l14", who: "edin", gap: 0.92, room: 0.1, keep: 0.4, speak: "Kako je bilo… Ne sada.", say: "Kako je bilo. Ne sada." },
    { id: "l15", who: "treci", gap: 0.12, room: 0.05, speak: "Daj ovamo." },
    { id: "l16", who: "edin", gap: 0.12, room: 0.1, speak: "Da cijeli grad čita?" },
    { id: "l17", who: "treci", gap: 0.1, room: 0.1, keep: 0.14, speak: "Privatno je. Čita samo salon." },
    { id: "l18", who: "treci", gap: 0.55, room: 0.1, keep: 0.22, speak: "Malo krivo iza uha. Potpis, treći.", say: "Malo krivo iza uha. Potpis: treći." },
    { id: "l19", who: "edin", gap: 0.62, room: 0.1, speak: "Sad mu više ne smijem na oči." },
    { id: "l20", who: "kenan", gap: 0.78, speak: "Prvo uho." },
    { id: "l21", who: "edin", gap: 0.1, speak: "Kakvo uho?" },
    { id: "l22", who: "kenan", gap: 0.12, keep: 0.14, speak: "Dobio sam poruku. Potpisan treći." },
    { id: "l23", who: "edin", gap: 0.12, speak: "Ne poznajem čovjeka." },
    { id: "l24", who: "kenan", gap: 0.12, keep: 0.14, speak: "Šteta. Jedini pošten." },
    { id: "l25", who: "kenan", gap: 2.05, speak: "Je l' dobro?", say: "Jel dobro?" },
    { id: "l26", who: "edin", gap: 0.08, speak: "Dobro je." },
    { id: "l27", who: "kenan", gap: 0.12, speak: "Ne pitam tebe." },
    { id: "l28", who: "kenan", gap: 0.12, hollow: 0.12, speak: "Jedan,", say: "Jedan," },   /* two takes, so each number falls on its mirror */
    { id: "l28b", who: "kenan", gap: 0.24, hollow: 0.2, speak: "dva…", say: "Dva." },
    { id: "l29", who: "kenan", gap: 0.12, hollow: 0.3, speak: "Je l' sad dobro?", say: "Jel sad dobro?" },
    { id: "l30", who: "treci", gap: 1.2, hollow: 0.35, speak: "…Dobro je.", say: "Dobro je." },
    { id: "cta", who: "kenan", gap: 0.32, speak: "Pošalji ovo frizeru kojem uvijek kažeš „dobro je”.", say: "Pošalji ovo frizeru, kojem uvijek kažeš dobro je." },
  ],
  cues: (L) => {
    const c = {}, s = L.s, e = L.e, w = L.w;
    /* the first flight: starts on the end of Edin's nod, stops on "Nije." */
    c.nod = s("l2") + 0.06; c.fly = s("l2") + 0.3; c.stop = s("l4") - 0.02; c.flyD = c.stop - c.fly;
    c.look = e("l4") + 0.04; c.ear = s("l6") - 0.12; c.earI = s("l6") - 0.06; c.earE = e("l6") + 0.08; c.back7 = w("l7", 2); c.lean = s("l8") - 0.1; c.inh = e("l8") + 0.02; c.hush = c.inh + 0.24;
    c.rev = s("l9") - 0.08;   /* a cut, no flight */
    c.mmm = e("l10") + 0.02;
    /* the mirror itself is the cut: down, at us, over, its dark back fills the frame at c.home, on down */
    c.down = s("l11") + 0.42; c.home = e("l11") + 0.16; c.lay = c.home + 0.4; c.seen = s("l12") - 0.1; c.drip = c.home + 0.06;
    c.buzz = e("l13") + 0.1; c.open = s("l14") + 0.02; c.no = w("l14", 3) + 0.2; c.grab = s("l15") + 0.06; c.tug = s("l16") + 0.02; c.hold = c.tug + 1.12;
    c.tapP = w("l17", 0) + 0.52; c.salon = w("l17", 2) + 0.35; c.type = s("l18") - 0.1; c.typeE = e("l18") - 0.36; c.send = e("l18") - 0.02; c.sent = c.send + 0.14;
    c.land = s("l19") + 0.16; c.towel = s("l19") + 0.42; c.wipe = e("l19") - 0.02; c.shop2 = c.wipe + 0.32; c.clipA = c.shop2 + 0.1; c.uho = w("l20", 1) + 0.05;
    c.ph = s("l22") - 0.16; c.phD = w("l24", 1) + 0.2; c.cutI = e("l24") - 0.1; c.cutA = c.cutI + 0.42; c.cutE = s("l25") - 0.62; c.up = s("l25") - 0.46;
    c.nod2 = s("l26") + 0.06; c.count = [s("l28"), s("l28b")]; c.fly2 = c.count[0] - 0.3; c.stop2 = c.fly2 + 1.95;
    c.chk = e("l29") + 0.04; c.chk2 = c.chk + 0.56; c.yes = s("l30"); c.sigh = e("l30") + 0.02; c.rev2 = 999; c.glassIn = s("l30") + 0.22;   /* v8 (owner): no shop at the end; the blur and a small pull-back start while he says "Dobro je." */ c.rev2D = 0.1;    c.cta = s("cta"); c.low = 999; c.filmEnd = e("cta") + 0.9;
    return c;
  },
  /* Edin's own "Dobro je." again from deeper and deeper mirrors: [t, level] */
  echo: (c) => [1, 2].map((m) => [window.TUN.pass(c, m), m]),
  /* one real sound per event; nothing under a voice louder than the voice */
  sfx: [
    ["tings", "dj/ting2.wav", 0, 0.9, -21, { vary: 1, ph: 0.01, fo: 0.5 }], ["tingUp", "dj/ting2.wav", 0, 0.5, -24, { ph: 0.01, fo: 0.3 }],
    ["creaks", "dl/501015.mp3", [0.36, 0.7, 0.6], 0.34, -24, { vary: 1, room: 0.3, fo: 0.08 }],
    ["skin", "dj/skin.wav", 0, 0.25, -21, { room: 0.12 }], ["inhale", "dj/breath-in.wav", 0, 0.38, -18, { room: 0.12 }], ["hushS", "dj/grab.wav", 0, 0.3, -21, { room: 0.2 }],
    ["revT", "dj/ting2.wav", 0, 0.6, -21, { ph: 0.01, fo: 0.3 }], ["mmm", "dj/mmm.wav", 0, 0.6, -14, { room: 0.35 }],
    ["glass", "dj/glass-wood-b.wav", 0, 0.36, -12, {}], ["drip", "dj/drip.wav", 0, 0.3, -20, { room: 0.2 }], ["buzzS", "dj/buzz-glass.wav", 0, 0.42, -16, {}], ["taps", "dj/tap.wav", 0, 0.09, -17, { vary: 1 }],
    ["squeak", "dj/squeak.wav", 0, 0.34, -16, { room: 0.1 }], ["grabS", "dj/grab.wav", 0, 0.3, -13, {}], ["lift", "dj/phone-wood-up.wav", 0, 0.38, -19, {}], ["landS", "dj/phone-wood-down.wav", 0, 0.26, -15, {}],
    ["keys", "dj/key.wav", 0, 0.055, -24, { vary: 1 }], ["haptic", "haptic.wav", 0, 0.3, -15, {}], ["towelS", "dj/towel.wav", 0, 0.5, -15, { vary: 1 }], ["combS", "dj/comb.wav", 0, 0.6, -21, {}],
    ["phUp", "dj/phone-wood-up.wav", 0, 0.38, -16, {}], ["phDn", "dj/phone-wood-down.wav", 0, 0.26, -13, {}], ["sighS", "dj/breath-out.wav", 0, 0.7, -23, { room: 0.25 }], ["sighC", "dj/breath-out.wav", 0.04, 0.6, -27, { vary: 1, room: 0.5 }],
    ["snips", "dj/snip.wav", 0, 0.13, -27, { vary: 1 }],
  ],
  xcues: (c, L) => { c.tings = [...[1, 2].map((m) => window.TUN.pass(c, m)), ...[1, 2].map((m) => window.TUN.pass(c, m, 1))]; c.tingUp = [0.02, c.up + 0.34, c.down + 0.04]; c.creaks = [0, 1].map((i) => c.look + 0.02 + i * 0.2).concat([c.lean + 0.02, c.chk2 - 0.02]);
    c.skin = [c.ear + 0.3, c.chk + 0.16, c.chk2 + 0.16, c.shop2 + 0.66]; c.inhale = c.inh - 0.04; c.hushS = c.hush - 0.02; c.revT = c.rev;
    c.glass = c.home + 0.3; c.buzzS = c.buzz; c.taps = [c.open, c.tapP, c.send]; c.squeak = c.grab - 0.3; c.grabS = c.grab; c.lift = c.tug + 0.04; c.landS = c.land;
    c.keys = Array.from({ length: 26 }, (_, i) => c.type + (c.typeE - c.type) * i / 25); c.haptic = c.sent; c.towelS = [c.towel + 0.12, c.shop2 + 0.18]; c.combS = L.s("l19") + 0.45; c.phUp = c.ph; c.phDn = c.phD + 0.3; c.sighS = c.sigh + 0.04; c.sighC = [c.sigh + 0.1, c.sigh + 0.16]; c.snips = [c.cta + 0.9, c.cta + 1.35, c.cta + 1.9, c.cta + 2.5]; },
  clip: (c) => [[c.clipA, c.uho + 0.02, -27], [c.cutA - 0.12, c.cutE - 0.1, -15], [c.cta + 0.2, c.filmEnd, -39]],
  rooms: (c) => [["dj/room-shop.wav", 0, c.fly + 0.8, -43], ["dl/540222.mp3", c.fly + 0.5, c.stop, -42], ["dj/room-shop.wav", c.rev, c.home + 0.05, -43], ["dj/room-bath.wav", c.home, c.shop2, -45], ["dj/room-shop.wav", c.shop2 - 0.05, c.fly2 + 0.8, -43], ["dl/540222.mp3", c.fly2 + 0.6, c.stop2, -42], ["dj/room-shop.wav", c.glassIn, c.filmEnd, -43]],
});
/* the tunnel's clock, shared by picture and sound. One long eased move per flight: q 0 → 1 = how far the ZOOM has got, in octaves
   (so the picture grows at one even rate in the middle: exponential scale, no speed peak). z0, z1 = the size of the third at both ends. */
window.TUN = (function () {
  const cl = (x) => Math.max(0, Math.min(1, x)), z0 = 2.42 / 8, z1 = 1.9, oct = Math.log2(z1 / z0);
  /* trapezoid speed with smooth ends: a = share of the time speeding up, b = share braking */
  const prof = (x, a, b) => { x = cl(x); const v = 1 / (1 - a / 2 - b / 2); if (x < a) return v * (x / 2 - a / (2 * Math.PI) * Math.sin(Math.PI * x / a)); if (x < 1 - b) return v * (x - a / 2); const y = 1 - x; return 1 - v * (y / 2 - b / (2 * Math.PI) * Math.sin(Math.PI * y / b)); };
  const A = 0.32, V = 1 / (1 - A), ab = (c, n) => (n ? [c.fly2, c.stop2] : [c.fly, c.stop]);
  const q = (c, t, n) => { const [a, b] = ab(c, n); return prof((t - a) / (b - a), A, A); };
  /* 0 … 1: how fast the camera goes now, against the even middle */
  const speed = (c, t, n) => { const [a, b] = ab(c, n), x = cl((t - a) / (b - a)), y = Math.min(x, 1 - x); return y >= A ? 1 : (1 - Math.cos(Math.PI * y / A)) / 2; };
  /* when reflection m is big and near the middle (its size on screen = 1.5) */
  const pass = (c, m, n) => { const w = Math.log2(1.5 * Math.pow(2, m - 3) / z0) / oct; let [a, b] = ab(c, n); for (let i = 0; i < 40; i++) { const h = (a + b) / 2; if (q(c, h, n) < w) a = h; else b = h; } return Math.round(a * 1000) / 1000; };
  return { prof, q, speed, pass, z0, z1, oct };
})();
