/* episodes/zaboravio-sound.js: every sound of the film (SPEC.md "SOUND"). NO MUSIC. Hung only on the named moments of zaboravio-cues.js; the few offsets are here in xcues. Every file = Freesound CC0 (source/sounds.md).
   Order of loudness: the door (door1, slam, door2) > the palm on the iron > everything else. Buses (tools/audio.py): effects step back 11 dB under a voice; nd = not ducked; the three places (keep) are never ducked, they step back only while he talks to US (aside).
   Three quiet spots carry jokes: the shoes (halt … go1), her question (him … l11), before the ping (e(l12) … ping): there only the room and the clock. */
(() => {
  const street = (c, L) => [[0, L.e("l1") + 0.02], [L.s("l2") - 0.06, L.e("l2") + 0.02]];
  const flat = (c, L) => [[c.us4, L.e("l4") + 0.02], [c.us7, L.e("l7") + 0.02]];
  const shop = (c, L) => [[L.s("l14") - 0.08, L.e("l14") + 0.02], [L.s("l15") - 0.08, L.e("l15") + 0.04], [L.s("cta") - 0.1, L.e("cta") + 0.06]];
  /* the flat's clock: one even beat through the whole flat, anchored so that a tick falls into her silence and one just before the ping; none within 0.3 s of the ping, none between the shoes, none under the shout l8 (a tick there cost the word "rođendan" in the Whisper test) */
  const P = 0.59, ticks = (c, L) => { const a = L.e("l12") + 0.07, o = []; for (let t = a - 60 * P; t < c.shop - 0.1; t += P) if (t > c.go1 + 0.2 && Math.abs(t - c.ping) > 0.3 && !(t > L.s("l8") - 0.1 && t < L.e("l8"))) o.push(t); return o; };
  const quiet = (c, L) => { const Q = [[c.palm + 0.1, L.s("l4")], [c.sees, c.hug], [c.him, L.s("l11")], [L.e("l12"), c.ping]]; return (t) => Q.some(([a, b]) => t >= a && t <= b); };
  Object.assign(window.Z, {
    xcues: (c, L) => { const s = L.s, e = L.e, w = L.w;
      /* 1: the street. A passer-by swings round him, a bicycle bell between the two sentences */
      c.pass1 = [0.12, 0.64]; c.pass2 = [1.16, 1.7]; c.bike = e("l1") + 0.02; c.scrS = c.scr + 0.06; c.tug = c.stuck + 0.02; c.pullS = c.pull - 0.02; c.inW = c.wide + 0.03; c.scuff = c.run - 0.02; c.runS = [c.run + 0.14, c.run + 0.28, c.run + 0.42];   /* every step where the drawn foot lands */
      /* 2: the door against the stop, he brakes on the mat, SUDDEN QUIET: shoe, shoe, slipper, slipper, and off again */
      c.doorA = c.door1 + 0.05; c.brake = c.halt - 0.21; c.shoeA = c.off1 + 0.1; c.shoeB = c.off2 + 0.1; c.slipA = c.on1 + 0.06; c.slipB = c.on2 + 0.07; c.stR = [c.go1 + 0.14, c.go1 + 0.28]; c.doorS = c.go1 + 0.4; c.slideS = c.slide + 0.04; c.board = c.slide + 0.6; c.palmS = c.palm;
      c.chewA = w("l4", 1) - 0.42; c.spoonA = e("l4") + 0.05; c.hands5 = c.k5 + 0.06;
      /* 3: once round the flat */
      c.knee = c.q1 + 0.02; c.cloth = c.q1 - 0.03; c.stQ = [c.q2 - 0.05, c.q3 - 0.16, c.q3 - 0.05, c.boy - 0.11, c.boy - 0.01]; c.ward = c.q2 + 0.02; c.hang = c.q2 + 0.11; c.bask = c.q3 + 0.02; c.sock = c.q3; c.spoonB = c.boy - 0.06; c.hugS = c.hug - 0.05; c.hugB = c.hug + 0.1;
      /* 4: the photo, the boy back on his chair, out in slippers, the door bangs behind him */
      c.inP = c.photo + 0.1; c.chair = c.run8 + 0.02; c.st8 = [c.run8 + 0.12, c.run8 + 0.26, c.run8 + 0.4]; c.slam = c.run8 + 0.42;
      /* 5: the same door, the bouquet, she comes from the right */
      c.doorB = c.door2 + 0.05; c.stF = [c.door2 + 0.2, c.door2 + 0.36]; c.papA = c.door2 + 0.13; c.stW = [w("l9", 1) + 0.24, w("l9", 1) + 0.6]; c.papB = c.flo + 0.04; c.shrug = c.k12 - 0.04;
      const T = ticks(c, L), q = quiet(c, L); c.tick = T.filter((t) => !q(t)); c.tickQ = T.filter(q);
      /* 6: ONE ping alone, 0.28 s later the buzz, his hand in the pocket; while we read, the boy eats on */
      c.pingS = c.ping; c.buzz = c.ping + 0.28; c.pocket = c.ping + 0.27; c.chewB = c.ph + 0.72; c.spoonC = c.ph + 1.2; c.inG = c.got - 0.02; c.gigZ = c.gig;
      /* the four shouts: the camera crashes in (whoosh), the shout lands (one low hit under it) */
      c.crash = [s("l3"), s("l5"), s("l8"), s("l13")].map((v) => v - 0.32); c.hitS = [s("l3"), s("l5"), s("l8"), s("l13")].map((v) => v + 0.13);   /* on the vowel: on the first consonant it turned "Pegla" into "Regla" for Whisper */
      /* 7: the whole day falls off him: the breath out sits in the pause after "Frizer!" */
      c.hairS = c.hair + 0.1; c.papG = c.give + 0.02; c.kissS = c.kiss; c.stO = [c.off + 0.03, c.off + 0.16, c.off + 0.31, c.off + 0.47]; c.laughZ = c.off + 0.06; c.papH = c.her + 0.14; c.doorC = c.her + 0.46;
      /* 8: the chair */
      c.clipOff = c.shop + 0.14; c.brush = c.shop + 0.3; c.turn = c.k15 - 0.08; c.feetL = c.feet + 0.04; c.capeF = c.feet + 0.03; c.taps = [c.feet + 0.57, c.feet + 0.77]; c.downS = c.down + 0.2; },
    /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }] */
    sfx: [
      ["crash", "whoosh-short.mp3", 0, 0.24, -12, { fi: 0.01, fo: 0.08, nd: 1, lp: 2600 }], ["hitS", "impact-bass-1.mp3", 0, 0.9, -5, { ph: 1, fo: 0.5, nd: 1, lp: 500, env: [[0, 0], [0.25, -5], [0.9, -20]] }], ["gigZ", "zena-giggle.wav", 0, 0.77, -6, { fi: 0.005, fo: 0.05, pan: 0.16, nd: 1 }],
      /* l1-l3: a passer-by, the bell, his hand deep in the bush, stuck, the curl springs up, a breath in, he is off */
      ["pass1", "dl/205817.mp3", [3.05, 13.8], 0.4, -10, { ph: 1, fo: 0.15, lp: 7000, pan: -0.45, nd: 1 }], ["pass2", "dl/205817.mp3", [16.3, 18.72], 0.4, -15, { ph: 1, fo: 0.15, lp: 7000, pan: 0.4, step: -2, nd: 1 }], ["bike", "dl/330956.mp3", 19.8, 1.3, -15, { ph: 1, fo: 0.7, lp: 6000, room: 0.25, pan: -0.5 }],
      ["scrS", "dl/51153.mp3", 2.62, 1.22, -14, { fi: 0.03, fo: 0.08, hp: 300, nd: 1, pan: 0.1 }], ["tug", "dl/429080.mp3", 31.4, 0.35, -9, { ph: 1, fi: 0.02, fo: 0.15, hp: 300 }], ["pullS", "dl/hair-back.wav", 0.06, 0.6, -15, { ph: 1, fi: 0.02, fo: 0.3, hp: 250, q: 1.2, nd: 1, pan: 0.1 }],
      ["inW", "dl/850702.mp3", 3.85, 0.2, -15, { fi: 0.02, fo: 0.05, hp: 200 }], ["scuff", "dl/329514.mp3", 4.5, 0.36, -7, { ph: 1, fo: 0.15, pan: -0.05 }], ["runS", "dl/682771.mp3", [7.36, 8.57, 3.68], 0.3, -9, { ph: 1, fo: 0.12, hp: 80, step: -2, pan: -0.3 }],
      /* the door is the loudest thing so far; its ring is ridden down as he stops dead */
      ["doorA", "dl/658816.mp3", 0.13, 0.9, 0, { ph: 1, fo: 0.3, drv: 1.5, pan: -0.35, env: [[0, 0], [0.22, -2], [0.36, -14], [0.6, -26], [0.9, -34]] }], ["brake", "dl/641386.mp3", 1.72, 0.36, -11, { fi: 0.02, fo: 0.08, hp: 150, pan: -0.2 }],
      ["shoeA", "dl/493243.mp3", 14.46, 0.24, -3, { ph: 1, fo: 0.08, pan: -0.15 }], ["shoeB", "dl/493243.mp3", 6.4, 0.24, -3, { ph: 1, fo: 0.08, pan: -0.08 }], ["slipA", "dl/260118.mp3", 0.66, 0.19, -6, { ph: 1, fo: 0.06, lp: 6000, pan: -0.12 }], ["slipB", "dl/260118.mp3", 15.22, 0.2, -7, { ph: 1, fo: 0.06, lp: 6000, pan: -0.05 }],
      /* off again: two slaps, the door falls shut behind him, one long slide in the slippers, he catches himself on the board; his palm */
      ["stR", "dl/260118.mp3", [11.55, 14.2], 0.24, -5, { ph: 1, fo: 0.08, pan: -0.05 }], ["doorS", "dl/352439.mp3", 1.66, 0.5, -13, { ph: 1, fo: 0.25, lp: 5000, pan: -0.45 }], ["slideS", "dl/273378.mp3", 31.78, 0.62, -5, { ph: 1, fi: 0.01, fo: 0.2, hp: 180, pan: 0.05 }], 
      ["palmS", "dl/369088.mp3", 0.02, 0.8, -2, { ph: 1, fo: 0.4, hp: 420, env: [[0, 0], [0.1, -5], [0.25, -15], [0.5, -26], [0.8, -34]], pan: 0.05 }],
      ["hands5", "dl/393899.mp3", 4.88, 0.35, -7, { ph: 1, fo: 0.15 }],
      /* DIJETE: knees and tablecloth, the wardrobe torn open and its hangers, the basket */
      ["knee", "dl/128103.mp3", 32.78, 0.35, -5, { ph: 1, fo: 0.15, pan: -0.1 }], ["cloth", "dl/429080.mp3", 31.42, 0.55, -7, { ph: 1, fi: 0.01, fo: 0.2, hp: 150, pan: -0.1 }], ["stQ", "dl/260118.mp3", [5.93, 10.56, 7.57, 11.85, 6.9], 0.24, -7, { ph: 1, fo: 0.08, pan: 0.15 }],
      ["ward", "dl/280240.mp3", 1.2, 0.6, -3, { ph: 1, fo: 0.25, pan: 0.35 }], ["hang", "dl/248020.mp3", 1.72, 0.55, -7, { ph: 1, fi: 0.01, fo: 0.2, hp: 200, pan: 0.35 }], ["bask", "dl/202965.mp3", 61.45, 0.4, -6, { ph: 1, fi: 0.01, fo: 0.15, pan: -0.35 }], ["sock", "dl/495390.mp3", 5.16, 0.35, -12, { fi: 0.02, fo: 0.15, hp: 110, pan: -0.3 }],
      /* l6: the spoon comes out of the bowl; the hug: cloth, a squeezed little breath */
      ["spoonB", "dl/235573.mp3", 0.76, 0.5, -11, { ph: 1, fo: 0.3, nd: 1, pan: 0.05 }], ["hugS", "dl/394026.mp3", 4.7, 0.6, -7, { ph: 1, fi: 0.02, fo: 0.25, hp: 90 }], ["hugB", "dl/260188.mp3", 5.23, 0.32, -13, { ph: 1, fo: 0.12, pan: 0.05 }],
      /* l8: he breathes in; chair, slippers, bang */
      ["inP", "dl/850702.mp3", 0.17, 0.26, -15, { fi: 0.03, fo: 0.05, hp: 200 }], ["chair", "dl/188204.mp3", 23.4, 0.42, -7, { ph: 1, fi: 0.01, fo: 0.15, hp: 90, pan: 0.05 }], ["st8", "dl/260118.mp3", [15.22, 7.57, 14.2], 0.24, -8, { ph: 1, fo: 0.08, step: -1, pan: -0.25 }], ["slam", "dl/352439.mp3", 2.88, 0.8, 0, { ph: 1, fo: 0.35, drv: 1.5, pan: -0.35 }],
      /* the same door again, the bouquet; her soft steps from the right */
      ["doorB", "dl/658816.mp3", 0.13, 1.0, 0, { ph: 1, fo: 0.4, drv: 1.5, q: 0.96, pan: -0.35, env: [[0, 0], [0.25, -2], [0.4, -12], [1.0, -26]] }], ["stF", "dl/260118.mp3", [11.55, 5.93], 0.24, -7, { ph: 1, fo: 0.08, pan: -0.25 }], ["papA", "dl/449127.mp3", 3.18, 0.62, -3, { fi: 0.03, fo: 0.15, hp: 250, pan: -0.2 }], ["stW", "dl/477202.mp3", [13.0, 21.0], 0.4, -13, { ph: 1, fo: 0.15, pan: 0.4, nd: 1 }],
      ["papB", "dl/449127.mp3", 0.32, 0.38, -13, { fi: 0.03, fo: 0.12, hp: 250, pan: -0.2 }], ["shrug", "dl/495390.mp3", 6.22, 0.4, -14, { fi: 0.02, fo: 0.18, hp: 110, pan: -0.15 }],
      /* the clock: soft all the time, clear in the three silences */
      ["tick", "dl/253997.mp3", [0.22, 0.75, 1.39, 1.92, 2.55, 3.07], 0.26, -21, { ph: 1, fo: 0.12, hp: 150, pan: 0.25 }], ["tickQ", "dl/253997.mp3", [0.22, 0.75, 1.39, 1.92], 0.3, -13, { ph: 1, fo: 0.14, hp: 150, pan: 0.2, nd: 1 }],
      /* one clean ping, alone; the buzz; the pocket */
      ["pingS", "dl/571512-clean.wav", 0.024, 0.47, -13, { ph: 1, fi: 0.002, fo: 0.15, nd: 1, pan: -0.1 }], ["buzz", "dl/369841.mp3", 2.38, 0.42, -13, { fi: 0.01, fo: 0.08, hp: 100, lp: 4000, nd: 1, pan: -0.1 }], ["pocket", "dl/476804.mp3", 16.9, 0.4, -13, { fi: 0.02, fo: 0.15, hp: 150, pan: -0.1 }],
      ["chewB", "dl/389655.mp3", 1.64, 0.36, -15, { ph: 1, fi: 0.01, fo: 0.12, hp: 150, pan: 0.2 }], ["spoonC", "dl/235573.mp3", 8.09, 0.4, -17, { ph: 1, fo: 0.25, pan: 0.2 }], ["inG", "dl/850702.mp3", 7.53, 0.17, -17, { fi: 0.02, fo: 0.05, hp: 200 }],
      /* FRIZER: the long breath out, his hand in his hair, flowers, kiss, light slippers, the door falls shut softly */
      ["hairS", "dl/51153.mp3", 3.5, 0.45, -15, { fi: 0.02, fo: 0.15, hp: 300, nd: 1 }], ["papG", "dl/449127.mp3", 4.8, 0.5, -4, { fi: 0.02, fo: 0.15, hp: 250, pan: 0.1 }], ["kissS", "dl/166146.mp3", 0.56, 0.2, -8, { ph: 1, fo: 0.08, hp: 250, pan: 0.1 }],
      ["stO", "dl/260118.mp3", [10.56, 6.9, 11.85, 7.57], 0.24, -7, { ph: 1, fo: 0.08, step: -2, pan: -0.25 }], ["laughZ", "zena-laugh.wav", 0.24, 0.84, -5, { fi: 0.01, fo: 0.08, pan: 0.16 }], ["papH", "dl/449127.mp3", 0.32, 0.4, -12, { fi: 0.03, fo: 0.15, hp: 250, pan: 0.2 }], ["doorC", "dl/352439.mp3", 1.66, 0.5, -11, { ph: 1, fo: 0.25, pan: -0.35 }],
      /* the chair: the clipper goes off, the brush on his collar; the leather, two soft taps as he wiggles the slippers, down again */
      ["clipOff", "dl/452367.mp3", 8.15, 0.6, -10, { ph: 1, fo: 0.3, pan: 0.2 }], ["brush", "dl/623307.mp3", 13.12, 0.46, -12, { fi: 0.02, fo: 0.12, hp: 320, pan: 0.12, nd: 1, env: [[0, 0], [0.06, -4], [0.1, -14], [0.24, -14], [0.32, -3], [0.46, -6]] }], ["turn", "dl/804959.mp3", 0.28, 0.5, -19, { fi: 0.03, fo: 0.2, pan: 0.05 }],
      ["feetL", "dl/501015.mp3", 0.56, 0.7, -14, { ph: 1, fo: 0.25, nd: 1 }], ["capeF", "dl/263454.mp3", 10.7, 0.4, -8, { ph: 1, fo: 0.18 }], ["taps", "dl/260118.mp3", [14.2, 11.55], 0.16, -9, { ph: 1, fo: 0.06, nd: 1 }], ["downS", "dl/477202.mp3", 8.04, 0.35, -8, { ph: 1, fo: 0.15 }],
    ],
    duck: 11, bedGain: -3.4, mute: null, clipsrc: {}, clip: () => [], rides: () => [],
    /* [file, from s, [[t, dB rms], …], opt]. keep = a living place: never ducked; aside = where he talks to us */
    beds: (c, L) => { const H = 0.02, A = (f, o) => ({ asideDb: -6, asideLp: 1900, aside: f(c, L), keep: 1, ...o });
      /* the flat's own curve: full, down for the shoes, a step back as his face falls (l8), down to nothing where only the clock may sound */
      const F = (g) => [[c.flat - H, -80], [c.flat + H, g], [c.halt - 0.06, g], [c.halt + 0.12, g - 9], [c.go1 - 0.02, g - 9], [c.go1 + 0.12, g], [c.photo + 0.1, g], [L.s("l8") - 0.05, g - 6], [L.e("l8") - 0.15, g - 6], [L.e("l8") + 0.05, g], [c.him - 0.08, g], [c.him + 0.06, g - 22], [L.s("l11") - 0.02, g - 22], [L.s("l11") + 0.2, g - 7], [L.e("l12") - 0.1, g - 6], [L.e("l12") + 0.04, g - 22], [c.ping + 0.3, g - 22], [c.ping + 0.7, g], [c.shop - H, g], [c.shop + H, -80]];
      return [
        /* the pedestrian street */
        ["dl/884063.mp3", 106.5, [[0, -26], [c.wide - 0.05, -26], [c.flat - H, -25], [c.flat + H, -80]], A(street, { lo: 90, hi: 9000, dip: 5 })],
        ["dl/709408.mp3", 9, [[0, -31], [c.flat - H, -31], [c.flat + H, -80]], A(street, { lo: 150, hi: 7000, dip: 5, pan: 0.3 })],
        /* the flat: the fridge, the washing machine behind a door, the street far down below the window */
        ["dl/353797.mp3", 0, F(-35), A(flat, { lo: 60, hi: 2600, pan: 0.2 })], ["dl/51173.mp3", 1.7, F(-36), A(flat, { dur: 9, lo: 70, hi: 520, pan: 0.45 })], ["dl/884063.mp3", 60, F(-34), A(flat, { lo: 160, hi: 3000, pan: -0.3 })],
        /* the shop: the living salon, murmur, the clipper at another chair; Kenan's own clipper only until he puts it down */
        ["dl/764581.mp3", 56.2, [[c.shop - H, -80], [c.shop + H, -30], [c.filmEnd, -30]], A(shop, { lo: 70, dip: 6 })], ["dl/244915.mp3", 22, [[c.shop - H, -80], [c.shop + H, -37], [c.filmEnd, -37]], A(shop, { lo: 120, hi: 6000, pan: -0.3 })],
        ["dl/655747.mp3", 1.6, [[c.shop - H, -80], [c.shop + H, -21], [c.clipOff + 0.01, -21]], { dur: 3.4, xf: 0.1, flat: 1, lo: 90, hi: 9000, fi: 0.01, fo: 0.02, pan: 0.2 }], ["dl/655747.mp3", 2.2, [[c.clipOff + 0.2, -60], [c.clipOff + 0.6, -41], [c.filmEnd, -41]], A(shop, { dur: 2.8, xf: 0.1, lo: 90, hi: 2200, pan: -0.5 })],
      ]; },
    rooms: (c) => [["dl/860933.mp3", c.flat, c.shop, -44]],
  });
})();
