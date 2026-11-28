# Motion

The goal is fluid, intentional motion. Everything eases, everything overlaps, nothing is ever fully still.

## Before hand-building anything

1. Run `npx hyperframes catalog` and look for a block: transitions (including the 14 WebGL shader transitions and `transitions-3d`), `whip-pan`, kinetic captions, cursors, charts, 3D section (camera moves, product turntables, glass, exploded layers), logo outro.
2. Install with `npx hyperframes add <id>` and customize the source.
3. Follow the `/hyperframes-animation` skill's timing rules.

## Springs (Remotion's official values; mirror the feel in GSAP)

| Feel | Config |
|---|---|
| Smooth, no bounce (default for UI) | `{ damping: 200 }` |
| Snappy UI | `{ damping: 20, stiffness: 200 }` |
| Playful | `{ damping: 8 }` |
| Heavy / weighty | `{ damping: 15, stiffness: 80, mass: 2 }` |

Avoid the default `{ mass: 1, damping: 10, stiffness: 100 }` for UI. It bounces slightly.

## Easing

- Camera moves, zooms, slides: strong ease-out. GSAP `expo.out` / `power3.out`, Remotion `Easing.out(Easing.exp)`.
- Exits: ease-in, and faster than entrances.
- **Never linear**, except constant drift and tickers.

## Choreography

- Stagger related elements by **2–4 frames**, never all at once.
- One continuous smooth move: stepped or "wait, then jump" motion reads as lag. Shorten a scene by cutting actions, not by speeding them up.
- Overlap scene transitions. The next scene starts moving before the current one has fully left. (In Remotion, `TransitionSeries` transitions shorten total runtime, so account for that.)
- Lead with the subject: the main element moves first, supporting elements follow.
- Continuous subtle drift: 1–3% slow scale or parallax on every hold (Remotion `@remotion/noise` or a slow GSAP tween), so no frame is fully static.
- Parallax: background moves slower than midground, which moves slower than foreground.
- Keep motion direction consistent across a sequence (e.g. everything exits left if the story moves right).

## Motion blur

- **HyperFrames:** its motion blur is a per-element shutter-smear rule. Use it on fast moves.
- **Remotion (true sampled blur):** `<HtmlInCanvasMotionBlur shutterAngle={180} samples={8}>` (samples max 64). At 30 fps, 180° equals a 1/60 s exposure.
- Apply blur only on fast moves (whip-pans, zoom punches, device flips), since each sample multiplies render time.
- Avoid Remotion's older `<CameraMotionBlur>`. It can distort colors and opacity.
- Higher frame rates naturally need less blur.

## Signature moves (use deliberately, not all at once)

- **Zoom punch:** a fast scale-in on a UI region with expo.out, a short blur and a thump SFX.
- **Whip-pan:** a fast horizontal slide between scenes with blur, its whoosh peaking on the cut.
- **Device reveal:** the device rises or rotates in from below with a heavy spring and a soft shadow growing under it.
- **Exploded UI:** split the app screen into layered cards that separate in 3D depth, then reassemble.
- **Cursor-led flow:** a smoothed cursor drives attention, with a click SFX and ripple on each tap and the camera following the cursor.
- **Kinetic type:** words slam or slide in synced to VO word timestamps.

## 3D routing

| Need | Tool |
|---|---|
| 3D phone/cards, turntable, glass, depth layers | HyperFrames catalog 3D blocks (Three.js) |
| Screen recording playing on a 3D phone with camera moves | Remotion `template-three` (`npx create-video@latest --three`) |
| GLTF model (custom device or object) | Remotion `@remotion/three`; see `remotion-dev/remotion-three-gltf-example` |
| Photoreal hero device shot (rare) | Blender via MCP, sandboxed (see Security in SKILL.md). Render a PNG sequence or ProRes with alpha and composite it as a clip |

## Motion review checklist

- [ ] Any linear moves left?
- [ ] Any elements appearing all at once with no stagger?
- [ ] Any fully static holds?
- [ ] Transitions overlapping, not hard stop-start?
- [ ] Blur only on fast moves?
- [ ] Springs not bouncing on UI elements?
