# Sahrana: SPEC (rough animatic, Phase 4)

**Goal.** A barber holds a funeral for a regular who stopped coming. Then the "dead" client walks past the window into the barber shop across the street. Lapsed-client push → he comes back. ≤ 30 s, 1080×1920, 30 fps. Low-poly 3D shop (the pljacka look), dusk. Source of truth: `config.js` (voice, cues, sfx, copy). Scene: `lib/world.js`. Type and CTA: `lib/film.js`. Phone screen: `lib/phones.js` → `assets/screens/L`.

Cast: Kenan (barber, in black), Senad (in the chair, under the cape), Adnan (on the bench, with a candle), Edin (the "dead" client, blue jacket), the rival barber (white tunic).

## Shots (cues from the voice, see config.js `cues`)
| # | cue → | shot | line |
|---|---|---|---|
| 1 | 0 → senCut | HOOK. Eye-level push on Kenan, who lays the clippers on the shelf before Edin's photo (black ribbon, on the mirror), candle burning. Big type = the spoken line | „FRIZER. Danas sahranjujemo klijenta." |
| 2 | senCut | Senad, head bowed, cape on (push-in) | |
| 3 | adnCut | Adnan on the bench holding a candle | |
| 4 | eulCut | Kenan by the memorial, touches the photo on „Svake…" | „Fade, četvorka sa strane. Svake druge subote." |
| 5 | tearCut | Senad wipes a tear | |
| 6 | jCut | close on Kenan | „Nije se ni javio." |
| 7 | rack | RE-HOOK. Rack focus from the photo to the street: Edin walks by, alive, into the SALON across the street. Stop-hit | |
| 8 | snapCut | from the window: heads snap | |
| 9 | k4Cut | Kenan, flat ★ | „Nije umro. Šiša se kod drugog." |
| 10 | s1Cut | Senad | „To je gore." |
| 11 | across | across the street: Edin under the rival's cape, clippers rising | |
| 12 | phoneCut/push | his phone: true-scale lock-screen banner „Dugo se nismo vidjeli / Brko Barber te čeka, zakaži termin kad ti odgovara." | |
| 13 | lookOut | his eyes, out through both windows (telephoto): Kenan in black, slow wave | |
| 14 | getUp | he gets up in the other cape and walks out; the rival is frozen | |
| 15 | enter → sit → blow → photoDown | Kenan's shop: Edin walks in and sits. Kenan points: „Sjedi." Senad blows out the candle. Kenan takes the photo down | „Sjedi." |
| 16 | cta → brand | shared comment CTA (ask line on) over the continuing scene, then the logo draw | CTA voice |

## Sound
- **Voice.** edge-tts stand-ins: Kenan = bs-BA-Goran (+20 %, −6 Hz; the ★ line +14 %, −10 Hz), Senad = hr-HR-Srecko (+6 %, +10 Hz). Shared CTA voice from `assets/vo/cta/`.
- **Music.** Synth "funeral-trap" (`tools/build.mjs`): 124 BPM, D minor.
  - Organ chord hit on frame 0, trap kit in after 2 beats.
  - Organ stabs + 808 under the eulogy (no comic dip).
  - STOP-HIT on the window: the kit drops out on a big organ + 808 + crash and slams back in on the heads.
  - Riser into the push, biggest at the CTA, logo bells.
- **SFX, one per beat.** Clippers thud, glass tick, sniff (stand-in), bass impact on the window, whoosh on the heads, the rival's clipper buzz, phone buzz, cloth on getting up, door, candle (stand-in), CTA whoosh/pop/keys/chime. Room-night ambience until the CTA.
- **Mix.** −14 LUFS.
