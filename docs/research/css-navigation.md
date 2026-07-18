# Navigation — Exact CSS Spec

Fixed pill nav, hover-to-open. Component scope `.framer-HdeBz`.

## Positioning (wrapper `.framer-14q8xyt-container`)
- `position: fixed; top: 30px; left: 50%; transform: translateX(-50%)`; `z-index: 10`
- Phone (≤809.98px): `width: unset; left: 20px; right: 20px` (stretches, no translateX centering — nav is full-width minus 20px margins)
- Entrance: opacity 0.001 + translateY(10px) → animates in

## Nav root (`nav.framer-1m3j43o`, variants: Closed `framer-v-yn1kj0` / Opened)
- `width: 320px` (desktop; phone variant `width: 100%`)
- `background-color: #111` (ink token); `border-radius: 20px`
- column flex, centered; `overflow: visible`

## "Navigation Bar" (`.framer-mosn3z`)
- column; `gap: 20px`; `width: 100%`
- Closed: `padding: 12px 16px` (pill = 12+36+12 = 60px tall)
- Opened: `padding: 12px 16px 20px` (panel total ≈ 320×259)

## "Logo & Hamburger" row (`.framer-wx9wja`)
- row; `justify-content: space-between; align-items: center`; width 100%
- **Logo** "Majd" → `./#hero-section`; p preset q3u9sj: Archivo 22px w600, ls -0.04em, lh 1.4em, color cream #faf7f3; cursor pointer
- **Hamburger button** (`.framer-1ufjso6`, 44×36 measured live): `background: #faf7f3 (cream); border-radius: 8px`; contains 3 "Line" divs — 4×4px dots, `background: #111`, `border-radius: 371px`, laid out horizontally with ~3px gaps ("..." glyph). Hover: bg lightens toward white (observed). When Opened: morphs to "✕" (2 lines rotated ±45°, Framer variant swap).

## Opened state (variant "Opened")
- Trigger: **mouse enter** on hamburger (hover, not click). Close: click on ✕. (Hover-out alone did not close in testing.)
- Panel grows downward 60px → 259px (spring, ~0.3-0.4s). Same bg/radius.
- Links column (`.framer-w3yfwd`): `gap: 10px; width: 100%; z-index: 8`
- Each link = cream pill (same component as footer quick-links `framer-W6IRo`):
  - `background: #faf7f3; border-radius: 8px; padding: 8px 16px; width: min-content`
  - text: Archivo 16px w500, ls -0.02em, lh 1.2em, color #111
  - **Rolling-text hover**: letters have `text-shadow: 0 19.2px 0 currentColor` (a copy one line below); on hover each letter translateY(-19.2px) with per-letter stagger (~0.02s) revealing the shadow copy. Overflow hidden on the wrapper (padding box 8/16).
- Links: About Me → `./#bio-section`, Services → `./#services`, Projects → `./work#hero-section` (clone: `#`), Contact → `./#contact`

## Notes
- The pill keeps identical appearance at all scroll positions (no scroll-triggered change).
- Framer badges ("Use for Free" etc.) are platform overlays — excluded from clone.
