/* episodes/nemoj-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). The picture and the sounds use ONLY these; no typed seconds anywhere else.
   v2 (2026-12-27): no waiting. Actions run UNDER the lines; the only wordless beats are the ring, the flight and the crash. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
    /* 1-2, to us: the couch; "najvećih strahova" = the phone from above; his hand in his hair */
    c.ins = w("l1", 5) - 0.08; c.k2 = s("l2") - 0.06; c.hair = w("l2", 3) - 0.1; c.stuck = w("l2", 5);
    /* 3-4: one finger pushes the phone over to Tarik; hands up */
    c.k3 = e("l2") + 0.03; c.push = c.k3 + 0.05; c.pushE = c.push + 0.45; c.no4 = s("l4") - 0.06; c.back4 = e("l4") - 0.2;
    /* 4b-7: the boxer's corner in the mirror. "Vježbali smo." to us, then the hand goes to his ear like a phone. Towel: down stroke k starts at fan + k * fanT (0.22 s long), until table; hands knead every kneadT from mir. v4: fan and fanT chosen so that no snap lies on the start of a line ("Opet." was heard "Popit") */
    c.mir = s("l4b") - 0.1; c.fan = c.mir - 0.06; c.fanT = 0.6; c.kneadT = 0.46; c.ear = e("l4b") + 0.02; c.opet = s("l6"); c.nod = e("l7") - 0.15;
    /* the shield, the dialling, ONE whole ring (about 1 s) */
    c.table = e("l7") + 0.08; c.dial = c.table + 0.38; c.ring1 = c.dial + 0.12; c.peek = c.ring1 + 0.65;
    /* hope: the cushion comes down, he takes the phone in his hand; the second ring is cut off by him */
    c.hope = s("l8") - 0.1; c.take = s("l8") + 0.04; c.smile = e("l8") - 0.12; c.ring2 = e("l8") + 0.02; c.halo = s("l9");
    /* the throw: warp to slow = the way INTO the scared world, spreading out of the phone; the flight itself runs from warp to land (p = (t - warp) / (land - warp)); the landing on the sister's table, against the cereal box */
    c.jolt = c.halo + 0.08; c.fling = c.halo + 0.26; c.warp = c.fling + 0.05; c.slow = c.warp + 0.5; c.land = s("l10") - 1.1; c.box = c.land + 0.08; c.thud1 = c.land + 0.02; c.thud2 = c.land + 0.15; c.thud3 = c.land + 0.29; c.behind = c.land + 0.36; c.slip = c.land + 0.6;
    /* 10-12; "da si ti" is heard over the three heads going down */
    c.k10 = s("l10") - 0.1; c.k11 = e("l10") + 0.04; c.funnel = s("l11") - 0.15; c.k12 = s("l12") - 0.06; c.sink = w("l12", 3) - 0.05;
    /* 13-14 the sister; Kenan hangs up */
    c.k13 = s("l13") - 0.1; c.k14 = s("l14") - 0.05; c.hang = e("l14") + 0.06; c.pick = c.hang + 0.05;
    /* 15a: "U Chairu?" over the back of the couch. 15: on all fours to her chair; the head shake; the phone goes down to him; one tap on "prelahko" */
    c.k15 = e("l14") + 0.24; c.crawl = e("l15a") + 0.06; c.there = s("l15") + 0.15; c.shake = e("l15") - 0.08; c.give = e("l15") + 0.22; c.app = c.give + 0.28; c.tap = w("l16", 2) + 0.08; c.ok = c.tap + 0.05;
    /* 17-18, to us: up, chest out, the hug under the line, the sister's look; closer */
    c.rise = e("l16") + 0.3; c.up = s("l17") - 0.06; c.hug = e("l17") - 0.1; c.look = c.hug + 0.3; c.k18 = s("l18") - 0.08;
    /* 19, to the barbers: "tebe" = he points at us */
    c.k19 = s("l19") - 0.08; c.you = w("l19", 4) - 0.1;
    c.cta = s("cta") - 0.25; c.filmEnd = e("cta") + 0.55; return c; };
