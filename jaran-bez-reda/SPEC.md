# Chairo — "Jaran si, al' termin nisi" · SPEC

GOAL:
A friend barges in asking to skip the queue of three booked clients. The barber pictures a fighting-game beatdown, snaps back
to common sense, keeps cutting in booking order, and that night the friend books in Chairo like everyone else.
The viewer feels the awkwardness of a mate using friendship to skip the line, laughs at the fantasy, and learns that
with Chairo the order is the booking, not who you know. Leaves with: "Jaran si, al' termin nisi."

AUDIENCE:
Young barbers in BiH (and their clients), scrolling TikTok / Instagram with sound on. Bosnian street talk.

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, ~38 s (owner's 32–38 s window), the end card ≤ 3 s. Every time comes from the voice
(config.js → cues), none typed by hand.

ONE SELLING POINT:
Clients book themselves in Chairo; the barber gets the push "Novi termin" ("Jaran 🐐: Fade, sri 16.12. u 10:00") and cuts in
booking order.

LOOK (v2, owner: "make this video in the kod-njenih style, copy the style fully"; v1's ja-sam-prvi look is kept in src-v1/):
kod-njenih exactly, on its engine: lib/people2d.js figures (with arms drawn from forearm + sleeve + body, no floating hands),
a multiplane shop world (lib/jaran2d.js, built the way kod-njenih's world is) with a camera that pans, pushes and whips
(motion blur on the whips, no slideshow cuts). Flat matte colours, bright, warm wood plank floor, striped cream wall, teal
wainscot. Dialogue = kod-njenih speech bubbles, centred at x 540, large, tail to the speaker's head; Kenan's narration
(v02 v05 v09 v10 v11 v12) has no bubble and a closed mouth. No headline or tape on frame 0: the jaran speaks at 0.0 with his
bubble already up. Kenan's shop on the Miljacka (river + stone bridge out of the window). Fantasy = full genre break: purple
arena wash, fight-game HUD. Phone = an iPhone from lib/iphone.js held in Kenan's hands at x 540 (chat punch-in, push with
Kenan's face visible above the phone). End = kod-njenih's end card (mark, "Napiši u komentare", FRIZER, besplatno, comment
bubble + arrow), no spoken line. Music = the real recorded funk track (kod-njenih / aukcija), not synth.

OBJECTS:
- Kenan: barber, quiff, mustard tee, dark pants (the flat Kenan from ne-dodje-b); clipper, spray bottle, phone props.
- Jaran: 20s, curly, teal tee, gold chain, white sneakers.
- Mirza (black tee, buzz, beard), Senad (purple coat, side part, glasses), Adnan (red puffer, fade): 20s, booked, on the bench.
- Shop: window with the Miljacka + bridge, door ("OTVORENO"), analog wall clock, price board "KENAN / CIJENE", bench, chair.
- Capes: navy (Mirza), red (Senad), teal (Adnan), white (Jaran, Wednesday).
- HUD: KENAN / JARAN health bars, ROUND 1, 99 timer, combo counter (2 HIT … 6 HIT COMBO!), "ROUND 1", "FIGHT!", "K.O.".
- Score cards 10 / 10 / 10. Cartoon glass shards, twinkle star.
- Phone: generic group chat "Ekipa"; the lock screen "Ponedjeljak, 14. decembar · 20:41" with the shared ChairoNotif banner.
- Tag "SRI 16 · Srijeda, 10:00".

MOTION:
Whips and slides between shots, punch-ins on the speaker, every shot held ≥ ~1 s. The light flickers on "ovako" into the
fantasy; the HUD and the arena are gone in one frame at the snap. Hits land on cues; nothing really hurts (stars, shards,
a twinkle). Phone rises into Kenan's hand and drops out; the push lands on "gle". Mouths move only on their own lines.

SHOTS (by voice line):
  v01  hook: frame 0, the jaran's arm round Kenan, bench behind, headline up · "Brate, ubaci me, jarani smo!"
  v02  whip to the bench (three staring, one checks his watch) → punch on Kenan's face on "mene"
  v03  punch-in on Mirza (overlaps v02 by 0.15 s) · "Ja sam u pet, brate."
  v04  the jaran, offended, points at his own head
  v05  Kenan to camera, eyes narrow, the light flickers
  fx1  ROUND 1 → FIGHT! (HUD on, arena wash)
  (action, round 3: ~2 s) jab · jab (2 HIT) · hook (3) · uppercut lifts him (5, dizzy stars) · collar grab + spin · thrown through the window (shards)
  v06  sky: he flies over the Miljacka and the bridge, shrinking to a twinkle star · "Jarani smooo!"
  fx2  K.O. slams; the bench holds up 10 / 10 / 10
  v07  HARD SNAP back: HUD gone, window intact, the jaran's arm still on Kenan · "Brate, zakaži se ko čovjek."
  v08  punch-in on the jaran, hand on heart, backs out of the door
  v09  Kenan's phone in his hand: the group chat, the jaran's message pops, 💀 😂 react
  v10  time-lapse in the chair: Mirza → Senad → Adnan, a cape colour each, the clock running
  v11  evening; lock screen in Kenan's hand, the Chairo push "Novi termin" lands on "gle"
  v12  ★ punch-in on Kenan's smirk · "Jaran si, al' termin nisi."
  v13  tag "Srijeda, 10:00"; the jaran caped in the chair, sulky · "A popust za jarana?"
  v14  Kenan starts the clipper; the jaran glances at the window: a 1 s "K.O." flash on the glass
  end  the glass quick FRIZER comment CTA over the still-playing last scene

SOUND:
edge-tts stand-ins (no ElevenLabs): Kenan bs-BA-GoranNeural +12 %; the jaran Goran +12 % +18 Hz (Srecko garbled his words);
Mirza hr-HR-SreckoNeural +12 % −4 Hz; announcer en-US-ChristopherNeural −14 Hz. Music (v2): the recorded funk track
(assets/audio/music-funk.wav, from kod-njenih) at 0.27, dead stop on the flicker until FIGHT!, dead stop again at the snap
until v08, fade under the end card. (v1 used a synth "jaran" groove.) One sfx per beat: one punch per hit
(jab, jab, hook, uppercut, grab, throw), glass break, ding on the star, crowd cut dead at the snap, rewind whoosh, door bell,
chat pop + ticks, haptic + ting on the push, clipper in the lapse and the last scene.

BANNED:
WhatsApp/Viber/iMessage marks (generic messenger only) · logo in a corner · titles above the phone during the app demo ·
text that moves while it is being read · running labels · stacked sound effects · invented app features ·
anything from a specific fighting game ("Finish him", names, looks) · real injury (cartoon only) · floating full-frame phone.

QA (check these moments in snapshots):
0 (hook) · 3.9 (Kenan face) · 5.8 (Mirza) · 11.2 (ROUND 1) · 12.5 / 13.5 / 14.4 / 15.3 (hits) · 16.7 (sky) · 17.8 (K.O.) ·
18.4 (snap) · 21.2 (v08) · 24.9 (chat) · 26.4 (lapse) · 28.8 (push) · 30.5 (v12) · 32.2 (Wednesday) · 34.6 (K.O. flash) · 36.5 (CTA)
