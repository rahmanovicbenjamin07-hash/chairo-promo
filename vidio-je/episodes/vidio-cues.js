/* episodes/vidio-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). The picture and the sounds use ONLY these; no typed seconds anywhere else.
   i* = straight cut to the phone in the hand (the insert), f* = straight cut back to the faces in the car. Round 2: no dots, no elbow. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* l1: frame 0 to us; iSeen = "Poslano je": the chat, "Poslano 14:10"; fNo = "Nije odgovorio": back to him, the other two look at us */
  c.iSeen = w("l1", 3) - 0.08; c.fNo = w("l1", 5) - 0.08;
  /* l2-l6: bend = the two bend over the phone; iOn = "Online.": the chat's head with the green dot; fRadi = back, Edin defends him */
  c.bend = s("l2") - 0.1; c.iOn = s("l5b") - 0.06; c.fRadi = s("l6") - 0.1;
  /* ping = the one clean ping, jump = all three (0.1 s after it), l7 over it; iRing = the ring round Kenan's picture; opn = a finger opens it, the story; fHurt = Haris close, l8 */
  c.ping = s("l7") - 0.3; c.jump = c.ping + 0.1; c.iRing = w("l7", 2) - 0.1; c.opn = e("l7") + 0.04; c.fHurt = s("l8") + 0.42;
  /* iWait = straight cut to the chat: "Poslano 14:10" and nothing under it, "A meni ništa." over it; fWait = the three faces, he breathes out (l10), the other two look at him; fall = "ajj": the light of the phone goes down with his hand, his head sinks; horn = his forehead on the wheel, the sigh ends there */
  c.iWait = e("l8") + 0.06; c.fWait = s("l10") - 0.08; c.fall = w("l10", 1) - 0.04; c.horn = e("l10") - 0.03;
  /* shop = straight cut out of the horn into the buzzing; bz1..bz10 = the phone buzzes, each one lands a new message and the number goes up by one; cl = the client turns his eyes to us/Kenan, l11; ans = Kenan answers, never stops working; svi = "Kad bih svima" */
  c.shop = c.horn + 0.42; c.bz1 = c.shop + 0.05; c.bz2 = c.shop + 0.46; c.bz3 = c.shop + 0.87; c.cl = s("l11") - 0.06; c.bz4 = s("l11") + 0.5; c.ans = s("l12") - 0.1; c.bz5 = s("l12") + 0.42; c.svi = w("l12", 4) - 0.05; c.bz6 = c.svi - 0.3; c.bz7 = w("l12", 6) + 0.1; c.bz8 = w("l12", 8) - 0.08; c.bz9 = w("l12", 10); c.bz10 = e("l12") - 0.04;
  /* wheel = the car, forehead still on the wheel, one eye; iLink = the story again, what stands at the bottom; tapL = he taps the link; ph = the phone beside his head, the app; tap = "Zakaži", ok = Zakazano; hold = all three lean in and stop breathing (the same picture as fWait); odm = they look up */
  c.wheel = s("l14") - 0.14; c.eye = w("l14", 1) - 0.05; c.iLink = w("l14", 4) - 0.08; c.tapL = e("l15") + 0.06; c.ph = c.tapL + 0.08; c.tap = e("l16") + 0.06; c.ok = c.tap + 0.05; c.hold = c.tap + 0.08; c.odm = s("l17") - 0.14;
  /* chair = 18:30, straight cut, cut0 → cut1 the clipper goes over his head; h18 = Haris, zar = Kenan; turn = his answer is over: Haris takes his eyes off him, slowly to us, Kenan goes back to work; the scene ends there */
  c.chair = e("l17") + 0.1; c.cut0 = c.chair + 0.08; c.cut1 = c.cut0 + 0.8; c.h18 = s("l18") - 0.05; c.zar = s("l19") - 0.12; c.turn = e("l19") + 0.16;
  /* round 5: the blur and the card start as Kenan finishes; l20 and cta are a voice over them, nobody in the picture speaks */
  c.cta = e("l19") + 0.04; c.filmEnd = e("cta") + 0.65; return c; };
