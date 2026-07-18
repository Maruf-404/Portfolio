# Hero Section + Sticky Avatar — Exact CSS Spec

## Wrapper: "Hero & Bio Sections" (`.framer-vhlkdt`)
- column flex; `width: 100%; height: 200vh` (desktop). Tablet/phone: `height: min-content`.
- Contains: Sticky Avatar Wrap + Hero Section (100vh) + Bio Section (100vh).

## "Sticky Avatar Wrap" (`.framer-1n4jd90`)
- desktop: `position: relative`(in flow, overlaps via z); `width: 100%; height: 200vh; z-index: 1`; row, justify-center, align flex-start
  - NOTE: it is the FIRST child of the wrapper; hero+bio sections overlap it (they are pulled up — the wrapper is 200vh total and all three children stack via absolute/flow; in our clone simplest correct model: wrapper `relative h-[200vh]`, avatar wrap `absolute inset-0 h-[200vh]`, hero/bio as normal flow 100vh each on top).
- tablet/phone: `height: 100vh; position: absolute; top: 0; left: 0` (avatar only over hero).

## "Sticky Container" (`.framer-1r7lg3i`)
- `position: sticky; top: 0; height: 100vh; z-index: 1`
- flex row; `justify-content: center; align-items: flex-end; padding: 0 0 20px` (phone/tablet: `padding-bottom: 120px`)

## "Avatar Wrap" (`.framer-ffa4zp`)
- desktop `400×456px` (aspect-ratio 0.877193); tablet `220×251`; phone `180×205`
- relative; entrance appear: opacity 0.001 + translateY(10px)
- Two stacked children (both `absolute inset-0; border-radius: 20px; overflow: hidden`):
  - **Avatar - Back** (`.framer-46nqjc`): color portrait img (avatar-portrait.png, 800×1072, object-cover center). SSR/initial transform: `perspective(1200px) translateY(114px) scale(0.5) rotateY(180deg)`
  - **Avatar - Front** (`.framer-1o6wbt4`): SAME image + `filter: grayscale(1)`; `backface-visibility: hidden` (both faces need it). Initial: `perspective(1200px) translateY(114px) scale(0.5) rotateY(0deg)`

### Scroll-driven flip (RUNTIME, verified live)
- Progress p = clamp(scrollY / viewportHeight, 0, 1) (the flip completes over the first 100vh of scroll; sticky holds through bio).
- front: `perspective(1200px) translateY(${114*(1-p)}px) scale(${0.5+0.5*p}) rotateY(${180*p}deg)`
- back:  `perspective(1200px) translateY(${114*(1-p)}px) scale(${0.5+0.5*p}) rotateY(${-180+180*p}deg)`
- Smoothed with a spring (Framer). Clone: lerp the displayed progress toward target each rAF (factor ≈ 0.09) for the springy scrub feel. Values verified live: at p=0 scale .5/ty 114/rot 0 (grayscale front visible, small); at p=1 rot 180 (color back visible, full size). Scale ty at tablet/phone: 114px = 25% of avatar height — use `translateY(25%)` equivalent (56.75px at 220 wide? keep 25% of height).

## "Hero Section" (`section.framer-1dddyte`, id `hero-section`)
- `height: 100vh; z-index: 1`; row flex centered; width 100%
- **Container** (`.framer-1w72cst`): `max-width: 1180px; height: 100%`; row; `align-items: center`; flex 1. Tablet: max-w 900, padding 0 30px. Phone: padding 0 20px (via shared rule).

### "Title" (`.framer-1ea0khq`)
- column; flex 1; `justify-content: center; align-items: flex-start`; position relative; phone: `max-width: 330px` (forces wrap)
- **h1** preset 1q6lszz: Archivo, **174px / w800 / lh 0.9em / ls -0.02em / center / #111**. Tablet 120px, phone 46px. Text: `SOFTWARE ENGINEER` (wraps to 2 lines naturally; entrance: per-word spans opacity 0.001 + blur(2px) + translateY(10px) → in).
- **Bolt decoration** (`.framer-12f4eb2`, img `/images/holo-bolt.png`): `position: absolute; bottom: -80px; right: -16px; width/height: 160px` (tablet 140px, bottom -81 right -51; phone 80px, bottom -48 right -21). Static tilt observed live ≈ rotate(16.5deg). cursor grab (draggable in Framer — clone as static img). Entrance appear.
- **Star decoration** (`.framer-v9grtb`, img `/images/holo-star.png`): `position: absolute; top: -60px; left: -16px; width/height: 140px` (tablet 124px, top -69 left -44; phone 60px, top -44 left -22). Entrance appear.

### "Text" bottom row (`.framer-wk9qvh`)
- `position: absolute; bottom: 20px; right: 0; width: 100%`; row; `justify-content: space-between; align-items: flex-end`; z-index 1
- Tablet: `left: 30px; right: 30px; width: unset`. Phone: centered single item, `bottom: 80px; left/right: 30px; justify-content: center` (only /CREATING shown centered; ©2026 hidden on phone via hidden-eh3b30 — CHECK: ©2026 h2 has class hidden-eh3b30 → hidden on PHONE).
- **©2026** h2 preset qivcl7: Archivo 68px w600 lh 1em ls -0.02em #111 (tablet 58px; hidden phone)
- **/CREATING SINCE 2020** p preset 8qcqpn: Archivo 18px w400 lh 1.4em ls -0.04em #111

## Assets
- `/images/avatar-portrait.png` (haSjyjpt…, 800×1072) — both faces
- `/images/holo-bolt.png` (lIIjRX5…, 2550×2550) — bottom-right of title
- `/images/holo-star.png` (OLDYsHB9…, 2550×2550) — top-left of title

## Entrance animations (Framer appear — all elements)
- Pattern: opacity 0.001→1, translateY(10px)→0, blur (title words 2px, most elements 10px)→0; duration ≈ 0.6-0.9s, ease-out, small stagger. Runs once on load/viewport entry.
