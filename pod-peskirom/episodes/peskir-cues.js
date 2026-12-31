/* episodes/peskir-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Picture and sound use ONLY these. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* 1. THE SHOP. Haris already lies under his towel and talks; Dino's face is free, Kenan holds the steaming towel over him.
     dini = he hears his own name: eyes open; key = the car key slides out of his hand; pst = finger on his lips, to Kenan; ask = the same finger: "cover me"; lay … laid = Kenan lays the towel on his face */
  c.dini = w("l1", 3) - 0.02; c.key = w("l1", 5) + 0.03; c.pst = w("l1", 6) - 0.1; c.ask = c.pst + 0.68; c.lay = s("l2") + 0.05; c.laid = c.lay + 0.62;
  /* 2. THE MOVE, one take: dive = the camera starts towards Haris's towel; weave = the cloth fills the frame, a gap between two threads opens; inH = we are inside, his face; go … inD = the glide through the dark to Dino; out = back through the cloth; still = outside again, his towel does not move */
  c.dive = s("l3") + 0.1; c.weave = c.dive + 0.78; c.inH = c.dive + 1.25; c.go = w("l3", 6) - 0.36; c.inD = c.go + 0.92; c.out = e("l3") - 0.28; c.weave2 = c.out + 0.5; c.still = c.out + 1.15;
  /* 3. Dino speaks. up = Haris bolts upright, towel on */
  c.nema = s("l4"); c.up = s("l5") - 0.16; c.bike = s("l6"); c.sold = w("l6", 4) - 0.05;
  /* 4. the war, both blind. pt = Haris points (at Kenan); fix = Kenan turns the finger to Dino; four = four fingers; psst = Dino presses an invisible perfume bottle; water = "voda"; sniff = Haris smells his own wrist, the towel is sucked in */
  c.pt = s("l7") - 0.18; c.fix = w("l7", 3) - 0.1; c.four = w("l7", 5) - 0.08; c.psst = s("l8") - 0.02; c.water = w("l8", 6) - 0.05; c.sniff = w("l8", 4) - 0.19;
  /* 5. towels off. rip = Haris tears off his own, then Dino's; mus = Dino's hand on his moustache; lie = LAGAO SAM! nose to nose */
  c.rip = s("l9") - 0.2; c.rip2 = c.rip + 0.24; c.mus = s("l10") - 0.05; c.lie = s("l11") - 0.03;
  /* 6. the app: pho = both phones come up; tapH / tapD = they book without looking away from each other; n1, n2 = the two pushes; kph = he takes the ringing phone out and holds it out to us (Haris's push is on it, Dino's comes in); kdn = his phone goes down */
  c.pho = s("l12") - 0.05; c.n1 = w("l13", 3) + 0.12; c.kph = c.n1 + 0.26; c.tapH = c.n1 - 0.08; c.n2 = w("l14", 3) + 0.12; c.tapD = c.n2 - 0.08; c.kdn = s("l15") + 0.12;
  /* 7. Kenan. con = "Harise, ona crta": his finger on his own brow; slit = the picture shows Haris's brow; slip = "Nije to bila moda": the finger slips; turn = both turn their heads to him; own = Dino feels his own brow */
  c.iskr = s("l15"); c.con = w("l15", 4) - 0.05; c.slit = w("l15", 5) - 0.15; c.slip = w("l15", 9) - 0.05; c.turn = e("l15") + 0.06; c.own = s("l16") - 0.2;
  /* 8. the door. bell; door = it opens; amra = the neighbour looks in; back = the picture is back on the three; slap = three towels land, one after another; NEMA */
  c.bell = e("l16") - 0.02; c.door = c.bell; c.pan = s("l17") + 0.12; c.amra = s("l18") - 0.1; c.back = e("l18") - 0.17; c.slaps = [0, 0.08, 0.16].map((d) => c.back + 0.28 + d); c.nemaN = s("l19");
  /* cta = the blur and the card, at once; from here a voice only, nobody in the picture talks */
  c.cta = e("l19") - 0.12; c.filmEnd = e("cta") + 0.45; return c; };
