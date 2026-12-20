<div align="center">

# 🚀 Simone Gatto — Personal Portfolio

**AI/ML Engineer** building measurable, reliable AI systems for real deployment.
<br/>
<sub>NLP · RAG · Document AI · Machine Unlearning · Responsible AI · Agentic AI</sub>

<br/>

[![Status](https://img.shields.io/badge/status-active-success)](#)
[![Hosted on](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222222)](#)
[![Built with](https://img.shields.io/badge/built%20with-HTML%20%7C%20CSS%20%7C%20JS-blue)](#)
[![Responsive](https://img.shields.io/badge/responsive-mobile%20friendly-22c55e)](#)
[![License: MIT](https://img.shields.io/badge/license-MIT-3da638)](LICENSE)

### [🌐 &nbsp;Visit the live site &nbsp;→&nbsp; justsimo.github.io](https://justsimo.github.io)

<br/>

<img src="images/og-cover.png" alt="Simone Gatto — AI/ML Engineer portfolio preview" width="680"/>

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Sections](#-sections)
- [Features](#-features)
- [Research](#-research)
- [Site Tech Stack](#-site-tech-stack)
- [Repository Structure](#-repository-structure)
- [Contact](#-contact)
- [License](#-license)
- [Acknowledgements](#-acknowledgements)
- [Usage Notice](#-usage-notice)

---

## 🧭 Overview

This repository contains the source code of my personal portfolio and CV website.

The site presents my professional identity as an AI/ML Engineer: focus on NLP, RAG and Document AI pipelines, research in Machine Unlearning and Responsible AI, and a background that combines technical depth with leadership and community experience.

The visual identity takes inspiration from the Windows BSOD — a deliberately playful tech reference that reflects the tone of the site: precise, a little self-aware, and not afraid of personality.

---

## 🗂️ Sections

| Section | Content |
|---|---|
| **Hero** | BSOD-inspired introduction with identity statement and QR code |
| **What I work on** | Professional profile, current focus, languages, portrait |
| **Research** | Peer-reviewed publication on Machine Unlearning (MDPI, 2026) |
| **Projects** | 8 projects across ML, NLP, CV, distributed systems and web, as an exclusive accordion |
| **Tools** | Languages, ML, NLP/GenAI, CV, backend and workflow tools |
| **Career and education** | One reverse-chronological log of work and studies |
| **Beyond work** | Leadership, student associations, Erasmus+, community building |
| **Contact** | The "restart" screen: email, LinkedIn, GitHub, CV, and a Restart button |

---

## ✨ Features

- **Faithful Windows 10 stop screen**: one blue, white ink, Selawik (the open-source Segoe UI), left-aligned like the real thing.
- **"% complete" tied to the scroll**, computed by CSS where supported.
- **Stop codes** close every section and type themselves in as they enter the screen.
- **Restart** button that wipes the screen in bands with a View Transition and starts again from 0%.
- **Phone menu** with the native Popover API; **print stylesheet** for a paper copy.
- **Accessible**: skip link, visible focus, 44 px touch targets, reduced-motion support, WCAG AA contrast.
- **Findable**: answer-first sections, descriptive headings, JSON-LD, sitemap and robots for search and AI crawlers.

---

## 🔬 Research

**Machine Unlearning: A Perspective, Taxonomy, and Benchmark Evaluation**
*Simone Gatto, Cristian Cosentino, Fabrizio Marozzo, Pietro Lio*
Future Internet — MDPI, 2026
[doi.org/10.3390/fi18030174](https://doi.org/10.3390/fi18030174)

---

## 🛠️ Site Tech Stack

A static site with no framework, no build step and no libraries: the file you edit is the file GitHub Pages serves.

| Layer | Technology |
|---|---|
| Structure | Semantic HTML: one `h1`, descriptive `h2`s, `<details name>` exclusive accordion for projects, `<address>` for contact |
| Styling | `css/site.css` with cascade layers (`reset, tokens, base, layout, components, motion, print`), native nesting, container queries, print stylesheet |
| Navigation | Native Popover API menu on phones, inline links on wide screens |
| Motion | Native only: scroll-driven `% complete` counter (`animation-timeline: scroll()` + `@property`), stop codes typed with `view()`, View Transitions for Restart and between pages. Off with `prefers-reduced-motion`; the page is complete without support |
| Behaviour | `js/site.js` ES module (~60 lines): fallback counter, current section, menu close, Restart |
| Fonts | Stopcode Sans: a renamed latin subset of Selawik (open-source Segoe UI, SIL OFL 1.1, see `fonts/OFL.txt`), WOFF2, 3 weights, ~10 KB each |
| Images | Portrait in AVIF and WebP at 320 and 640 px; QR as a 2 KB 1-bit PNG |
| SEO / GEO / AEO | All content in the served HTML, JSON-LD `@graph` (ProfilePage, Person, ScholarlyArticle, WebSite), `robots.txt` (AI search crawlers allowed), `sitemap.xml`, custom `404.html` |

Checked with Lighthouse (100 in all five categories, mobile and desktop), axe-core, html-validate, stylelint, Impeccable and Taste.

---

## 📁 Repository Structure

```text
.
├── index.html       # The portfolio
├── scan.html        # Page behind the QR code (noindex)
├── 404.html         # Not found, in the same style
├── css/site.css     # All styles, in cascade layers
├── js/site.js       # Progressive enhancement only
├── fonts/           # Selawik subsets (renamed Stopcode Sans) + OFL.txt
├── images/          # Portrait, QR, icons, social card
├── robots.txt
└── sitemap.xml
```

---

## 📬 Contact

- **Email:** [simonegatto.dev@gmail.com](mailto:simonegatto.dev@gmail.com)
- **LinkedIn:** [linkedin.com/in/simone-gatto23](https://www.linkedin.com/in/simone-gatto23/)
- **Website:** [justsimo.github.io](https://justsimo.github.io)

---

## 📄 License

The **source code** in this repository is released under the [MIT License](LICENSE).

The **personal content** — text, images, project descriptions, research references, CV links and visual identity — is specific to Simone Gatto and is not covered by the MIT License. See [Usage Notice](#-usage-notice).

---

## 🙏 Acknowledgements

- [Selawik](https://github.com/microsoft/Selawik) by Microsoft (Aaron Bell) — SIL Open Font License 1.1, used for body text.

---

## ⚖️ Usage Notice

The code in this repository can be used as reference or learning material. The personal content — profile text, images, project descriptions, research references, CV links and visual identity — is specific to Simone Gatto and should not be reused as-is.
