---
version: alpha
name: justsimo
description: "A personal site drawn with the 420 squares of its own QR code. One blue ink on pale paper, swapped once for a blue screen. The code breaks apart as you scroll, the same squares draw every picture, and at the end they are a QR code again."
colors:
  primary: "#1238c4"
  on-primary: "#f3f6fb"
  neutral: "#f3f6fb"
  focus: "#1238c4"
fluid:
  display: 2.45rem
  heading: 2.3rem
  title: 1.9rem
  small-title: 1.4rem
  lead: 1.125rem
  body: 1.0625rem
typography:
  display:
    fontFamily: Archivo
    fontSize: 4.3rem
    fontWeight: 640
    lineHeight: 0.98
    letterSpacing: -0.035em
  heading:
    fontFamily: Archivo
    fontSize: 5rem
    fontWeight: 640
    lineHeight: 0.98
    letterSpacing: -0.035em
  title:
    fontFamily: Archivo
    fontSize: 3.2rem
    fontWeight: 640
    lineHeight: 1
    letterSpacing: -0.035em
  small-title:
    fontFamily: Archivo
    fontSize: 1.75rem
    fontWeight: 640
    lineHeight: 1.1
    letterSpacing: -0.025em
  lead:
    fontFamily: Archivo
    fontSize: 1.3rem
    fontWeight: 400
    lineHeight: 1.48
  body:
    fontFamily: Archivo
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.55
rounded:
  base: 0px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 4rem
  xl: 7rem
motion:
  ui:
    duration: 160ms
    timingFunction: "cubic-bezier(.22, 1, .36, 1)"
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  screen:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.lead}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.base}"
    height: 48px
  focus-ring:
    textColor: "{colors.focus}"
---

# DESIGN.md: justsimo

> Direction A, "420 squares", chosen by Simone on 23 December 2026. This file is the only source of colours, type and spacing:
> `wm design css DESIGN.md css/token.css` writes the CSS variables.

## Overview
The QR code of the first version of the site has 420 dark modules. They are the only drawing material here: scrolling takes the code
apart, and the same squares become the blue screen's smile, a training set that can forget, the projects, ten years of months,
a portrait, and the QR code again. **Signature move:** squares flying from one figure to the next, on a 2D canvas driven by scroll.
Every figure is also an SVG in the HTML, which is what people see without JavaScript, with reduced motion, with forced colours and in print.

## Colors
One ink, `primary`, on one paper, `neutral` (contrast 8.1:1). Blue comes from the original blue screen; the pair is swapped only in the
screen sections. No third colour: the portrait is the one full-colour thing on the site.

## Typography
Archivo (SIL OFL 1.1), one variable file limited to width 100-112 and weight 400-700. Titles use width 112, close in proportion to the squares.

## Layout
Full width with fluid margins. Hero: text left, code right. Projects: a pinned figure beside the text, then four small ones side by side.
On phones the figure sits above its text. Text measure stays under 62 characters.

## Shapes
Squares, radius 0, no shadows, no borders except the rules of the closing list.

## Motion & Micro-interaction
Only the squares move. In flight they shrink near text, so they never cover it. Figures hold still while they are being read.
`prefers-reduced-motion: reduce` shows the still page.

## Voice & Content Strategy
English, first person, dry and precise. Every fact comes from the original site or from Simone. No slogans, no emoji.

## Do's and Don'ts
- Do: draw new figures in `tools/figures.mjs`, with 420 squares at most, from something true about the subject.
- Don't: add colours, icons, cards, shadows, or a second kind of movement.
