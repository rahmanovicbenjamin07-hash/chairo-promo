/* episodes/zaboravio-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). The picture and the sounds use ONLY these; no typed seconds anywhere else. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
    /* STREET, to us. scr = his hand starts to scratch in the bush, stuck = it doesn't come out, pull = he pulls it free; wide = his eyes; run = he is off */
    c.scr = w("l1", 5) - 0.1; c.stuck = w("l1", 9) - 0.05; c.pull = s("l2") + 0.35; c.wide = e("l2") + 0.08; c.run = e("l3") - 0.42;   /* v4: he runs off still screaming */
   
    /* FLAT 1: flat = straight cut, door1 = the door flies open, halt = he stops dead on the mat; off1, off2 = the shoes come off; on1, on2 = into the slippers; go1 = panic again at full speed; slide = he slides in slippers; palm = his whole palm on the iron (slam), wait = eyes shut, nothing happens */
    c.flat = c.run + 0.42; c.door1 = c.flat + 0.05; c.halt = c.door1 + 0.32; c.off1 = c.halt + 0.26; c.off2 = c.off1 + 0.26; c.on1 = c.off2 + 0.28; c.on2 = c.on1 + 0.2; c.go1 = c.on2 + 0.12; c.slide = c.go1 + 0.3; c.palm = s("l4") - 0.42; c.us4 = w("l4", 1) - 0.12;
    /* DIJETE: k5 = the thought hits; q1 under the table, q2 in the wardrobe, q3 in the washing basket; boy = the boy lifts his spoon, sees = he sees him; hug = he has him; us7 = to us over his shoulder */
    c.k5 = s("l5") - 0.24; c.q1 = e("l5") - 0.26; c.q2 = c.q1 + 0.55; c.q3 = c.q2 + 0.58; c.boy = s("l6") - 0.08; c.sees = e("l6") + 0.06; c.hug = c.sees + 0.42; c.us7 = s("l7") - 0.14;
    /* ŽENIN ROĐENDAN: photo = his eyes go up to the wedding photo, run8 = out through the door in his slippers */
    c.photo = e("l7") + 0.12; c.run8 = e("l8") - 0.42;
    /* THE FLOWERS: fl = straight cut, door2 = the door flies open, a bouquet with legs; peek = his face beside the flowers. she10 = she is there; two = straight cut to both; hush = her shout is over, he stands frozen */
    c.fl = c.run8 + 0.64; c.door2 = c.fl + 0.06; c.peek = s("l9") - 0.06; c.she10 = s("l10") - 0.5; c.two = s("l10") - 0.36; c.hush = e("l10") + 0.02;
    /* THE PUSH: ping (one clean ping, the phone buzzes in his jacket), up = he takes it out, ph = straight cut: the phone in his hand beside his head, push readable from here; got = it lands on his face */
    c.ping = e("l10") + 0.75; c.up = c.ping + 0.12; c.ph = c.ping + 0.38; c.got = s("l13") - 0.22;
    /* FRIZER: k13 = straight cut back; toss = the flowers leave his hand, off = he is gone, her = they land in her arms; str = straight cut: the street, he sprints in his slippers; pass = past the man from the start */
    c.k13 = s("l13") - 0.02; c.toss = e("l13") - 0.34; c.off = c.toss + 0.14; c.her = c.toss + 0.44; c.shop = s("l14") - 0.42; c.str = c.shop - 1.2; c.pass = c.str + 0.62;
    /* THE CHAIR: shop = straight cut, k15 = to us, feet = his feet come up on "zaboravim": slippers; down = they go down again */
    c.k15 = s("l15") - 0.2; c.feet = w("l15", 1) + 0.05; c.down = w("l15", 3) + 0.05; c.cta = s("cta") - 0.1; c.filmEnd = e("cta") + 0.6; return c; };
