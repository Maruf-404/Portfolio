# Footer — Exact CSS Spec

## Footer root (`footer.framer-788ly6`, variant Desktop)
- `background: #111 (ink); width: 100%; padding: 120px 0 300px; overflow: clip; position: relative`; row centered
- Tablet: `padding: 100px 0 300px`. Phone: `padding: 80px 0 200px`.

## Container (`.framer-1got5e6`)
- row; `justify-content: space-between; align-items: flex-end; max-width: 1180px`; flex 1
- Tablet/phone: `flex-direction: column; align-items: flex-start; gap: 60px; padding: 0 30px` (phone `0 20px`)

### Headline (left)
- **h2** preset qivcl7 (cream override): Archivo **68px** w600 lh 1em ls -0.02em, color #faf7f3. Tablet 58px, phone 48px.
- Text (verbatim, 2 lines): `Scaling ` ⏎ `Start-ups for Growth.`
- Word-span entrance (blur 10).

### "Columns" (right, `.framer-19u2gmr`)
- row; `justify-content: space-between; max-width: 720px`; flex 1 (desktop). Phone: column, gap 60, width 100%.
- Two columns (`.framer-kularx` Quick Links / `.framer-1ac7wjl` Contact): column; `gap: 20px; max-width: 300px`; flex 1. Phone: width 100%.

#### "/Quick links" column
- **h4** preset 1n416j1: Archivo **26px** w500 lh 1.2em ls 0, color cream. (24px at phone.) Text: `/Quick links`
- **Links** (`.framer-1b8b481`): `display: flex; flex-wrap: wrap; gap: 10px; width: 100%`
- Pills (component `framer-W6IRo`, same as nav links): `background: #faf7f3; border-radius: 8px; padding: 8px 16px`; text Archivo 16px w500 ls -0.02em lh 1.2em color #111; **rolling-text hover** (per-letter translateY -19.2px, stagger)
- Pills: `Home` → `./#hero-section`, `About Me` → `./#bio-section`, `Services` → `./#services`, `Works` → `./work` (clone `#`), `Contact` → `./#contact`
- Entrance: each pill opacity 0 + ty 10, staggered.

#### "/Contact" column
- **h4** same preset: `/Contact`
- Email link: `Mejed@Templyo.io` → `mailto:mejed@templyo.io`; p preset 8qcqpn (18px w400 lh 1.4 ls -0.04em) color cream; hover: underline.

## Giant MAJD watermark (`svg.framer-3vb2n7`)
- `position: absolute; bottom: -100px; left: 50%; transform: translateX(-50%); width: 94%; max-width: 1200px; z-index: 1`
- Tablet `bottom: -50px`, phone `bottom: -10px`
- Implementation in original: `<svg viewBox="0 0 1200 375"><foreignObject width=100% height=100%><p>MAJD</p></foreignObject></svg>` — fit-text; font: Archivo **416.95px** w700 ls -0.02em lh 0.9em center; color `rgba(250,247,243,0.1)` (cream-10)
- Clone: replicate the same svg+foreignObject trick (scales text with width automatically).
- Entrance: opacity 0 + translateY(40px) → in.
- Footer root needs `overflow: hidden` so the watermark's bottom crop matches (bottom: -100px pushes below edge).

## Notes
- The footer sits directly after Contact section; page bottom = watermark crop.
- All text cream on ink.
