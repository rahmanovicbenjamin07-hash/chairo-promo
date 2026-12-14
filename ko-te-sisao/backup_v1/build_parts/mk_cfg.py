# one-off: config.js from ko-ja's (already applied, do not run again)
s=open('../ko-ja/config.js',encoding='utf8').read()
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
def ed(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
cut('/* config.js','window.Z','''/* config.js: the source of truth for "Ko te šišao?" (2026-12-14, overnight, film 8). Brief: BRIEF.md. The world is lib/soap2d.js: a TV soap in two barber shops.
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
''')
cut('  voices: {','  squeeze','''  voices: {
    emir: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "-16Hz" },
    dino: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+6Hz" },
    tarik: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "+26Hz" },
  },
''')
cut('  vo: [','  maxLength','''  vo: [
    { id: "e1", who: "emir", gap: 0.1, say: "Ko te šišao" },
    { id: "d1", who: "dino", gap: 0.4, say: "Niko" },
    { id: "e2", who: "emir", gap: 0.62, say: "Pogledaj me u oči" },
    { id: "d2", who: "dino", gap: 0.5, say: "Nije to što misliš" },
    { id: "e3", who: "emir", gap: 0.5, say: "Osam godina te šišam" },
    { id: "e4", who: "emir", gap: 0.5, say: "Ćelu sam ti krio" },
    { id: "d3", who: "dino", gap: 0.62, say: "Zvao sam te četrnaest puta" },
    { id: "e5", who: "emir", gap: 0.45, say: "Radio sam" },
    { id: "e6", who: "emir", gap: 1.0, say: "Gdje si ga našao" },
    { id: "d4", who: "dino", gap: 0.4, say: "Na Čeiru. Bio je slobodan u pet" },
    { id: "e7", who: "emir", gap: 1.15, say: "Jel bolji od mene" },
    { id: "d5", who: "dino", gap: 0.95, say: "Pa vidi" },
    { id: "e8", who: "emir", gap: 0.7, say: "Izlazi" },
    { id: "d6", who: "dino", gap: 2.9, say: "Dobar dan, imam u pet" },
    { id: "d7", who: "dino", gap: 1.25, say: "Ko te to šiša" },
    { id: "e9", who: "emir", gap: 0.5, say: "Niko" },
    { id: "e10", who: "emir", gap: 0.5, say: "Nije to što misliš" },
    { id: "d8", who: "dino", gap: 0.4, say: "Gdje si ga našao" },
    { id: "e11", who: "emir", gap: 0.5, say: "Bio je slobodan u pola pet" },
    { id: "e12", who: "emir", gap: 0.7, say: "Vrati mi se. Slobodan sam u petak u pet" },
    { id: "t1", who: "tarik", gap: 0.6, say: "A ja" },
  ],
''')
ed('music-funk.wav", volume: 0.27','music-serenade.wav", volume: 0.3')
cut('  cues: (L) => {','  /* ---------- 5.','''  cues: (L) => {
    const c = {};
    c.point = L.w("e1", "šišao") - 0.12;               // crash zoom to the fresh haircut
    c.niko = L.s("d1") - 0.12;
    c.tz1 = L.s("e2") - 0.36; c.tz2 = c.tz1 + 0.26; c.tz3 = c.tz2 + 0.26;   // the soap zoom: three times closer
    c.mstop = c.tz1 - 0.02;
    c.nije = L.s("d2") - 0.14; c.mres = L.s("e3") - 0.2;
    c.pics = L.s("e3") - 0.2;                          // eight years in three photos
    c.cel = L.s("e4") - 0.22;                          // his crown
    c.zvao = L.s("d3") - 0.16;
    c.p14 = L.w("d3", "četrnaest") - 0.2;              // the phone nobody hears
    c.win = L.s("e6") - 0.6;                           // he stares out of the window
    c.phIn = L.w("d4", "Bio") - 0.1; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2; c.stripeT = c.roll + 0.1;
    c.tapZ = Math.max(L.e("d4") - 0.2, c.phIn + 1.0); c.done = c.tapZ + 0.08; c.phOut = c.done + 0.66; c.back2 = c.phOut + 0.02;
    c.bolji = c.phOut + 0.04;
    c.mstop2 = L.e("e7") + 0.06;
    c.vidi = L.e("e7") + 0.14;                         // he strokes the fade
    c.gasp = L.e("d5") + 0.06;
    c.izl = L.s("e8") - 0.14;
    c.rain = L.e("e8") + 0.2;                          // outside, a box with his things
    c.mres2 = c.rain;
    c.sun = c.rain + 1.2; c.grow1 = c.sun + 0.16; c.grow2 = c.grow1 + 0.3;   // the hair grows back
    c.nova = L.s("d6") - 0.42;                         // the other shop
    c.spin = L.e("d6") + 0.06;                         // the chair turns round
    c.mstop3 = c.spin + 0.34;
    c.ty1 = L.s("d7") - 0.5; c.ty2 = c.ty1 + 0.24; c.ty3 = c.ty2 + 0.24;
    c.niko2 = L.s("e9") - 0.14;
    c.gdje2 = L.s("d8") - 0.14;
    c.slob = L.s("e11") - 0.14;
    c.vrati = L.s("e12") - 0.3;
    c.mres3 = c.vrati;
    c.aja = L.s("t1") - 0.2;
    c.mstop4 = c.aja; c.look3 = L.e("t1") + 0.12;
    c.logoUp = L.e("t1") + 1.0; c.mres4 = c.logoUp;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.pics, c.win, c.rain, c.nova];
    c.hits = [c.tz1, c.tz2, c.tz3, c.ty1, c.ty2, c.ty3];
    c.taps = [c.tapZ];
    return c;
  },

''')
cut('  sfx: [','  ringback','''  sfx: [
    ["point", "snip.wav", 0.0, 0.12, 0.0],
    ["cel", "pop.mp3", 0.0, 0.1, 0.0],
    ["p14", "buzz-wood-s.wav", 0.0, 0.16, 0.0, 0.6], ["p14", "buzz-wood-s.wav", 0.72, 0.16, 0.0, 0.6],
    ["gasp", "impact-bass-1.mp3", 0.0, 0.07, 0.0, 0.8],
    ["rain", "thud.wav", 0.0, 0.26, 0.0],
    ["grow1", "pop.mp3", 0.0, 0.12, 0.0], ["grow2", "pop.mp3", 0.0, 0.14, 0.0],
    ["nova", "door-bell.mp3", 0.1, 0.08, 0.0, 0.9],
    ["spin", "scrape.wav", 0.0, 0.07, 0.0, 0.4],
    ["aja", "pop.mp3", 0.0, 0.12, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.05, 0.0], ["hits", "impact-bass-1.mp3", 0.09, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
''')
ed('lock: { date: "četvrtak, 17. decembar", time: "12:08"','lock: { date: "srijeda, 16. decembar", time: "12:20"')
ed('in the lunch break: today, half past twelve','today, five o\'clock')
ed('statusTime: "12:08"','statusTime: "12:20"'); ed('name: "Adi"','name: "Tarik"'); ed('next: "Danas u 12:30"','next: "Danas u 17:00"')
ed('sub: "17. decembar", long: "Četvrtak, 17. decembar"','sub: "16. decembar", long: "Srijeda, 16. decembar"')
ed('{ label: "Sutra", sub: "18. decembar", long: "Petak, 18. decembar"','{ label: "Sutra", sub: "17. decembar", long: "Četvrtak, 17. decembar"')
ed('{ label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] }','{ label: "Petak", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["u ", "petak"] }')
ed('timesStart: ["12:30", "13:00", "16:30"], timesPick: ["12:30", "13:00", "16:30"], timePick: 0, endTime: "13:00"','timesStart: ["17:00", "17:30", "18:00"], timesPick: ["17:00", "17:30", "18:00"], timePick: 0, endTime: "17:30"')
ed('title: ["Adi"','title: ["Tarik"'); ed('"Četvrtak, 17. decembar"], ["Vrijeme", "12:30 – 13:00"]','"Srijeda, 16. decembar"], ["Vrijeme", "17:00 – 17:30"]'); ed('Kod Adija','Kod Tarika')
open('config.js','w',encoding='utf8').write(s)
