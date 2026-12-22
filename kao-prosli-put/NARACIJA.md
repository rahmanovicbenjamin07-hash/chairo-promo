# Kao prošli put? · script v1 · APPROVED by the owner 2026-12-22 (all [NEW] lines in, no music); owner: "go build whole clip", so no separate test clip
**Round 3 (owner, 2026-12-22, built in v6):** line 8 is now "Frizure nigdje.", lines 9–11 are out (numbers kept), new outro line, no cape shake at line 18. The seconds in the table are still the first estimates; `timing.js` has the real ones.

Card: `ideas/2026-12-22-2/ideas.md` §4. Style and engine: `platio-na-maturi/lib/` (2.5D drawn, people big in frame, no moving mouths, dialogue in
bubbles). **NO MUSIC (owner, 2026-12-22): voices and real sounds only.** About 47 s, 1080×1920, 30 fps. Seconds are estimates; the voice decides the real ones. **Built: 50.3 s, whole film at 1.05x (round 4).**
Feature: Bilješka on a client (Raspored → termin). Problem it fixes: the client wants the same cut every time and nobody knows what "the same" was.
Kenan stays cool: he remembers everything about people, he cuts brilliantly without any instructions, and he admits the one gap to us, dry.

★ = the lines the film lives on. **[NEW]** = not on the card; the owner decides.

## Cast (since v9: ElevenLabs `eleven_v4`)
Kenan + outro = Ivan (the Kenan of platio-na-maturi), Emir = Martin. One call per character, cut by `tools/v4-cut.py`; tags in `assets/vo-takes/raw/prompts.json`. The outro is its one retry.

### Drafts v1–v8 (free edge-tts stand-ins, kept in assets/vo)
| Who | Role | Voice |
|---|---|---|
| Kenan, 26 | the barber, established look; calm, dry. Talks to Emir, and to us | bs-BA-GoranNeural |
| Emir, 22 | the client; relaxed, likeable, fringe over his forehead; has failed his driving test three times | hr-HR-SreckoNeural, a bit higher and faster |

Two people, one shop, and the inside of one head.

## Lines and shots
| # | s | Who | Line | Picture | Sound |
|---|---|---|---|---|---|
| 1 | 0.1–1.0 | Kenan | Kao prošli put? | Frame 0, full light: Emir big in the chair, red cape, overgrown. Kenan behind him, comb in the hair, scissors snipping the air above it. | shop room tone; Kenan snips the air twice between strokes, *snip-snip*, a steady rhythm: this is the pulse of the film |
| 2 | 1.1–2.0 | Emir | Kao prošli put. | Happy, settles into the chair, eyes closed. Kenan nods like a man who knows. | snip-snip, chair leather creaks |
| 3 | 2.2–3.9 | Kenan (to us) | Pojma nemam šta sam mu radio. | ★ Only his eyes come up to us. The scissors stop in the air. | the snipping stops dead on "Pojma", only room tone |
| – | 3.9–5.1 | – | **SIGNATURE MOVE: the drawer** | A drawer slides out of Kenan's forehead, straight at us, label "PROŠLI PUT". The camera goes in through the opening. | long metal runner, rolling closer; at the edge of the opening the shop sound is swallowed |
| 4 | 4.6–6.6 | Kenan (telling) | Dvjesto glava mjesečno. Sve iste. | The archive: a corridor of drawers without an end, on every one a photo of the back of a head. The same head. | the shop is gone: a big, hollow hall, his steps on wood |
| 5 | 6.8–8.6 | Kenan (inside) | Fade. Fade. Opet fade. | Kenan strides down the corridor and pulls a drawer on every word: photo, photo, photo, identical. He shuts each with his elbow. | steps + one drawer slam per word, in a steady beat |
| 6 | 8.8–9.6 | Kenan (inside) | Emir! Evo ga. | A drawer with "EMIR" on it. It is stuffed full, papers stick out. Hope. | steps stop, a heavier drawer rolls out |
| 7 | 9.7–13.0 | Kenan (inside) | Pao vozački triput. Ispitivač izašao na semaforu. | ★ **[NEW]** He goes through the papers: three red "NIJE POLOŽIO" slips, then a drawing of a car at a red light with the passenger door open. | one paper flick per slip, a car door |
| 8 | 13.1–13.9 | Kenan (inside) | Frizure nigdje. | The last paper: an empty photo frame. He turns it round. Empty too. | everything stops on the empty frame, only the hum of the strip light |
| 12 | 17.5–18.7 | Emir | Ti to sve pamtiš? | The move in reverse: out through the forehead, the drawer slams shut. Outside not a hair has moved, he combs as calmly as before. Then Emir opens his eyes halfway, impressed. On "sve" Kenan's smile goes: wide eyes, worried brows, a sweat drop (round 4). | SLAM; the shop is back at once, snip-snip as if nothing happened |
| 13 | 18.8–19.5 | Kenan | Normalno. | The drawer creeps out a finger's width. Forced, nervous face, the drop runs down his temple; he pushes the drawer back with the comb (round 4). He stays uneasy until line 15. | small metal click |
| 14 | 19.9–22.0 | Emir | Dobro je. Jer ni ja pojma nemam. | ★ He leans over and says it quietly, like a confession. | the snipping stops on "pojma" |
| – | 22.0–22.9 | – | **PAUZA** | Comb and scissors both stay in the air. They look at each other in the mirror. | silence |
| 15 | 22.9–24.4 | Kenan | Pa što kažeš kao prošli put? | | room tone only |
| 16 | 24.5–25.4 | Emir | Ti si me pitao. | ★ **[NEW]** Completely honest. | room tone only |
| 17 | 25.6–27.4 | Kenan | Pošteno. Danas ja biram. | ★ **[NEW]** The smirk, his first. The clipper clicks on, he spins the chair. | clipper on: the loudest, fullest sound so far |
| – | 27.4–29.2 | – | *the cut* | One chair turn, one shot: side, side, scissors on top. Hair falls once per stroke, and when the chair faces us again Emir has the best cut of his life. | clipper strokes, three scissor snips, chair turn and stop, nearly end to end |
| 18 | 29.2–30.6 | Emir | E, ovo hoću svaki put. | Hand under the chin, turning his head in the mirror. | room tone (the cape stays still) |
| 19 | 30.7–31.6 | Kenan | Onda se zapisuje. | He takes the phone from the shelf with his free hand and turns it to us. | phone lifted off the wood |
| 20 | 31.7–35.7 | Kenan | Chairo, bilješka: dvojka sa strane, gore makazama, šiške ostaju. | Phone in hand, the shop readable around it. Emir's booking is open → "+ Dodaj bilješku" → the note is typed letter by letter, ahead of his voice (round 4) → "Sačuvaj" → the card in the booking shows the note. ONE app action. | one tap per press, soft keys, haptic on the save |
| 21 | 35.9–37.0 | Kenan (telling) | Tri sedmice kasnije. | Kenan whips the red cape off across the whole frame. Behind it: a blue cape, Emir overgrown again, snow in the window. | cape |
| 22 | 37.1–37.9 | Kenan | Kao prošli put? | Frame 0 again: same framing, same comb, same scissors. | snip-snip, the same rhythm as the opening |
| 23 | 38.0–38.8 | Emir | Kao prošli put. | Same settle, eyes closed. | snip-snip, the same leather creak |
| – | 38.8–39.7 | – | *the drawer* | ★ The drawer starts sliding out of the forehead. Kenan pushes it shut with one finger. The scissors are down, that hand now has the phone: Emir's new booking, with the note already in it. | runner starts… CLICK |
| 24 | 39.7–42.0 | Kenan | Dvojka sa strane, gore makazama, šiške ostaju. | Reads it over Emir's head. We see the phone, Emir doesn't. The white sweep passes behind the note. | scissors put down, room tone |
| 25 | 42.1–43.3 | Emir | Ti to stvarno pamtiš?! | Both eyes open. | chair creaks |
| 26 | 43.4–44.1 | Kenan | Normalno. | ★ The phone goes face down on the shelf. | tap on wood |
| 27 | 44.2–45.4 | Kenan | Jesi položio vozački? | ★ **[NEW]** Clipper on. This one he knows without the phone. | clipper on, then off again on "vozački" |
| – | 45.4–46.2 | – | **PAUZA** | Emir looks at the ceiling. | silence |
| 28 | 46.2–47.1 | Emir | Kao prošli put. | ★ **[NEW]** The title line, a third time, with a new meaning. | clipper back on straight after the last syllable |
| 29 | 47.4–49.9 | Kenan | Pošalji ovo frizeru kod kojeg se uvijek šišaš „kao prošli put”. | Glass blur over the scene, which keeps playing. Big: the same sentence. White label: "Uzmi Chairo besplatno · link u bio". Ends ~50.5 s. | clipper and snips go on quietly behind the glass |

Spoken (TTS) only: "Chairo" = "Čeiro". Bubbles keep the punctuation; the spoken text drops commas that make a pause.

## Sound without music
- What the music did in platio-na-maturi, the scissors do here: Kenan's *snip-snip* in the air is the rhythm, and when it stops, something is wrong.
  The dead stops (3, 8, 14, 27) are that rhythm breaking off. Stops with no voice stay under ~1 s.
- Every place has its own room tone, so it never sounds like a muted video: warm shop, big hollow archive. The switch between the two sells the move.
- One real sound per event, close and clear. No risers, no booms, no hum that works like music.
- Lines run nearly end to end; the two longest stretches without a voice (the drawer, the cut) are the two with the most sound.

## The signature move: a drawer in the forehead
**The idea in one picture.** Kenan looks straight at us, perfectly calm, with an office drawer sticking out of his forehead. His brows, eyes and half-smile
stay visible under it. That frame is also the cover image.

**What stays still.** Kenan's face and Emir's head. Nobody in the shop reacts to the drawer; Emir never sees it. Only the drawer and the camera move.

**How we go in (~1.2 s, one eased move, no cut):**
1. 0.00–0.35 s: a thin line appears round a rectangle between his brows and his hairline: the front of a drawer in his skin tone, a brass handle, a small
   card "PROŠLI PUT". It pops out by a finger's width. His hair doesn't move. No wound, no brain: it is plain office furniture.
2. 0.35–0.75 s: it slides out straight at the camera. It lives on its own depth layer, so it grows faster than the face and shows its sides and steel runners.
   It passes under the camera and leaves at the bottom of the frame.
3. 0.65–1.20 s: where it was there is an opening with warm light in it. The camera keeps pushing at the same speed; the edge of the opening passes the frame
   on all four sides at once, and that edge hides the join. We are in the corridor.

**Inside.** One corridor seen straight down the middle: steel-blue drawers left and right, a warm strip light above, the same wood floor as the shop.
On every drawer a photo of the back of a head, all the same drawing. Kenan inside wears the same yellow tee and walks towards us, big in frame, while the walls run
past. The camera never turns; drawers come out of the walls into the picture. He is quick, never panicking: the archive is the problem, not him.

**How we come out (~0.5 s).** The same path backwards, faster: the opening shrinks to his forehead, the drawer flies in from behind the camera, SLAM.
Outside less than a second has passed: the same comb stroke is just ending.

**What the film does with it afterwards.** Three uses, each smaller: the whole trip (3.9), a finger's width that he pushes back with the comb (18.8),
and at the end it starts to open and one finger shuts it (38.8), because now it is written down. The app is never explained; the drawer is simply no longer needed.

**Test clip after approval (~3 s):** end of line 3 → drawer → opening → the first metre of the corridor, with the runner and slam sounds. It passes if the drawer reads as
furniture in half a second, is funny and not creepy, and no frame shows a seam at the edge of the opening.

## App truth (checked in bsaas-app main 53f4e91, 2026-12-22)
- Path: Raspored → tap the booking → drawer "TERMIN · KENAN" → card "Bilješka (vidi samo osoblje)" with "+ Dodaj bilješku" → sheet with the client's name → "Sačuvaj".
  Files: `src/components/agenda-booking-drawer.tsx`, `client-note-sheet.tsx`, `src/i18n/locales/bs/agenda.ts`.
- After saving, the sheet closes and the card shows the text and "Kenan · 22.12.2026. · Uredi".
- The note belongs to the client, not to one booking: it is on every later booking, so it really is there three weeks on. The client never sees it
  (the app's own words: "Klijent je ne vidi."), so Emir being fooled is correct.
- Barbers can write it, not only the owner. No voice input exists: the words appear as typing, Kenan is not talking to the app.
- On screen: Emir Salihović · Fade · 40 min · 20 KM · Uto 22.12. 17:00–17:40. Three weeks later: Uto 12.1. 17:00–17:40, same note, still dated 22.12.2026.
- Note text: "Dvojka sa strane, gore makazama. Šiške ostaju." = 46/1000 in the counter.
- Stills to match: `docs/marketing/screens/06-03…dodaj-biljesku`, `06-04…note-sheet`, `06-04…drawer-biljeska` (growth-features worktree). For the build: check which
  buttons the drawer shows while the booking is in progress ("Termin je u toku.").

## Changed from the card
- The archive is not empty: it holds everything about Emir except the haircut. That keeps Kenan sharp and sets up the last joke.
- The reward happens to the same client three weeks later, not to "the next client": a note can only be read back to somebody who has one.
- Emir's confession needed an answer, so "Ti si me pitao." and "Danas ja biram." are new. Kenan takes over and does the best cut; then there is something worth writing down.
- Hook reworded away from the source confession.
- New ending: the title line answers a question about the driving test.
