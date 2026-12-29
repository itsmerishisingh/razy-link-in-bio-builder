# RAZY Link-in-Bio Builder

Build a link-in-bio page with a live phone preview, then download it as **one standalone HTML file** you can host anywhere — GitHub Pages, Netlify, Vercel. Runs entirely in the browser; nothing is uploaded.

## Features

- Live phone preview as you type (name, handle, bio, links)
- Three themes: warm paper, deep ink, vermilion
- Add / remove links, with URL normalisation (`example.com` → `https://example.com`) and validation — invalid rows are left out of the export
- Completeness meter that lists exactly what is still missing
- One-click download of a self-contained HTML page (inline CSS, no dependencies), or copy the HTML
- Sample profile, local auto-save in your browser, responsive layout

## Tech

- Plain HTML, CSS and JavaScript — no build step, no dependencies
- Pure logic in `src/logic.js` (validation, completeness, HTML generation with escaping), covered by Node tests
- UI wiring in `src/app.js`

## Run locally

```bash
npm start        # serves the folder
# or open index.html in a browser
```

## Test

```bash
npm test         # node --test tests/*.test.js
```

## Project structure

```
index.html      Page markup
styles.css      Styling
src/logic.js    Pure builder logic (browser + Node)
src/app.js      UI wiring
tests/          Node test suite for the logic
```

## Author

Rishi Singh — Full Stack Developer | Product & Brand Designer, building **RAZY** (websites, apps & UI/UX).
Portfolio: https://www.razy.dpdns.org

## Licence

MIT — see [LICENSE](LICENSE).
