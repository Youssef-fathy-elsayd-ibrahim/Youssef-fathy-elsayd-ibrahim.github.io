---
lineage:
  note_to_me: you have always wanted to have or do something like this and now you did it.
  repository: Youssef-fathy-elsayd-ibrahim/Youssef-fathy-elsayd-ibrahim.github.io
  scope: Public portfolio website documentation
  sources: index.html, css/styles.css, css/desktop.css, js/*.js, assets/
  last_reviewed: '2026-12-27'
  review_status: 'Current repository structure, modular files, bilingual content, styling, effects, and static deployment state are documented'
---

# Youssef Fathy — Portfolio

A lightweight, bilingual personal portfolio for Youssef Fathy, published directly from the repository root. It is built with plain HTML, CSS, and JavaScript, without frameworks or a backend, and uses a dark-first editorial visual system with green and warm accents. The portfolio presents his profile, projects, skills, education, languages, contact options, and printable CV.

The interface includes English/Arabic language switching with RTL support, persistent light/dark themes, responsive mobile navigation, a loading screen, animated sound controls, project and skill cards, a 3D-style flip effect, a portrait dialog, reduced-motion support, and a print-formatted CV. The audit reports are supporting project documentation and are excluded from Git tracking.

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
├── README.md
├── .gitignore
├── .nojekyll
├── css/
│   ├── styles.css
│   └── desktop.css
├── js/
│   ├── content.js
│   ├── content-extra-1.js
│   ├── content-extra-2.js
│   ├── data-tools.js
│   ├── desktop.js
│   ├── flip-cards.js
│   ├── loader.js
│   ├── script.js
│   ├── themes.js
│   └── translate.js
├── assets/
│   ├── images/
│   │   └── youssef-fathy.jpg
│   └── icons/
│       └── favicon.svg
├── portfolio-audit/   # Ignored supporting audit reports
└── instructions.md    # Ignored implementation guidance
```

The theme control switches between dark and light palettes and remembers the selection in browser storage. The header portrait opens in a larger dialog, which can be dismissed with Escape, its close button, or the backdrop. The default theme remains the original dark theme.
