# Pljačka: music candidates (real tracks, free for commercial social use)

Brief: 32 s, 9:16, heist/trap/drill energy, door slam at ~0.5 s, no lull.
Collected 2026-12-03. All files are as downloaded, untouched. No AI or synth beds.

**How the numbers were measured:** `ffprobe` (duration and validity: all six are valid MP3s, stereo, 44.1/48 kHz), plus a numpy onset and low-band (<200 Hz) energy scan done with 50 ms windows.
- **BPM:** autocorrelation of the onset envelope. Trap/drill read as half-time, e.g. "70/140".
- **Drop:** the first strong full-band + 808 entry.
- **In-point:** drop − 0.5 s, so the drop lands on the door slam.
- **No-lull check:** 1 s RMS over the 32 s after the in-point.

**Nobody has listened to these yet.** Confirm the drop by ear before locking the cut.

## Downloaded (ranked)

| # | File | Title / artist | Source | License | Dur | BPM est. | Drop at | **In-point** | Why it fits | Risks |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `01-kontraa-goat-ukdrill-cc0.mp3` | **Goat (UK Drill Instrumental)**, kontraa (kontraamusic) | https://freesound.org/people/kontraamusic/sounds/790938/ (full 2:19 version on Pixabay: https://pixabay.com/music/beats-goat-uk-drill-music-20930/) | **CC0 1.0** (https://creativecommons.org/publicdomain/zero/1.0/). No attribution needed. Pixabay copy is under the Pixabay Content License. | 60.0 s | ~141 (71 half-time) | 13.50 s: ~150 ms dead stop at 12.95–13.10, then 808 slam | **13.00** | Classic drill "stop → slam" lands exactly on the door. After that it runs at a dense −3 to −9 dB for 47 s: sliding 808s, rolling hats, eerie melody. Most aggressive of the set. | The file is Freesound's HQ preview (~190 kbps). The original WAV needs a free Freesound login. One 1 s 808 drop-out at ~+5 s after the in-point; it is a drill stop and usable as a hit. Pixabay page shows **no** "Content ID Registered" label. kontraa is widely used, so a stray claim is possible but there's no evidence of one. |
| 2 | `02-mixkit-uk-363.mp3` | **UK**, Arulo | https://assets.mixkit.co/music/363/363.mp3 (listed at https://mixkit.co/free-stock-music/trap/?page=2, tags: crime, disturbing, serious) | **Mixkit Stock Music Free License** (https://mixkit.co/license/#musicFree): free for commercial use incl. YouTube and social, no attribution. You can't resell or redistribute the raw file. | 102.9 s | ~140 (70 half-time) | 13.70 s: clean, hard full-band + 808 entry (−43 → −9 dB) | **13.20** | The steadiest wall of the set: −7 to −10 dB every second for 32 s. UK-drill/crime feel and a very clear drop. | Less "dramatic" than Goat; the drop is more of a straight pattern. No Content ID evidence found. Mixkit is not CC, so its own license applies. |
| 3 | `04-kontraa-black-wolf-ukdrill-cc0.mp3` | **Black Wolf (UK Drill Instrumental)**, kontraa | https://freesound.org/people/kontraamusic/sounds/790952/ | **CC0 1.0**. No attribution needed. | 60.0 s | ~140 | 27.35 s: 808 riser swells from 27.1, full at ~27.4 | **26.85** (33 s left) | "Ruthless" drill: the biggest single drop in the set (+20 dB). Dark, heist-y melody. | Only ~33 s after the drop, so it ends right at 32 s. The last ~6 s thin out (several −19…−22 dB seconds), so the CTA end may need a fade or a loop of the bar at ~+20 s. Same preview-quality note as Goat. |
| 4 | `05-mixkit-asian-clown-1128.mp3` | **Asian Clown**, Michael Ramir C. | https://assets.mixkit.co/music/1128/1128.mp3 (Mixkit hip-hop, tags: powerful, futuristic, fashion) | Mixkit Stock Music Free License (as above) | 110.4 s | ~100 (or 133; ambiguous) | 4.80 s: instant slam (−31 → −10 dB in one 50 ms frame) | **4.30** | The sharpest single hit in the set, so the door-slam sync is trivial. A loud, even, powerful hip-hop wall for 32 s (−10 to −12 dB). Slightly quirky/comedic tone suits the masked-guys gag. | The tempo is slower and bouncier than true drill, so it may read less "fast". Gets slightly quieter around 40–44 s in the track (outside the window). |
| 5 | `03-mixkit-trap-electro-vibes-126.mp3` | **Trap Electro Vibes**, Alejandro Magaña (A. M.) | https://assets.mixkit.co/music/126/126.mp3 (Mixkit mood "aggressive", tags: action, extreme sports, propulsive) | Mixkit Stock Music Free License | 115.8 s | ~139 (70 half-time) | 808 enters ~9.75 s; full energy from **~12.0 s** | **11.50** (or 9.25 to ride the 808 entry) | Aggressive electro-trap with layered synths, action/propulsive tags, held at −9 to −10 dB for 32 s after 12 s. Hybrid "cinematic heist-trap" flavour. | The drop is a fast build rather than one hard hit, so the slam is weaker than #1–#4 and needs an SFX door hit to sell it. More EDM than street. |
| 6 | `06-mixkit-party-robot-1254.mp3` | **Party Robot**, Michael Ramir C. | https://assets.mixkit.co/music/1254/1254.mp3 (Mixkit mood "aggressive", genre EDM) | Mixkit Stock Music Free License | 163.5 s | ~150 | 7.6 s (soft); stronger section re-entry at **91.1 s** | **90.60** | The fastest tempo here, with aggressive/determined tags and steady energy (−11 to −15 dB) through the 32 s window. | EDM/electro rather than trap/drill, so it fits the heist mood least. Quieter master than the others (needs ~+3 dB). The early drop at 7.6 s is weak; use the 91 s section. |

Suggested listening order: **1 → 2 → 3 → 4**. #5 and #6 are backups if drill feels too "street".

## Not downloadable here (Pixabay blocks automated downloads; grab manually)

Pixabay Content License: https://pixabay.com/service/license-summary/. It is free for commercial use and needs no attribution. Downloads need a click in the browser. If a page shows **"Content ID Registered"**, the uploader has the track in YouTube Content ID. On YouTube that means an automatic claim you have to dispute with the Pixabay license certificate. It usually doesn't affect TikTok/IG, but it is still a risk.

| Title / artist | Page | Dur | Content ID label | Note |
|---|---|---|---|---|
| Battleground (UK Drill), kontraa | https://pixabay.com/music/trap-battleground-uk-drill-music-20929/ | 2:20 | none shown | Full version of the CC0 Freesound "Battleground" (that 60 s edit was analysed: drop ~29 s, sparser) |
| Midnight Drill (UK Drill), kontraa | https://pixabay.com/music/beats-midnight-drill-uk-drill-music-116391/ | 2:19 | none shown | Dark synths, sliding 808s |
| Goat (UK Drill), kontraa, full length | https://pixabay.com/music/beats-goat-uk-drill-music-20930/ | 2:19 | none shown | Full version of candidate #1 |
| Hard Trap, JonasBlakewood | https://pixabay.com/music/trap-hard-trap-634544/ | 1:00 | none shown | Punchy 808s, hi-hat rolls, dark synths |
| Hard Drill Beat, vaitsez | https://pixabay.com/music/trap-hard-hard-drill-beat-564474/ | 2:40 | **Content ID Registered** | Fits well, but claim risk on YouTube |
| Aggressive Phonk Drift Beat, vaitsez | https://pixabay.com/music/phonk-aggressive-phonk-drift-beat-582774/ | 2:13 | **Content ID Registered** | Phonk option |
| Phonk Hard, Sub_Clair | https://pixabay.com/music/phonk-phonk-hard-624946/ | 2:07 | **Content ID Registered** | Distorted bass, cowbells |
| Chase Heist Robbery Music, ikoliks_aj | https://pixabay.com/music/chase-scene-chase-heist-robbery-music-614014/ | 1:47 | **Content ID Registered** | Cinematic heist |
| Heist Crime Robbery, YevhenAstafiev | https://pixabay.com/music/crime-scene-heist-crime-robbery-638883/ | 2:29 | **Content ID Registered** | Cinematic strings + percussion |
| Trap Phonk Tension – 30 Seconds, Sonican | https://pixabay.com/music/trap-trap-phonk-tension-30-seconds-640902/ | 0:35 | **Content ID Registered** | Pre-cut 30 s edit; tagged heist |

## Other kontraa CC0 drill on Freesound (same license, 60 s edits, not copied here)
Battleground 790936, Suicide Doors 790947, Mars 790008, Prayers 790946, Seizer 790945, Tei Pani 790935, all at `https://freesound.org/people/kontraamusic/sounds/<id>/`. In all of them the drop comes late (~27–30 s), so there's only ~30 s of usable full energy.
