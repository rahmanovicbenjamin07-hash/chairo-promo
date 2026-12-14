import re
s = open('../ko-te-sisao/config.js', encoding='utf8').read()
a = s.index('  voices: {'); b = s.index('  squeeze:')
s = s[:a] + '''  voices: {
    adi: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+24%", pitch: "+8Hz" },
    dir: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "-20Hz" },
    selma: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+18%", pitch: "-4Hz" },
    sek: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+12%", pitch: "+0Hz" },
  },
''' + s[b:]
a = s.index('  vo: ['); b = s.index('  maxLength:')
s = s[:a] + '''  vo: [
    { id: "a1", who: "adi", gap: 0.1, say: "U deset imam razgovor za posao" },
    { id: "b1", who: "selma", gap: 0.35, say: "Imaš termin" },
    { id: "a2", who: "adi", gap: 0.3, say: "Nemam" },
    { id: "r1", who: "dir", gap: 0.35, say: "Ja imam" },
    { id: "a3", who: "adi", gap: 0.35, say: "Gospodine, molim vas" },
    { id: "r2", who: "dir", gap: 0.35, say: "Gdje ti je razgovor" },
    { id: "a4", who: "adi", gap: 0.3, say: "Gore, na trećem. Kažu da je direktor grozan" },
    { id: "r3", who: "dir", gap: 0.95, say: "Grozan" },
    { id: "a5", who: "adi", gap: 0.35, say: "Užasan" },
    { id: "r4", who: "dir", gap: 0.75, say: "Sjedi" },
    { id: "a6", who: "adi", gap: 1.65, say: "Vi ste dobar čovjek" },
    { id: "s1", who: "sek", gap: 1.15, say: "Direktor kasni" },
    { id: "a7", who: "adi", gap: 0.3, say: "Eto vidite. Grozan" },
    { id: "b2", who: "selma", gap: 0.7, say: "A vi, direktore" },
    { id: "r5", who: "dir", gap: 0.4, say: "Zakazaću drugi, na Čeiru" },
    { id: "a8", who: "adi", gap: 1.75, say: "Drago mi je, direktore" },
    { id: "r6", who: "dir", gap: 1.35, say: "Izvinite što kasnim. Pustio sam jednog preko reda" },
    { id: "r7", who: "dir", gap: 1.3, say: "Dakle, ja sam grozan" },
    { id: "a9", who: "adi", gap: 0.5, say: "Grozno dobar" },
    { id: "r8", who: "dir", gap: 0.6, say: "Zašto da te primim" },
    { id: "a10", who: "adi", gap: 0.6, say: "Dobro sam ošišan" },
    { id: "r9", who: "dir", gap: 0.75, say: "Primljen" },
    { id: "a11", who: "adi", gap: 0.8, say: "Vidite da nije grozan" },
    { id: "s2", who: "sek", gap: 0.35, say: "Vidjećeš u ponedjeljak" },
  ],
''' + s[b:]
a = s.index('  music: {'); b = s.index('  sea:')
s = s[:a] + '''  music: { file: "assets/audio/music-swing.wav", volume: 0.3, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"], ["mstop3", "mres3"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
''' + s[b:]
a = s.index('  cues: (L)'); b = s.index('  /* ---------- 5.')
s = s[:a] + '''  cues: (L) => {
    const c = {};
    c.bar1 = L.s("b1") - 0.16;                         // the barber
    c.nem = L.s("a2") - 0.12;
    c.jaI = L.s("r1") - 0.2;                           // the man in the chair
    c.mol = L.s("a3") - 0.18;
    c.gdje = L.s("r2") - 0.14;
    c.gore = L.s("a4") - 0.12;
    c.groz = L.e("a4") + 0.04;                         // her scissors stop
    c.mstop = c.groz;
    c.r3in = L.s("r3") - 0.3;
    c.uz = L.s("a5") - 0.14;
    c.sj = L.s("r4") - 0.5;                            // he gets up
    c.mres = L.e("r4") + 0.08;
    c.cut = L.e("r4") + 0.12; c.neat = c.cut + 0.78; c.cutEnd = c.cut + 1.3;   // the haircut
    c.run = L.e("a6") - 0.12; c.upA = c.run + 0.4; c.atA = c.upA + 0.82;       // lift, one: Adi goes up
    c.out1 = c.atA + 0.02;
    c.sek1 = L.s("s1") - 0.1;
    c.dive = L.e("a7") + 0.1; c.shop2 = c.dive + 0.42; // down again, through every floor
    c.phIn = L.w("r5", "na") - 0.1; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2; c.stripeT = c.roll + 0.1;
    c.tapZ = Math.max(L.e("r5") + 0.1, c.phIn + 0.95); c.done = c.tapZ + 0.08; c.phOut = c.done + 0.62; c.back2 = c.phOut + 0.02;
    c.upD = c.phOut + 0.1; c.atD = L.s("r6") - 0.75;   // lift, two: the director goes up
    c.near = L.e("a8") + 0.1;
    c.ding = c.atD; c.mstop2 = c.ding; c.out2 = c.ding + 0.14;
    c.turn = L.s("r6") + 0.1;
    c.red = L.w("r6", "Pustio") - 0.05;                // the penny drops
    c.froze = L.e("r6") + 0.06;
    c.dak = L.s("r7") - 0.2;
    c.gd = L.s("a9") - 0.14;
    c.zas = L.s("r8") - 0.16;
    c.osi = L.s("a10") - 0.14;
    c.think = L.e("a10") + 0.06;
    c.prim = L.s("r9") - 0.1;
    c.mres2 = L.e("r9") + 0.02; c.leave = L.e("r9") + 0.1; c.door = c.leave + 0.5;
    c.psst = L.s("a11") - 0.3;
    c.mstop3 = L.s("s2") - 0.04; c.pon = L.s("s2") - 0.1;
    c.logoUp = L.e("s2") + 0.95; c.mres3 = c.logoUp;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.upA, c.dive];
    c.hits = [c.r3in, c.dak];
    c.taps = [c.tapZ];
    return c;
  },

''' + s[b:]
a = s.index('  sfx: ['); b = s.index('  ambience:')
s = s[:a] + '''  sfx: [
    ["a1in", "door-bell.mp3", 0.0, 0.07, 0.0, 0.9],
    ["cut", "snip.wav", 0.08, 0.14, 0.0], ["cut", "snip.wav", 0.4, 0.14, 0.0], ["cut", "snip.wav", 0.72, 0.14, 0.0],
    ["neat", "pop.mp3", 0.0, 0.12, 0.0],
    ["atA", "ting.wav", -0.04, 0.12, 0.0],
    ["ding", "ting.wav", -0.04, 0.2, 0.0],
    ["door", "thud.wav", 0.16, 0.16, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
''' + s[b:]
for x, y in [
 ('"Ko te šišao?" (2026-12-14, overnight, film 8)', '"Direktor kasni" (2026-12-14, overnight, film 9)'),
 ('lib/soap2d.js: a TV soap in two barber shops.', 'lib/house2d.js: one building cut open like a doll\'s house; the camera rides the lift.'),
 ('const c = {};', 'const c = { a1in: 0.02 };'),
 ('date: "srijeda, 16. decembar", time: "12:20"', 'date: "utorak, 15. decembar", time: "09:56"'),
 ('on his phone today, five o\'clock', 'the director books another time for today, twelve o\'clock'),
 ('statusTime: "12:20"', 'statusTime: "9:56"'),
 ('{ name: "Tarik", sub: "Šišanje, brada", next: "Danas u 17:00", look: "leo" }', '{ name: "Selma", sub: "Šišanje, brada", next: "Danas u 12:00", look: "leo" }'),
 ('sub: "16. decembar", long: "Srijeda, 16. decembar"', 'sub: "15. decembar", long: "Utorak, 15. decembar"'),
 ('sub: "17. decembar", long: "Četvrtak, 17. decembar"', 'sub: "16. decembar", long: "Srijeda, 16. decembar"'),
 ('{ label: "Petak", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["u ", "petak"] }', '{ label: "Četvrtak", sub: "17. decembar", long: "Četvrtak, 17. decembar", phrase: ["u ", "četvrtak"] }'),
 ('timesStart: ["17:00", "17:30", "18:00"], timesPick: ["17:00", "17:30", "18:00"], timePick: 0, endTime: "17:30"', 'timesStart: ["12:00", "12:30", "13:00"], timesPick: ["12:00", "12:30", "13:00"], timePick: 0, endTime: "12:30"'),
 ('title: ["Tarik",', 'title: ["Selma",'),
 ('[["Dan", "Srijeda, 16. decembar"], ["Vrijeme", "17:00 – 17:30"]', '[["Dan", "Utorak, 15. decembar"], ["Vrijeme", "12:00 – 12:30"]'),
 ('"Kod Tarika"', '"Kod Selme"')]:
    assert s.count(x) == 1, (s.count(x), x); s = s.replace(x, y)
open('config.js', 'w', encoding='utf8', newline='\n').write(s)
