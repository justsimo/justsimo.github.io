---
version: alpha
name: justsimo
description: "Portfolio di un ingegnere ML che si apre come una schermata blu di errore e si risolve, scorrendo, in un documento da leggere. Swiss/tipografico, un solo carattere (Selawik), blu piatto e carta fredda, nessuna decorazione: la battuta sta nella struttura, non negli ornamenti."
colors:
  primary: "oklch(24% 0.045 255)"
  on-primary: "oklch(97.5% 0.006 240)"
  tertiary: "oklch(50% 0.15 250)"
  on-tertiary: "oklch(100% 0 0)"
  neutral: "oklch(97.5% 0.006 240)"
  muted: "oklch(45% 0.03 250)"
  deep: "oklch(40% 0.13 252)"
  focus: "oklch(40% 0.13 252)"
typography:
  display:
    fontFamily: Selawik
    fontSize: 5.5rem
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: -0.015em
  smile:
    fontFamily: Selawik
    fontSize: 11rem
    fontWeight: 300
    lineHeight: 0.85
  heading:
    fontFamily: Selawik
    fontSize: 3rem
    fontWeight: 300
    lineHeight: 1.05
  body:
    fontFamily: Selawik
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  code:
    fontFamily: Selawik
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.02em
  label:
    fontFamily: Selawik
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.4
rounded:
  base: 0px
spacing:
  unit: 8px
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
motion:
  ui:
    duration: 180ms
    timingFunction: "cubic-bezier(.22, 1, .36, 1)"
  scene:
    duration: 600ms
    timingFunction: "cubic-bezier(.22, 1, .36, 1)"
components:
  screen:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.body}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  stop-code:
    textColor: "{colors.tertiary}"
    typography: "{typography.code}"
  button-primary:
    backgroundColor: "{colors.on-tertiary}"
    textColor: "{colors.tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    height: 48px
  link:
    textColor: "{colors.tertiary}"
  caption:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  progress:
    backgroundColor: "{colors.on-tertiary}"
    textColor: "{colors.deep}"
  focus-ring:
    textColor: "{colors.focus}"
---

# DESIGN.md: justsimo

> Generato da `projects/justsimo/direction.md` del kit website-maker (direzione C, "Errore risolto").
> Ogni modifica al sito usa solo questi token. Validato con `wm design lint DESIGN.md`.

## Overview
Archetipo **Swiss/tipografico** con una scena giocosa in apertura; scartato "tutto blu" (giocoso/pop a un colore)
perché pagine lunghe su blu si leggono male. Parla a recruiter, team lead AI e ricercatori.
Tre aggettivi: preciso, asciutto, autoironico.
**Mossa firma:** lo **stop code** e la **percentuale "complete"** della schermata blu. Ogni sezione ha un codice
(`WORK_IN_PRODUCTION`, `PAPER_PUBLISHED`, `SELECTED_BUILDS`, `RUNTIME_LOG`, `OFFLINE_PROCESSES`, `READY_TO_TALK`)
che è anche la voce del menu; la percentuale diventa l'avanzamento di lettura e arriva al 100% sul contatto.
Si ripete in: hero, menu, apertura di ogni sezione, contatto, `scan.html`, `404.html`.
API: `animation-timeline: scroll()` con `@supports`; senza supporto o con `prefers-reduced-motion` la barra non c'è
e la percentuale resta il testo statico "0% complete" della hero.
**Immagini:** una sola foto (il ritratto) e il QR. Il resto è tipografia. Piano in `media/piano.json`.

## Colors
- `tertiary` blu schermata `#0065B4`: fondo della hero e del contatto, codici, link. Mai come fondo di testo lungo.
- `on-tertiary` bianco: testo sul blu (5,97:1).
- `neutral` carta `#F3F7FA` e `primary` inchiostro `#102034`: lettura (15,25:1).
- `muted` `#495766`: date, note (6,87:1 sulla carta).
- `deep` `#00478A`: barra di avanzamento, hover dei link, anello di focus sulla carta (8,59:1). Sul blu il focus è bianco.
Nessun gradiente, nessuna trasparenza decorativa.

## Typography
Una sola famiglia: **Selawik** (Microsoft, SIL OFL 1.1), equivalente libero di Segoe UI, il carattere vero della
schermata blu. WOFF2 self-hosted: Light 300 (display, `:)`, titoli), Regular 400 (testo), Semibold 600 (codici, enfasi).
Display hero `clamp(2.6rem, 1.2rem + 5.4vw, 5.5rem)`, `:)` `clamp(6rem, 3rem + 10vw, 11rem)`, titoli di sezione
`clamp(2rem, 1.3rem + 2.6vw, 3rem)`, testo 1.0625-1.125rem. Misura 62-70 caratteri. `text-wrap: balance` sui titoli,
`pretty` sui paragrafi. Gli stop code sono in Selawik Semibold maiuscolo con `_`, non in monospace: è così sulla schermata vera.

## Layout
Colonna di lettura a sinistra (max 70ch) dentro un contenitore di 1240 px; margine sinistro ampio come la schermata
blu (≈ 9% della larghezza). Ritmo: hero a tutta altezza blu → testo a due colonne (codice a sinistra, testo a destra)
→ citazione grande del paper → tre casi estesi → elenco compatto → cronologia → contatto a tutta larghezza blu.
Riflusso a 320 px: una colonna, codice sopra il titolo.

## Elevation & Depth
Piatto. I livelli si separano con il cambio di fondo (blu/carta) e linee da 1 px inchiostro al 20%. Nessuna ombra.

## Shapes
Raggio 0 ovunque. Il QR è un quadrato bianco con margine.

## Motion & Micro-interaction
Un protagonista: la barra di avanzamento (scroll-driven, solo `transform: scaleX`). Il contatore percentuale usa
`@property --p` intero animato dalla stessa timeline. Link: sottolineatura che cambia spessore in 180 ms.
Nessuna entrata "fade + slide" sugli elementi. Con `prefers-reduced-motion: reduce` niente si muove.

## Voice & Content Strategy
Inglese. Preciso, asciutto, autoironico. Ogni sezione apre con la risposta in 1-2 frasi.
Usare: measurable, reliable, in production, evaluation. Evitare: passionate, cutting-edge, leverage, unlock, journey.

## Components
- **Bottone** bianco su blu o blu su carta, raggio 0, altezza 48 px, focus a 3 px con offset 3 px.
- **Link** blu, sottolineati, hover `deep`.
- **Menu** testuale, voci = stop code abbreviati; su mobile resta in una riga che va a capo.
- **Skip link** primo elemento, visibile al focus.
- **Footer** breve: copyright, privacy, licenza del codice.

## Do's and Don'ts
- Do: tipografia come immagine; blu solo dove c'è la schermata; un codice per sezione, mai due.
- Don't: emoji, card con ombra, chip di skill a decine, etichette maiuscole spaziate sopra ogni titolo (lo stop code è
  l'unica, ed è un codice vero), gradiente, vetro, monospace.
