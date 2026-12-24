---
lineage:
  repository: Youssef-fathy-elsayd-ibrahim/Youssef-fathy-elsayd-ibrahim.github.io
  scope: Public portfolio website documentation
  sources: index.html, js/content.js, js/script.js, css/styles.css
  last_reviewed: '2026-12-11'
  review_status: 'Current repository layout documented; external evidence is linked per source'
---

# Youssef Fathy — Portfolio

A lightweight, bilingual static portfolio published from the repository root. The `portfolio-audit/` directory contains supporting audit reports and is separate from the main site files.

## Run locally

From this directory, run:

```powershell
python -m http.server 4173
```

Open <http://localhost:4173>. No package installation or backend is required.

## Update content

- **English and Arabic copy:** edit the matching `en` or `ar` object in `js/content.js`.
- **Projects:** update the project entries in `js/script.js` and their localized copy/technology lists in `js/content.js`. Use only technologies visible in the repository; add a live-demo link only after verifying a real deployment.
- **Skills:** update the localized `skills.groups` arrays in `js/content.js`. Each group has a title and icon key; each skill item has a name, level, bilingual description, and an optional project name used on its flip card.
- **Education and languages:** update the localized `education` and `resume` records in `js/content.js`; keep user-provided details and certificate claims accurate.
- **CV:** the “Print CV” control prints a separate, localized resume area. In the print dialog choose **Save as PDF**. Replace the resume content only when the new details are confirmed.
- **Visual design and themes:** edit `css/styles.css`; the layout uses responsive CSS, supports reduced-motion preferences, and provides dark/light modes. A small loading screen fades out after page, font, and rendered-content readiness, with a timed fallback.
- **Links/metadata:** edit `index.html` and the social/project URLs in `js/script.js`.

The site does not include an email address or external CV file. The EF SET score, C1 level, degree results, and Chat NUB grade are supplied by the owner; no certificate verification URL or public Chat NUB implementation was available. Other course claims are omitted until completion evidence is supplied.

## Project structure

```text
Repository root/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── content.js
│   └── script.js
├── assets/
│   ├── images/
│   │   └── youssef-fathy.jpg
│   └── icons/
│       └── favicon.svg
├── portfolio-audit/
└── README.md
```

The theme control switches between dark and light palettes and remembers the selection in browser storage. The header portrait opens in a larger dialog, which can be dismissed with Escape, its close button, or the backdrop. The default theme remains the original dark theme.
