# SPEC · Platio je na maturi

GOAL: Barbers see their own first client in Mirza, laugh, then see Posebni klijenti (Mirza · Besplatno) end the "why doesn't he pay" talk. Lead: send it to your first client / link in bio.
AUDIENCE: Bosnian barbers and shop owners. Instagram/TikTok 9:16, sound on.
OUTPUT: HyperFrames 1080×1920, 30 fps, 40.7 s, voice + funk bed, bubbles for in-scene dialogue only, no captions. Every time comes from the voice (cues).
ONE SELLING POINT: Posebni klijenti: set one client to Besplatno once; he sees "Za tebe besplatno" when he books.
LOOK: kod-njenih / evo-me-za-pet flat 2.5D. Shop = cream + oak, wood floor. Garage 2016 = blue-green block walls, concrete, warm bulb, well lit. Glass outro.
OBJECTS: cast in lib/cast/cast.js; the stripe; roller door with "2016"; matura photo print; HandPhone (proven rig) with real app screens.
MOTION: something new every ~0.7–1 s, people big, one move at a time, steady light, shots ≥ 1 s, taps answered ≤ 0.05 s.
SHOTS + LINES: NARACIJA.md (fixed; l3 is spoken "Kakve šesnaeste?!", the bubble keeps "Kakve 2016.?!"). Built in episodes/matura-picture.js (sets, cameras, poses), lib/film.js (phones, print, flash, outro), lib/app-posebni.js (app screens).
SOUND: free edge-tts; funk with dead stops (2016 · BZZZZ–Večeras · "2016." again, from Haris); one real sound per event.
BANNED: ElevenLabs, moving mouths, captions, VHS rewind / spinning clock, floating phone, an invented push, logo on the outro.
QA: stills at every line start, gag, cut ±1 frame, and the whole film every 0.5 s.
