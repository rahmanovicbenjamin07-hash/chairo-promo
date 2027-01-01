/* episodes/zvuk.js: the lines of v4 (NARACIJA.md). gap = the pause before a line (story seconds, the film runs 1.2x). say = what the free voice is told (spelling tricks), speak = the real words. fx = tools/audio.py colour1: spk = out of the speaker on the wall (big, boxy, in a room). keep = the longest pause left inside a line. Check with Whisper after ANY change. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "dino", gap: 0.55, rate: "+4%", pitch: "+6Hz", fx: "call", db: 2, say: "Харисе, гаси ту музику!", speak: "Harise, gasi tu muziku!" },
    { id: "l2", who: "haris", gap: 0.1, keep: 0.36, rate: "+2%", db: 1, speak: "Okej, okej! Imam nove slušalice. Dvjesto eura!" },
    { id: "l3", who: "haris", gap: 1.5, keep: 0.14, rate: "+0%", pitch: "+12Hz", fx: "call", db: 3, say: "Brate, kakav zvuk! Ko da je pjevač tu!", speak: "Brate, kakav zvuk! K'o da je pjevač tu!" },
    { id: "m1", who: "mama", gap: 0.98, keep: 0.2, rate: "-12%", pitch: "-10Hz", fx: "spk", db: 3, say: "Sine! Jesi li obuko tople gaće?", speak: "Sine! Jesi li obuk'o tople gaće?" },
    { id: "l4", who: "haris", gap: 1.55, rate: "-4%", pitch: "+6Hz", db: 2, speak: "Šta je?" },
    { id: "g1", who: "cura", gap: 2.36, keep: 0.14, rate: "-4%", fx: "spk", db: 3, say: "Опет си оставио гаће насред собе!", speak: "Opet si ostavio gaće nasred sobe!" },
    { id: "d1", who: "dino", gap: 0.86, keep: 0.34, rate: "+2%", fx: "spk", db: 3, pan: -0.3, say: "Брате, она фризура од Кенана... ко да те крава лизала!", speak: "Brate, ona frizura od Kenana… k'o da te krava lizala!" },
    { id: "n1", who: "dino", gap: 0.1, rate: "-40%", pitch: "+50Hz", fx: "call", db: 2, cry: [1.15, "0:165 .25:225 .6:205 1:120"], say: "Нееееее!", speak: "Neeee!" },
    { id: "k1", who: "kenan", gap: 0.1, rate: "-4%", pitch: "+14Hz", fx: "call", db: 2, cry: [0.5, "0:118 .45:125 .7:150 1:215"], speak: "Dino?!" },
    { id: "l5", who: "kenan", gap: 0.44, keep: 0.14, rate: "-4%", db: 1, speak: "Vadi slušalice. Radim oko uha." },
    { id: "g2", who: "cura", gap: 0.8, keep: 0.14, rate: "-6%", fx: "spk", db: 3.5, say: "Волим те, медо мој!", speak: "Volim te, medo moj!" },
    { id: "h1", who: "haris", gap: 1.62, rate: "-30%", pitch: "+0Hz", db: 2, cry: [1.0, "0:190 .25:215 .6:150 1:86"], say: "Ajoooj…", speak: "Ajoj…" },
    { id: "l6", who: "kenan", gap: 1.02, keep: 0.1, rate: "-2%", pitch: "+10Hz", fx: "call", db: 3, speak: "Glavu gore, medo!" },
    { id: "o1", who: "kenan", gap: 0.55, keep: 0.14, rate: "+2%", pan: 0, speak: "Frizeru, za termin ne mora znati cijeli salon." },
    { id: "cta", who: "kenan", gap: 0.14, keep: 0.1, rate: "+2%", pan: 0, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
