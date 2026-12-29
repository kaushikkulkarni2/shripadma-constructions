# श्रीपद्म कन्स्ट्रक्शन (Shripadma Constructions)

Static, responsive Marathi website for **श्रीपद्म कन्स्ट्रक्शन**, Ishwarpur, Sangli, Maharashtra. Built with plain HTML, CSS, and vanilla JavaScript—no frameworks, no build step, and self-hosted fonts and images so it opens directly via `index.html` or deploys to any static host.

## Project Structure

- `index.html` — Semantic Marathi HTML (`lang="mr"`), SEO meta tags, Open Graph, `LocalBusiness` JSON-LD
- `css/styles.css` — Design tokens from `stitch_/design_system.md` and mobile-first responsive layout
- `css/fonts.css` — Self-hosted `@font-face` rules for `Mukta` and `Noto Sans Devanagari`
- `js/main.js` — Header scroll shrink, mobile drawer, active nav highlight, scroll reveal, counters, gallery filter, keyboard-accessible lightbox, before/after slider, cost calculator, swipeable testimonials, and WhatsApp form validation
- `assets/images/` — Local optimized JPEG images
- `assets/icons/favicon.svg` — Brand SVG favicon
- `assets/fonts/` — Self-hosted `.woff2` font files
- `robots.txt`, `sitemap.xml` — Search engine crawl files

## Placeholders to Replace

Before going live with final business data, review and update these placeholders in `index.html` and `assets/images/`:

1. **Animated Counters** (`#about` section in `index.html`):
   - `120+` (`पूर्ण प्रकल्प`) — `data-target="120"`
   - `250+` (`समाधानी ग्राहक`) — `data-target="250"`
   - `15+` (`वर्षांचा अनुभव`) — `data-target="15"`
2. **Project Gallery Photos** (`#projects` section in `index.html` and `assets/images/`):
   - `assets/images/hero-home.jpg` (Hero showcase)
   - `assets/images/project-construction.jpg` (`ईश्वरपूर येथील दुमजली निवासस्थान`)
   - `assets/images/project-plastering.jpg` (`मजबूत प्लास्टर व बांधकाम काम`)
   - `assets/images/project-plumbing.jpg` (`आधुनिक सीपीव्हीसी प्लंबिंग फिटिंग`)
   - `assets/images/project-electrical.jpg` (`सुरक्षित वायरिंग व एमसीबी पॅनेल`)
   - `assets/images/painting-after.jpg` (`बाहेरील व आतील आकर्षक रंगकाम` & Before/After "नंतर")
   - `assets/images/painting-before.jpg` (Before/After "पूर्वी")
3. **Testimonials** (`#testimonial-slides` in `index.html`):
   - `सुभाष पाटील` (ईश्वरपूर, सांगली)
   - `मनीषा कुलकर्णी` (आष्टा रोड, ईश्वरपूर)
   - `प्रकाश जाधव` (पेठ नाका, सांगली)
4. **Cost Calculator Rates** (`#calc-rate` in `index.html`):
   - `1650`, `1950`, `2300`, `35` (per sq. ft. rates)

## How to Edit Content

- **Text & Marathi Copy**: Edit `index.html` directly in any text editor.
- **Colors, Fonts & Spacing**: Update the CSS custom properties at the top of `css/styles.css`.
- **Phone / WhatsApp Number**: All phone and WhatsApp links currently point to `https://wa.me/918087643205?text=Hi` with visible number `8087643205`. Update both `index.html` and `data-whatsapp-submit="918087643205"` on `#quote-form` if the number changes.
- **Switching Contact Form to Formspree**:
  1. On `<form id="quote-form">` in `index.html`, set `action="https://formspree.io/f/YOUR_FORM_ID"`.
  2. Remove the `data-whatsapp-submit="918087643205"` attribute so valid submissions POST directly to Formspree instead of opening WhatsApp.

## Deployment

No build step is required. Upload the root folder (excluding `stitch_/` if desired) to any static host:

- **Netlify**: Drag and drop the folder into Netlify Drop, or connect the repository with publish directory `.`.
- **GitHub Pages**: Push to a repository and enable **Settings → Pages → Deploy from a branch** (`main`, `/ (root)`).
- **Vercel**: Run `vercel` in the project root with no framework preset.
