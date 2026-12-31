/* episodes/sata.js: the lines (NARACIJA.md). gap = the pause before a line (heard: about 0.12 s more). say = what the free voice is told (Nicholas reads Cyrillic only), speak = the real words. cut = cut off behind this word.
   h1, h3, h7, o1, cta = Haris to us or as a voice, no bubble. takeTempo = one real take a bit slower. Check with Whisper after ANY change (tools/hear-lines.sh). */
Object.assign(window.Z, {
  vo: [
    { id: "h1", who: "haris", gap: 0.08, takeTempo: 0.94, keep: 0.12, rate: "+2%", speak: "Zakasnio sam kod frizera pola sata, i umalo ostao bez cure." },
    { id: "d1", who: "dino", gap: 0.1, keep: 0.1, say: "Брате, ја у шест возим аутобус!", speak: "Brate, ja u šest vozim autobus!" },
    { id: "h2", who: "haris", gap: 0.06, keep: 0.16, rate: "+2%", speak: "Ma zaboravio. Šta je pola sata?" },
    { id: "f1", who: "otac", gap: 2.41, takeTempo: 0.94, keep: 0.1, speak: "Ode torta prije autobusa." },
    { id: "d2", who: "dino", gap: 1.75, keep: 0.12, say: "Неки лик закаснио код фризера, па касним и ја!", speak: "Neki lik zakasnio kod frizera, pa kasnim i ja!" },
    { id: "h3", who: "haris", gap: 0.7, keep: 0.12, rate: "+2%", speak: "Isto veče, prva večera kod moje cure." },
    { id: "g1", who: "cura", gap: 0.6, keep: 0.12, speak: "Tata! Šta je to?" },
    { id: "f2", who: "otac", gap: 0.1, rate: "-2%", say: "Bila je torta.", speak: "Bila je torta." },
    { id: "f3", who: "otac", gap: 0.16, keep: 0.1, speak: "Pola sata na kiši, jer se vozač ŠIŠAO!" },
    { id: "f4", who: "otac", gap: 0.12, takeTempo: 0.96, keep: 0.1, rate: "+2%", speak: "Neka budala zakasnila kod frizera!" },
    { id: "h4", who: "haris", gap: 0.5, rate: "-6%", speak: "Strašno." },
    { id: "f5", who: "otac", gap: 0.45, keep: 0.12, rate: "-4%", speak: "Fina frizura. Vozač ima istu." },   /* one line, nobody answers (owner on v1: "dont make this as dialogue") */
    { id: "h6", who: "haris", gap: 0.85, rate: "+4%", pitch: "+10Hz", dbT: 2, speak: "Ja ću!" },
    { id: "d3", who: "dino", gap: 0.85, takeTempo: 0.88, keep: 0.1, cut: "аутобусу", cutAt: 0.55, tail: 0, say: "Остао вам кишобран у аутобусу.", speak: "Ostao vam kišobran u auto–" },
    { id: "d4", who: "dino", gap: 0, dbT: 3, rate: "+0%", pitch: "+10Hz", db: 4, fx: "call", say: "То си ти?!", speak: "TO SI TI?!" },
    { id: "h7", who: "haris", gap: 1.6, rate: "+2%", speak: "Mjesec dana poslije." },
    { id: "h8", who: "haris", gap: 0.75, rate: "+0%", speak: "Ma imam još dva sata." },
    { id: "f7", who: "otac", gap: 0.45, takeTempo: 0.88, rate: "-10%", say: "Kreni...", speak: "Kreni." },
    { id: "o1", who: "haris", gap: 0.55, keep: 0.08, rate: "-1%", speak: "Frizeru, nek stignu na vrijeme." },
    { id: "cta", who: "haris", gap: 0.14, keep: 0.08, takeTempo: 0.96, rate: "+3%", speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
