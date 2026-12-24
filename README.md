# Anas Y — Portfolio

A responsive, single-page portfolio for my application and production support work: ITIL, SQL, Windows Server, monitoring and automation. It is built with React, Vite, Tailwind CSS v4 and a small custom stylesheet for artwork and motion effects.

- GitHub: https://github.com/Anasklbm
- LinkedIn: https://linkedin.com/in/anas-y-65155821a/

## Requirements

- Node.js 22 (Vite 8 requires Node.js 20.19+ or 22.12+)
- npm

## Run locally

```sh
npm ci
npm run dev
```

Other checks:

```sh
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`.

## Deployment

The project is configured for Netlify in `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: 22

To enable automatic deployments, import the portfolio's Git repository into Netlify and authorize GitHub access. Netlify builds and deploys commits pushed to the connected branch. No environment variables or backend services are required.

The site uses in-page hash links rather than client-side routes, so it does not need an SPA rewrite rule. It uses Vite's default root asset path and is ready to deploy at a domain root.

Add a custom domain through Netlify's domain settings after choosing one. Once the production URL and a share image are available, add their absolute URLs as canonical and Open Graph image metadata in `index.html`.

## Project structure

- `index.html` — page title and search and sharing metadata
- `src/App.jsx` — portfolio content, navigation, projects, CV downloads and contact details
- `src/index.css` — Tailwind import, theme tokens and base styles
- `src/App.css` — hero, card and project styles, with reduced-motion-aware animations
- `public/CV/` — downloadable CV files
  - `ANAS_Y_Production_Support_Engineer.pdf`
  - `ANAS_Y_Application_Support_Engineer.pdf`
  - `Anas_Y_IT_Support_Engineer.pdf`
- `public/image/` — hero image
- `public/favicon.svg` — portfolio favicon
