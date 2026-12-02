# Brief — "Od 6 do 23" (2026-12-02)

## Type / audience / goal
- Chairo marketing, Instagram Reels + TikTok, 1080×1920, 30 fps, Bosnian VO + UI.
- Opening talks DIRECTLY to barbers ("Ti"). Ending talks to everyone (clients too): share the video with a barber who has this problem.
- One key message: Chairo saves the barber's time — clients book themselves, so the barber stops DM-ing clients.

## Length & pacing (user's words)
- ~35 s total. Problem part SLOW (~10–12 s), app part MEDIUM-FAST (~18–20 s) so viewers stay engaged, CTA ~4–5 s.

## Story (user's idea)
1. Hook: "Are you the barber who works from 6 in the morning till 11 at night and still can't get your things done — too many appointments, too many messages?"
2. Turn: "Here's a free solution for you: Chairo."
3. Benefits, each shown concretely in the app:
   a. Clients book themselves — no DMs to the barber (MAIN POINT: the barber doesn't lose time writing to clients).
   b. Barber sees how many appointments today and how much he'll earn.
   c. Barber can set breaks (pauze) to sit down / rest.
   d. No overbooking — clients clearly see what's free and what's taken.
   e. Barber doesn't lose time finding the best time for each client — the client picks the best free time himself.
4. CTA: "If you know a barber with this problem, send them this video." → Chairo logo draws itself.

## Decisions (intake 2026-12-02)
- Length ~35 s. Voice: free edge-tts stand-in (bs-BA-GoranNeural) now; final = user's own recording or ElevenLabs Sara (website) after approval.
- Look of the problem part: realistic 3D modern shop with Kenan (Glasovna look the user liked) — dark at 6:00, sun rises and sets in the window (time-lapse), clock races to 23:00, he's still cutting while DMs pile up. Tired/slow mood music.
- App part: clean, minimal, good colours, real Chairo UI (dark app), phone CENTRED, big, scene blurred behind. Upbeat groove once Chairo appears.
- Ending: share line only ("Znaš frizera kojem ovo treba? Pošalji mu ovaj video.") + share/send animation, then logo draw. No DM keyword, no chairo.app line.
- Balkan feel: Bosnian copy, local names (Kenan barber; clients Mirza, Senad, Adnan, Edin, Tarik, Dino…), KM prices, Balkan DM wording ("Brate imaš li danas?", "A sutra u 5?").

## Real app copy to use (Desktop/bsaas-app/src/i18n/locales/bs)
- Salon Home: "{{n}} termina još danas", "Zadnji u {{time}} · {{name}}", "Pauza", "Slobodno · {{duration}}", "Sad", "do {{time}}".
- Analytics: "Očekivana zarada", "{{n}} zakazanih termina", "Zarada".
- Schedules: "Kako izgleda dan?", "Pauze", "Dodaj pauzu", "Pauza {{ranges}}", "Nema pauze. Dodaj je ako ti treba, npr. za ručak."
- Client booking: "Kod koga ćeš?", "Samo slobodna vremena", "Slobodno" / "Zauzeto", "Zakaži · {{price}}", "Zakazano", "Termin je upravo zauzet, izaberi drugi".
- Barber push: "Novi termin" — "Mirza: Fade, pet 23.10. u 17:00" style.

## Rules that apply (from .claude/video/memory.md + user memory)
- Real 3D, constant motion, something alive; modern minimal shop; relaxed natural poses; no see-through geometry.
- No captions/labels; ONE big headline over a grey freeze at the turn is OK.
- Phone centred, no hands; no idle pause between taps; header first, white stripe over key text.
- Everything inside the safe box x 108–972, y 192–1728.
- Music: problem = slow/tired mood, Chairo part = upbeat groove; synthesized in code; no melodic-instrument issues (see memory). SFX quiet (~−6 dB vs njujork/skijanje v1), one sound per beat.
- Never claim features Chairo doesn't have. Address the viewer as "ti".
- Renders → `od-6-do-23/video/`. One version per round.

## Assets
- Code base: `glasovna/` (3D shop `lib/shop3d.js`, Kenan, app screens + phone in `lib/film.js`, tools), `_template/`.
- No user footage/screenshots for this film.
