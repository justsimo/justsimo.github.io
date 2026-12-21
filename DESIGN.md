---
version: alpha
name: justsimo
description: "Portfolio di un ingegnere ML costruito come un ripristino di sistema: uno schermo blu di errore, oggetto vero con luce e profondità, si raddrizza, diventa la pagina e guida la lettura fino al 100%, dove resta il QR. Scuro, un solo accento, Selawik per la voce e un mono per il sistema."
colors:
  primary: "#ecf0f5"
  on-primary: "#06090f"
  neutral: "#06090f"
  surface: "#0c121c"
  muted: "#9aa4b3"
  tertiary: "#5cb0ff"
  on-tertiary: "#06090f"
  screen: "#0a6cd1"
  screen-deep: "#064b94"
  on-screen: "#ffffff"
typography:
  display:
    fontFamily: Selawik
    fontSize: 6.2rem
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: -0.02em
  manifesto:
    fontFamily: Selawik
    fontSize: 4.6rem
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: -0.02em
  heading:
    fontFamily: Selawik
    fontSize: 4.4rem
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: -0.02em
  body:
    fontFamily: Selawik
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  code:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.14em
  label:
    fontFamily: Selawik
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.2
rounded:
  sm: 8px
  md: 14px
  lg: 22px
  full: 999px
spacing:
  unit: 8px
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
motion:
  ui:
    duration: 200ms
    timingFunction: "cubic-bezier(.16, 1, .3, 1)"
  scene:
    duration: 900ms
    timingFunction: "cubic-bezier(.16, 1, .3, 1)"
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.lg}"
  screen:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.on-screen}"
    rounded: "{rounded.md}"
  manifesto:
    backgroundColor: "{colors.screen-deep}"
    textColor: "{colors.on-screen}"
    typography: "{typography.manifesto}"
  stop-code:
    textColor: "{colors.tertiary}"
    typography: "{typography.code}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: 48px
  button-hover:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
  fix-word:
    textColor: "{colors.tertiary}"
  caption:
    textColor: "{colors.muted}"
---

# DESIGN.md: justsimo

> Generato da `projects/justsimo/direction.md` del kit website-maker (direzione C "Errore risolto", v2 "Ripristino",
> approvata da Simone il 21/12/2026 sul prototipo in movimento). Ogni modifica al sito usa solo questi token.

## Overview
Una sola metafora che fa da meccanismo: il sito è un **ripristino di sistema**. Si arriva su uno schermo blu (oggetto
inclinato con luce e riflesso), che scorrendo si raddrizza e riempie la pagina; dentro c'è il manifesto. L'intestazione
mostra la fase (`04 / 08 · Research`) e la percentuale; al 100% resta solo il QR, grande e centrato.
Tre aggettivi: preciso, asciutto, autoironico.
**Firma tipografica:** in ogni titolo una parola sbagliata si barra e arriva quella giusta in accento
("work ~~on demo day~~ next month", "models to ~~remember~~ forget"). La parola barrata è `aria-hidden`.

## Colors
- `neutral` notte `#06090f`, `surface` `#0c121c`: fondo e schede.
- `primary` `#ecf0f5` (17,6:1), `muted` `#9aa4b3` (8,2:1): testo.
- `tertiary` `#5cb0ff` (8,6:1): **unico accento** dell'interfaccia (codici, parola corretta, avanzamento, focus).
- `screen` `#0a6cd1` e `screen-deep` `#064b94`: solo nell'oggetto schermo, nel manifesto e nella cornice del QR.
  Sul manifesto le parole "spente" sono bianche al 50% (3,35:1, testo ≥ 32 px).

## Typography
**Selawik** (SIL OFL 1.1), il carattere della schermata blu: Light 300 per display e titoli, Regular 400 per il testo,
Semibold 600 per bottoni ed enfasi. **JetBrains Mono** (sottoinsieme ASCII, 5 KB) per la voce del sistema: stop code,
fasi, date del log, etichette. Display `clamp(2.8rem, 1rem + 5.6vw, 6.2rem)`, titoli `clamp(2.2rem, 1.2rem + 3.6vw, 4.4rem)`.

## Layout
Contenitore 84rem, margini `clamp(1.25rem, 4vw, 4rem)`. Hero 60/40 (testo, schermo); testate asimmetriche (titolo
a sinistra, lead a destra). Ritmo: scena (hero) → scena (manifesto) → libera (ora) → scena (ricerca) → scena
orizzontale (lavoro) → libere (log, fuori) → scena finale (QR). Su mobile una colonna, lo schermo sopra il testo.

## Elevation & Depth
Profondità solo dall'oggetto: prospettiva 3D, bagliore blu e riflesso sotto lo schermo e la cornice del QR (un'unica
fonte di luce). Il resto è piatto con linee da 1 px al 12%.

## Shapes
Schede 22 px, schermo 14 px, bottoni a pillola.

## Motion & Micro-interaction
Tutto nativo: animazioni CSS a tempo (apertura, solo con JS) e scroll-driven dentro `@supports (animation-timeline: view())`;
`@property` per contatori interi. Momenti: accensione dello schermo e `:(` → `:)`; schermo che entra nella pagina;
manifesto che si accende parola per parola con "demo day" barrato e "build" che si illumina; parole del paper che si
dimenticano; progetti in orizzontale con contatore `01 / 03`; righe del log che si stampano; 0 → 100% e QR che esce.
Con `prefers-reduced-motion: reduce` o senza supporto la pagina è statica e completa.

## Voice & Content Strategy
Inglese. Preciso, asciutto, autoironico. Usare: measurable, reliable, in production. Evitare: passionate, cutting-edge.

## Components
Bottone pillola chiaro (hover accento), link sottolineati, menu popover, schede con numerale a contorno, log in tabella,
skip link, footer breve.

## Do's and Don'ts
- Do: colore saturo solo nell'oggetto schermo; un solo accento; la barra-e-correggi solo nei titoli e nel manifesto.
- Don't: emoji, chip di skill, più di un accento, movimento senza legame col ripristino, pin su più di 4 scene.
