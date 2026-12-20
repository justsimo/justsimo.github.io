---
version: alpha
name: justsimo.github.io
description: "Simone Gatto's portfolio as a faithful Windows 10 stop screen: one blue, white ink, one typeface, left-aligned text and a progress counter that the browser computes from the scroll. It reads like a crash report about a person: calm, dry, a little funny, never a template."
colors:
  blue: "#0074cf"                    # page, everywhere; white on it is 4.77:1
  ink: "#ffffff"                     # all text, solid button fill, focus ring
  rule: "rgb(255 255 255 / .4)"      # lines only, never text
typography:
  family: "Stopcode Sans (latin subset of Selawik, SIL OFL), fallback Segoe UI, system-ui"
  face:
    fontSize: "clamp(5.5rem, 3.5rem + 7vw, 10rem)"
    fontWeight: 300
  h1:
    fontSize: "clamp(2.2rem, 1.5rem + 3.1vw, 4.2rem)"
    fontWeight: 300
  h2:
    fontSize: "clamp(2rem, 1.5rem + 2.2vw, 3.4rem)"
    fontWeight: 300
  h3:
    fontSize: "clamp(1.25rem, 1.15rem + .45vw, 1.5rem)"
    fontWeight: 300                  # 350 for item titles in projects, career and people
  lead:
    fontSize: "clamp(1.25rem, 1.12rem + .6vw, 1.6rem)"
    fontWeight: 300
  body:
    fontSize: "clamp(1rem, .96rem + .2vw, 1.125rem)"
    fontWeight: 350
  small:
    fontSize: ".875rem"
  strong:
    fontWeight: 600
rounded:
  base: 0px
spacing:
  unit: 8px
  scale: [8, 16, 24, 32, 48, 64, 96, 128]
  gutter: "clamp(1.25rem, 9vw, 10rem)"
  measure: 62ch
  page: 74rem
motion:
  easeOut: "cubic-bezier(.23, 1, .32, 1)"
  fast: 140ms
  base: 200ms
components:
  button:
    border: "1px solid ink"
    minHeight: 48px
    radius: base
    active: "scale .97"
  button-solid:
    background: ink
    color: blue
---

# DESIGN.md — justsimo.github.io

> Design system of the site, in the DESIGN.md format read by AI agents. Source of truth for the direction:
> `projects/justsimo/direction.md` and `ricostruzione.md` in the website-maker kit. Change both together.
> The tokens above mirror `css/site.css` (`@layer tokens`): if they disagree, the CSS wins and this file is fixed.

## Overview
Archetype: the Windows 10 blue screen of death, taken all the way ("BSOD fino in fondo"). Rejected: a generic dark developer portfolio with cards and gradients.
Audience: recruiters and engineering leads looking for an AI/ML engineer (NLP, RAG, Document AI), plus researchers arriving from the Machine Unlearning paper.
Three words: precise, ironic, credible.

## Signature move
**"% complete" computed by the browser.** The hero shows `0% complete`; as you scroll, an integer `@property --pct` animated on `animation-timeline: scroll(root)` drives a CSS counter, so the number climbs to 100% at the footer with no JS. After the hero a fixed status strip at the bottom repeats it.
It repeats in small form as the **stop code** at the end of every section ("Stop code: RESEARCH_PEER_REVIEWED"), typed in with `view()` + `steps()`.
Fallbacks: without scroll timelines `js/site.js` updates the counter on scroll; with reduced motion stop codes are simply shown.

## Colors
- `blue` is the only background, on every page including `scan.html` and `404.html`. It is the real stop-screen blue darkened one step so white text passes AA (4.77:1).
- `ink` is all text, the solid button, the focus ring and the QR background.
- `rule` is only for lines in the projects list and the footer. Never use it for text: it fails contrast.
- No second accent, no gradients, no grey text. Hierarchy comes from size and weight, not colour.

## Typography
One family. Weight 300 for the face, headings and lead, 350 for body, 600 for labels and buttons. Sentence case everywhere: no all-caps labels, no monospace (the real BSOD uses neither). `text-wrap: balance` on headings, `pretty` on paragraphs, lines capped at 62ch.

## Layout
Everything is left-aligned at about 10% from the left edge, like the real stop screen; nothing is centred. One column with a 74rem cap; two columns only where the content is a pair (text + portrait, label + value in `dl.facts`). Sections are separated by space, not boxes.

## Elevation & Depth
Flat. No shadows, no cards, no blur. Depth comes only from spacing and the fixed bar and status strip, which have a solid blue background so they never sit on top of text.

## Shapes
Square corners everywhere (radius 0). Borders are 1px white. The only icons are the `:)` face and the `+` of the project rows, both typographic.

## Images & Media
Three images only, planned in `projects/justsimo/media-piano.json`: the portrait (AVIF/WebP 320/640, grayscale with a luminosity blend so it turns blue), the 1-bit QR to `scan.html`, and the 1200x630 Open Graph card. Projects have no thumbnails on purpose: they are a list of processes.

## Motion
One orchestrated moment (the counter) plus responses to the user: Restart wipes the screen with a stepped View Transition, opening a project eases in over 200ms, the menu popover uses `@starting-style`, the `:)` travels between pages with a cross-document view transition. Durations 140 to 200ms, strong ease-out. Nothing loops, nothing moves on load. `prefers-reduced-motion: reduce` removes every animation except instant state changes.

## Components
- **Bar**: name on the left, inline nav at 60rem and up, Popover menu below. The link of the section in view gets `aria-current="location"` (underlined).
- **Buttons**: outline and solid; hover inverts, only on devices with a fine pointer; active scales to .97; min height 48px.
- **Links**: underlined, thicker underline on hover.
- **Projects**: an exclusive `<details name="project">` accordion with name, one-line description, area and `+`.
- **Facts**: `dl` with label and value side by side, stacked under 30rem (36rem for Tools) via container queries.
- **Restart**: the contact section; the button scrolls to the top and focuses the H1.

## Accessibility & Devices
WCAG 2.2 AA is non-negotiable: contrast 4.77:1 for all text, 2px white focus ring offset 4px and never covered by the bar (`scroll-padding`), targets at least 24px (buttons 48px), skip link, reflow at 320px with no horizontal scroll, keyboard-complete accordion and menu, print stylesheet. All content is in the served HTML and works without JS.

## Voice & Copy
English, first person, short sentences. The BSOD joke frames the page ("Your PC ran into Simone Gatto"), the content underneath is plain and factual. Answer first: each H2 is descriptive and the first paragraph answers it. Never invent facts, numbers or clients. Avoid: "passionate", "cutting-edge", "leverage", "seamless", rhetorical triplets.

## Do's and Don'ts
- Do: keep every section ending with a stop code in SCREAMING_SNAKE_CASE that summarises it.
- Do: keep one blue, one ink, one family.
- Don't: small monospace or all-caps eyebrows, middle-dot meta strings, numbered markers that are not a sequence, hairlines around everything, cards, glow, gradient text, centred hero.
- Don't: add scroll effects beyond the counter and the stop codes.

## Agent Prompt Guide
1. New section: an H2 that answers a question, one lead paragraph, content as real HTML (`dl`, `ol`, `details`), ending with `<p class="stopcode" aria-hidden="true">Stop code: <span>NAME</span></p>`.
2. Use only the tokens in `@layer tokens`; put new rules in `@layer components` and any motion in `@layer motion` behind `prefers-reduced-motion: no-preference`.
3. Before finishing, run the kit's `qa-tecnica.sh`: zero errors, Lighthouse 100, reflow 0px.
