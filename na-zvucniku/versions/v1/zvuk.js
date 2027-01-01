/* episodes/zvuk.js: the lines (NARACIJA.md). gap = the pause before a line (story seconds, the film runs 1.2x). say = what the free voice is told (spelling tricks), speak = the real words. with = starts together with that line (+ off s). fx = tools/audio.py colour1: spk = out of the speaker on the wall (big, boxy, in a room), soft = close to the microphone, only for the phone. keep = the longest pause left inside a line. Check with Whisper after ANY change. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "dino", gap: 0.12, rate: "+4%", pitch: "+6Hz", fx: "call", db: 1, say: "Харисе, гаси ту музику!", speak: "Harise, gasi tu muziku!" },
    { id: "l2", who: "haris", gap: 0.1, keep: 0.12, rate: "+4%", db: 1, speak: "Evo! Imam nove slušalice. Dvanaest maraka!" },
    { id: "m1", who: "mama", gap: 1.34, keep: 0.2, rate: "-12%", pitch: "-10Hz", fx: "spk", db: 3, say: "Sine! Jesi li obuko tople gaće?", speak: "Sine! Jesi li obuk'o tople gaće?" },
    { id: "l3", who: "haris", gap: 0.16, rate: "-4%", pitch: "+14Hz", fx: "call", db: 2.5, speak: "Kakav zvuk!" },
    { id: "l4", who: "haris", gap: 0.3, keep: 0.16, rate: "+0%", fx: "soft", db: -2.5, speak: "Jesam, mama. One s medvjedićima." },
    { id: "l5", who: "kenan", gap: 0.45, rate: "-4%", db: 0, say: "Harise...", speak: "Harise…" },
    { id: "l6", who: "haris", gap: 0.1, rate: "-4%", pitch: "+14Hz", fx: "call", db: 2.5, speak: "Ne čujem!" },
    { id: "g1", who: "cura", gap: 0.32, keep: 0.14, rate: "-4%", fx: "spk", db: 3, say: "Нисам љута. Али, опет си плакао на цртаном!", speak: "Nisam ljuta. Ali opet si plakao na crtanom." },
    { id: "d1", who: "dino", gap: 0.55, keep: 0.34, rate: "+2%", fx: "spk", db: 3, pan: -0.3, say: "Брате, она фризура од Кенана... ко да те крава лизала!", speak: "Brate, ona frizura od Kenana… k'o da te krava lizala!" },
    { id: "l7", who: "dino", gap: 0.7, rate: "-2%", say: "То није мој глас.", speak: "To nije moj glas." },
    { id: "l8", who: "haris", gap: 0.3, keep: 0.14, rate: "+0%", fx: "soft", db: -2.5, say: "Znam. Ali ne smijem mu reć.", speak: "Znam. Ali ne smijem mu reć." },
    { id: "m2", who: "mama", gap: 0.7, keep: 0.34, rate: "-6%", fx: "spk", db: 3, say: "Sine, nisam te čula. Što šapućeš? Ima l' koga kod tebe?", speak: "Sine, nisam te čula. Što šapućeš? Ima l' koga kod tebe?" },
    { id: "m3", who: "mama", gap: 0.62, rate: "-10%", pitch: "-8Hz", fx: "spk", db: 3, say: "Sine?", speak: "Sine?" },
    { id: "s1", who: "kenan", gap: 0.32, rate: "-6%", pitch: "+14Hz", pan: 0.1, fx: "shout", db: 3.5, say: "Jesi li obuko tople gaće?!", speak: "JESI LI OBUK'O TOPLE GAĆE?!" },
    { id: "s2", who: "dino", gap: 0, with: "s1", off: 0.01, rate: "-6%", pitch: "+10Hz", pan: 0, fx: "shout", db: 0, say: "Јеси ли обуко топле гаће?!", speak: "JESI LI OBUK'O TOPLE GAĆE?!" },
    { id: "s3", who: "kenan", gap: 0, with: "s1", off: 0.03, rate: "-8%", pitch: "-26Hz", pan: -0.5, fx: "shout", db: -3, say: "Jesi li obuko tople gaće?!", speak: "JESI LI OBUK'O TOPLE GAĆE?!" },
    { id: "s4", who: "haris", gap: 0, with: "s1", off: 0.02, rate: "-10%", pitch: "-22Hz", pan: 0.5, fx: "shout", db: -4, say: "Jesi li obuko tople gaće?!", speak: "JESI LI OBUK'O TOPLE GAĆE?!" },
    { id: "o1", who: "kenan", gap: 0.4, keep: 0.14, rate: "+2%", pan: 0, speak: "Frizeru, za gaće nek brine mama. Za termine ćemo mi." },
    { id: "cta", who: "kenan", gap: 0.14, keep: 0.1, rate: "+2%", pan: 0, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
