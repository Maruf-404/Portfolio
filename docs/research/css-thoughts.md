# CSS Spec — Thoughts Section (blog cards; second "Testimonials Section")

Source: `docs/research/raw/index.html` — second `<section data-framer-name="Testimonials Section">` (class `framer-141no99`), title "Thoughts".
Tokens: `--token-2fcd1089…` = cream `rgb(250, 247, 243)`; `--token-e44374f3…` = ink `rgb(17, 17, 17)`.

## Element hierarchy & desktop (≥1280px) CSS

- **Section** `framer-141no99`
  - `display: flex; flex-flow: row; place-content: center; align-items: center`
  - `gap: 10px; width: 100%; height: min-content; padding: 120px 0 0`

- **Container** `framer-m6nc0y` ("Container")
  - `display: flex; flex-flow: column; flex: 1 0 0; place-content: flex-start center; align-items: flex-start`
  - `gap: 60px; width: 1px; max-width: 1180px; height: min-content; padding: 0`

- **Title wrap** `framer-45mpb9` → **h2** preset `framer-styles-preset-izeex`:
  - `font-family: "Archivo", "Archivo Placeholder", sans-serif`
  - `font-size: 76px; font-weight: 600; line-height: 1em; letter-spacing: -0.02em; text-align: left`
  - color ink `rgb(17, 17, 17)`
  - word-span entrance animation inline (opacity 0.001, blur(10px), translateY(10px)) — RUNTIME scroll-in

- **Cards grid** `framer-1leqxa3`
  - `display: grid; grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-auto-rows: min-content`
  - `gap: 16px; justify-content: start; width: 100%; height: min-content; padding: 0`
  - Breakpoint DOM swap via `ssr-variant` wrappers:
    - Wrapper `ssr-variant hidden-1gqtqv1` (hidden on tablet → shown desktop + phone): blog card 1, blog card 2, All Posts Card → **desktop row = [card 1, card 2, All Posts Card]**
    - Wrapper `ssr-variant hidden-1y5deqo hidden-eh3b30` (hidden on desktop + phone → tablet only): blog card 1, blog card 2, blog card 3, All Posts Card (2×2 grid)
  - Card grid-item wrapper `framer-1gwykho-container`: `flex: none; place-self: start; width: 100%; height: auto; position: relative`; inline entrance state `opacity: 0; transform: translateY(20px); will-change: transform` — RUNTIME scroll-in

### Blog card (component scope `framer-6Ku2B`, `<a>` root `framer-hvjv56`, variant "Primary")

- **Card root** `<a class="… framer-hvjv56 framer-v-hvjv56 …">`
  - authored size `width: 380px; height: 460px` (inline `width: 100%` → grid column; height 460px)
  - `cursor: pointer; display: flex; flex-flow: column; place-content: flex-start flex-end (content bottom-aligned); align-items: flex-start`
  - `gap: 16px; padding: 20px; text-decoration: none; position: relative; overflow: hidden`
  - inline `border-radius: 20px` (all corners)
  - hrefs (in DOM order): `./blog/how-can-designers-prepare-for-the-future#article-section`, `./blog/why-every-business-needs-a-professional-website-in-2025#article-section`, tablet-only third card: `./blog/how-creative-teams-build-strong-brand-systems#article-section`
  - **Fallback background layer** (first absolute child, behind the image): repeating diagonal-line pattern, inline SVG data-URI (126×126 path, `fill: rgb(136, 136, 136, 0.2)`), `background-repeat: repeat; background-position: left top; background-size: 64px auto`

- **Image** `framer-jkaeo8` ("Image")
  - `z-index: 0; position: absolute; top: 0%; left: 0%; width: 100%; height: 100%`
  - img: `object-fit: cover; object-position: center; border-radius: inherit`
  - **Hover:** `.framer-v-hvjv56.hover .framer-jkaeo8 { width: 104%; height: 104%; top: -2%; left: -2% }` — 4% zoom-out-crop effect. No CSS transition — Framer runtime spring. RUNTIME — verify timing live.

- **Overlay** `framer-18acmlx` ("Overlay")
  - `z-index: 0; position: absolute; bottom: 0; left: 0%; width: 100%; height: 70%`
  - inline `background: linear-gradient(180deg, rgba(84, 84, 84, 0) 0%, rgb(0, 0, 0) 100%)`
  - inline `border-bottom-left-radius: 20px; border-bottom-right-radius: 20px`

- **Content** `framer-1gvst6m` ("Content") — `flex-flow: column; gap: 10px; width: 100%; padding: 0; overflow: hidden` (sits at card bottom due to root's flex-end)
  - **Title & Date** `framer-1x6exng` — `flex-flow: column; gap: 5px; width: 100%`
    - **Date p** (`framer-4voal0`) preset `framer-styles-preset-18hoqs7`: Archivo, `font-size: 16px; font-weight: 400; line-height: 1.4em; letter-spacing: -0.04em`; color inline cream `rgb(250, 247, 243)`
    - **Title h3** (`framer-na2wwt`, `text-wrap: balance`) preset `framer-styles-preset-jtzju9`: Archivo, `font-size: 32px; font-weight: 500; line-height: 1.2em; letter-spacing: -0.02em; text-align: start`; color inline cream
  - **Description p** (`framer-4wbxei`) preset `framer-styles-preset-18hoqs7`: 16px / 400 / 1.4em / -0.04em; color inline cream

### All Posts Card (dark CTA) `framer-1dt4txd`

- `background-color: var(--token-e44374f3…, #111)` (ink)
- `border-radius: 16px` (note: smaller than blog cards' 20px)
- `display: flex; flex-flow: column; place-content: flex-start space-between; align-items: flex-start`
- `width: 100%; height: 100%; min-height: 460px; padding: 24px; overflow: hidden; place-self: start`
- inline entrance state `opacity: 0; transform: translateY(20px)` — RUNTIME scroll-in
- **Big text p** (`framer-yqbd67` wrap, width 100%) preset `framer-styles-preset-zm3inp`:
  - Archivo, `font-size: 44px; font-weight: 400; line-height: 1.2em; letter-spacing: -0.02em; text-align: start`
  - `color: var(--token-2fcd1089…, #faf7f3)` (cream — set by the preset itself)
  - `font-feature-settings: "blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on`
  - per-word entrance spans (opacity 0.001, blur(10px), translateY(10px)) — RUNTIME
- **View All Work button** (`framer-9njal9-container` → component scope `framer-jEmFC`, `<a>` root `framer-f4qgyi`, variant "White" `framer-v-1sh4ril`, href `./blog#hero-section`)
  - root: `cursor: pointer; display: flex; flex-flow: row; place-content: center flex-start; align-items: center; gap: 10px; width: min-content; height: min-content; padding: 0; text-decoration: none`; inline `background-color: rgba(255, 255, 255, 0)`
  - **Label p** (`framer-5piecp`) preset `framer-styles-preset-8qcqpn`: Archivo, `font-size: 18px; font-weight: 400; line-height: 1.4em; letter-spacing: -0.04em`; color inline cream; `white-space: pre`
  - **Arrow Button** `framer-8ee8ww`: `width: 28px; height: 28px; overflow: hidden; display: flex; place-content: center; align-items: center`; `border-radius: 8px`; 1px solid border in cream via `data-border=true` `::after` (`--border-color: var(--token-2fcd1089…, rgb(250, 247, 243)); --border-*-width: 1px; --border-style: solid`)
  - **BG fill div** `framer-c2vi8v`: `z-index: 0; width: 1px; height: 1px; position: absolute; bottom: -4px; left: -4px`; inline `background-color: cream rgb(250, 247, 243); border-radius: 142px`
  - **Arrow SVGs** (2× `framer-QYMJl`, 24×24 viewBox icon `#1235104226` masked, base width 24px; sized 20×20 here):
    - `framer-1x8724g`: `width/height: 20px; z-index: 1; position: absolute; top: 50%; left: 50%`; inline `transform: translate(-50%, -50%) rotate(-45deg)`; stroke color cream (`--4i27ky`), stroke width 2 (`--b8xnka`)
    - `framer-14awef`: `width/height: 20px; z-index: 1; position: absolute; bottom: -17px; left: -17px`; inline `transform: rotate(-45deg)`; color ink `rgb(17, 17, 17)`
  - **Hover** (`.framer-v-1sh4ril.hover`):
    - `.framer-c2vi8v { width: 35px; height: 35px }` (cream circle fills the 28px button)
    - `.framer-1x8724g { left: unset; top: -17px; right: -17px }` (cream arrow exits top-right)
    - `.framer-14awef { bottom: unset; top: 50%; left: 50% }` (ink arrow slides in to center)
    - No CSS transitions — Framer runtime springs. RUNTIME — verify timing live.

## Text content (verbatim)

- Section title (h2): `Thoughts`
- Blog card 1 — date: `May 5, 2025`; title: `Building Trust Through Clear Design`; description: `How thoughtful visual choices create a stronger sense of reliability for modern brands.`
- Blog card 2 — date: `Jun 16, 2025`; title: `The Role of Art Direction in Branding`; description: `Why visual direction helps brands create emotion and a distinct point of view.`
- Blog card 3 (tablet-only) — date: `Jun 16, 2025`; title: `How Creative Teams Build Brand Systems`; description: `A look at the workflows that keep branding consistent across every touchpoint.`
- All Posts Card text: `See how we shape brands with clarity and craft— explore our blog`
- Button label: `View All Work`

## Assets

| Element | framerusercontent hash | Local path | img attrs |
|---|---|---|---|
| Blog card 1 image | lxtBXj3G7Bloek83WxPY1ZUuw0Q.png | /images/blog-1.png | 640×360 |
| Blog card 2 image | ic9k42rYytbJtnRUJXdcNxCHSc.png | /images/blog-2.png | 640×359 |
| Blog card 3 image (tablet) | MWSFsHfw8FDzKSMZllibGDMY4CU.png | /images/blog-3.png | 640×360 |

Card image `sizes`: desktop `(1180px − 32px) / 3` ≈ 382px; phone: container − 40px; tablet: `(900px − 76px) / 2`.
Diagonal-line fallback pattern: inline SVG data-URI (no download needed) — 126×126, fill `rgb(136, 136, 136, 0.2)`, tiled at `64px auto`.

## Tablet (810–1279px) overrides (for reference)

- Section padding: `100px 0 0`; container `max-width: 900px; padding: 0 30px`
- Grid: `repeat(2, minmax(50px, 1fr))`; DOM shows 3 blog cards + All Posts Card (2×2)
- izeex h2: `font-size: 62px`; jtzju9 h3: `font-size: 30px`; zm3inp: `font-size: 42px`; 8qcqpn/18hoqs7: unchanged

## Phone (≤809px) overrides

- Section `framer-141no99`: `padding: 80px 0 0`
- Container `framer-m6nc0y`: `gap: 40px; padding: 0 20px`
- Grid `framer-1leqxa3`: `grid-template-columns: repeat(1, minmax(50px, 1fr))` — stacked: blog card 1, blog card 2, All Posts Card (same DOM group as desktop)
- Title h2 (izeex): `font-size: 46px`
- Blog card title h3 (jtzju9): `font-size: 28px` (weight 500, lh 1.2em, ls -0.02em unchanged)
- All Posts Card text (zm3inp): `font-size: 40px`
- Date/description (18hoqs7) and button label (8qcqpn): unchanged (16px / 18px)
- Card heights: blog card stays 460px; All Posts Card `min-height: 460px` unchanged
