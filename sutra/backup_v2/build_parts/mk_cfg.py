# one-off: made config.js from ko-ja's (already applied, do not run again)
s = open('config.js', encoding='utf8').read()
i = s.index('window.Z = {'); head = '''/* config.js: the source of truth for "Sutra" (2026-12-14, overnight, film 7). Brief: BRIEF.md. The world is lib/car2d.js: a family car seen through
   the windshield, and the road seen from inside. Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
'''
s = head + s[i:]
a = s.index('  voices: {'); b = s.index('  squeeze:')
s = s[:a] + '''  voices: {
    zena: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+16%", pitch: "+4Hz" },
    muz: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "+2Hz" },
    nav: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+4%", pitch: "-4Hz" },
    punica: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+6%", pitch: "-34Hz" },
    cika: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+6%", pitch: "-14Hz" },
  },
''' + s[b:]
a = s.index('  vo: ['); b = s.index('  maxLength:')
s = s[:a] + '''  vo: [
    { id: "z1", who: "zena", gap: 0.14, say: "Zašto smo skrenuli" },
    { id: "h1", who: "muz", gap: 0.22, say: "Prečica" },
    { id: "n1", who: "nav", gap: 0.42, say: "Stigli ste kod frizera" },
    { id: "z2", who: "zena", gap: 1.05, say: "Svadba je za sat vremena" },
    { id: "h2", who: "muz", gap: 0.2, say: "Rekla si da se ošišam" },
    { id: "z3", who: "zena", gap: 0.16, say: "U ponedjeljak" },
    { id: "z4", who: "zena", gap: 0.42, say: "Ošišaj se" },
    { id: "h3", who: "muz", gap: 0.1, say: "Sutra" },
    { id: "z5", who: "zena", gap: 0.4, say: "Ošišaj se" },
    { id: "h4", who: "muz", gap: 0.06, say: "Sutra" },
    { id: "h5", who: "muz", gap: 0.85, say: "Sutra" },
    { id: "z6", who: "zena", gap: 0.5, say: "I sad ćemo čekati red" },
    { id: "h6", who: "muz", gap: 0.2, say: "Nećemo. Zakazao sam preko Čeira" },
    { id: "h7", who: "muz", gap: 2.7, say: "Evo me" },
    { id: "z7", who: "zena", gap: 0.3, say: "Već" },
    { id: "p1", who: "punica", gap: 0.45, say: "Zete, sad si za slike" },
    { id: "n2", who: "nav", gap: 0.9, say: "Stigli ste na svadbu" },
    { id: "z8", who: "zena", gap: 0.5, say: "A gdje su svi" },
    { id: "m1", who: "cika", gap: 0.45, say: "Svadba je sutra" },
    { id: "h8", who: "muz", gap: 1.5, say: "Pa šta ja govorim cijelu sedmicu" },
  ],
''' + s[b:]
a = s.index('  music: {'); b = s.index('  sea: {')
s = s[:a] + '''  music: { file: "assets/audio/music-guitar.src.wav", volume: 0.27, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
''' + s[b:]
a = s.index('  cues: (L) => {'); b = s.index('  /* ---------- 5. sound')
s = s[:a] + '''  cues: (L) => {
    const c = {};
    c.him0 = L.s("h1") - 0.14;                         // his innocent face
    c.nav1 = L.s("n1") - 0.34;                         // the phone on the dashboard + the barber shop ahead
    c.park1 = L.s("n1") + 0.35;                        // the car has stopped
    c.mstop = L.e("n1") + 0.02;
    c.stare = L.e("n1") + 0.2;                         // everybody looks at him
    c.mres = L.s("z4") - 0.3;
    c.wife1 = L.s("z2") - 0.12; c.him1 = L.s("h2") - 0.12; c.wife2 = L.s("z3") - 0.1;
    c.mon = L.s("z4") - 0.24;                          // the week, through the same windshield: rain, snow, night
    c.wed = L.s("z5") - 0.24;
    c.thu = L.s("h5") - 0.62; c.pre = L.s("h5");       // she only opens her mouth
    c.now = L.s("z6") - 0.2;                           // today again
    c.him2 = L.s("h6") - 0.12;
    c.phIn = L.w("h6", "Zakazao") - 0.1; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2; c.stripeT = c.roll + 0.1;
    c.tapZ = Math.max(L.e("h6") - 0.3, c.phIn + 1.0); c.done = c.tapZ + 0.08; c.phOut = c.done + 0.66; c.back2 = c.phOut + 0.02;
    c.wait = c.phOut + 0.04;                           // the two women wait in the car, the clock runs
    c.in = L.s("h7") - 0.26;                           // he is back in his seat
    c.wow = L.s("z7") - 0.1;
    c.mil = L.s("p1") - 0.12;
    c.go = L.e("p1") + 0.14;                           // they drive on
    c.nav2 = L.s("n2") - 0.3; c.park2 = L.s("n2") + 0.4;
    c.empty = L.s("z8") - 0.16;
    c.cika = L.s("m1") - 0.16;                         // a man with two chairs at the window
    c.mstop2 = L.e("m1") + 0.02;
    c.turn = L.e("m1") + 0.12;                         // everybody looks at her
    c.card = c.turn + 0.72;                            // the invitation: Saturday
    c.him3 = L.s("h8") - 0.14;
    c.mres2 = L.e("h8") + 0.04;
    c.fin = L.e("h8") + 0.04;                          // all three, he is very pleased
    c.logoUp = c.fin + 0.95;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.nav1, c.mon, c.wed, c.thu, c.now, c.nav2];
    c.taps = [c.tapZ];
    return c;
  },

''' + s[b:]
a = s.index('  sfx: ['); b = s.index('  ambience:')
s = s[:a] + '''  sfx: [
    ["park1", "scrape.wav", -0.3, 0.08, 0.0, 0.35],
    ["wait", "thud.wav", 0.0, 0.16, 0.0, 0.3],
    ["in", "thud.wav", 0.02, 0.2, 0.0, 0.3],
    ["wow", "ting.wav", 0.0, 0.1, 0.0, 0.9],
    ["card", "pop.mp3", 0.0, 0.14, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
''' + s[b:]
for a, b in [('statusTime: "12:08"', 'statusTime: "8:12"'), ('time: "12:08"', 'time: "8:12"'), ('"četvrtak, 17. decembar"', '"petak, 18. decembar"'),
  ('next: "Danas u 12:30"', 'next: "Danas u 14:00"'),
  ('{ label: "Sutra", sub: "18. decembar", long: "Petak, 18. decembar"', '{ label: "Sutra", sub: "19. decembar", long: "Subota, 19. decembar"'),
  ('{ label: "Danas", sub: "17. decembar", long: "Četvrtak, 17. decembar"', '{ label: "Danas", sub: "18. decembar", long: "Petak, 18. decembar"'),
  ('timesStart: ["12:30", "13:00", "16:30"], timesPick: ["12:30", "13:00", "16:30"], timePick: 0, endTime: "13:00"', 'timesStart: ["14:00", "16:30", "17:00"], timesPick: ["14:00", "16:30", "17:00"], timePick: 0, endTime: "14:30"'),
  ('"Četvrtak, 17. decembar"], ["Vrijeme", "12:30 – 13:00"]', '"Petak, 18. decembar"], ["Vrijeme", "14:00 – 14:30"]'),
  ('on his phone in the lunch break: today, half past twelve', 'on his phone that morning: today (Friday the 18th), 14:00')]:
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
open('config.js', 'w', encoding='utf8', newline='\n').write(s)
