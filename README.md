# Simone Gatto: personal website

**Machine Learning Engineer** at NTT DATA Gov & Tech, building NLP, RAG and Document AI pipelines.
Live at **[justsimo.github.io](https://justsimo.github.io)**.

The QR code of the first version of this site has 420 dark squares. Scrolling takes the code apart, and the same squares draw
everything else: the blue screen's smile, a training set that can forget 40 examples, the projects, ten years of work at one square
a month, a portrait, and finally the QR code again. One ink, one typeface, no framework, no third-party requests, no cookies.

## Structure
```text
index.html          the whole portfolio
scan.html           landing page of the QR code (noindex)
privacy.html        privacy notice
404.html            not-found page
cv.pdf              CV
css/token.css       generated from DESIGN.md, do not edit
css/site.css        layout and components
js/squares.js       flies the squares on a canvas; without it the figures are still SVGs
tools/figures.mjs   draws the figures and writes them into the HTML pages
fonts/              Archivo (SIL OFL 1.1), one variable file, and its licence
media/              portrait and Open Graph image
DESIGN.md           colours, type, spacing and rules
budget.json         weight budget and allowed third parties (none)
```

## Editing
- **Text:** edit `index.html` directly.
- **A figure or a date in the timeline:** edit `tools/figures.mjs`, then run `node tools/figures.mjs`. The label is in `index.html`.
- **Colours and type:** edit `DESIGN.md`, then `wm design css DESIGN.md css/token.css`
  ([website-maker](https://github.com/justsimo/website-maker) kit).
- **Current job:** its row gains one square a month by itself, from January 2027 on.
- **CV:** replace `cv.pdf`.

## Checks
```bash
wm qa .
```
The same check runs on every pull request (`.github/workflows/qa.yml`).

## Run locally
Any static server, e.g. `python3 -m http.server` in this folder.

## Licences
Code: [MIT](LICENSE). Archivo: SIL Open Font License 1.1 (`fonts/Archivo-OFL.txt`).
Personal content (text, photo, CV, research references, visual identity) belongs to Simone Gatto and is not covered by the MIT licence.
