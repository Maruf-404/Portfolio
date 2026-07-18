# Contact Section — Exact CSS Spec

## Section (`.framer-9u1bc5`, id `contact`)
- row flex centered; `padding: 120px 0` (both top+bottom). Tablet `100px 0`, phone `80px 0`.

## Container (`.framer-ahpriv`)
- row; `gap: 40px; max-width: 1180px; align-items: flex-start`; flex 1
- Tablet: max-w 900, padding 0 30px. Phone: `flex-direction: column; padding: 0 20px`.

## "Main" left column (`.framer-5siein`)
- column; flex 1; `justify-content: space-between; align-self: stretch; align-items: flex-start`
  (title block at top, social icons pinned at bottom)
- Phone: `flex: none; width: 100%; gap: 30px; justify-content: flex-start`

### "Title & Description" (`.framer-kilp2r`)
- column; gap 10px; width 100%
- **h2** `Let's talk.` — preset izeex: Archivo 76px w600 lh 1em ls -0.02em #111 (tablet 62, phone 46). Word-span entrance (blur 10).
- **p** — preset 8qcqpn: Archivo 18px w400 lh 1.4em ls -0.04em #111. Text: `Have a project or need help? Fill out the form, and we'll get back to you soon.` Word-span entrance (blur 6).

### "Social Media Icons" (`.framer-19nzzql`)
- row; `gap: 16px`
- Each button (`a.framer-1x1xzj3`): `40×40px; background: rgba(0,0,0,0.1) (black-10); border-radius: 8px; overflow: clip; display:flex center` — links: https://x.com/, https://www.instagram.com/, https://www.linkedin.com/, https://www.youtube.com/ (new tab)
- Icon: 20×20 stroke #111 (icons.tsx: XSocialIcon, InstagramIcon, LinkedInIcon, YouTubeIcon)
- **Rolling hover**: icon copy A at center (`top:50%; left:50%; translate(-50%,-50%)`), copy B waiting below (`bottom:-20px; left:50%; translateX(-50%)`). Hover: A → `top:-20px` (flies up out), B → `top:50%` (slides in). Spring ~0.3s.
- Entrance: each button opacity 0 + ty 10 → in, staggered.

## Form card (`form.framer-1rwmlp9`) — right column
- `background: #111; border-radius: 16px; padding: 16px; gap: 20px; max-width: 500px; flex: 1`; column
- Phone: `max-width: unset; width: 100%; flex: none`
- Entrance: opacity 0 + ty 20 → in.

### Labels (3× `label`): column, `gap: 8px; width: 100%`
- Label text p — preset 18hoqs7: Archivo 16px w400 lh 1.4em ls -0.04em, color cream #faf7f3. Texts: `Name`, `Email`, `Your Project`

### Text inputs (Name, Email)
- wrapper `height: 44px; width: 100%`; `border-radius: 12px; border: 1px solid rgba(250,247,243,0.3) (#faf7f34d)`
- input: transparent bg; `padding: 0 12px`; Archivo 16px w400 lh 1.2em ls 0; color cream; placeholder color rgba(250,247,243,0.5) (#faf7f380)
- placeholders: `Enter your name`, `Enter your email`; types text/email, required
- **Focus**: border-color → #faf7f3 (full cream); `transition: all .2s cubic-bezier(.44,0,.56,1)`

### Textarea (Your Project)
- same border/radius/colors; `min-height: 140px; padding: 12px; resize: vertical`; placeholder `Tell us about your project`

### Submit button (`button.framer-1bc1d27`)
- `width: 100%; height: 44px; background: #faf7f3 (cream); border-radius: 8px; cursor: pointer`; centered flex
- inner text `Submit`: Archivo 16px w500 ls -0.02em lh 1.2em, color #111 (default text color)
- **Rolling-text hover** per letter (text-shadow copy 19.2px below, letters translateY(-19.2px) staggered)
- content padding 8px 16px, overflow hidden
