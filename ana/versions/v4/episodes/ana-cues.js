/* episodes/ana-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Story time (the film is `speed` times faster). Picture and sound use ONLY these. Places: F = we stand where the mirror hangs and look into the shop; B = we stand behind the chair and look over his head into the mirror. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* 1. F. He orders, Kenan tells the wife, she is glad. bz = the clipper is on */
  c.ask = s("l2"); c.bz = w("l3", 1) - 0.1;
  /* 2. B, THE MOVE, one take. b1 = the cut; s1 s2 s3 = a stripe starts (A, N, A), sD = how long a stripe is; crest = over the top of his head; land = on his wife, in the mirror, she looks at her phone */
  c.b1 = e("l3") + 0.1; c.sD = 0.7; c.s1 = c.b1 + 0.5; c.s2 = c.s1 + 0.96; c.s3 = c.s2 + 0.96; c.crest = c.s3 + 1.28; c.land = c.crest + 0.6;
  /* 3. B. lift = she raises her head; slap = Kenan's hand lands on the letters, pull = we go back with it; l4 word 0 through his teeth */
  c.slap = s("l4") - 0.2; c.pull = c.slap - 0.3; c.lift = c.pull - 0.1; c.bzE = c.slap - 0.06;
  /* 4. F, the whispering. f1 = the cut; white = the blood leaves his face; sus = she looks up from the phone; pen = his hand goes to the pencil; up = she gets up */
  c.f1 = w("l4", 1) - 0.12; c.white = e("l6") - 0.06; c.forgot = w("l7", 3) - 0.04; c.sus = c.forgot + 0.1; c.pen = s("l8") + 0.1; c.freeze = e("l9") + 0.02; c.up = s("l10") + 0.24;
  /* 5. B, the race: b2 = the cut; L0 … L1 = the one stroke beside his covering hand; arr = she is there; rev = the hand goes away: LANA */
  c.b2 = e("l10") + 0.12; c.L0 = c.b2 + 0.46; c.rev = s("l12") + 0.02; c.arr = c.rev - 0.1; c.L1 = c.rev - 0.34; c.read = s("l13");
  /* 6. F. f2 = the cut; hug; kiss; aww */
  c.f2 = s("l14") - 0.1; c.mene = w("l14", 2); c.hug = e("l15") + 0.26; c.kiss = c.hug + 0.34; c.aww = s("l16");
  /* 7. B, the one picture. b3 = the cut, her cheek is still on his head; let = she lifts it off; off = the L is on her cheek, ANA on his head; eyes = the others see it; mir = she looks into the mirror; sum = she has read both */
  c.b3 = e("l16") - 0.12; c.let = c.b3 + 0.14; c.off = c.let + 0.46; c.eyes = c.off + 0.2; c.mir = s("l17") - 0.72; c.sum = s("l17") - 0.3; c.ko = s("l17");
  /* 8. run = he is gone, the cape stays in the air and falls. cta = the blur and the card, at once; from here a voice only */
  c.run = e("l17") - 0.16; c.cta = s("o1") - 0.1; c.filmEnd = e("cta") + 0.45; return c; };
