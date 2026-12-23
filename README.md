# Simone Gatto: personal website

**Machine Learning Engineer** at NTT DATA Gov & Tech, building NLP, RAG and Document AI pipelines.
Live at **[justsimo.github.io](https://justsimo.github.io)**.

The site is a system restore: a blue error screen straightens up as you scroll, fills the page and becomes the
manifesto; the header shows the phase and the progress, and at 100% only the QR code is left. Selawik (the open
equivalent of Segoe UI) and JetBrains Mono, one accent colour, native CSS scroll-driven animations, no framework,
no third-party requests, no cookies.

## Structure
```text
index.html        portfolio (one page, sections linked from the menu)
scan.html         landing page of the QR code (noindex)
privacy.html      privacy notice
404.html          not-found page
cv.pdf            CV
css/site.css      the only stylesheet; tokens from DESIGN.md
js/menu.js        closes the mobile menu after a choice (the site works without JS)
fonts/            Selawik and JetBrains Mono WOFF2 + licences
media/            image plan (piano.json), originals and generated AVIF/WebP/JPG
images/           QR code, legacy favicon
DESIGN.md         design tokens and rules (Google DESIGN.md format)
budget.json       weight budget and allowed third parties (none)
robots.txt, sitemap.xml, llms.txt
```

## Editing
- **Text:** edit `index.html` directly. Every section opens with its stop code (`WORK_IN_PRODUCTION`, …) and an H2.
- **Images:** put the original in `media/originali/<slot>.jpg`, then run `wm media genera .` from the
  [website-maker](https://github.com/justsimo/website-maker) kit and paste `media/snippet/<slot>.html`.
- **CV:** replace `cv.pdf` (same name).
- **Checks:** `wm qa .` must exit with 0 before publishing (also run by `.github/workflows/qa.yml`).

## Run locally
Any static server, e.g. `python3 -m http.server` in this folder.

## Licences
Code: [MIT](LICENSE). Selawik: SIL Open Font License 1.1 (`fonts/OFL.txt`). JetBrains Mono: Apache 2.0 (`fonts/JetBrainsMono-LICENSE.txt`).
Personal content (text, photo, CV, research references, visual identity) belongs to Simone Gatto and is not covered by the MIT licence.
