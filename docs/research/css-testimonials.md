# CSS Spec — Testimonials Section (flip cards)

Source: `docs/research/raw/index.html` — first `<section data-framer-name="Testimonials Section">` (class `framer-1nq91on`).
Tokens: `--token-2fcd1089…` = cream `rgb(250, 247, 243)`; `--token-e44374f3…` = ink `rgb(17, 17, 17)`.

## Element hierarchy & desktop (≥1280px) CSS

- **Section** `framer-1nq91on` ("Testimonials Section")
  - `display: flex; flex-flow: row; place-content: center; align-items: center`
  - `gap: 10px; width: 100%; height: min-content`
  - `padding: 120px 0 0` (top padding only)
  - background: none (page cream shows through)

- **Container** `framer-1rv89an` ("Container")
  - `display: flex; flex-flow: column; flex: 1 0 0; place-content: flex-start center; align-items: flex-start`
  - `gap: 60px; width: 1px; max-width: 1180px; height: min-content; padding: 0`

- **Title wrap** `framer-1fv9hd4` (RichTextContainer)
  - `width: 100%; height: auto; white-space: pre-wrap`
  - **h2** — preset `framer-styles-preset-izeex`:
    - `font-family: "Archivo", "Archivo Placeholder", sans-serif`
    - `font-size: 76px; font-weight: 600; line-height: 1em; letter-spacing: -0.02em`
    - `color: var(--token-e44374f3…, #000)` → ink `rgb(17, 17, 17)`
    - `text-align: left; paragraph-spacing: 40px`
  - Word spans carry entrance-animation inline styles (`opacity: 0.001; filter: blur(10px); transform: translateY(10px)`) — RUNTIME scroll-in animation, animates to visible.

- **Cards grid** `framer-8rrbdk` ("Testimonials Cards")
  - `display: grid; grid-template-columns: repeat(4, minmax(50px, 1fr)); grid-template-rows: repeat(1, min-content); grid-auto-rows: min-content`
  - `gap: 16px; justify-content: center; width: 100%; height: min-content; padding: 0`
  - 4 card instances, each wrapped in `<div class="ssr-variant">` → `<div class="framer-XXXX-container">` (`flex: none; place-self: start; width: 100%; height: auto; position: relative`). No `hidden-*` classes — all 4 cards render at every breakpoint.

### Flip-card component (scope `framer-oiibR`, one per card)

- **Card root** `framer-118v47e`, rendered variant class `framer-v-g4dh59` (`data-framer-name="Back Face"`)
  - authored size: `width: 283px; height: 340px` (inline `width: 100%` per instance → fills grid column; height stays 340px)
  - `display: flex; flex-flow: column; place-content: center space-between; align-items: center; padding: 0; position: relative; overflow: visible`
  - inline: `border-radius: 20px` (all corners)

- **Front Face** `framer-s9p36i` ("Front Face" — quote + author)
  - inline: `background-color: var(--token-e44374f3…, rgb(17, 17, 17))` (ink); `border-radius: 20px`
  - inline: `transform: perspective(1200px) rotateY(-180deg)` (in SSR "Back Face" variant state)
  - `z-index: 1; position: absolute; top: 0%; left: -0.176677%; width: 100%; height: 100%`
  - `display: flex; flex-flow: column; place-content: center space-between; align-items: center; padding: 20px`

- **Quote paragraph** `framer-xd6564` → **p** preset `framer-styles-preset-8qcqpn`:
  - `font-family: "Archivo", "Archivo Placeholder", sans-serif`
  - `font-size: 18px; font-weight: 400; line-height: 1.4em; letter-spacing: -0.04em`
  - color overridden inline to cream `rgb(250, 247, 243)`
  - wrap `width: 100%; white-space: pre-wrap`

- **Author row** `framer-wsdpjq` ("Author")
  - `display: flex; flex-flow: row; place-content: center flex-start; align-items: center; gap: 8px; width: 100%; padding: 0`
  - inline `background-color: rgba(255, 255, 255, 0)`

- **Avatar** `framer-1i87y9p`
  - `width: 50px; height: 50px (aspect-ratio: 1)`
  - inline `border-radius: 226px` (fully round)
  - img: `object-fit: cover; object-position: center; width/height: 100%`

- **Name & Role column** `framer-1ycyw98` — `flex-flow: column; flex: 1 0 0; align-items: flex-start; gap: 0; width: 1px`
  - **Name p** (`framer-npgsd9`) preset `framer-styles-preset-18hoqs7`: Archivo, `font-size: 16px; font-weight: 400; line-height: 1.4em; letter-spacing: -0.04em`, color inline cream `rgb(250, 247, 243)`; `white-space: pre`
  - **Role p** (`framer-mdr6kf`) preset `framer-styles-preset-1egr5bs`: Archivo, `font-size: 16px; font-weight: 300; line-height: 1.4em; letter-spacing: -0.04em`, color inline cream; `white-space: pre`

- **Back Face** `framer-z8fymm` ("Back Face" — logo side)
  - `backface-visibility: hidden` (authored CSS)
  - inline: `background-color: rgb(17, 17, 17)` (ink token); `border-radius: 20px`; `transform: perspective(1200px)` (i.e. rotateY(0) in SSR state)
  - `z-index: 1; position: absolute; top: 0%; left: -0.176677%; width: 100%; height: 100%`
  - `display: flex; flex-flow: column; place-content: center; align-items: center; gap: 10px; padding: 0`
  - variant override: `.framer-v-g4dh59 .framer-z8fymm { gap: 0 }`

- **Logo** `framer-16m8xcg` ("Logo")
  - `width: 60px; height: 60px (aspect-ratio: 1)`
  - img `object-fit: contain; object-position: center` (note: logo-3 img has intrinsic 196×160, still contained in 60×60 box)

### Flip mechanism

- Both faces are absolutely stacked, ink background, radius 20px. Back face has `backface-visibility: hidden`; faces are counter-rotated with `perspective(1200px) rotateY(±180deg)` inline transforms.
- SSR renders the variant named "Back Face" (`framer-v-g4dh59`): Front Face at `rotateY(-180deg)`, Back Face (logo) at `rotateY(0)`.
- **No transition/animation or `.hover` selector exists in the static CSS for this component** — the flip is driven by Framer's JS variant switching (spring animation) at runtime. Trigger (hover vs. scroll/appear) and spring timing: RUNTIME — verify live. (Note the front face's `backface-visibility` is also applied at runtime; only the back face has it in static CSS.)

## Text content (verbatim)

- Section title (h2): `Testimonials`
- Card 1 quote: `Templyo completely changed how I approach building sites in Framer. The templates are not just beautiful, they’re actually structured in a way that makes scaling so much easier.`
  - Name: `Yakoub Kashmiri` — Role: `Marketing Director`
- Card 2 quote: `I’ve tried dozens of Framer templates, but Templyo stands out. Everything feels intentional, from the layout to the smallest interactions.`
  - Name: `Daniel K.` — Role: `Indie Maker`
- Card 3 quote: `Templyo saved me weeks of work. I was able to launch my landing page in a day, and it still looks fully custom.`
  - Name: `Mark M.` — Role: `Startup Founder`
- Card 4 quote: `The quality is insane. Clean structure, smooth animations, and super easy to customize. It feels like a premium product from start to finish.`
  - Name: `Omar H.` — Role: `Frontend Developer`

## Assets

| Element | framerusercontent hash | Local path | img attrs |
|---|---|---|---|
| Card 1 avatar | kAftuUN9iRKwIt9M6RqZo9NS314.jpg | /images/author-1.jpg | 3840×5275, alt "man standing near balcony" |
| Card 2 avatar | HqoHkPp6dpJFdgMqUKIaAXmy7o.jpg | /images/author-2.jpg | 3220×3220, alt "grayscale photo of man" |
| Card 3 avatar | Y9KmJAQ4w53hsc4jJojfokLZ7D8.jpg | /images/author-3.jpg | 2662×3993, alt "man standing near white wall" |
| Card 4 avatar | HH8KrojyxZx6X20z1r13CSwiiWE.jpg | /images/author-4.jpg | 3648×3648, alt "man in black button-up shirt" |
| Card 1 back logo | MG7SSqT3AUbDDMeyGynYFWvAWI.png | /images/logo-1.png | 160×160 |
| Card 2 back logo | yceQCLz3chOtgu2oZRjmfEKjY.png | /images/logo-2.png | 160×160 |
| Card 3 back logo | gN85dqTeMmVvE57UMiHhgeL4P4.png | /images/logo-3.png | 196×160 |
| Card 4 back logo | WsYTUG4cqmLIU4lwbMUQX7FdOY.png | /images/logo-4.png | 160×160 |

Avatar `sizes`: 50px at all breakpoints.

## Tablet (810–1279px) overrides (for reference)

- Section padding: `100px 0 0`
- Container: `max-width: 900px; padding: 0 30px`
- Grid: `grid-template-columns: repeat(2, minmax(50px, 1fr))` (2×2)
- Title h2 (izeex): `font-size: 62px` (other props unchanged)
- Presets 8qcqpn/18hoqs7/1egr5bs: unchanged (18px / 16px / 16px)

## Phone (≤809px) overrides

- Section `framer-1nq91on`: `padding: 80px 0 0`
- Container `framer-1rv89an`: `gap: 40px; padding: 0 20px` (max-width from tablet rule does not apply at ≤809px; effective max-width 1180px, page width constrains)
- Grid `framer-8rrbdk`: `grid-template-columns: repeat(1, minmax(50px, 1fr))` — single column, all 4 cards stacked
- Title h2 (izeex): `font-size: 46px; font-weight: 600; line-height: 1em; letter-spacing: -0.02em` (size is the only change)
- Card, quote, name, role text presets: unchanged at phone (18px / 16px / 16px)
- Card height remains `340px`; width 100% of the single column
