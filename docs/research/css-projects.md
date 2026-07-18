# Projects Section — Exact CSS Spec

Source: `docs/research/raw/index.html` (Framer export). Desktop (≥1280px) is base CSS; phone overrides in `@media (max-width:809px)` / `(max-width:809.98px)`.

Tokens used here:
- `--token-e44374f3…` = ink `rgb(17, 17, 17)`
- `--token-2fcd1089…` = cream `rgb(250, 247, 243)`

## Element hierarchy

### `section` — "Projects Section" (`.framer-1ut795m`)
- display: flex; flex-flow: row
- place-content: center; align-items: center
- gap: 10px
- width: 100%; height: min-content
- padding: 120px 0 0
- overflow: visible; position: relative
- Tablet (810–1279.98px): padding: 100px 0 0

### "Container" (`.framer-qcqvm6`)
- display: flex; flex-flow: column
- flex: 1 0 0; width: 1px; max-width: 1180px
- place-content: flex-start center; align-items: flex-start
- gap: 60px (header row → grid)
- padding: 0; height: min-content
- Tablet: max-width: 900px; padding: 0 30px

### "Title & Button" (`.framer-100uyal`)
- display: flex; flex-flow: row
- place-content: flex-end space-between; align-items: flex-end (title left, button bottom-right)
- width: 100%; height: min-content; padding: 0

#### Title RichTextContainer (`.framer-16hn49o`)
- flex: 1 0 0; width: 1px; max-width: 460px (forces "Featured Projects" onto two lines)
- white-space: pre-wrap; word-break: break-word

##### `h2` — preset `framer-styles-preset-izeex` (DBxp0bzr3)
- font-family: "Archivo", "Archivo Placeholder", sans-serif
- font-size: 76px; font-weight: 600
- line-height: 1em; letter-spacing: -0.02em
- text-align: left; color: `rgb(17, 17, 17)`
- Tablet: 62px
- Per-word entrance spans (`opacity:0.001; filter:blur(10px); translateY(10px)`) — RUNTIME scroll-in reveal, verify live.

#### "Button Wrap" (`.framer-1ptmnz5`)
- display: flex; flex-flow: row; gap: 10px
- place-content: center; align-items: center
- width: min-content; height: min-content; padding: 0
- overflow: clip (`var(--overflow-clip-fallback, clip)`)

### "View All Work" button — component scope `.framer-jEmFC`, variant "Primary" (`a.framer-f4qgyi`, href `./work#hero-section`)
- display: flex; flex-flow: row
- place-content: center flex-start; align-items: center
- gap: 10px (text ↔ arrow button)
- width: min-content; height: min-content; padding: 0
- cursor: pointer; text-decoration: none
- background-color: rgba(255, 255, 255, 0) (inline)

#### Label `p` (`.framer-5piecp`) — preset `framer-styles-preset-8qcqpn` (e4lWfIAXv)
- container: white-space: pre; width: auto
- font-family: "Archivo", "Archivo Placeholder", sans-serif
- font-size: 18px; font-weight: 400
- line-height: 1.4em; letter-spacing: -0.04em
- color (inline token): var(--token-e44374f3) → `rgb(17, 17, 17)`

#### "Arrow Button" (`.framer-8ee8ww`, `data-border=true`)
- width: 28px; height: 28px
- padding: 0; display: flex; place-content: center; align-items: center
- overflow: hidden; position: relative
- will-change: transform
- border-radius: 8px (all corners, inline)
- border (via `:after` pseudo): 1px solid var(--token-e44374f3, rgb(0, 0, 0)) on all four sides

##### "BG" hover-fill div (`.framer-c2vi8v`)
- z-index: 0; position: absolute
- width: 1px; height: 1px
- bottom: -4px; left: -4px
- background-color: var(--token-e44374f3) → `rgb(17, 17, 17)` (inline)
- border-radius: 142px (all corners, inline)
- HOVER (`.framer-v-f4qgyi.hover .framer-c2vi8v`): width: 35px; height: 35px (grows to fill the 28px button — dark circular fill)

##### Arrow SVG #1 — dark arrow (`.framer-QYMJl.framer-1x8724g`)
- width: 20px; height: 20px (aspect-ratio: 1); z-index: 1
- position: absolute; top: 50%; left: 50%
- inline transform: `translate(-50%, -50%) rotate(-45deg)` (arrow points up-right)
- stroke: var(--token-e44374f3, rgb(17, 17, 17)); stroke-width: 2 (via `--4i27ky` / `--b8xnka`)
- HOVER: left: unset; top: -17px; right: -17px (exits through top-right corner)

##### Arrow SVG #2 — cream arrow (`.framer-QYMJl.framer-14awef`)
- width: 20px; height: 20px; z-index: 1
- position: absolute; bottom: -17px; left: -17px (waiting off bottom-left corner)
- inline transform: `rotate(-45deg)`
- stroke: var(--token-2fcd1089, rgb(250, 247, 243)); stroke-width: 2
- HOVER: bottom: unset; top: 50%; left: 50% (slides into center over the dark fill)

##### SVG symbol (`<use href="#1235104226">`, viewBox 0 0 24 24)
- path: `M 8 8 L 12 4 M 12 4 L 8 0 M 12 4 L 0 4` (12×8 right-arrow), transform `translate(6 8)`, fill transparent, stroke-linecap/linejoin round
- `.framer-QYMJl` base: width 24px; display block; mask: var(--framer-icon-mask)
- Hover transition timing: no CSS `transition` present — Framer runtime spring. RUNTIME — verify live.

### Grid (`.framer-6rbvdk`)
- display: grid
- grid-template-columns: repeat(2, minmax(50px, 1fr))
- grid-auto-rows: minmax(0, 1fr)
- gap: 16px
- justify-content: center
- width: 100%; height: min-content; padding: 0

### Card instance containers (`.framer-19xgbbo-container`)
- flex: none; place-self: start; width: 100%; height: auto
- Inline (pre-animation): `will-change:transform; opacity:0; transform:translateY(20px)` — RUNTIME entrance animation, verify live.

### "Project Card" — component scope `.framer-RX6DT`, `a.framer-32eq8k` (inline `width:100%; background-color:rgba(255,255,255,0)`)
- display: flex; flex-flow: column
- place-content: flex-start center; align-items: flex-start
- gap: 10px (image → text block)
- width: 580px (design width; inline style overrides to 100%)
- height: min-content; padding: 0
- cursor: pointer; text-decoration: none
- overflow: clip

#### "Image Wrap" (`.framer-q8laq2`)
- aspect-ratio: 1.45 (height fallback 400px via `--framer-aspect-ratio-supported`)
- width: 100%
- border-radius: 20px (all corners, inline); overflow: hidden
- will-change: transform
- display: flex; place-content: center; align-items: center; gap: 10px

#### "Image" (`.framer-k1u9sl`)
- z-index: 1; position: absolute; top: 0%; left: 0%
- width: 100%; height: 100%
- border-radius: 20px (inline)
- contains `data-framer-background-image-wrapper` div (absolute, inset 0, border-radius inherit) with the `<img>`: display block; width/height 100%; object-fit: cover; border-radius inherit

#### Card HOVER (`.framer-RX6DT.framer-v-32eq8k.hover`)
- `.framer-k1u9sl`: width: 104%; height: 104%; top: -2%; left: -2% (image zooms 4%, stays centered)
- (`.framer-q8laq2` hover height 138px is only the no-aspect-ratio fallback — ignore in modern browsers)
- No CSS transition declared — Framer runtime spring. RUNTIME — verify live.

#### "Title & Description" (`.framer-1a1g2uv`)
- display: flex; flex-flow: column
- place-content: center; align-items: center; gap: 0
- width: 100%; height: min-content; padding: 0; overflow: clip
- child RichTextContainers (`.framer-v4eg3f`, `.framer-1eobfit`): width 100%; white-space: pre-wrap; word-break: break-word

##### Card title `h3` — preset `framer-styles-preset-jtzju9` (sJTxBXgD6)
- font-family: "Archivo", "Archivo Placeholder", sans-serif
- font-size: 32px; font-weight: 500
- line-height: 1.2em; letter-spacing: -0.02em
- text-align: start; color: var(--token-e44374f3, #000) → `rgb(17, 17, 17)`
- Tablet: 30px

##### Card subtitle `p` — preset `framer-styles-preset-18hoqs7` (JW7_JT3Q0)
- font-family: "Archivo", "Archivo Placeholder", sans-serif
- font-size: 16px; font-weight: 400
- line-height: 1.4em; letter-spacing: -0.04em
- text-align: left; color: var(--token-e44374f3, #000) → `rgb(17, 17, 17)` (no muted override in DOM)
- font-size unchanged at all breakpoints

## Text content (verbatim)

- Section title h2: `Featured Projects` (two words, wraps to 2 lines via 460px max-width)
- Button label: `View All Work` (href `./work#hero-section`)
- Card 1: h3 `Damas`, p `Agency Framer Template`, href `./work/damas#work-section`
- Card 2: h3 `Najm`, p `SaaS Framer Template`, href `./work/najm#work-section`
- Card 3: h3 `Kavi`, p `AI Framer Template`, href `./work/kavi#work-section`
- Card 4: h3 `PostWing`, p `Social Media Scheduler`, href `./work/postwing#work-section`

## Assets

| Card | framerusercontent hash | Local path | Native size | object-position |
|---|---|---|---|---|
| Damas | VNXQLcPHw9VbVzy6BDpZ8pUsaU.png | /images/project-1.png | 1160×800 | 50.3% 5.5% |
| Najm | WgEHVRrQs62rgxlzrnXJJ8rr4.png | /images/project-2.png | 1160×800 | center |
| Kavi | I3azeVtkvdKBGl9TX38tUdXEb0.png | /images/project-3.png | 1160×800 | center |
| PostWing | 1C3zqERGdc7pqPIbDxtBaD4VGiQ.png | /images/project-4.png | 4096×2824 | center |

All: object-fit cover, decoding async, rendered inside 20px-radius Image Wrap at aspect-ratio 1.45.

## Phone (≤809px) overrides

- Section (`.framer-1ut795m`): padding: 80px 0 0
- Container (`.framer-qcqvm6`): gap: 40px; padding: 0 20px
- "Title & Button" (`.framer-100uyal`): flex-direction: column; place-content: flex-start; align-items: flex-start; gap: 20px
- Title container (`.framer-16hn49o`): flex: none; width: 100%; max-width: 320px
- Title h2 preset: font-size: 46px
- "Button Wrap" (`.framer-1ptmnz5`): justify-content: flex-end; width: 100% (button right-aligned below title)
- Grid (`.framer-6rbvdk`): grid-template-columns: repeat(1, minmax(50px, 1fr)) — single column, gap stays 16px
- Card h3 preset: font-size: 28px; subtitle p: 16px (unchanged); button label p: 18px (unchanged)
- Card/button hover mechanics unchanged
