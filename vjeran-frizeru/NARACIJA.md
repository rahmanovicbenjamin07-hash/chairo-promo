# Vjeran samo frizeru · script (v1, approved by the owner 2026-12-17)

Idea card: `ideas/2026-12-17/ideas.md` §9 (picked). Style: kod-njenih (2.5D drawn, no moving mouths, dialogue in bubbles next to the
speaker's head, people BIG in frame, lines overlapping, funk track with dead stops). Newest build of the engine to start from: `dolazim-27/`.
One room the whole film (Brko Barber), one continuous scene, ~34.5 s, 1080x1920, 30 fps. No narrator.
Feature: Kartica vjernosti, every 6th visit a free Šišanje.

## Cast (v4: ElevenLabs, Kenan = Ivan, Ona = Sara, Emir = Martin, Tarik = Slobodan, Dino = Dominik; below = the free stand-ins of v1–v3)
| Who | Role | Stand-in voice |
|---|---|---|
| Kenan | the barber; same look as the earlier films; dry, calm, the cool one | bs-BA-GoranNeural |
| Emir | in the chair, half cut, caught; mid 20s, good-looking, no shame | hr-HR-SreckoNeural, faster and lighter |
| Ona | his (soon ex) girlfriend; sharp, funny, wins the scene; no name on screen | bs-BA-VesnaNeural |
| Tarik, Dino | the bench; phones down, they follow it like a match | Goran / Srecko, pitched, quieter in the mix |

## Lines and shots
| # | s | who | line (= bubble) | picture |
|---|---|---|---|---|
| 1 | 0.1–1.4 | Ona | Ti nisi vjeran NIKOME! | Frame 0: the door is already flung open, she points straight at Emir. He is big in front, caped, one side cut. Clipper running, dies on "nikome". |
| 2 | 1.5–3.2 | Ona | Ni meni, ni Ameli, ni Sari! | She walks in, one finger up per name. Emir slides lower under the cape with each one. |
| 3 | 3.0–3.7 | Tarik | Ima i Sara?! | Over the end of her line. Bench: three phones go down at once, Dino elbows him. |
| 4 | 3.7–5.1 | Emir | Ljubavi, usred šišanja sam! | Pulls the cape up to his chin, points at the half he still has to cut. |
| 5 | 5.4–6.2 | Kenan | Meni jeste. | ★ DEAD STOP. Push to Kenan, clipper lowered, dry. Everyone turns to him. |
| 6 | 6.4–6.9 | Ona | Molim?! | Her head snaps from Emir to Kenan. Music back. |
| 7 | 7.0–9.7 | Kenan | Pet termina. Nijednom nije otišao kod drugog. | He takes the phone from Emir's hand and holds it out to her, over her shoulder: Početna, Brko Barber, **Kartica vjernosti · Brko Barber**, 5 checks + gift. White stripe passes over the five checks. |
| 8 | 9.8–10.7 | Ona | A otkud ti znaš? | She takes the phone, squints at him. |
| 9 | 10.8–11.8 | Kenan | Vidi se po kosi. | ★ He lifts one strand of Emir's hair with the comb. The bench nods, all three; Dino quietly checks his own in the mirror. |
| 10 | 12.0–14.3 | Ona | Pet puta kod njega, a meni ni na rođendan! | Phone in Emir's face. Bench "Uuuu" under her last word. |
| 11 | 14.5–15.6 | Ona | I šta sad imaš od tog?! | Still furious, arms crossed, shaming Emir (owner, v4 review; was "I šta dobije za to?"). The bench "Uuu" lands before it, on the end of line 10. |
| 12 | 15.7–17.2 | Kenan | Šesto šišanje besplatno. | Card close in her hand, stripe over **Na terminu danas u 18:30: Šišanje besplatno**. Dino leans in: opens Chairo himself. |
| 13 | 17.3–18.1 | Ona | A ko to broji? | She looks for a paper card on the counter. |
| 14 | 18.2–19.7 | Kenan | Chairo. Ja samo šišam. | Kenan and Emir, one calm shot: he says "Chairo.", then clipper back on. No phone close-up (owner, v5 review). |
| 15 | 19.9–21.2 | Emir | Sa Sarom sam otkazao! | Sees his chance, sits up, finger in the air. |
| 16 | 21.3–22.6 | Kenan | Otkazani se ne broje. | ★ Without looking up. Emir: "eto!" hands. She turns slowly to Kenan; he switches the clipper off. |
| 17 | 23.0–24.6 | Ona | Fuj, gadiš mi se. | ★ DEAD STOP. Ona big and alone, icy, flicks her hand at him. No phone in the shot (owner, v2 review). |
| 18 | 24.6–26.7 | Dino | Svaka čast! | Music hits. She walks out through the door, bell, the whole bench on its feet applauding her. |
| 19 | 26.9–28.2 | Emir | Je l' i dalje besplatno? | Quiet. Emir to Kenan in the mirror, hair still half done. |
| 20 | 28.3–30.9 | Kenan | Jeste. Nju si izgubio, pečate nisi. | ★ Clipper on. Slight smirk. Push to the phone on the cape: the five checks and the gift. |
| 21 | 31.2–34.0 | Kenan | Pošalji ovo nekome ko je vjeran samo frizeru. | Glass blur over the still-playing shop. That one line big + white label "Uzmi Chairo besplatno · link u bio". Ends 34.5. |

Spoken "Chairo" = "Čeiro" in the TTS text only. Times are estimates until the voices exist.

## Sound
Funk track, two dead stops (5, 17). One clear real sound per event: door slam, clipper dying, three phones down, cape rustle,
phone grab, comb, stripe, stool, clipper on, phone drop, bell, applause.

## Truth check (growth-features worktree)
- 5 completed visits; the one he is sitting in is the free 6th. `my_loyalty` keeps the reward line until the appointment ends, so the card
  correctly says "Na terminu danas u 18:30: Šišanje besplatno" mid-cut. Thursday 18:30: no discount or surcharge, Šišanje 15 KM.
- "Otkazani se ne broje" is the real rule ("Broje se samo završeni termini, ne otkazani ni nedolasci").
- The app cannot know whether he went to another barber. Kenan says that himself, and line 9 says how he knows.
- The reward adds itself, no code; the count is automatic (line 14).
- Screens rebuilt from `src/components/loyalty-stamp-card.tsx` and Početna, reference `03-06-client-pocetna-nagrada-spremna.png`.

## Changes against the idea card
- New: 3, 4, 8–10, 13–16, 18 (bench, "Vidi se po kosi", "Otkazani se ne broje").
- 7 "Pet posjeta" → "Pet termina" (shorter to say). 17 was "Vidiš kako to izgleda?"; the owner replaced it after v2 with "Fuj, gadiš mi se."
- Outro = the current default (one line + label), not the FRIZER comment CTA.
