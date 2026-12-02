# Inspiration

## Workflow repos worth studying

Study these for structure, prompts and pipeline ideas. **Reference only:** read the code before installing or running anything, and don't install without the user's OK.

| Repo | What to take from it |
|---|---|
| `EveryInc/product-launch-video` | Storyboard-first rule, 15–30 s launch structure, four parallel critic agents for review, CRF 18 default |
| `Fardeen26/launch-video-kit` | Beat-synced launch edits: punch-ins, whip pans, shakes, SFX timing. Starts by breaking down reference videos |
| `digitalsamba/claude-code-video-toolkit` | Full Remotion pipeline with `/scene-review` and a QC script. Note about ElevenLabs compressing pauses |
| `isaaclins/demo-video-skill` | URL-to-demo flow: Playwright capture, then Screen Studio-style polish |
| `remotion-dev/template-three` | 3D phone with a video on its screen |
| `zhuyansen/awesome-claude-video-skills` | Index of about 180 video skills with security grades. Check here before building a new tool from scratch |

## HyperFrames catalog pieces to know

Browse with `npx hyperframes catalog`: `ios26-liquid-glass` (3D iPhone with glass notifications), the 3D section (camera moves, turntables, glass, exploded layers), `transitions-3d`, the WebGL shader transitions, `whip-pan`, `caption-kinetic-slam`, the "App Showcase" and "3D UI Reveal" showcases, and the logo outros.

## Brands whose launch videos set the bar

Well-known references for polished software motion. Ask the user which ones to treat as the north star, and add any of theirs.

- **Apple** product and feature films: device reveals, light, restraint, sound.
- **Linear** launch videos: dark stage, crisp UI, minimal and fast.
- **Raycast**: snappy UI motion, keyboard-driven flows, great SFX.
- **Arc / The Browser Company**: personality, kinetic type, playful pacing.
- **Vercel** Ship and launch reels: typography-led, high contrast.
- **Stripe**: depth, gradients, layered UI cards.

## How to break down a reference (do this for every reference in the brief)

Write a short table into the project notes:

- **Length and cut count** → average shot length (cuts per second).
- **Hook:** what happens in the first 3 s, and when the product first appears.
- **Structure:** the chapters and where the hero moment sits.
- **Motion vocabulary:** which moves repeat (punches, whips, device turns, exploded UI), with what easing feel.
- **Type:** fonts, sizes, how text enters and exits.
- **Sound:** music genre and BPM, where it drops, which SFX appear on which events, VO or no VO.
- **Look:** background, palette, shadows, grain, light direction.
- **Steal list:** 3–5 concrete things to reuse in our video.

Save useful breakdowns to `.claude/video/memory.md` so later videos can reuse them.
