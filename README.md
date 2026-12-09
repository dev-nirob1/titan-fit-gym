# TitanFit – Gym & Fitness HTML Template

HTML + **Tailwind CSS v4 (CLI)** + **Preline UI** + **Swiper** + **AOS**. Designed & developed by WT GENIOUS.

## Folder structure

```
titanfit-gym/
├── index.html
├── pages/                  about, classes, schedule, packages, trainers, contact,
│                           class-details, trainer-details, blog-details
├── assets/
│   ├── css/   input.css (source), output.css (generated), swiper-bundle.min.css, aos.css
│   ├── js/    main.js, preline.js, swiper-bundle.min.js, aos.js
│   └── images/
├── node_modules/           (created by npm install)
└── package.json            (+ package-lock.json after install)
```

Dynamic sections each get one static detail page with its own design: `class-details.html` (booking layout),
`trainer-details.html` (profile layout) and `blog-details.html` (editorial layout with contents list and reading progress).

## Setup

```bash
npm install     # installs packages, then copies preline.js / swiper / aos into assets/
npm run dev     # Tailwind watch -> assets/css/output.css
npm run build   # copy vendor files + minified output.css (run before deploying)
```

Every page loads `assets/css/output.css` and `assets/js/preline.js` locally. Preline's variants are
compiled into `output.css`, so no separate Preline stylesheet or CDN is needed.
Deploy `index.html`, `pages/` and `assets/` only.

## Notes
- Buttons and other clickable elements get `cursor: pointer` from `assets/css/input.css`.
- Colours: edit `--color-ink`, `--color-paper`, `--color-brand-*` in `assets/css/input.css`.
- Videos: change `data-video="YOUTUBE_ID"`. The iframe only loads when the modal opens.
- Photos are free Unsplash and Pexels images, hotlinked. Download them into `assets/images/` for production.
- Header, footer and modals are repeated in each HTML file. Edit them in all pages.
