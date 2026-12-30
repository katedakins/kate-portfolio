# Kate Akins · Portfolio

A single-page React and TypeScript project. Vite runs the development server and builds static files. The app needs no database, account, API keys or external font service.

## Run locally

Use Node.js 22.12+ or 24 LTS and npm. Open the folder containing package.json in VS Code. In the integrated terminal, run:

```sh
npm ci
npm run dev
```

Open the Local URL Vite prints, normally http://localhost:5173. Save a change in src/portfolio.ts to see it update. Stop the server with Ctrl+C.

## Make it yours

- **Copy and links** — src/portfolio.ts holds the intro, LinkedIn URL, gallery, technology list, expertise and résumé summary. The LinkedIn link opens in the current tab.
- **Résumé** — View résumé opens a printable draft. Check the content before sharing. To open a finished PDF instead, put Kate-Akins.pdf in public and set resumeUrl to './Kate-Akins.pdf' in src/portfolio.ts.
- **Images** — public/work contains four generated illustrations, not actual screenshots, production code or real prices. Swap them for approved assets using the same filenames or edit the image entries. A portrait 4:5 image with a centered subject works well.
- **Layout** — src/App.tsx contains Introduction, ResumeButton, SelectedWork and Skills. The four work entries are static highlights. Add another object to projects to render another entry.
- **Styles** — src/styles.css controls colors, spacing, fonts and breakpoints. The gallery uses four columns on desktop, two on tablets and one on phones.
- **Page metadata** — edit index.html to change the browser title and search description. The favicon lives in public/monogram.svg.

## Review a production build

```sh
npm run build
npm run preview
```

The build type-checks and outputs dist. The preview command starts a local server for that output. Once you are ready, dist can be served from a static host, including a GitHub Pages project directory. No repository, domain or deployment is configured.

Test the LinkedIn address and print flow, review the résumé dates, descriptions and project art, and check mobile and desktop views before publishing. Keep private files outside public because Vite copies that directory into dist.
