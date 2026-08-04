<div align="center">

# Corencore Life — Technical Services

### Design Art. Engineering Science. **Dedicated to Life.**

A ground-up website that behaves like the firm it describes — an architect's drawing sheet that
resolves into finished architecture. Concept, design & front-end by **Jeruz Garde**.

![HTML](https://img.shields.io/badge/HTML5-14161A?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1C4E80?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-BE3A28?style=flat-square&logo=javascript&logoColor=white)
![No build step](https://img.shields.io/badge/No_build_step-B79A63?style=flat-square)
![Responsive](https://img.shields.io/badge/Responsive-14161A?style=flat-square)
![Accessible](https://img.shields.io/badge/A11y-1C4E80?style=flat-square)

**[▶ Live demo](https://jeruzgarde.github.io/corencore-life/)** · **[📄 Case-study PDF](Corencore-Life-Case-Study.pdf)**

<sub>Replace the demo link with your Pages URL after enabling it — see [Deploy](#deploy).</sub>

![Hero](screenshots/hero.jpg)

</div>

---

## The concept

The current corencorelife.com carried strong, approved content on a generic template — nothing about
it said *architecture* or *engineering*. This redesign keeps **every approved word** and rebuilds the
experience around a single idea:

> **Every project begins on the drawing board — so does the website.**

The whole site is styled as an architect's drawing sheet: grid paper, sheet numbers, red-pen /
blue-pen language, dimension lines and title blocks. Blueprints resolve into photography, and the
visitor moves through a drawing package that gradually becomes finished buildings.

## Highlights

- **Cinematic hero** — an architectural cross-section *draws itself* (inline SVG, animated via
  normalized `pathLength`), the headline rises in, and the blueprint dissolves into a completed
  render with the linework left over as tracing paper. Layer chips toggle **Design / Engineering /
  Dimensions**.
- **"Watch it built"** — a pinned, scroll-driven museum exhibit that takes one project from
  **Blueprint → Construction detail → Material study → Completed photography**, with a live step
  tracker and project facts.
- **Services as architectural sheets**, a **full-screen gallery lightbox**, an **RFI form** with
  inline validation, and an authentic **title-block footer** (Project No. · Revision · Issue Date ·
  Prepared By).
- **Drafting-tool cursor** with construction guidelines, a floating nav, scroll storytelling, and a
  **live title block** that reports the current sheet / page as you scroll.
- **Self-contained & fast** — one page, no framework, no build step, no external requests.
  Responsive, semantic, and fully `prefers-reduced-motion` aware.

## Screens

|  |  |
|---|---|
| ![About](screenshots/about.jpg) | ![Services](screenshots/services.jpg) |
| **About** — editorial spread | **Services** — architectural sheets |
| ![Gallery](screenshots/gallery.jpg) | ![Contact](screenshots/contact.jpg) |
| **Gallery** — presentation plates | **Contact** — RFI form |

### Projects — *Watch it built*

| Blueprint | Material study | Completed |
|---|---|---|
| ![Blueprint](screenshots/exhibit-blueprint.jpg) | ![Material](screenshots/exhibit-material.jpg) | ![Completed](screenshots/exhibit-completed.jpg) |

### Responsive

![Mobile](screenshots/mobile.jpg)

## Design system

| Token | Hex | Role |
|---|---|---|
| ![ink](https://img.shields.io/badge/-14161A-14161A?style=flat-square) | `#14161A` | Black ink — text, frames |
| ![charcoal](https://img.shields.io/badge/-1D2024-1D2024?style=flat-square) | `#1D2024` | Deep charcoal — exhibition surface |
| ![paper](https://img.shields.io/badge/-F1EFE9-F1EFE9?style=flat-square) | `#F1EFE9` | Warm-white sheet |
| ![red](https://img.shields.io/badge/-BE3A28-BE3A28?style=flat-square) | `#BE3A28` | **Design pen** — interior, "Life" |
| ![blue](https://img.shields.io/badge/-1C4E80-1C4E80?style=flat-square) | `#1C4E80` | **Engineering pen** — MEP, blueprint |
| ![gold](https://img.shields.io/badge/-B79A63-B79A63?style=flat-square) | `#B79A63` | Champagne accent (used sparingly) |

**Type** — Helvetica/Arial grotesque (large editorial headings) · Georgia serif (body & leads) ·
system monospace (labels, sheet numbers, dimensions, title block). All system fonts: fast,
self-contained, and true to the drawing-sheet identity.

## Tech & architecture

- **Hand-coded** HTML, CSS and vanilla JavaScript — **no framework, no bundler, no dependencies**.
- Interactions in one small `site.js`: hero sequence, drafting cursor, exhibit scrub, gallery
  lightbox, form validation, live title block. Scroll work is `requestAnimationFrame`-batched.
- Motion via CSS + IntersectionObserver-free scroll reveals; SVG line draw-on via `pathLength="1"`.
- Accessibility: semantic landmarks, focus states, descriptive alt text, keyboard-navigable
  lightbox, and a global `prefers-reduced-motion` path.

## Project structure

```
.
├── index.html                     # markup + inline hero SVG + exhibit blueprints
├── assets/
│   ├── css/site.css               # the design system
│   ├── js/site.js                 # all interactions
│   └── img/*.jpg                  # project photography
├── screenshots/*.jpg              # images used in this README & the case study
├── Corencore-Life-Case-Study.pdf  # 8-page portfolio case study
└── README.md
```

## Run locally

No build step — serve the folder with anything:

```bash
python -m http.server 8817
```

Then open <http://localhost:8817>.

## Deploy

GitHub Pages (static, from the repo root):

1. **Settings → Pages → Build and deployment → Source: _Deploy from a branch_ → `main` / `/root`.**
2. Your site goes live at `https://<username>.github.io/<repo>/`.

A `.nojekyll` file is included so the `assets/` folder is served untouched.

## Case study

A print-ready, 8-page case study (drawing-set styled, A4 landscape) is included:
**[Corencore-Life-Case-Study.pdf](Corencore-Life-Case-Study.pdf)**.

## Credits

- **Design & build** — Jeruz Garde · `jeruzgarde@gmail.com` · Dubai, UAE.
- Copy, brand mark and project photography © Corencore Life Technical Services.
- Code is released under the [MIT License](LICENSE); brand assets and imagery remain the property of
  Corencore Life Technical Services.

<div align="center"><sub>Every project begins on the drawing board — including the design of the site itself.</sub></div>
