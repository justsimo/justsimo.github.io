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
- [Run Locally](#-run-locally)
- [Deploy on GitHub Pages](#-deploy-on-github-pages)
- [Maintenance Notes](#-maintenance-notes)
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
| **About Me** | Professional profile, values, languages and CTAs |
| **Research** | Peer-reviewed publication on Machine Unlearning (MDPI, 2026) |
| **Projects** | 8 selected projects across ML, NLP, CV, distributed systems and web |
| **Tech Stack** | Languages, AI/ML tools, NLP/GenAI, CV, Dev Tools, Backend/Data |
| **Education** | Degrees, thesis, language certification |
| **Work Experience** | Professional roles, internship and volunteering |
| **Additional Experiences** | Leadership, student associations, Erasmus+ and community building |
| **Contacts** | Closing quote and email CTA |

---

## ✨ Features

- **BSOD-inspired hero** with parodic structure faithful to the Windows error screen.
- **Single-page responsive layout** — mobile, tablet and desktop.
- **Fixed floating navbar** with glass-morphism effect, hamburger-to-X animation and smooth scroll to section headings with precise offset.
- **Scroll animations** via AOS, hero animated on load via CSS keyframes (no scroll dependency).
- **Project cards** with curated hard skill chips and a "+N altre" expand/collapse for long lists.
- **Research card** with journal citation, author list and DOI link.
- **Tech Stack** organized by category, tools only (no concepts or datasets).
- **Reduced-motion support** for users who prefer fewer animations.
- **SEO and social sharing** — meta description, Open Graph, Twitter cards and JSON-LD structured data.
- **GitHub Pages ready** with no build step.

---

## 🔬 Research

**Machine Unlearning: A Perspective, Taxonomy, and Benchmark Evaluation**
*Simone Gatto, Cristian Cosentino, Fabrizio Marozzo, Pietro Lio*
Future Internet — MDPI, 2026
[doi.org/10.3390/fi18030174](https://doi.org/10.3390/fi18030174)

---

## 🛠️ Site Tech Stack

A static page with no framework, no build step and no external libraries.

| Layer | Technology |
|---|---|
| Structure | HTML5 (semantic), native `<details>` for the project table |
| Styling | `css/bsod.css`: one blue, one ink colour, two fonts, zero radius, zero shadows |
| Motion | Native only: scroll-driven animations (`animation-timeline`), `@property` counter, View Transitions (Restart button, index ↔ scan page). Everything is off with `prefers-reduced-motion` and the page stays complete without support. |
| Behaviour | `js/bsod.js`: fallback counter, active nav state, Restart transition |
| SEO / GEO / AEO | All content in the served HTML, JSON-LD `@graph` (ProfilePage, Person, ScholarlyArticle, WebSite), `robots.txt` (AI search crawlers allowed), `sitemap.xml`, visible "Last updated" |
| Fonts | Selawik (open-source Segoe UI metric-compatible, SIL OFL 1.1, self-hosted) + system monospace |

---

## 📁 Repository Structure

```text
.
├── index.html     # Main page
├── scan.html      # QR recovery page
├── robots.txt     # crawlers, incl. AI search bots
├── sitemap.xml
├── css/bsod.css   # Styles and design tokens
├── js/bsod.js     # Scroll progress counter, nav state
├── fonts/         # Selawik web fonts
└── images/        # Avatar, QR code, favicon, OG cover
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
