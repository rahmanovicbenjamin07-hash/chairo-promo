# Build 7 · Pljačka path A · 2026-12-03

**Built:** renders/v7.mp4 → renders/v7-final.mp4 → renders/v7-telegram.mp4 (1080×1920, crf 20).
- Length 33.82 s, −14.1 LUFS, TP −1.9 dBTP.
- `npm run check`: 0 errors. The 1 warning (the CTA „Besplatno" chip in the Shorts safe zone) predates v7.
- REVIEW.md Round 7 is filled in, with an empty „Your notes on v7".
- There is no synth-bed v7: the owner's track came in before the first render, so v7 IS the music version (no v7b).

## What changed (only the Round 7 list + the music pick)
- **config.js**
  - Removed the `gasp` and `clatter` SFX and the per-mask cloth (`sfxLists`).
  - New `chokes: [["masks", "assets/sfx/vine-boom.mp3", 0.85, 0.315, 0.008]]`.
  - `c.swivel = c.senadCut − 0.47`.
  - `music: { file: "source/music/kontraa-goat.mp3", in: 13.0, gain: 1, fadeOut: 1.5, volume: 0.3 }`. The synth line is kept in a comment.
  - The `gasp` / `drop` / `clatter` cues are kept: Kenan's off-screen picture uses them.
- **tools/build.mjs**
  - `chokes` = a monophonic retrigger: hit k is cut at hit k+1 with an 8 ms fade, and the last hit plays the whole file.
  - A `raw` bus is added after the master tanh, and the stem is written to assets/audio/raw.wav.
  - The raw bus rides −12 dB under the voice, from the last hit on (`Z.rawDuck`).
  - The 808 slide on each mask stab is removed (synth only, so inactive with the file).
  - The build now logs the limiter's gain reduction.
- **lib/world.js**
  - Cape: a closed lathe drape with an opaque material, and the collar raised.
  - Thumb: slimmer and proportioned, the root on the left edge, a flat pad, rest stretched along the edge, the Petak / 20:00 taps beside the words.
  - Huddle camera: `HUDCAM`, plus `HUDPH`, which is precomputed at `flowCam`.
  - Senad's phone light ramps with the phone clearing the cape.
- **lib/phones.js** F: a live-screen step change (header and button stay). The Zakazano handover is top → bottom over the flow's background.
- **Assets:** `assets/sfx/vine-boom.mp3` (raw copy of `source/sfx/vine-boom.mp3`), `source/music/kontraa-goat.mp3` (CC0, Freesound 790938). The screens were re-captured.

## QA
- Whisper on the mix: every line is word-exact, including v05 „na sinu".
- Frame-diff against v6: identical at 3.77–10.00 and 30.53–33.82. Every other difference is the cape, the swivel or the booking/huddle work.
- **Booking luma at 30 fps:** 0 near-black frames (v6 had 4).
- **The booms:**
  - Over the bed: peak +8.6…+27 dB.
  - The choke dips to −29 dB in the fade block, then the new onset follows.
  - Haris's voice sits +6 dB over the music. The boom tail under it is at −22 dB against the voice's −16.6.
- Sheets:
  - renders/v7-sheet-booking-10fps.jpg
  - renders/v7-sheet-cape-30fps-12-17.jpg
  - renders/v7-booms-wave.png
- Working QA files are in the scratchpad (qa7, including a v6 source backup in qa7/v6bak). The pljacka folder is untracked in git.

## Open
- Not done because it is outside pljacka/: the licence line in `.claude/video/memory.md` (Goat by kontraa, Freesound 790938, CC0 1.0).
- A headless Chrome (pid 1664, from a hyperframes check/render) was still alive at the end. I wasn't allowed to kill it; no preview server was started.
- Weakest:
  - The high huddle angle: Haris's body fills the frame.
  - The thumb is still a glossy capsule, and it crosses the summary for about 0.15 s on the 20:00 tap.
  - The cape reads a little like a barrel from the hook angle.
  - Senad's phone appears from under the cape edge in one frame.
- Owner to judge: the boom level (it lands in the track's drop-out), the −12 dB tail ride under Haris, and the dropped clatter.
