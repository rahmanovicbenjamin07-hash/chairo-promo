# Kosa s poda: review log

## v1 (2026-12-14)

**Built:** a true story told in order: the barber who sold Neil Armstrong's hair from the shop floor for $3,000.
Chairo appears only at the end: the phone with Najbolji klijenti from 44.0 to 47.8 s, then the 2 s silent end card.

**Measured on the final file**
- 1080x1920, 30 fps, 49.7 s, 26 MB
- -14.1 LUFS, true peak -2.1 dBTP
- `hyperframes check`: 0 errors, 1 warning (dead_stretch; the checker cannot see the scripted drawn world)
- Contact sheet of the whole film at 3 fps viewed: no visible faults
- Speech-to-text on the full mix finds every line, with small spelling errors

**Not verified**
- Nobody has listened to the sound. Voices are edge-tts stand-ins.
- Music is the same stand-in track as najskuplje; it needs its own download before posting.

**Simplified or invented** (facts and sources are in BRIEF.md)
- The first calls came from the collector's agent; the film says "the buyer".
- The speech bubbles are paraphrases, not quotes.
- The lawyer's letter threatened a lawsuit; no trial was reported. The hook says "umalo završio na sudu".
- The buyer offered to donate the money; no source confirms that it was paid.
- Microphones, rooms and the moth in the wallet are invented for the picture.

**Weakest shots**
- The lawyer's letter is held for about 2 s.
- The phone list is held for about 2.5 s with only a slow zoom.
- The night shop is a bit grey.

**Next:** owner's notes. ElevenLabs prompts only after the owner likes the film.

## v2 (2026-12-15): owner asked for 21-34 s

**Changed:** 49.7 s → 33.7 s, every scene kept.
- Cut lines: "Amerika", "Ne voli kamere…" (the microphone beat is gone), "Onda zazvoni telefon", "Ali zovu ga opet", "Frizer zove kupca",
  "A novac? Skoro sav potrošen" (the wallet + moth beat is gone). The phone rings in the gaps before k1/k2, and the barber calls in the gap before k3.
- Shorter lines: Moon ("Prvi na Mjesecu"), collector (Lincoln + Napoleon; Monroe's frame is still shown), lawyer ("Advokat piše: …"), ending ("bez klijenta s Mjeseca"), Chairo ("Ko je tvoj najbolji klijent?").
- Chairo: the phone runs 28.7 → 31.8 s, then the 2 s end card.
- ELEVENLABS-PROMPT.md is rewritten to the v2 lines.

**Measured:** `hyperframes check` passed. Stills of 28 changed moments viewed: no faults; the collector's "mine" beat and the barber's call each still get about 0.4 s or more.

**Not verified:** sound not heard; the voices and music are still stand-ins. The real voices may come out longer than the stand-in (+24%): if they push the film over 34 s, speed them up in the build (voice.tempo / squeeze).

**Weakest:** the ring before "Prodaj mi…" is only about 0.5 s; the letter beat is now short (about 2.7 s), which is better than in v1.

## v3 (2026-12-15): the owner's ElevenLabs voices

**Changed:** voice.provider "files". The owner's 3 takes (Ivan narrator, Davor buyer, Dominik barber; Downloads 11:30) are copied to assets/vo-takes/raw/b1-b3 and cut at the pauses by tools/split-takes.mjs.
Tempo: narrator 1.18 (at 1.12 the film was 34.8 s), buyer 1.1, barber 1.0. Picture unchanged; the cues follow the new voice timing.

**Measured:** 33.6 s. The speech-to-text check (parakeet, words.json "heard") finds every line in the right take, with recogniser spelling only ("Kostus poda", "Ciro").
Each take is levelled to -19 LUFS; n15 (the sad line) is quiet in the take and is raised 9 dB.

**Not verified:** the sound was not heard; the 1.18 tempo may sound rushed. The music is still the stand-in track (it needs its own download before posting).

## v4 (2026-12-15): halal, no music

**Changed:** the music is gone (`music: {}`). Each place gets its own real recorded ambience, cut with the picture (config `ambience`):
birds through the shop window, radio crackle + beeps on the Moon, a ticking clock at the collector's, distant birds at Armstrong's home, crickets at night. The end card stays silent.
Scissor snips are added while the barber cuts. The sounds are CC0 field recordings from Freesound via Openverse (no credit needed), levelled to -24 LUFS in assets/sfx/amb/.
tools/build.mjs `ambience` now takes a fade and a start offset.

**Measured:** the beds sit 14-16 dB under the voice (shop -33.6, room -34.4, home about -37, night -35.3 LUFS vs voice -19). Parakeet finds no words in any of the four recordings (the same check finds the voice in n7).

**Not verified:** nobody has heard them. I can't rule out a short musical sound inside a recording (only no speech or singing is confirmed). Picture and timing are the same as v3.

## v5 (2026-12-15): no beds, one-shot sound effects on every moment

**Owner on v4:** the ambience sounded like wind noise, so it's removed. If nothing fits a moment, leave it quiet, and give every picture moment its own sound.
**Changed:** ambience removed (assets/sfx/amb deleted).
New CC0 one-shots in assets/sfx/fx2 (Freesound via Openverse): XP-style pickup plings (xp0-7, a semitone apart) for each hair into the bag (hook + sweep); cash register + sparkle on both price moments;
a paper slap when the envelope lands (hook + lawyer); paper rips on both calendars (the shop at about 4.4 s, Armstrong's at about 19 s); real scissors while he cuts; a pop as each frame appears, then a rising ping on each name, and a sparkle on Armstrong's;
the letter's choices get a pop + pling for the hair and cash for the money; a pop-up sound for the Chairo phone, and a ping on the top client.
Picture: a white star shine flashes in the price tag's top-right corner (two flashes per price). The second tag now appears as the last hair lands (sold = sweep + 1.0), and n7's gap is 0.3, so the tag holds about 0.6 s. Film 33.7 s.
**Measured:** effect peaks sit 3-5 dB under the voice peaks; the night shop and the end card have no beds.
**Not verified:** not heard. The XP sound is a CC0 coin pickup, not the real Minecraft sound (that one is Mojang's).

## v6 (2026-12-15): quieter, real Minecraft XP, render fixes

**Changed:**
- Every effect is about 3 dB quieter (config SFXG = 0.7).
- The XP plings are now the real Minecraft XP orb (minecraft/sounds/random/orb.ogg from Mojang's asset server resources.download.minecraft.net, sha1 8a04a60d…, checked), 8 pitches in assets/sfx/mc/. They are levelled to about -15 dB peak like the other effects.
- End: the chair mark used to fly up over the phone and the CHAIRO text. It now pops in place with the card, and the phone leaves before the card (hidden at endCard).
- Night shop: the night tint is deeper blue (#1C2A58 at 0.6) instead of grey.

**Frame pass:** the whole v5 at 3 fps. The "repeating frames" on the collector's wall were only neighbouring tiles of the contact sheet (stills show exactly 3 frames). No other faults found.
**Not verified:** not heard. Copyright: the Minecraft sound is Mojang's; the owner asked for it.
