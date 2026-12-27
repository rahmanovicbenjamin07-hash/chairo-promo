/* v2 (owner: "make it faster a bit less delay between talkings"): the gaps are about half of v1's; the takes end softly, so what you hear is about 0.12 s more than `gap`. dbT / takeTempo = level / tempo of the ElevenLabs take.
   episodes/kod-zubara.js: the lines (NARACIJA.md, approved by the owner 2026-12-27, word for word). gap = the pause before a line; the action beats sit in the longer gaps. keep = longest pause kept inside a line.
   `say` = only how the free voice is told to say it. l1 = Kenan to us, cta = the nurse to us (no bubble).
   Traps of the free voices: "Sad će ti" → "Sad, će ti"; "ima l'" is heard as "ima je li" → "ima li"; "Muž u" → "Muž, u"; "Fad mir" run together is heard as "Fadimir" → two sentences and a kept pause (l18); "A-a" alone is weak → the wagging finger says no (l4). Check with Whisper after ANY change of voice, rate or keep. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "kenan", gap: 0.1, rate: "+8%", keep: 0.16, tail: 3, speak: "Kad si frizer, nigdje nemaš mira. Evo, gledaj." },
    { id: "l2", who: "zubar", takeTempo: 1, gap: 0.06, rate: "+7%", keep: 0.16, tail: 3, say: "Sad, će ti to utrnuti. Zini.", speak: "Sad će ti to utrnuti. Zini." },
    { id: "l3", who: "zubar", dbT: 1, takeTempo: 1.02, gap: 0.32, rate: "+7%", keep: 0.1, tail: 3, say: "E, ima li mjesta u petak?", speak: "E, ima l' mjesta u petak?" },
    { id: "l4", who: "kenan", takeTempo: 1, dbT: 0, gap: 0.06, rate: "+0%", keep: 0.07, db: 2, tail: 4, say: "A, a.", speak: "A-a." },
    { id: "l5", who: "zubar", gap: 0.1, rate: "+6%", tail: 3, speak: "Šta kažeš?" },
    { id: "l6", who: "kenan", takeTempo: 1, dbT: 0, gap: 0.06, rate: "+0%", pitch: "+12Hz", keep: 0.12, db: 1.5, tail: 4, say: "Nema!", speak: "Nema!" },
    { id: "l7", who: "sestra", gap: 0.15, rate: "+7%", tail: 3, speak: "Može i moj muž?" },
    { id: "l8", who: "covjek", gap: 0.2, rate: "+6%", keep: 0.06, tail: 3, speak: "I ja, kad si već tu!" },
    { id: "l9", who: "zubar", gap: 0.28, rate: "-2%", keep: 0.16, tail: 3, speak: "Znači, nema?" },
    { id: "l10", who: "kenan", takeTempo: 1, dbT: 3.8, gap: 0.6, rate: "-4%", pitch: "+24Hz", keep: 0.1, db: 2.5, tail: 4, speak: "Ima! Ima!" },
    { id: "l11", who: "kenan", takeTempo: 1.04, gap: 1.0, rate: "+0%", tail: 3, speak: "Fami fakažite!" },
    { id: "l12", who: "zubar", dbT: 1.5, gap: 0.1, rate: "+4%", tail: 3, speak: "Šta kaže?" },
    { id: "l13", who: "kenan", takeTempo: 1, dbT: 0, gap: 0.32, rate: "-8%", pitch: "+10Hz", db: 1.5, tail: 4, say: "Fajro!", speak: "FAIRO!" },
    { id: "l14", who: "sestra", gap: 0.12, rate: "+6%", keep: 0.14, tail: 3, say: "Aaa, Čeiro! Sami zakažemo!", speak: "Aaa, Chairo! Sami zakažemo!" },
    { id: "l15", who: "zubar", gap: 0.3, rate: "+8%", keep: 0.09, tail: 3, speak: "Petak pun... Subota u deset, može!" },
    { id: "l16", who: "sestra", gap: 0.18, rate: "+6%", keep: 0.03, tail: 3, say: "Muž, u ponedjeljak!", speak: "Muž u ponedjeljak!" },
    { id: "l17", who: "covjek", gap: 0.06, rate: "+6%", tail: 3, speak: "Ja u utorak!" },
    { id: "l18", who: "kenan", takeTempo: 1, gap: 1.08, rate: "-10%", keep: 0.3, tail: 5, say: "Napokon. Mir.", speak: "Napokon… mir." },
    { id: "cta", who: "sestra", takeTempo: 1.02, gap: 0.36, rate: "+7%", keep: 0.1, tail: 3, speak: "Frizeru, odmori i ti. Klikni link u bio, tamo imaš sve." },
  ],
});
