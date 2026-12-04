# Balkanskih 5 minuta: SPEC (v1, 2026-12-03)

Audience-building film for REACH. The user rejected "Šest klijenata" (a list of cartoon client archetypes) as a whole. This film
goes back to what the user has liked before: one cinematic 3D story in the od-6-do-23 / glasovna / skijanje world (warm real 3D
shop, Kenan, phone moments, a dramatic escalation and turn), built around the most universal Balkan meme.

## GOAL
Everyone in BiH has a friend whose "evo me za 5 minuta" means an hour. Make the film people send to THAT friend ("@amar ovo si ti").
Barbers feel the no-show pain. Chairo shows up as the fix (reminder + "Označi nedolazak" + the no-show limit).

## AUDIENCE
Everyone (clients, friends, barbers). The share path: people send it to their always-late friend. Barbers recognise the no-show.

## WHY THIS IDEA (the research: ../../reports/)
- **Instant recognition in frame 0:** a big centred phone with "Evo me za 5 minuta 🏃". Every viewer in the Balkans gets it in under
  1 s. Hooks that show the outcome or tension in the first 2 s ≈ 2× views.
- **Surprise escalation** (TikTok: surprise hooks 1.7× view-through, suspense +16% watch time): the "5 minutes" turn into seasons
  passing outside the shop window, pushed further than expected.
- **Sends:** people share what is "about someone I know". The CTA names the person: "Pošalji ovo onom ko uvijek kasni pet minuta."
- **Humour drives tags:** 86% of comments in the Funny category tag someone.
- **Loop:** the friend's reply to the sent video is "Evo me za 5 minuta 🏃", which is the frame-0 message, so the film loops.
- **The app is one short, clear magic moment at the turn**, with "Besplatno" on the brand card, not a feature list.

## OUTPUT
1080×1920, ~30–34 s, no captions (pictures tell it; one brand card at the turn), safe box x 108–972, y 192–1728 (TikTok/IG UI:
nothing important in the top 200, bottom 1520+, right x>900 between y 650–1600).

## LOOK
The od-6-do-23 barbershop and Kenan, the SAME Kenan (never change his look: no beard growth, no new hair). Show time passing
through the ENVIRONMENT: the wall clock (analog), the coffee, the window, a plant, dust/cobwebs, light and colour, Kenan's pose.
Warm evening light that changes with the "seasons". Real 3D, constant motion, something always alive. Phones (2D UI) centred, big
(~800 px wide, as in sest-klijenata `Z.phone`), scene blurred behind, no hands.
Camera: flowing moves where they help (push-ins, a slow orbit during the time-lapse, a dive into the phone); plain stable shots and
hard cuts are allowed (the user loosened the rule). Speed and look matter more than continuity.

## SCRIPT (stand-in voice: edge-tts bs-BA-VesnaNeural +15%; final = ElevenLabs Sara, but NO prompt sheet to the user until they approve the video)
| id | line | picture |
|---|---|---|
| v01 | Klijent ti napiše: evo me za pet minuta. | FRAME 0: big centred phone (chat with "Amar") over the warm blurred shop; the bubble "Evo me za 5 minuta 🏃" is already there, read ✓✓ 16:55. It lands with a soft ping as the film starts. |
| v02 | I ti čekaš. | Pull back from the phone: Kenan by the empty barber chair, cape ready over his arm, the analog wall clock at 17:00. |
| v03 | Kafa ti se ohladi. | Close-up: the espresso on the counter, steam rising, then stopping; the clock's minute hand sweeps. |
| v04 | Napada snijeg. | The shop window: snow falls and piles up fast on the sill; the street lamps come on; Kenan now sits on the bench. |
| v05 | Prođe proljeće, prođe ljeto… | Escalation time-lapse (slow orbit around Kenan, who stays still): outside the window the snow melts → blossoms → bright summer sun → orange leaves fall; inside, the plant grows then wilts, dust settles, a cobweb grows between the cape and the chair; the wall clock hands blur; the light colour shifts with each season. Kenan ends asleep on the bench, the cape still over his arm. |
| v06 | A onda stigne: brate, izvini, nešto mi iskrslo. | Ping. Kenan's eyes open. The phone cuts in centred: "Brate izvini, nešto mi iskrslo 🙏" under the old "Evo me za 5 minuta 🏃". Hold for the laugh (~0.6 s), with a slow push on the phone. |
| v07 | Sa Ceirom, to se ne dešava. | The turn: the scene snaps back to the present, evening, clean. Brand card all at once: logo + "Chairo" + yellow "Besplatno" pill over the blurred shop. (Never say "besplatno" in the VO.) |
| v08 | Klijent dva sata prije dobije podsjetnik, | The client's phone, lock screen at 15:00: the real reminder push, title "Termin uskoro", body `${service}${withBarber(barber)}, danas u 17:00` (see copy.ts booking_reminder: the "soon" reminder fires 2 h before). |
| v09 | a ako ne dođe, ti jednim klikom označiš nedolazak. | Kenan's phone: the appointment in Raspored → tap "Označi nedolazak" → the state changes. |
| v10 | Još jedan, i više ne može sam zakazati. | The client's phone: the real warning text ("Još jedan propušten termin i termine ćeš moći zakazati samo pozivom salonu." — verify). |
| v11 | Pošalji ovo onom ko uvijek kasni pet minuta. | A messenger: pick a friend's chat, attach the video, send → the video bubble ✓✓ → typing dots → the friend replies "Evo me za 5 minuta 🏃". That is exactly the frame-0 picture, so the film loops. Small Chairo logo, gone before the last frame. |

## APP TRUTH
Verify every Chairo string in `C:\Users\Korisnik\Desktop\bsaas-app` (i18n `src/i18n/locales/bs/*`, push copy
`supabase/functions/send-push/copy.ts`): the reminder push title/body, the "Označi nedolazak" action, the no-show warning text,
Raspored's look. Use the exact wording and adjust the VO lines only if the app says something different. Never invent features.
Times: today Thursday 3 Dec; the appointment is 17:00.

## SOUND
Stand-in Vesna; synthesized music: a warm light groove that slows and detunes as the seasons pass (comic), a beat drop at the
brand turn, light and bouncy to the end; quiet SFX (ping, clock ticks speeding into a whirr, wind, birds, a leaf rustle, a tap, a
whoosh per camera move); the voice leads.

## BANNED (memory "Never do")
Captions/subtitles; grey headline screens; "Znaš zašto?" beats; saying "besplatno" in the VO; changing Kenan's look; ball noses;
stacked hair layers; arms raised at 90°; straight locked tube arms; see-through 3D; empty stretches; idle holds between a tap and its
result; app numbers or copy that contradict the real app; digital wall clocks; cluttered old-fashioned rooms; UI touching screen
edges; phones pushed to one side; staged fade-ins on the brand card; the cartoon list look of Šest klijenata.

## QA
`npm run check` 0 errors; snapshots at every line start; 4 fps sheet of the whole render; 15 fps strips around the time-lapse and every
tap; safe zones; black-frame scan; the loop check (last frame against frame 0).
