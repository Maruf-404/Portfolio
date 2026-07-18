# Page Topology — majd-portfolio.framer.website

Single-page portfolio ("Majd" — software engineer). Framer-built, Archivo font, warm off-white bg `rgb(250,247,243)`, near-black ink `~rgb(20,20,20)`. Total height ~7038px @1183vw (tablet range) / similar at desktop.

## Breakpoints (from published Framer CSS)
- **Phone:** ≤ 809px
- **Tablet:** 810–1279px
- **Desktop:** ≥ 1280px  (base CSS; tablet/phone are max-width overrides)

## Global overlays (fixed)
1. **Navigation pill** — fixed top-center, `top:30px`, black pill 320×60 (logo "Majd" left, "..." button right). **Hover on the "..." opens** a 320×259 dropdown panel (same black rounded container grows downward) with stacked cream pill links: About Me → `#bio-section`, Services → `#services`, Projects → `/work`, Contact → `#contact`. "..." becomes "✕" when open. Framer variant names: Closed/Opened.
2. Framer badges bottom-right ("Use for Free", "More Templates", "Made in Framer") — **EXCLUDED from clone** (platform overlay, not site content).

## Flow sections (top → bottom, data-framer-name)
| # | Section | Height(px@tablet) | Interaction model |
|---|---------|-------------------|-------------------|
| 1 | **Hero Section** (inside "Hero & Bio Sections" wrapper w/ "Sticky Avatar Wrap") | ~683 (100vh) | Entrance animations; sticky avatar with **Avatar-Front (dark) / Avatar-Back (red)** stacked portraits; 3D star + lightning decorations; giant "SOFTWARE ENGINEER"; ©2026 bottom-left; /CREATING SINCE 2020 bottom-right |
| 2 | **Bio Section** (same wrapper) | ~683 | "Hey!" heading; left col: "I'm Majd, a builder based in Syria…"; right col: 2 paragraphs + "Get Started ↗"; avatar remains sticky between hero/bio |
| 3 | **Quote Section** | 1025 | **Scroll-driven word-by-word text reveal** — sticky centered quote, words transition light-gray → black progressively with scroll ("From idea to launch. Clean, scalable digital products…") |
| 4 | **Services Section** | 664 | "Services" title; rows: service name left, category tags right ("UI Dev • Responsive Layouts • Web Performance"), hairline dividers. Names seen: Frontend Development, Product Consulting (+ more above) |
| 5 | **Projects Section** | 1292 | "Featured Projects" + "View All Work ↗"; 2×2 grid of project cards: Damas (Agency Framer Template), Najm (SaaS), Kavi (AI), PostWing (Social Media Scheduler) |
| 6 | **Testimonials Section** (1) | 596 | "Testimonials" title; 2-col dark cards: quote + avatar/name/role. Cards have **Front Face / Back Face** (3D flip revealing logo) |
| 7 | **Testimonials Section** (2 = Thoughts/Blog) | 716 | "Thoughts" title; 2-col dark photo cards (blog posts w/ date, title, description) + dark CTA card "See how we shape…explore our blog" + "View All Work ↗". Entrance: blur-in |
| 8 | **Contact Section** | 695 | "Let's talk." + paragraph; social icon buttons (X, Instagram, LinkedIn, YouTube); dark form card (Name, Email, Your Project textarea, cream Submit button) |
| 9 | **Footer** (dark) | ~684+78 | Headline "Scaling Startups for Growth."; /Quick links (cream pill buttons: Home, About Me, Services, Works, Contact); /Contact (Mejed@Templyo.io); giant faded "MAJD" watermark |

## Page-level notes
- **Lenis smooth scroll** active (`.lenis` on html) — must replicate scroll feel.
- Background/foreground: subtle noise/grain texture overlay on body (visible in screenshots).
- Blog cards, project cards, avatars: rounded ~16-24px corners.
- Anchor ids: `#hero-section`, `#bio-section`, `#services`, `#contact` (+ /work page link — clone as dead link or #).
- Framer badges excluded.
