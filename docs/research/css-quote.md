# Quote Section — Exact CSS Spec

Source: `docs/research/raw/index.html` (Framer export). Section: `<section class="framer-lcc4ld" data-framer-name="Quote Section">`.
Page scope class: `.framer-C6ykL`. Tokens: `--token-e44374f3…` = ink `rgb(17, 17, 17)` (lit words), `--token-050a7e9f…` = black-10 `rgba(0, 0, 0, 0.1)` (dim words).

## Element hierarchy (desktop ≥1280px base)

- **`section` "Quote Section"** (`.framer-lcc4ld`)
  - `display: flex; flex-flow: column`
  - `place-content: center; align-items: center`
  - `gap: 10px`
  - `width: 100%; height: min-content`
  - `padding: 0; overflow: visible; position: relative`

- **"Container"** (`.framer-1q6ictt`) — the scroll-length wrapper
  - `z-index: 1`
  - `display: flex; flex-flow: column`
  - `place-content: center flex-start; align-items: center`
  - `gap: 0`
  - `width: 100%; max-width: 1180px`
  - **`height: 150vh`** — provides the scroll distance that drives the word-lighting effect
  - `padding: 0; overflow: visible; position: relative`

- **"Content"** (`.framer-108im8w`) — the sticky viewport-filling inner
  - `z-index: 1`
  - `display: flex; flex-flow: row`
  - `place-content: center; align-items: center`
  - `gap: 10px`
  - `width: 100%; height: 100vh`
  - **`position: sticky; top: 0`**
  - `overflow: hidden`

- **Code-component container** (`.framer-7opu6l-container`, `data-code-component-plugin-id="84d4c1"`)
  - `z-index: 1; flex: 1 0 0; width: 1px`
  - `max-width: 840px` (desktop)
  - `height: auto; position: relative`
  - Contains 3 `ssr-variant` copies of the quote (one per breakpoint, toggled by `hidden-*` classes):
    - `.hidden-1y5deqo` = hidden on desktop (≥1280px)
    - `.hidden-1gqtqv1` = hidden on tablet (810–1279.98px)
    - `.hidden-eh3b30` = hidden on phone (≤809.98px)
    - Desktop copy carries `hidden-1gqtqv1 hidden-eh3b30`; tablet copy `hidden-1y5deqo hidden-eh3b30`; phone copy `hidden-1gqtqv1 hidden-1y5deqo`

- **Quote text wrapper** (inline-styled `div` inside each ssr-variant)
  - `max-width: 100%; width: 100%; position: relative; display: block`
  - `padding: 0; border-radius: 0; opacity: 1; z-index: -1; overflow: visible`
  - `cursor: default; user-select: text`
  - `font-family: "Archivo", "Archivo Placeholder", sans-serif`
  - **`font-size: 36px`** (desktop) · `30px` (tablet) · `24px` (phone)
  - `font-style: normal; font-weight: 500`
  - `letter-spacing: -0.02em; line-height: 1.2em`
  - `text-align: center`

- **Per-word `span`s** — every word is its own span:
  - `display: inline-block`
  - `margin-right: 0.25em` (word spacing — no literal spaces between spans)
  - `text-transform: none; text-decoration: none`
  - **`transition: color 0.3s linear; will-change: color`**
  - **Dim (unread) color:** `var(--token-050a7e9f…, rgba(0, 0, 0, 0.1))`
  - **Lit (read) color:** `var(--token-e44374f3…, rgb(17, 17, 17))`
  - SSR state: only the first word (`From`) is lit; all remaining words are dim. Words light up progressively as the user scrolls through the 150vh container — the color swap itself is driven by JS (Framer code component `84d4c1`) — **RUNTIME — verify live** (scroll-progress → word index mapping); the 0.3s linear color transition is authored CSS as above.

## Text content (verbatim)

Full quote (28 word-spans, joined with spaces):

`From idea to launch. Clean, scalable digital products built to move fast, stay simple, and perform in real-world use, driven by clarity, structured systems, and intentional design.`

## Assets

- None (pure text section).

## Tablet (810–1279px) overrides

- `.framer-1q6ictt` (Container): `padding: 0 30px`
- `.framer-7opu6l-container`: `max-width: 680px`
- Quote wrapper: `font-size: 30px` (weight 500, -0.02em, 1.2em unchanged)

## Phone (≤809px) overrides

- `.framer-1q6ictt` (Container): `padding: 0 20px` (height stays `150vh`)
- `.framer-108im8w` (Content): `flex-direction: column; overflow: visible` (stays `position: sticky; top: 0; height: 100vh`)
- `.framer-7opu6l-container`: `flex: none; width: 100%; max-width: 540px`
- Quote wrapper: `font-size: 24px` (all other text properties unchanged)
