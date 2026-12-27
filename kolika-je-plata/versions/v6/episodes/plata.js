/* episodes/plata.js: the lines (NARACIJA.md: l1-l13 = v1, l15, l16, l18 = v2, both approved by the owner 2026-12-27; l14 = the owner's own line, v3). gap = the pause before a line; the action beats sit in the longer gaps. keep = longest pause kept inside a line.
   Since v3 the real takes (config.takes): only gap, keep, fx, takeTempo (x speed), net (the finished tempo, whatever the speed is) and dbT count for them; rate, pitch, say, db, tail are for the free voices.
   `say` = only how the free voice is told to say it. l1, l2, l3, l8, l14, l18, cta = Edin to us (no bubble).
   Spelling traps of the free voices: "malo gurnuti" as "burnuti" → "malo... gurnuti" (l15); l6. v6, speed 1.1: l1, l2, l4, l6, l7, l8, l9, l13, l14, cta are held back (`net`), so that no line passes about 6.2 syllables/s. Check with Whisper after ANY change of voice, tempo or keep. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", net: 1.195, who: "edin", gap: 0.1, rate: "+5%", keep: 0.16, tail: 3, speak: "Kad god dođem iz Njemačke za praznike, kod frizera nema mjesta." },
    { id: "l2", net: 0.985, who: "edin", gap: 0.2, rate: "-6%", keep: 0.12, tail: 3, say: "Zato sam ovaj put zakazao preko Čeira.", speak: "Zato sam ovaj put zakazao preko Chaira." },
    { id: "l3", takeTempo: 1.08, who: "edin", gap: 1.15, keep: 0.14, rate: "+2%", tail: 3, say: "I napokon. Mir.", speak: "I napokon, mir." },                       /* back in the shop, past the bench, the chair, the cape */
    { id: "l4", net: 1.06, who: "dino", gap: 0.25, keep: 0.24, rate: "+0%", tail: 3, speak: "I? Kolika je plata gore?" },
    { id: "l5", who: "tarik", gap: 0.6, rate: "+4%", tail: 3, speak: "Kad se vraćaš?" },                                   /* the clipper stops, they lean in, Edin looks at us */
    { id: "l6", net: 1.175, who: "faruk", gap: 0.18, keep: 0.05, rate: "+4%", pitch: "-20Hz", tail: 3, say: "Imal' tamo šta, za mog malog?", speak: "Ima l' tamo šta za mog malog?" },
    { id: "l7", net: 1.1, who: "kenan", gap: 0.2, rate: "+6%", tail: 3, speak: "Kad ćeš se ženit?" },
    { id: "l8", net: 1.1, who: "edin", gap: 0.4, keep: 0.14, rate: "+4%", db: -1, tail: 3, speak: "Ako im kažem pravu platu, svi će tražit pare." },   /* behind his hand */
    { id: "l9", net: 0.97, who: "edin", gap: 0.3, rate: "+2%", tail: 3, speak: "Hiljadu i dvjesta." },
    { id: "l10", dbT: 1.5, who: "tarik", gap: 0.22, rate: "+0%", db: 1.5, tail: 3, speak: "U Njemačkoj?!" },
    { id: "l11", who: "dino", gap: 0.35, rate: "+4%", tail: 3, speak: "Drži, brate." },
    { id: "l12", who: "kenan", gap: 0.45, rate: "+0%", pitch: "-10Hz", tail: 3, say: "Tebi džabe!", speak: "Tebi džabe." },                                    /* the jacket lands in the gap */
    { id: "l13", net: 1.04, who: "senad", gap: 0.6, keep: 0.2, rate: "-4%", tail: 3, speak: "Čiji je onaj novi Mercedes? Zatvorio me." },
    { id: "l14", net: 0.99, who: "edin", gap: 0.4, keep: 0.1, rate: "+4%", tail: 3, speak: "Ne smijem im reć da je moj, inače je gotovo!" },   /* v3, the owner's line. To us, the key in his hand; the car blinks on "moj" */
    { id: "l15", who: "senad", gap: 0.2, keep: 0.2, rate: "-12%", tail: 3, say: "Ničiji? Onda ću ga malo... gurnuti.", speak: "Ničiji? Onda ću ga malo gurnuti." },   /* straight after "gotovo" */
    { id: "l16", net: 1, dbT: 4.5, who: "edin", gap: 2.1, keep: 0.12, rate: "-6%", pitch: "+20Hz", db: 2.5, tail: 3, say: "Moooj autooo!", speak: "MOJ AUTO!" },   /* v6 (owner: stronger): a real scream, as the actor gave it (net 1: no stretch, no effect), 4.5 dB over his talking. Senad walks out, the crash: both sit in the gap; the slam on the glass cuts it off */
    { id: "l18", takeTempo: 1.05, who: "edin", gap: 3.4, keep: 0.24, rate: "+4%", tail: 3, say: "Auto ide limaru. Al' prvi put sam za praznike ošišan bez čekanja.", speak: "Auto ide limaru. Al' prvi put sam za praznike ošišan bez čekanja." },   /* sad; the pane, the silence, the twenty and the jacket go back in the gap */
    { id: "cta", net: 1.05, who: "edin", gap: 0.5, keep: 0.24, rate: "+4%", tail: 3, speak: "Frizeru, nek te dijaspora ne zove tek kad stigne. Klikni link u bio, tamo imaš aplikaciju besplatno." },   /* v6, the owner's line */
  ],
});
