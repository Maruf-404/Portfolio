# Behaviors — majd-portfolio.framer.website

## Global
- **Lenis smooth scroll** (`.lenis` classes on `<html>`). Install `lenis` npm package for the clone.
- **Fixed nav pill** top-center (`top:30px`), stays identical appearance at all scroll positions (no shrink/shadow change observed).
- **Framer entrance animations** on most sections: elements animate in on viewport entry (fade + translate-y up; Thoughts cards use blur-in: blur(10px)→0 + opacity). Once-only (do not re-trigger).
- Renderer-heavy page (WebGL-ish 3D PNGs are static images, no canvas found; 0 videos).

## Navigation (hover-driven, NOT click)
- **Trigger:** mouse enter on the "..." button (right side of pill).
- Closed: black pill 320×60, radius ~20px, logo "Majd" + light-gray rounded-square "..." button (44×36).
- Opened: same container animates to 320×259 panel; "..." morphs to "✕"; 4 stacked cream pill links (About Me, Services, Projects, Contact) slide/fade in.
- Close: click "✕". (Hover-out alone did not close in testing.)
- Nav links have a **rolling-text hover effect** (text slides up, duplicate slides in from below — Framer "rolling text" pattern, 0.3-0.4s ease). Also used on "Use for Free"/"More Templates" badges (excluded) and likely footer links.

## Hero avatar (two stacked images)
- Framer names: "Sticky Avatar Wrap" > "Sticky Container" > "Avatar Wrap" > "Avatar - Back" (red-bg portrait) + "Avatar - Front" (dark portrait).
- Front (dark) shows initially; red back revealed after interaction — exact trigger TBD during extraction (hover on avatar OR scroll progress). MUST determine before building hero. NOTE: avatar container is sticky across Hero + Bio sections (persists while scrolling from hero into bio).

## Quote section (scroll-driven text scrub)
- **INTERACTION MODEL: scroll-driven.** Section is 1025px tall; inner quote block is sticky/centered. As the user scrolls through, words change color light-gray → black one-by-one (opacity/color scrub tied to scroll progress). At section start all words gray except first ("From"); by section end all black.

## Testimonial cards
- Front Face: dark card `~rgb(20,20,20)`, quote text top, avatar+name+role bottom.
- Back Face: dark card with centered white client logo.
- **Flip:** 3D Y-rotation flip revealing back (observed mid-scroll: back faces visible during entrance). Trigger TBD (hover flip most likely; verify during extraction).

## Hovers observed
- Nav links / footer quick-link pills: rolling-text effect.
- "..." button: bg lightens (cream → white-ish).
- Buttons ("Get Started ↗", "View All Work ↗"): arrow button circle — hover state TBD during extraction.
- Project cards: hover state TBD during extraction (check scale/overlay).

## Responsive
- Desktop ≥1280 (base CSS), Tablet 810–1279, Phone ≤809.
- Tablet vs Desktop: hero title smaller (120px vs ~fills-width larger), avatar smaller; layouts otherwise similar 2-col.
- Phone: TBD — extract per-section from max-width:809 media rules (window resize unavailable in this environment; verify visually during QA if possible).

## Extraction environment note
- Viewport during extraction = 1183×558 CSS px (Windows 125% scaling; window resize + zoom shortcuts unavailable). Desktop variant FORCED by neutralizing `(max-width: 1279|809)` media rules in-page (`window.__disabledRules` holds originals). Computed desktop values are correct for fixed props (font-size, padding, gap, radius, colors); fluid widths reflect 1183px viewport — prefer authored fractions/max-widths.
- Screenshot px = CSS px × 1.325.
