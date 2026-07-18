# Bio Section — Exact CSS Spec

Source: `docs/research/raw/index.html` (Framer export). Section: `<section class="framer-m00iei" data-framer-name="Bio Section" id="bio-section">`.
Page scope class: `.framer-C6ykL`. Tokens: `--token-e44374f3…` = ink `rgb(17, 17, 17)`, `--token-2fcd1089…` = cream `rgb(250, 247, 243)`.

## Element hierarchy (desktop ≥1280px base)

- **`section` "Bio Section"** (`.framer-m00iei`, `id="bio-section"`)
  - `z-index: 1`
  - `display: flex; flex-flow: row`
  - `place-content: flex-end center; align-items: flex-end` (content pinned to bottom)
  - `gap: 10px`
  - `width: 100%; height: 100vh`
  - `padding: 0; overflow: visible; position: relative`

- **"Container"** (`.framer-1tt85wi`)
  - `display: flex; flex-flow: row`
  - `flex: 1 0 0; width: 1px; max-width: 1180px`
  - `place-content: flex-end space-between; align-items: flex-end` (two columns pushed to opposite edges)
  - `height: min-content`
  - `padding: 0 0 20px` (20px bottom only at desktop)

- **"Title & Description"** (left column, `.framer-14pqn4d`)
  - `display: flex; flex-flow: column`
  - `flex: 1 0 0; width: 1px; max-width: 300px`
  - `place-content: center flex-start; align-items: center; align-self: stretch`
  - `gap: 260px` (huge vertical gap between "Hey!" and the 22px paragraph)
  - `height: auto; padding: 0`

  - **`h2` "Hey!"** (RichTextContainer `.framer-1027jxs`, preset `framer-styles-preset-izeex`, scope `.framer-VIveo`)
    - `font-family: "Archivo", "Archivo Placeholder", sans-serif`
    - `font-size: 76px; font-weight: 600; font-style: normal`
    - `letter-spacing: -0.02em; line-height: 1em`
    - `text-align: left; color: var(--token-e44374f3…, #000)` → ink `#111`
    - `paragraph-spacing: 40px`
    - container: `width: 100%; white-space: pre-wrap; word-break: break-word`
    - Inner span SSR state: `opacity: 0.001; filter: blur(10px); transform: translateY(10px)` — **RUNTIME — verify live** (entrance animation initial state; animates to opacity 1 / blur 0 / y 0 on scroll into view)

  - **`p` intro paragraph** (RichTextContainer `.framer-1p8qmfk`, preset `framer-styles-preset-q3u9sj`, scope `.framer-3C8PO`)
    - `font-family: "Archivo", "Archivo Placeholder", sans-serif`
    - `font-size: 22px; font-weight: 600; font-style: normal`
    - `letter-spacing: -0.04em; line-height: 1.4em`
    - `text-align: left; paragraph-spacing: 20px`
    - color: inline override `--framer-text-color: var(--token-e44374f3…, rgb(17, 17, 17))` → ink `#111` (preset default is cream — the inline ink override wins)
    - NO media-query overrides for this preset — 22px at ALL breakpoints
    - container: `width: 100%; white-space: pre-wrap`

- **"Paragraphs"** (right column, `.framer-zw2n76`)
  - `display: flex; flex-flow: column`
  - `flex: 1 0 0; width: 1px; max-width: 360px`
  - `place-content: flex-start flex-end; align-items: flex-start; align-self: stretch`
  - `gap: 20px` (between paragraph block and "Get Started" link)
  - `height: auto; padding: 0`

  - **Paragraph block** (RichTextContainer `.framer-159qlij`, two `p` with preset `framer-styles-preset-8qcqpn`, scope `.framer-N1dSz`)
    - `font-family: "Archivo", "Archivo Placeholder", sans-serif`
    - `font-size: 18px; font-weight: 400; font-style: normal`
    - `letter-spacing: -0.04em; line-height: 1.4em`
    - `text-align: left; color: var(--token-e44374f3…, #000)` → ink `#111`
    - `paragraph-spacing: 20px` (gap between the two `p`)
    - Preset is 18px at desktop, tablet AND phone (identical media rules)
    - container: `width: 100%; white-space: pre-wrap`

  - **"Get Started" link + Arrow Button** (container `.framer-jxrupp-container` → `a.framer-jEmFC.framer-f4qgyi.framer-v-f4qgyi`, `data-framer-name="Primary"`, href `https://framer.link/nnhGcWR`, `target="_blank"`)
    - link root (`.framer-jEmFC.framer-f4qgyi`): `cursor: pointer; display: flex; flex-flow: row; place-content: center flex-start; align-items: center; gap: 10px; width: min-content; height: min-content; padding: 0; text-decoration: none; background-color: rgba(255, 255, 255, 0); overflow: visible`
    - **"Get Started" text** (`.framer-5piecp`, preset `framer-styles-preset-8qcqpn`): same 18px/400/-0.04em/1.4em Archivo as above; color ink via inline `--extracted-r6o4lv: var(--token-e44374f3…, rgb(17, 17, 17))`; `white-space: pre`
    - **"Arrow Button"** (`.framer-8ee8ww`, `data-border="true"`):
      - `width: 28px; height: 28px`
      - `border-radius: 8px` (all corners, inline)
      - border via `:after` pseudo-element: `1px solid var(--token-e44374f3…, rgb(0, 0, 0))` → ink; `border-radius: inherit`
      - `display: flex; place-content: center; align-items: center; overflow: hidden; position: relative; will-change: transform`
      - **"BG" hover-fill div** (`.framer-c2vi8v`, inline `background-color: var(--token-e44374f3…, rgb(17, 17, 17))`, `border-radius: 142px`):
        - default: `width: 1px; height: 1px; position: absolute; bottom: -4px; left: -4px; z-index: 0; overflow: visible`
        - hover (`.framer-v-f4qgyi.hover .framer-c2vi8v`): `width: 35px; height: 35px` (circle grows to fill the 28px button)
      - **Arrow SVG #1** (`.framer-QYMJl.framer-1x8724g` — ink arrow, visible by default):
        - `width: 20px; height: 20px; aspect-ratio: 1; z-index: 1; position: absolute; top: 50%; left: 50%`
        - inline `transform: translate(-50%, -50%) rotate(-45deg)`; stroke color var `--4i27ky: var(--token-e44374f3…, rgb(17, 17, 17))`; `--b8xnka: 2` (stroke-width)
        - hover: `left: unset; top: -17px; right: -17px` (flies out top-right)
      - **Arrow SVG #2** (`.framer-QYMJl.framer-14awef` — cream arrow, hidden bottom-left by default):
        - `width: 20px; height: 20px; position: absolute; bottom: -17px; left: -17px; z-index: 1`
        - inline `transform: rotate(-45deg)`; stroke `--4i27ky: var(--token-2fcd1089…, rgb(250, 247, 243))`; stroke-width 2
        - hover: `bottom: unset; top: 50%; left: 50%` (slides into center)
      - `.framer-QYMJl` base: `width: 24px; aspect-ratio: 1; display: block` (sized down to 20px by instance classes)
      - SVG symbol `#1235104226`: `viewBox="0 0 24 24"`, path `M 8 8 L 12 4 M 12 4 L 8 0 M 12 4 L 0 4` with `transform: translate(6 8)`, `fill: transparent`, `stroke-linecap: round; stroke-linejoin: round; stroke-width: var(--b8xnka, 2)` (right-pointing arrow; rotate(-45deg) makes it point up-right)
      - Hover animation timing: the `.hover` variant swap is driven by Framer runtime (spring) — **RUNTIME — verify live** (a var `--42b6oa: 0.16` is set on the svgs; no CSS `transition` property is authored for the hover moves)

## Text content (verbatim)

- h2: `Hey!`
- Intro paragraph (22px): `I’m Majd, a builder based in Syria, currently working on Templyo, a platform for high-quality Framer templates.`
- Right column p1: `I’m a software engineer and Framer creator with a strong focus on building modern, scalable, and conversion-driven web experiences. ` (note trailing space)
- Right column p2: `Over the years, I’ve created and shipped multiple SaaS products and Framer templates used by global customers, helping them launch faster.`
- Link label: `Get Started` → `https://framer.link/nnhGcWR` (opens in new tab)

## Assets

- None. The arrow is an inline SVG (path documented above), no images in this section.

## Tablet (810–1279px) overrides

- `.framer-m00iei`: `height: min-content; padding: 100px 0 0` (no longer 100vh)
- `.framer-1tt85wi`: `max-width: 900px; padding: 0 30px`
- `h2` preset izeex: `font-size: 62px`
- Body preset 8qcqpn: unchanged (18px)

## Phone (≤809px) overrides

- `.framer-m00iei` (section): `height: min-content; padding: 100px 0 0`
- `.framer-1tt85wi` (Container): `flex-direction: column; place-content: flex-start; align-items: flex-start; gap: 40px; padding: 0 20px`
- `.framer-14pqn4d` (Title & Description): `align-self: unset; flex: none; gap: 100px; width: 100%; height: min-content`
- `.framer-1027jxs` (h2 wrap): `order: 0`; `.framer-1p8qmfk` (intro p wrap): `order: 1` (same visual order, made explicit)
- `.framer-zw2n76` (Paragraphs): `align-self: unset; flex: none; width: 100%; height: min-content`
- `h2` "Hey!" preset izeex: `font-size: 46px` (weight 600, -0.02em, 1em line-height unchanged)
- Intro paragraph preset q3u9sj: unchanged — still `22px`
- Body/link preset 8qcqpn: unchanged — still `18px`
- Arrow Button: no phone-specific overrides
