# Chairo — "Čekat ću ja tebe" · SPEC (ulica style)

GOAL:
Kenan hires a second barber, Amel (good, maybe better), but every client still waits for Kenan. Three fixes fail: "Sljedeći
ide kod Amela" (Edin: "Ma čekat ću ja tebe"), an Instagram for Amel (they like it, then write to Kenan), Amel's number on a
card (they call Amel to ask if Kenan is in). Then everyone can see when each barber is next free → whoever won't wait books
Amel; even Edin now waits for Amel. Viewer leaves with: "Čestitam, upravo si napravio Chairo."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, 30.30 s real (story 31.06 s at `config.speed` 1.025; speech 0.04–27.14 s story, then the
end card). Every time comes from the voice (config.js → cues). Lines run end to end (squeeze).

ONE SELLING POINT:
The client sees each barber's next free time before he picks (carousel step 1/3: Kenan "Sutra u 18:30", Amel "Danas u
15:00") and books the free one himself; the barber gets "Novi termin" on his lock screen (`Senad: Fade, pet 23.10. u 15:00`).
Today = petak 23. oktobar.

THE CHAIN (one icon per idea):
  v01  Otvorio si frizerski salon. · measured opening build; c1 walks in and sits · shop gold
  v02  Posla preko glave, pa si zaposlio Amela. · pull to the wide: couch fills one client per word (Adnan, Senad, Edin);
       on "Amela" the second station pops in (mirror, chair, counter, lamp; measured curves) and Amel drops in · amel gold
  v03  Dobar je. Možda i bolji od tebe. · Amel turns the training head's mop into a clean fade (sparkle); Kenan glances · —
  v04  Ali Amela niko neće. · training head pops out, Amel sits in his own empty chair, chin on fist; the couch looks away · —
  v05  Pa si rekao: „Sljedeći ide kod Amela.“ · Kenan points + bubble "Sljedeći!"; Amel stands with the cape held open · next gold
  v06  A Edin: „Ma čekat ću ja tebe.“ · Edin waves to Kenan, crosses his arms, smug; the cape droops · next red
  v07  Pa si Amelu napravio Instagram. · Kenan shoots Amel (thumb up, flash); three photo tiles over the mirror, no logo · insta gold
  v08  Svi lajkaju, a onda pišu tebi. · couch phones out, hearts; message bubbles fly to Kenan's counter phone, it buzzes · insta red
  v09  Pa si svima dao njegov broj. · business cards fly from Kenan's hand to every client · num gold
  v10  Sad zovu Amela da pitaju je li Kenan tu. · Amel's phone rings (rings), he answers happy, drops; holds it out to Kenan · num red
  v11  Pa si napravio da svako vidi kad je koji frizer slobodan. · phone up (Senad's): 1/3 Kenan "Sutra u 18:30" → swipe →
       Amel "Danas u 15:00" (white stripe) → Nastavi; 2/3 Fade 30 min 15 KM; 3/3 Danas 15:00 → "Zakaži · 15 KM" · barbers grn ✓
  v12  Ko neće da čeka, uzme Amela. · Zakazano; camera follows Senad into Amel's chair (cape, Amel cuts); the phone is now
       Amel's lock screen: "Novi termin" lands (lib/notif.js, ≥ 1.0 s readable) · time grn ✓, then every icon turns green
  v13  A Edin? „Čekat ću ja Amela.“ · whip home: Edin on the blue sofa, his carousel (Kenan "Danas u 16:00", Amel "Sutra u
       11:00"), he swipes to Amel and picks him, smug · —
  v14  Čestitam, upravo si napravio Chairo. · whip back (phone drops under the whip): Kenan frozen, eyebrows up, then laughs
       and cuts; pull back to the street, both chairs busy, couch empty; sign flips to Chairo → white end card → FRIZER CTA · —

NEW PIECES (lib/world.js, same flat language):
`config.station2` = Amel's station at chair x 670 (`#mirror2`, `#counter2`, `#chairBack2`/`#chairFront2`, `.pend2` lamp,
`#manq` training head with `.mqA` mop / `.mqB` fade); with it the price board moves to x 252, the clock to (148, 648) and the
couch becomes a 3-seat couch (x 56, width 426). `config.counterPhone` (`#cphone`, from telefon-zvoni). Pose layers drawn over
the head: `earP`, `chinP`, `crossP`, `outP`, `thumbP`, `cardP`. Props `World.tile/heart/msg/card/rings/capeHold`. Looks:
`amel` (no beard, short fade, white shirt, dark apron, cordless clipper); app portrait look "short". Bar extra icons `amel`,
`next`, `insta`, `num`, `barbers`. Shots in film.js `S`. tools/build.mjs: `line.speak` (stand-in respelling "Čero"; captions
keep the script) and `music.in` / `music.fadeIn` / `music.fadeOut` for a recorded track.

SOUND:
Stand-in edge-tts bs-BA-GoranNeural +15 % ("Chairo" spoken "Čero" via `line.speak`) → the owner's ElevenLabs take later.
Music: the recorded track `source/music.wav` (jazz-funk trumpet, no synth), volume 0.34, fadeOut 2.6 s; measured 21.2 dB
under the voice during speech (stems). One sfx per beat, every volume ≈ −6 dB under the template defaults: pop (sign), click
(icons), whoosh (moves), flap (sits), clipper, sparkle (fade, ✓, sign), pop (bubble), click (flash), haptic (counter phone),
buzz (Amel's ring), taps, notification + haptic, whips, end tone, pop (CTA). No religious sounds.

END:
Sign flips to the Chairo logo on "Chairo" → white end card (logo draws, Chairo, chairo.app) → "Napiši FRIZER u komentar" +
yellow chip; a slow push runs under the card to the last frame.

QA (cue names to snapshot):
c1sit cut1 pull2 crowd st2 amelIn cut3 fade3 mqOut amelSit point5 cape5 wave6 cross6 droop6 photo7 flash7 tiles phones8
hearts msgs buzz8 cards iconNum call10 ring10 answer10 drop10 out10 phone11 swipe11 stripeA tap11 tapS tapZ done stand12
pan12 lock12 ban sit12 cut12 green whip13 swipeE tapE whipBack go unfreeze out sign card cardCta
