/* episodes/plata-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). The picture and the sounds use ONLY these; no typed seconds anywhere else. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
    /* 1-2: in the shop door, to us; Germany */
    c.bip = 0.3; c.bip2 = 0.58; c.nem = w("l1", 9) - 0.08; c.de = s("l2") - 0.14; c.tap = w("l2", 5) - 0.04; c.ok = c.tap + 0.05;
    /* past the bench, the chair, the cape, "I napokon, mir." */
    c.shop = e("l2") + 0.26; c.sit = c.shop + 0.5; c.cape = c.sit + 0.12; c.shut = s("l3") + 0.1; c.on3 = w("l3", 1) + 0.1; c.eyes = s("l4") - 0.02;
    /* 4-7 the questions */
    c.off4 = w("l4", 1) - 0.06; c.lean = w("l4", 3) - 0.04; c.cam4 = e("l4") + 0.12; c.k5 = s("l5") - 0.1; c.k6 = s("l6") - 0.08; c.k7 = s("l7") - 0.1; c.on7 = e("l7") - 0.06; c.cam7 = e("l7") + 0.08;
    /* 8-9 his plan (to us, behind his hand), the lie */
    c.k8 = s("l8") - 0.18; c.off8 = s("l8") - 0.02; c.back9 = s("l9") - 0.16;
    /* 10-12 the horror, the gifts */
    c.jump = s("l10") - 0.12; c.k11 = s("l11") - 0.2; c.twenty = w("l11", 1) - 0.02; c.jack = e("l11") - 0.1; c.jackL = c.jack + 0.42; c.k12 = s("l12") - 0.1; c.on12 = e("l12") - 0.02;
    /* 13 Senad */
    c.door = s("l13") - 0.38; c.win13 = w("l13", 5) - 0.1; c.off13 = e("l13") + 0.02;
    /* 14 Edin to us: the key comes up, on "moj" its lamp and the car's lights blink; cut to Senad right after "gotovo"; he walks out through the door */
    c.k14 = s("l14") - 0.3; c.key = s("l14") - 0.1; c.bip3 = w("l14", 6) + 0.02; c.bip4 = c.bip3 + 0.28; c.k15 = e("l14") + 0.03; c.go = e("l15") - 0.12;
    /* the one picture: his face big, the window behind him. ONE crash: the van hits the tail (cr1), the nose is in the lamp post in the same breath (cr2) */
    c.one = c.go + 1; c.eng = c.one + 0.04; c.cr1 = c.one + 0.82; c.light = c.cr1 + 0.06; c.cr2 = c.cr1 + 0.15; c.lamp = c.cr2 + 0.02;
    /* 16 out of the chair, hands on his head; then from the street: he slams into the glass, slides, remembers that everybody heard him */
    /* v6: one scream over the cut: yell = MOOOJ opens (the camera crashes in), yell2 = AU, out = the cut in the t, he runs at the glass on TOOO, the slam cuts the scream off */
    c.up18 = c.cr1 + 0.42; c.yell = s("l16") + 0.15; c.yell2 = w("l16", 1); c.out = w("l16", 2) - 0.03; c.slam = e("l16") - 0.03; c.slide = c.slam + 0.3; c.real = c.slam + 0.85;
    /* back in the chair: silence, everything goes back */
    c.flop = c.slam + 1.55; c.tw2 = c.flop + 0.62; c.jk2 = c.tw2 + 0.38;
    /* 18, to us: the finished haircut; the outro */
    c.k20 = s("l18") - 0.25; c.cta = s("cta") - 0.3; c.filmEnd = e("cta") + 0.65; return c; };
