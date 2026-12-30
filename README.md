# Renato Braga de Andrade — Personal & Academic Portfolio

Personal academic portfolio and curriculum vitae of **Renato Braga de Andrade** — PhD Student in Digital Media at **NOVA FCSH** (2025–2029), researching AI in recruitment and immigrant equity in Portugal, and **Trust & Safety Analyst** at Accenture in Lisbon.

**[Live Website](https://rbdeandrade.github.io/renatobraga/)** · [ORCID](https://orcid.org/0000-0002-9973-2724) · [Ciência Vitae](https://www.cienciavitae.pt/pt/4D18-3D7B-772A) · [LinkedIn](https://www.linkedin.com/in/rbdeandrade/) · [GitHub](https://github.com/rbdeandrade) · [Draw Design Studio](https://drawdesign.studio/)

---

## About

This repository hosts the source code for my single-page personal and academic portfolio on GitHub Pages, consolidating my doctoral research, publications, service design and digital media projects, and printable CV into one accessible, bilingual site. It replaces an earlier multi-page HTML/Bootstrap setup with zero-dependency vanilla HTML, CSS, and JavaScript.

### Português

Este repositório contém o código-fonte do meu site pessoal e académico (currículo e portfólio) publicado no GitHub Pages. A página única reúne a minha investigação de doutoramento em Media Digitais, publicações, projetos de design de serviço e media digitais, e um CV pronto para impressão — com alternância entre **EN** e **PT**.

---

## How to Access

The site is published directly via GitHub Pages at:

**https://rbdeandrade.github.io/renatobraga/**

### Direct Links & URL Parameters

| Purpose | Example URL |
| :--- | :--- |
| **English version** | `https://rbdeandrade.github.io/renatobraga/?lang=en` |
| **Portuguese version** | `https://rbdeandrade.github.io/renatobraga/?lang=pt` |
| **Jump to a section** | `#research`, `#projects`, `#publications`, `#cv`, `#contact` |
| **Deep-link a project modal** | `https://rbdeandrade.github.io/renatobraga/#project=edp-vision` |

On mobile, visitors can also scan the QR code displayed in the Contact section (`./assets/img/qr-code.svg`).

---

## Features

- **Bilingual (`EN` / `PT`):** Auto-detects the browser language, supports a header toggle, and persists selection via `?lang=` query parameters and `localStorage`.
- **Light & Dark Themes:** Editorial design system built with `Source Serif 4` and `Inter`, featuring a light/dark mode toggle and subtle section texture (`pattern.svg`).
- **Crossfading Hero Slideshow:** Cycles through `hero0.jpg`–`hero5.jpg` with dot navigation and a pause button, respecting `prefers-reduced-motion` and tab visibility.
- **Filterable Project Archive (12 Projects):** Category filtering, accessible `<dialog>` case-study modals with `#project=<id>` deep-linking and previous/next navigation, fullscreen image lightbox, and automatic typographic fallbacks for projects without images yet.
- **Publications & 1-Click BibTeX:** Lists peer-reviewed conference papers, theses, and workshops with one-click BibTeX copying.
- **Print / Export PDF CV:** Built-in `@media print` stylesheet paired with **Print / Save CV** and **Print / Export PDF** buttons that strip out interactive controls for clean PDF output.
- **Privacy-First Contact:** Includes a copyable email button, academic profile links, QR code card, and a static-safe contact form that opens a pre-filled `mailto:` draft by default (or connects to an optional Formspree endpoint) — with no cookies or trackers.
- **Accessibility & Discoverability:** Semantic HTML5, skip link, ARIA labels and live regions, WCAG-conscious hero scrim, Open Graph / Twitter Card preview (`gitmediapreview.png`), Apple touch icons, and Schema.org `Person` JSON-LD structured data.

---

## How It Works

The site runs completely client-side with **no build step, bundler, or external JS frameworks**. All structured portfolio content is separated from the markup and rendering logic so updates only require editing `js/data.js` or `js/i18n.js`.

### Repository Structure

```text
.
├── index.html          # Semantic layout, metadata, JSON-LD, inline logo SVG, <dialog> modals
├── css/
│   └── style.css       # Design tokens, light/dark themes, slideshow, lightbox, @media print CV
├── js/
│   ├── i18n.js         # EN/PT translation dictionary and UI labels
│   ├── data.js         # Single source of truth for projects, research, publications & CV data
│   └── app.js          # Vanilla JS renderer, filters, slideshow, modals, lightbox & contact logic
├── assets/
│   └── img/            # Favicons, OG preview, hero slides, avatar, QR code & project galleries
└── .nojekyll           # Instructs GitHub Pages to serve assets directly without Jekyll processing
```

| File | Responsibility |
| :--- | :--- |
| `index.html` | Single semantic entry point containing favicons, Apple touch icons, Open Graph/Twitter meta tags, Schema.org `Person` JSON-LD, hero markup, QR code card, inline brand SVG, case-study `<dialog>`, and fullscreen lightbox. |
| `css/style.css` | Editorial styling (`Source Serif 4` + `Inter`), light/dark theme variables, hero scrim for contrast, `pattern.svg` texture, modal/lightbox rules, and print CV layout. |
| `js/i18n.js` | Client-side `EN` and `PT` UI dictionary, covering navigation, sections, slideshow controls, QR code labels, gallery, and lightbox text. |
| `js/data.js` | Central data store for all **12 projects** (`thumb`, `image`, `logo`, and bilingual `gallery` arrays), hero slides (`hero0.jpg`–`hero5.jpg`), doctoral research topics, prior fieldwork, publications (with BibTeX), education, experience, awards, certifications, and skills. |
| `js/app.js` | Renders dynamic sections, runs the hero slideshow, handles category filters, `#project=<id>` deep-linking, gallery lightbox, missing-asset fallbacks, BibTeX/email clipboard actions, and contact form submission. |
| `.nojekyll` | Ensures GitHub Pages serves all static files and directories as-is. |

---

## Running Locally

Because there is no build pipeline, any local static server works (serving over HTTP rather than opening `index.html` directly via `file://` ensures relative paths, URL parameters, and clipboard features behave properly).

```bash
git clone [https://github.com/rbdeandrade/renatobraga.git](https://github.com/rbdeandrade/renatobraga.git)
cd renatobraga
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. (You can also use the **Live Server** extension in VS Code.)

### Updating Content

- **Projects, CV, research, or publications:** Edit `js/data.js` and map any new media inside `./assets/img/`.
- **Interface text & translations (`EN` / `PT`):** Edit `js/i18n.js`.
- **Theme colors, typography, or print styles:** Edit `css/style.css`.

---

## Deployment

Push changes to the publishing branch configured for **GitHub Pages** in the repository settings. Because `.nojekyll` is present at the root, GitHub Pages serves `index.html`, stylesheets, scripts, and `./assets/img/` directly with no build action required.

---

## Contact & Profiles

- **Email:** [rbdeandrade@gmail.com](mailto:rbdeandrade@gmail.com)
- **ORCID:** [0000-0002-9973-2724](https://orcid.org/0000-0002-9973-2724)
- **Ciência Vitae:** [4D18-3D7B-772A](https://www.cienciavitae.pt/pt/4D18-3D7B-772A)
- **LinkedIn:** [linkedin.com/in/rbdeandrade](https://www.linkedin.com/in/rbdeandrade/)
- **GitHub:** [github.com/rbdeandrade](https://github.com/rbdeandrade)
- **Design Studio:** [drawdesign.studio](https://drawdesign.studio/)

*Views, projects, and doctoral research presented on this website are strictly personal and independent academic work.*

---

<details>
<summary><strong>Asset Map & Maintenance Checklist</strong></summary>

#### Mapped Assets (`./assets/img/`)
- **Head / Metadata:** `favicon.png`, `faviconHigh.png`, `apple-touch-icon-iphone.png`, `apple-touch-icon-iphone-retina.png`, `apple-touch-icon-ipad.png`, `apple-touch-icon-ipad-retina.png`, `gitmediapreview.png`.
- **Brand, Profile & UI:** `renato.jpg`, `hero0.jpg`–`hero5.jpg`, `pattern.svg`, `qr-code.svg` (the navbar monogram is currently inlined in `index.html` using `fill="currentColor"`).
- **Projects with assets (9 of 12):**
  - `edp-vision` — `edp2019thumb.jpg`, `portfolio/edp.png`, `edpvision/edpvisionlogo.png`, 8 gallery images (`edpportal.gif` commented out)
  - `melhor-grao` — `melhorgraothumb.jpg`, `portfolio/melhorgrao.png`, 4 gallery images (`melhorgrao/*.png`)
  - `paybyrd-office` — `portfolio/paybyrdoffice.png`
  - `o-brasil-no-mundo` — `portfolio/obrasilnomundo.png`
  - `essilor-varilux` — `essilorthumb.jpg`, `portfolio/essilorvarilux.png`, `essilor/essilor.jpg`
  - `ensin-ar` — `ensinarthumb.jpg`, `portfolio/ensinar.png`, `ensinar/ensinar-logo.png`, 3 gallery images (`test.gif` commented out)
  - `groundbreaker` — `groundbreakerthumb.jpg`, `portfolio/groundbreaker.png`, 5 gallery images (`groundbreaker/gbk1..gbk5.png`)
  - `seguro-auto` — `seguroautothumb.jpg`, `portfolio/seguroauto.png`, 13 gallery images (`seguroauto/*`)
  - `dancesphere` — `portfolio/dancesphere.png`
- **Projects using typographic fallback (no images yet):** `project-cais`, `encontra-cultura`, `miradouros`.

#### Optimization & Cleanup To-Dos
- **Unassigned files:** `./assets/img/cars.jpg` and `./assets/img/pqiouro.jpg`.
- **Unused duplicate QR codes:** `qr-code.png` and `qrcode.png` (`qr-code.svg` is the active file).
- **Heavy GIFs (currently commented out):** Convert `./assets/img/edpvision/edpportal.gif` (18.3 MB) and `./assets/img/ensinar/test.gif` (34.3 MB) to looping `.mp4`/`.webm` clips before embedding.
- **Large PNGs to compress to WebP:** `groundbreaker/gbk5.png` (2 MB), `portfolio/dancesphere.png` (1.5 MB), `melhorgrao/melhorgrao.png` (1.3 MB), `melhorgrao/mg1.png` (1.1 MB), `groundbreaker/gbk4.png` (1 MB).

</details>
