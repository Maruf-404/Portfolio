# Services Section — Exact CSS Spec

Source: `docs/research/raw/index.html` (Framer export). Desktop (≥1280px) is base CSS; phone overrides in `@media (max-width:809px)` / `(max-width:809.98px)`.

Tokens used here:
- `--token-e44374f3…` = ink `rgb(17, 17, 17)`
- `--token-2fcd1089…` = cream `rgb(250, 247, 243)`
- `--token-050a7e9f…` = black-10 `rgba(0, 0, 0, 0.1)`
- `--token-fd5eaaad…` = black-50 `rgba(0, 0, 0, 0.5)`

## Element hierarchy

### `section` — "Services Section" (`.framer-1bgnipk`, `id="services"`)
- display: flex; flex-flow: row
- place-content: center; align-items: center
- gap: 10px
- width: 100%; height: min-content
- padding: 0 (no own vertical padding — the following Projects section carries `padding-top:120px`; Services sits directly after Bio)
- overflow: visible; position: relative

### "Container" (`.framer-1p4oy0o`)
- display: flex; flex-flow: column
- flex: 1 0 0; width: 1px (flexbox grow trick); max-width: 1180px
- place-content: flex-start center; align-items: flex-start
- gap: 60px (title → cards)
- padding: 0; height: min-content
- Tablet (810–1279.98px): max-width: 900px; padding: 0 30px

### Title RichTextContainer (`.framer-1nuet6a`)
- width: 100%; height: auto; flex: none; position: relative
- white-space: pre-wrap; word-break: break-word

#### `h2` — preset `framer-styles-preset-izeex` (DBxp0bzr3)
- font-family: "Archivo", "Archivo Placeholder", sans-serif
- font-size: 76px; font-weight: 600
- line-height: 1em; letter-spacing: -0.02em
- text-align: left; color: var(--token-e44374f3, #000) → `rgb(17, 17, 17)`
- Tablet: font-size 62px
- Entrance animation: each word wrapped in `<span style="display:inline-block;opacity:0.001;filter:blur(10px);transform:translateY(10px)">` — RUNTIME scroll-in reveal (animates to opacity 1, blur 0, translateY 0); timing is JS-driven — verify live.

### "Services Cards" (`.framer-jhjn7z`)
- display: flex; flex-flow: column
- place-content: center; align-items: center
- gap: 16px
- width: 100%; height: min-content; padding: 0

### Row instance containers (`.framer-99nfdq-container`, `.framer-5x1n75-container`, `.framer-945pru-container`, `.framer-mg5c04-container`)
- flex: none; width: 100%; height: auto; position: relative
- Inline (pre-animation state): `will-change:transform; opacity:0; transform:translateY(20px)` — RUNTIME entrance animation, verify live.
- Each row is rendered twice in `ssr-variant` wrappers: "Desktop" variant (`.framer-v-zo8nwq`) inside `.hidden-eh3b30` (hidden ≤809.98px → shows desktop + tablet); "Mobile" variant (`.framer-v-1o5wlr1`) inside `.hidden-1gqtqv1 .hidden-1y5deqo` (hidden 810–1279.98px and ≥1280px → shows phone only).

### Service row card — component scope `.framer-4gO8g`, Desktop variant `.framer-4gO8g.framer-zo8nwq` (`data-framer-name="Desktop"`)
- display: flex; flex-flow: row
- place-content: center space-between (name left, categories right); align-items: center
- width: 1080px (Framer design width; instance container makes it 100%)
- height: min-content; min-height: 120px
- padding: 0; overflow: hidden
- background-color: var(--token-2fcd1089) → `rgb(250, 247, 243)` (cream)
- Divider: `data-border=true` → `:after` pseudo-element with border-bottom: 1px solid var(--token-050a7e9f) → `rgba(0, 0, 0, 0.1)`; other sides 0; border-style solid
- Hover states: NONE found in static CSS for this component (no `.hover` rules in `.framer-4gO8g` scope)

#### Service name h3 container (`.framer-1s0oqn3`)
- white-space: pre; flex: none; width: auto; height: auto
- text color (inline token): var(--token-e44374f3) → `rgb(17, 17, 17)`

#### `h3` — preset `framer-styles-preset-jtzju9` (sJTxBXgD6)
- font-family: "Archivo", "Archivo Placeholder", sans-serif
- font-size: 32px; font-weight: 500
- line-height: 1.2em; letter-spacing: -0.02em
- text-align: start; color: `rgb(17, 17, 17)`
- Tablet: font-size 30px

#### "Categories" (`.framer-1jrotr0`)
- display: flex; flex-flow: row; z-index: 1
- place-content: center; align-items: center
- gap: 10px
- width: min-content; height: min-content; padding: 0

#### Category tag `p` (`.framer-x4k8oa`, `.framer-1dvkwdb`, `.framer-1eaeiv5`) — preset `framer-styles-preset-8qcqpn` (e4lWfIAXv)
- container: white-space: pre; z-index: 1; flex: none; width auto
- font-family: "Archivo", "Archivo Placeholder", sans-serif
- font-size: 18px; font-weight: 400
- line-height: 1.4em; letter-spacing: -0.04em
- color (inline token override): var(--token-fd5eaaad) → `rgba(0, 0, 0, 0.5)`
- font-size unchanged at tablet/phone (18px at all breakpoints)

#### "Dot" separator (`.framer-160rkfr`, `.framer-1yui3rh`)
- width: 4px; height: 4px (aspect-ratio: 1)
- border-radius: 89px (all corners, inline)
- background-color: var(--token-e44374f3) → `rgb(17, 17, 17)`
- flex: none

## Text content (verbatim)

- Section title h2: `Services`
- Row 1 — h3: `Website Migration`; tags: `Web Migration` · `Optimization` · `Framer Rebuild`
- Row 2 — h3: `Framer Templates`; tags: `Startup` · `Agency` · `SaaS`
- Row 3 — h3: `Frontend Development`; tags: `UI Dev` · `Responsive Layouts` · `Web Performance`
- Row 4 — h3: `Product Consulting`; tags: `Product Direction` · `Web Strategy` · `Technical Guidance`

(`·` above denotes the 4px Dot div, not a text character.)

## Assets

None — this section uses no images or SVGs.

## Phone (≤809px) overrides

- Container (`.framer-1p4oy0o`): gap: 40px; padding: 0 20px (root page width 390px design)
- Title h2 (`preset izeex`): font-size: 46px (weight/line-height/letter-spacing unchanged)
- Rows switch to the "Mobile" variant `.framer-4gO8g.framer-v-1o5wlr1.framer-zo8nwq`:
  - flex-direction: column; place-content: flex-start; align-items: flex-start
  - gap: 20px
  - width: 390px (design width; container makes it 100%)
  - padding: 20px 0 (min-height 120px still inherited from base)
  - h3 container: white-space: pre-wrap; word-break: break-word; order: 0; width: 100%
  - Categories: flex-wrap: wrap; order: 1; justify-content: flex-start; width: 100%
- h3 preset: font-size: 28px
- Tag p preset: font-size: 18px (unchanged)
- Divider, dot, colors: unchanged
